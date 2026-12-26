import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useI18n, LANGUAGES } from "@/lib/i18n";
import { ArrowRight, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function LandingPage() {
  const { user } = useAuth();
  const { t, lang, setLang } = useI18n();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 relative">
      {/* Language switcher in top-right */}
      <div className="absolute top-4 right-4">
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
      </div>

      <div className="w-14 h-14 rounded-2xl hero-gradient flex items-center justify-center mb-6">
        <span className="text-primary-foreground text-2xl font-bold">YH</span>
      </div>
      <h1 className="font-heading text-5xl md:text-6xl font-extrabold text-foreground mb-4 text-center">
        {t.appName}
      </h1>
      <p className="text-muted-foreground text-lg md:text-xl mb-10 text-center max-w-md">
        {t.appTagline}
      </p>
      <Link to={user ? "/chat" : "/signup"}>
        <Button size="lg" className="gap-2 font-semibold text-base rounded-xl px-10 py-6 text-lg">
          {user ? t.startChatting : t.createAccount} <ArrowRight className="w-5 h-5" />
        </Button>
      </Link>
      {!user && (
        <p className="mt-6 text-sm text-muted-foreground">
          {t.alreadyHaveAccount}{" "}
          <Link to="/login" className="text-primary font-medium hover:underline">
            {t.login}
          </Link>
        </p>
      )}
    </div>
  );
}
