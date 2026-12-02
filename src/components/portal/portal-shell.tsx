"use client";

import Link from "next/link";
import { createContext, useContext, type ReactNode } from "react";
import { PortalNav } from "@/components/portal/portal-nav";
import { PortalBottomNav } from "@/components/portal/portal-bottom-nav";

type PortalShellProps = {
  children: ReactNode;
  readOnly: boolean;
  impersonating: boolean;
  unreadNotifications?: number;
};

const PortalReadOnlyContext = createContext(false);

export function usePortalReadOnly() {
  return useContext(PortalReadOnlyContext);
}

export function PortalShell({
  children,
  readOnly,
  impersonating,
  unreadNotifications = 0,
}: PortalShellProps) {
  return (
    <PortalReadOnlyContext.Provider value={readOnly}>
      <div className="portal-shell philgen-panel-shell">
        <PortalNav unreadNotifications={unreadNotifications} />
        <div className="philgen-panel-main">
          <header className="philgen-panel-header">
            <div>
              <p className="philgen-panel-header__eyebrow">Client portal</p>
              <h1 className="philgen-panel-header__title">Your projects</h1>
            </div>
            <Link href="/" className="philgen-panel-header__link">
              View site
            </Link>
          </header>

          <div className="philgen-panel-body">
            {impersonating ? (
              <div
                className="mb-6 rounded-xl border border-orange/50 bg-orange/10 px-4 py-3 text-sm text-navy"
                role="status"
              >
                Viewing as client (read-only).{" "}
                <Link href="/admin/impersonate/exit" className="font-semibold underline">
                  Exit impersonation
                </Link>
              </div>
            ) : null}
            {children}
          </div>

          <footer className="philgen-panel-footer">
            <span>Philgen client portal</span>
            <span>Secure project workspace</span>
          </footer>
        </div>
        <PortalBottomNav messagesBadge={undefined} />
      </div>
    </PortalReadOnlyContext.Provider>
  );
}
