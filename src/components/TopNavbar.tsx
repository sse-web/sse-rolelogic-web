"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ExternalLink,
  Globe,
  LayoutDashboard,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Orbit,
  Plus,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import { useThemeMode } from "@/components/ThemeProvider";
import type { RoleLogicUser } from "@/lib/auth";

interface EcosystemApp {
  clientId: string;
  name: string;
  href: string;
  badge: string;
  accent: string;
  icon: string | null;
}

export function TopNavbar() {
  const pathname = usePathname();
  const { mode, toggleMode } = useThemeMode();

  const [user, setUser] = useState<RoleLogicUser | null>(null);
  const [accountsUrl, setAccountsUrl] = useState("https://sse-account.vercel.app");
  const [botInviteUrl, setBotInviteUrl] = useState("");
  const [loadingAuth, setLoadingAuth] = useState(true);

  const [ecoApps, setEcoApps] = useState<EcosystemApp[]>([]);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const mobileRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/me", { cache: "no-store", credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          setUser(d.authenticated ? d.user : null);
          if (d.accountsUrl) setAccountsUrl(d.accountsUrl);
          if (d.botInviteUrl) setBotInviteUrl(d.botInviteUrl);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingAuth(false));

    fetch("/api/ecosystem-apps", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.apps)) setEcoApps(d.apps);
      })
      .catch(() => {});
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setLauncherOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onDocClick(e: MouseEvent | TouchEvent) {
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
      if (launcherRef.current && !launcherRef.current.contains(e.target as Node)) {
        setLauncherOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLauncherOpen(false);
        setUserMenuOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("touchstart", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("touchstart", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  async function handleLogout() {
    setUserMenuOpen(false);
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" }).catch(
      () => {}
    );
    setUser(null);
    window.location.assign("/");
  }

  return (
    <header className="rl-header sticky top-0 z-40 border-b backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/30 sm:h-9 sm:w-9">
            <Orbit className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="rl-text-primary whitespace-nowrap text-[13px] font-black tracking-tight sm:text-sm">
                SSE ROLELOGIC
              </span>
              <span className="rl-accent-indigo hidden rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider sm:inline-block">
                Role Orbit
              </span>
            </div>
            <div className="rl-text-muted hidden truncate text-[10px] sm:block">
              Discord Role Automation Studio
            </div>
          </div>
        </Link>

        {/* Center Quick Links */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              pathname === "/" ? "rl-nav-link-active" : "rl-nav-link"
            }`}
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              pathname.startsWith("/dashboard") ? "rl-nav-link-active" : "rl-nav-link"
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Dashboard
          </Link>
          {botInviteUrl && (
            <a
              href={botInviteUrl}
              target="_blank"
              rel="noreferrer"
              className="rl-nav-link inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold transition"
            >
              <Plus className="h-3.5 w-3.5 text-emerald-500" />
              Invite Bot
            </a>
          )}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Mobile navigation (the center links are hidden below md) */}
          <div ref={mobileRef} className="relative md:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen((v) => !v);
                setLauncherOpen(false);
                setUserMenuOpen(false);
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="rl-nav-btn rl-tap flex items-center justify-center rounded-xl border p-1.5 transition sm:p-2"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            {mobileOpen && (
              <nav className="rl-dropdown fixed inset-x-3 top-[4rem] z-50 space-y-1 rounded-2xl border p-2 shadow-2xl">
                <Link
                  href="/"
                  className={`flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                    pathname === "/" ? "rl-nav-link-active" : "rl-nav-link"
                  }`}
                >
                  <Orbit className="h-4 w-4 text-indigo-500" />
                  Home
                </Link>
                <Link
                  href="/dashboard"
                  className={`flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                    pathname.startsWith("/dashboard") ? "rl-nav-link-active" : "rl-nav-link"
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4 text-indigo-500" />
                  Dashboard
                </Link>
                {botInviteUrl && (
                  <a
                    href={botInviteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rl-nav-link flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition"
                  >
                    <Plus className="h-4 w-4 text-emerald-500" />
                    Invite Bot
                  </a>
                )}
              </nav>
            )}
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleMode}
            aria-label="Toggle theme"
            className="rl-nav-btn rl-tap flex items-center justify-center rounded-xl border p-1.5 transition sm:p-2"
          >
            {mode === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" />
            )}
          </button>

          {/* SSE Ecosystem 9-Dot App Launcher */}
          <div ref={launcherRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setLauncherOpen((v) => !v);
                setUserMenuOpen(false);
                setMobileOpen(false);
              }}
              aria-label="SSE Ecosystem Apps"
              className={`rl-tap flex items-center justify-center rounded-xl border p-1.5 transition sm:p-2 ${
                launcherOpen
                  ? "rl-accent-indigo border-indigo-500 bg-indigo-500/20"
                  : "rl-nav-btn"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>

            {launcherOpen && (
              <div className="rl-dropdown fixed inset-x-3 top-[4rem] z-50 max-h-[75dvh] overflow-y-auto rounded-2xl border p-3 shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-72">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="rl-text-muted text-[10px] font-bold uppercase tracking-wider">
                    SSE Ecosystem
                  </span>
                  <span className="rl-accent-emerald rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold">
                    SSO Connected
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={accountsUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setLauncherOpen(false)}
                    className="rl-inset flex flex-col gap-1.5 rounded-xl p-2.5 transition hover:border-indigo-500/60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500">
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                      <ExternalLink className="rl-text-muted h-3 w-3" />
                    </div>
                    <div className="rl-text-primary truncate text-xs font-bold">
                      SSE Accounts
                    </div>
                    <div className="rl-text-muted truncate text-[10px]">
                      Central SSO
                    </div>
                  </a>

                  {ecoApps.map((app) => (
                    <a
                      key={app.clientId}
                      href={app.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setLauncherOpen(false)}
                      className="rl-inset flex flex-col gap-1.5 rounded-xl p-2.5 transition hover:border-indigo-500/60"
                    >
                      <div className="flex items-center justify-between">
                        {app.icon ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={app.icon}
                            alt={app.name}
                            className="h-7 w-7 rounded-lg object-cover"
                          />
                        ) : (
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: `${app.accent || "#6366f1"}22`,
                              color: app.accent || "#6366f1",
                            }}
                          >
                            <Globe className="h-3.5 w-3.5" />
                          </span>
                        )}
                        <ExternalLink className="rl-text-muted h-3 w-3" />
                      </div>
                      <div className="rl-text-primary truncate text-xs font-bold">
                        {app.name}
                      </div>
                      <div className="rl-text-muted truncate text-[10px]">
                        {app.badge}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Pill / Sign In */}
          {loadingAuth ? (
            <div className="rl-inset h-9 w-16 animate-pulse rounded-xl sm:w-24" />
          ) : user ? (
            <div ref={userMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen((v) => !v);
                  setLauncherOpen(false);
                  setMobileOpen(false);
                }}
                className="rl-nav-btn rl-text-primary flex items-center gap-1.5 rounded-xl border py-1 pl-1 pr-1.5 text-xs font-semibold transition sm:gap-2 sm:py-1.5 sm:pl-1.5 sm:pr-2.5"
              >
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-6 w-6 rounded-lg object-cover"
                  />
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 text-[10px] font-black text-white">
                    {user.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
                <span className="hidden max-w-[110px] truncate sm:inline">
                  {user.name}
                </span>
                <ChevronDown className="rl-text-muted h-3.5 w-3.5" />
              </button>

              {userMenuOpen && (
                <div className="rl-dropdown fixed inset-x-3 top-[4rem] z-50 rounded-2xl border p-2 shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-56">
                  <div className="rl-divider border-b px-3 py-2">
                    <div className="rl-text-primary truncate text-xs font-bold">
                      {user.name}
                    </div>
                    <div className="rl-text-muted truncate text-[10px]">
                      {user.email}
                    </div>
                  </div>
                  <div className="mt-1 space-y-1">
                    <Link
                      href="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="rl-nav-link flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition"
                    >
                      <LayoutDashboard className="h-3.5 w-3.5 text-indigo-500" />
                      My Discord Servers
                    </Link>
                    <a
                      href={`${accountsUrl}/account`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setUserMenuOpen(false)}
                      className="rl-nav-link flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      SSE Accounts Profile
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleLogout()}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <a
              href="/api/auth/login?next=/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-2.5 py-2 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 sm:px-4 sm:py-2.5"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
