import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { useI18n, LANGUAGES } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { MessageSquare, Bookmark, LogOut, Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
    setMobileOpen(false);
  };

  const navLinks = user
    ? [
        { to: "/chat", label: t.chat, icon: MessageSquare },
        { to: "/saved", label: t.savedSchemes, icon: Bookmark },
      ]
    : [];

  return (
    <nav className="glass-nav sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2 font-heading text-xl font-bold text-primary">
          <div className="w-8 h-8 rounded-lg hero-gradient flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">YH</span>
          </div>
          YojanaHub
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to}>
              <Button variant={location.pathname === l.to ? "default" : "ghost"} size="sm" className="gap-2">
                <l.icon className="w-4 h-4" />
                {l.label}
              </Button>
            </Link>
          ))}

          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <Globe className="w-4 h-4" />
                {LANGUAGES.find(l => l.code === lang)?.nativeLabel}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {LANGUAGES.map(l => (
                <DropdownMenuItem
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={lang === l.code ? "bg-accent" : ""}
                >
                  {l.nativeLabel} ({l.label})
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <div className="flex items-center gap-3 ml-2">
              <span className="text-sm text-muted-foreground">{t.hi}, {user.name}</span>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                <LogOut className="w-4 h-4" /> {t.logout}
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login"><Button variant="ghost" size="sm">{t.login}</Button></Link>
              <Link to="/signup"><Button size="sm">{t.signUp}</Button></Link>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-card px-4 py-3 space-y-2 animate-fade-in-up">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)}>
              <Button variant={location.pathname === l.to ? "default" : "ghost"} className="w-full justify-start gap-2">
                <l.icon className="w-4 h-4" /> {l.label}
              </Button>
            </Link>
          ))}

          {/* Mobile Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Globe className="w-4 h-4" />
                {LANGUAGES.find(l => l.code === lang)?.nativeLabel}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {LANGUAGES.map(l => (
                <DropdownMenuItem
                  key={l.code}
                  onClick={() => { setLang(l.code); setMobileOpen(false); }}
                  className={lang === l.code ? "bg-accent" : ""}
                >
                  {l.nativeLabel} ({l.label})
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <Button variant="ghost" className="w-full justify-start gap-2" onClick={handleLogout}>
              <LogOut className="w-4 h-4" /> {t.logout}
            </Button>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                <Button variant="ghost" className="w-full">{t.login}</Button>
              </Link>
              <Link to="/signup" onClick={() => setMobileOpen(false)}>
                <Button className="w-full">{t.signUp}</Button>
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
