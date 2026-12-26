import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { useI18n } from "@/lib/i18n";
import { getSavedSchemes, removeScheme, type SavedSchemeRow } from "@/lib/saved-schemes";
import Navbar from "@/components/Navbar";
import SchemeCard from "@/components/SchemeCard";
import { Bookmark } from "lucide-react";

export default function SavedSchemesPage() {
  const { user, isLoading } = useAuth();
  const { t } = useI18n();
  const [saved, setSaved] = useState<SavedSchemeRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getSavedSchemes(user.id).then(data => {
        setSaved(data);
        setLoading(false);
      });
    }
  }, [user]);

  if (isLoading) return null;
  if (!user) return <Navigate to="/login" replace />;

  const handleRemove = async (schemeId: string) => {
    await removeScheme(user.id, schemeId);
    const updated = await getSavedSchemes(user.id);
    setSaved(updated);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center">
            <Bookmark className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold">{t.savedSchemesTitle}</h1>
            <p className="text-sm text-muted-foreground">{t.schemeSaved(saved.length)}</p>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-muted-foreground">Loading...</div>
        ) : saved.length === 0 ? (
          <div className="scheme-card text-center py-12">
            <Bookmark className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-heading text-lg font-semibold mb-2">{t.noSavedSchemes}</h3>
            <p className="text-sm text-muted-foreground">{t.noSavedDesc}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {saved.map(s => (
              <SchemeCard key={s.id} scheme={s.scheme} dbSchemeId={s.scheme_id} showSave={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
