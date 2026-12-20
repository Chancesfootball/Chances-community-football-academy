import type { Metadata } from "next";
import { AdminApp } from "@/components/AdminApp";
import { isAdminConfigured, isAdminRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin | Chances Community Football Academy",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!isAdminConfigured()) {
    return (
      <div className="admin-shell login-shell">
        <div className="login-card">
          <h1 className="display" style={{ fontSize: "2rem", marginBottom: 8 }}>
            Admin unavailable
          </h1>
          <p className="muted">
            Admin access is locked until an ADMIN_PASSWORD environment variable is
            set.
          </p>
        </div>
      </div>
    );
  }

  const authenticated = await isAdminRequest();
  return <AdminApp initiallyAuthenticated={authenticated} />;
}
