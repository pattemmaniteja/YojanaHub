import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck, ExternalLink } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { saveScheme, isSchemeBookmarked, removeScheme } from "@/lib/saved-schemes";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import type { Scheme } from "@/lib/schemes-data";
import { supabase } from "@/integrations/supabase/client";

const DOMAIN_COLORS: Record<string, string> = {
  Education: "bg-domain-education/10 text-domain-education",
  Agriculture: "bg-domain-agriculture/10 text-domain-agriculture",
  Women: "bg-domain-women/10 text-domain-women",
  Health: "bg-domain-health/10 text-domain-health",
  Employment: "bg-domain-employment/10 text-domain-employment",
  "Senior Citizen": "bg-domain-senior/10 text-domain-senior",
};

// Support both local Scheme type and DB scheme shape
interface SchemeCardProps {
  scheme: Scheme | {
    id: string;
    name: string;
    description: string;
    benefits: string;
    application_process: string;
    domain: string;
    eligibility: string;
    [key: string]: any;
  };
  showSave?: boolean;
  /** For DB schemes, pass the scheme UUID for bookmarking */
  dbSchemeId?: string;
}

function getSchemeName(scheme: SchemeCardProps["scheme"]): string {
  return "scheme_name" in scheme ? (scheme as Scheme).scheme_name : (scheme as any).name;
}

function getBenefits(scheme: SchemeCardProps["scheme"]): string {
  return scheme.benefits;
}

function getDomain(scheme: SchemeCardProps["scheme"]): string {
  return scheme.domain;
}

export default function SchemeCard({ scheme, showSave = true, dbSchemeId }: SchemeCardProps) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [resolvedDbId, setResolvedDbId] = useState<string | null>(dbSchemeId || null);

  // If no dbSchemeId provided, try to look up by scheme name
  useEffect(() => {
    if (!dbSchemeId && showSave) {
      const name = getSchemeName(scheme);
      supabase
        .from("schemes")
        .select("id")
        .eq("name", name)
        .maybeSingle()
        .then(({ data }) => {
          if (data) setResolvedDbId(data.id);
        });
    }
  }, [dbSchemeId, scheme, showSave]);

  const bookmarkId = resolvedDbId || dbSchemeId || scheme.id;

  useEffect(() => {
    if (user && resolvedDbId) {
      isSchemeBookmarked(user.id, bookmarkId).then(setSaved);
    }
  }, [user, bookmarkId, resolvedDbId]);

  const handleToggleSave = async () => {
    if (!user) {
      toast.error("Please login to save schemes");
      return;
    }
    if (!resolvedDbId) {
      toast.info("This scheme is not available in the database yet");
      return;
    }
    if (saved) {
      await removeScheme(user.id, bookmarkId);
      setSaved(false);
      toast.info("Scheme removed from saved list");
    } else {
      const ok = await saveScheme(user.id, bookmarkId);
      if (ok) {
        setSaved(true);
        toast.success("Scheme saved!");
      } else {
        toast.info("Already saved");
      }
    }
  };

  const name = getSchemeName(scheme);
  const domain = getDomain(scheme);
  const benefits = getBenefits(scheme);

  // Get documents and steps for local Scheme type
  const documents = "documents" in scheme ? (scheme as Scheme).documents : null;
  const steps = "steps" in scheme ? (scheme as Scheme).steps : null;
  const officialLink = "official_link" in scheme ? (scheme as Scheme).official_link : null;
  const applicationProcess = "application_process" in scheme ? (scheme as any).application_process : null;

  return (
    <div className="scheme-card animate-fade-in-up">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <span className={`domain-badge mb-2 ${DOMAIN_COLORS[domain] || "bg-muted text-muted-foreground"}`}>
            {domain}
          </span>
          <h3 className="font-heading text-lg font-bold mt-2 text-foreground">{name}</h3>
        </div>
        {showSave && resolvedDbId && (
          <Button variant="ghost" size="icon" onClick={handleToggleSave} className="shrink-0">
            {saved ? <BookmarkCheck className="w-5 h-5 text-secondary" /> : <Bookmark className="w-5 h-5" />}
          </Button>
        )}
      </div>

      <div className="space-y-3 text-sm">
        <div>
          <p className="font-semibold text-muted-foreground mb-1">Benefits</p>
          <p className="text-foreground">{benefits}</p>
        </div>

        {documents && (
          <div>
            <p className="font-semibold text-muted-foreground mb-1">Required Documents</p>
            <ul className="list-disc list-inside space-y-0.5 text-foreground">
              {documents.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        )}

        {steps && (
          <div>
            <p className="font-semibold text-muted-foreground mb-1">Application Steps</p>
            <ol className="list-decimal list-inside space-y-0.5 text-foreground">
              {steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>
        )}

        {!steps && applicationProcess && (
          <div>
            <p className="font-semibold text-muted-foreground mb-1">How to Apply</p>
            <p className="text-foreground">{applicationProcess}</p>
          </div>
        )}

        {officialLink && (
          <a
            href={officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline mt-2"
          >
            Official Website <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
