import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  CheckSquare,
  BookOpen,
  BookMarked,
  BarChart2,
  Heart,
  LogOut,
  Menu,
  X,
  UserCircle,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/competencies", label: "Competencies", icon: CheckSquare },
  { href: "/scenarios", label: "Scenarios", icon: Stethoscope },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/glossary", label: "Glossary", icon: BookMarked },
  { href: "/progress", label: "Progress", icon: BarChart2 },
  { href: "/profile", label: "Profile", icon: UserCircle },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = user?.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) ?? "?";

  return (
    <div className="min-h-screen flex bg-[hsl(210,20%,98%)]">
      {/* Sidebar — desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-[hsl(213,45%,18%)] text-white fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="bg-[hsl(211,100%,40%)] rounded-lg p-1.5">
              <Heart className="w-5 h-5 text-white" fill="currentColor" />
            </div>
            <div>
              <div className="font-bold text-sm leading-tight">Northumbria</div>
              <div className="text-blue-300 text-xs">Clinical Hub</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-0.5" data-testid="sidebar-nav">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = location === href;
            return (
              <Link key={href} href={href}>
                <div
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all ${
                    active
                      ? "bg-[hsl(211,100%,40%)] text-white"
                      : "text-blue-200 hover:bg-white/8 hover:text-white"
                  }`}
                  data-testid={`nav-link-${label.toLowerCase()}`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User + logout */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-[hsl(211,100%,40%)] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-white truncate">{user?.name}</div>
              <div className="text-xs text-blue-300 truncate">{user?.email}</div>
            </div>
          </div>
          {user?.programme && (
            <div className="text-xs text-blue-300 mb-3 truncate px-1">{user.programme}</div>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-blue-300 hover:text-white hover:bg-white/10 gap-2"
            onClick={logout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </Button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-[hsl(211,100%,40%)] text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5" fill="currentColor" />
          <span className="font-bold text-sm">Clinical Hub</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1.5 rounded-lg hover:bg-white/10"
          data-testid="button-mobile-menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-black/40" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute top-0 left-0 bottom-0 w-64 bg-[hsl(213,45%,18%)] text-white flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-14" />
            <nav className="flex-1 py-4 px-3 space-y-0.5">
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const active = location === href;
                return (
                  <Link key={href} href={href}>
                    <div
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all ${
                        active
                          ? "bg-[hsl(211,100%,40%)] text-white"
                          : "text-blue-200 hover:bg-white/8 hover:text-white"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      {label}
                    </div>
                  </Link>
                );
              })}
            </nav>
            <div className="p-4 border-t border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[hsl(211,100%,40%)] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {initials}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">{user?.name}</div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-blue-300 hover:text-white hover:bg-white/10 gap-2"
                onClick={() => { logout(); setMobileOpen(false); }}
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 md:ml-64 pt-14 md:pt-0">
        <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
