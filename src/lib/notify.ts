import net from "node:net";
import tls from "node:tls";
import { fromEmail } from "./site";

const EMAIL_TIMEOUT_MS = 8000;

type NotifyPayload = {
  subject: string;
  text: string;
};

let skippedLogged = false;

function notifyRecipients() {
  return (process.env.NOTIFY_EMAIL ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function resendConfigured() {
  return Boolean(process.env.RESEND_API_KEY?.trim() && notifyRecipients().length);
}

function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST?.trim() && notifyRecipients().length);
}

function logSkipOnce() {
  if (skippedLogged) return;
  skippedLogged = true;
  console.info(
    "Email notifications are not configured; enquiry alerts will be skipped until NOTIFY_EMAIL and RESEND_API_KEY or SMTP_HOST are set."
  );
}

export async function notifyEnquiry(payload: NotifyPayload) {
  try {
    if (resendConfigured()) {
      await sendWithResend(payload);
      return;
    }
    if (smtpConfigured()) {
      await sendWithSmtp(payload);
      return;
    }
    logSkipOnce();
  } catch (error) {
    console.error("Enquiry email notification failed.", error);
  }
}

async function sendWithResend(payload: NotifyPayload) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY?.trim()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail(),
      to: notifyRecipients(),
      subject: payload.subject,
      text: payload.text,
    }),
    signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Resend responded with ${response.status}${detail ? `: ${detail}` : ""}`);
  }
}

async function sendWithSmtp(payload: NotifyPayload) {
  const host = process.env.SMTP_HOST?.trim() ?? "";
  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASS ?? "";
  const recipients = notifyRecipients();
  const from = extractAddress(fromEmail());
  const secure = port === 465;

  const socket = secure
    ? tls.connect({ host, port, servername: host })
    : net.connect({ host, port });

  socket.setTimeout(EMAIL_TIMEOUT_MS);

  try {
    await waitForSocket(socket);
    let session = createSmtpSession(socket);
    await session.expect(220);
    await session.command(`EHLO chancesacademy.co.uk`, 250);

    if (!secure) {
      await session.command("STARTTLS", 220);
      socket.removeAllListeners("data");
      socket.removeAllListeners("error");
      socket.removeAllListeners("timeout");
      socket.removeAllListeners("close");
      const upgraded = tls.connect({ socket, servername: host });
      upgraded.setTimeout(EMAIL_TIMEOUT_MS);
      await waitForSocket(upgraded);
      session = createSmtpSession(upgraded);
      await session.command(`EHLO chancesacademy.co.uk`, 250);
      await deliverSmtp(session, { user, pass, from, recipients, payload });
      upgraded.end();
      return;
    }

    await deliverSmtp(session, { user, pass, from, recipients, payload });
    socket.end();
  } finally {
    socket.setTimeout(0);
  }
}

async function deliverSmtp(
  session: SmtpSession,
  input: {
    user: string;
    pass: string;
    from: string;
    recipients: string[];
    payload: NotifyPayload;
  }
) {
  if (input.user) {
    await session.command("AUTH LOGIN", 334);
    await session.command(Buffer.from(input.user).toString("base64"), 334);
    await session.command(Buffer.from(input.pass).toString("base64"), 235);
  }

  await session.command(`MAIL FROM:<${input.from}>`, 250);
  for (const recipient of input.recipients) {
    await session.command(`RCPT TO:<${recipient}>`, 250);
  }
  await session.command("DATA", 354);
  await session.command(
    [
      `From: ${fromEmail()}`,
      `To: ${input.recipients.join(", ")}`,
      `Subject: ${input.payload.subject}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "",
      input.payload.text.replace(/^\./gm, ".."),
      ".",
    ].join("\r\n"),
    250
  );
  await session.command("QUIT", 221);
}

type SmtpSession = {
  command: (line: string, expected: number) => Promise<void>;
  expect: (expected: number) => Promise<void>;
};

function createSmtpSession(socket: net.Socket): SmtpSession {
  let buffer = "";
  const pending: Array<{
    expected: number;
    resolve: () => void;
    reject: (error: Error) => void;
  }> = [];

  const fail = (error: Error) => {
    while (pending.length) pending.shift()?.reject(error);
  };

  socket.on("data", (chunk) => {
    buffer += chunk.toString("utf8");
    while (pending.length) {
      const match = buffer.match(/^(?:\d{3}-.*\r?\n)*(\d{3}) .*\r?\n/);
      if (!match) return;
      const code = Number(match[1]);
      buffer = buffer.slice(match[0].length);
      const next = pending.shift();
      if (!next) return;
      if (code !== next.expected) {
        next.reject(new Error(`SMTP expected ${next.expected} but received ${code}`));
      } else {
        next.resolve();
      }
    }
  });
  socket.on("error", (error) => fail(error));
  socket.on("timeout", () => fail(new Error("SMTP connection timed out")));
  socket.on("close", () => fail(new Error("SMTP connection closed")));

  const expect = (expected: number) =>
    new Promise<void>((resolve, reject) => {
      pending.push({ expected, resolve, reject });
    });

  return {
    expect,
    async command(line, expected) {
      socket.write(`${line}\r\n`);
      await expect(expected);
    },
  };
}

function waitForSocket(socket: net.Socket) {
  return new Promise<void>((resolve, reject) => {
    if (socket.readyState === "open") {
      resolve();
      return;
    }
    socket.once("connect", () => resolve());
    socket.once("secureConnect", () => resolve());
    socket.once("error", reject);
    socket.once("timeout", () => reject(new Error("SMTP connection timed out")));
  });
}

function extractAddress(value: string) {
  const match = value.match(/<([^>]+)>/);
  return (match?.[1] ?? value).trim();
}

export function formatEnquiryEmail(fields: Array<[string, unknown]>) {
  return fields
    .map(([label, value]) => `${label}: ${formatValue(value)}`)
    .join("\n");
}

function formatValue(value: unknown) {
  if (Array.isArray(value)) return value.length ? value.join(", ") : "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value == null || value === "") return "—";
  return String(value);
}
