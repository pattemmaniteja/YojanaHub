import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) { toast.error(t.passwordTooShort); return; }
    setLoading(true);
    const result = await signup(name, email, password);
    setLoading(false);
    if (result.ok) {
      toast.success(t.accountCreated);
      navigate("/chat");
    } else {
      toast.error(result.error || t.emailRegistered);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-16 flex justify-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl font-bold mb-2">{t.createAccountTitle}</h1>
            <p className="text-muted-foreground">{t.signupSubtitle}</p>
          </div>
          <form onSubmit={handleSubmit} className="scheme-card space-y-4">
            <div>
              <Label htmlFor="name">{t.fullName}</Label>
              <Input id="name" value={name} onChange={e => setName(e.target.value)} required placeholder={t.yourName} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="email">{t.email}</Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="password">{t.password}</Label>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder={t.minPassword} className="mt-1" />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? t.creating : t.signUp}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              {t.alreadyHaveAccount} <Link to="/login" className="text-primary font-medium hover:underline">{t.login}</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
