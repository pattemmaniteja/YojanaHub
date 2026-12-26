import { supabase } from "@/integrations/supabase/client";

export interface SavedSchemeRow {
  id: string;
  user_id: string;
  scheme_id: string;
  saved_at: string;
  scheme: {
    id: string;
    name: string;
    description: string;
    category: string;
    eligibility: string;
    benefits: string;
    application_process: string;
    state: string;
    income_limit: number | null;
    min_age: number | null;
    max_age: number | null;
    gender: string | null;
    requires_land: boolean | null;
    domain: string;
  };
}

export async function getSavedSchemes(userId: string): Promise<SavedSchemeRow[]> {
  const { data, error } = await supabase
    .from("saved_schemes")
    .select("*, scheme:schemes(*)")
    .eq("user_id", userId)
    .order("saved_at", { ascending: false });

  if (error) {
    console.error("Error fetching saved schemes:", error);
    return [];
  }
  return (data || []) as unknown as SavedSchemeRow[];
}

export async function saveScheme(userId: string, schemeId: string): Promise<boolean> {
  const { error } = await supabase
    .from("saved_schemes")
    .insert({ user_id: userId, scheme_id: schemeId });

  if (error) {
    console.error("Error saving scheme:", error);
    return false;
  }
  return true;
}

export async function removeScheme(userId: string, schemeId: string): Promise<void> {
  const { error } = await supabase
    .from("saved_schemes")
    .delete()
    .eq("user_id", userId)
    .eq("scheme_id", schemeId);

  if (error) console.error("Error removing scheme:", error);
}

export async function isSchemeBookmarked(userId: string, schemeId: string): Promise<boolean> {
  const { data } = await supabase
    .from("saved_schemes")
    .select("id")
    .eq("user_id", userId)
    .eq("scheme_id", schemeId)
    .maybeSingle();

  return !!data;
}
