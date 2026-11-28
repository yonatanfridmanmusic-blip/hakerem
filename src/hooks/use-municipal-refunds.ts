// 2.10.0: מעקב צפי החזרים מהעירייה - בקשות החזר שהוגשו, ממתינות או התקבלו.
// "התקבל" יוצר רשומת הכנסה (מקור עירייה) ומקשר אליה את הבקשה.
import { getActiveYearId } from "@/lib/active-year";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface MunicipalRefund {
  id: string;
  description: string;
  amount: number;
  submitted_date: string;
  status: "pending" | "received";
  received_at: string | null;
  income_id: string | null;
  notes: string | null;
}

export interface NewMunicipalRefund {
  description: string;
  amount: number;
  submitted_date: string;
  notes?: string | null;
}

export function useMunicipalRefunds() {
  return useQuery<MunicipalRefund[]>({
    queryKey: ["municipal-refunds"],
    queryFn: async () => {
      const yearId = await getActiveYearId();
      if (!yearId) return [];
      const { data, error } = await supabase
        .from("municipal_refunds")
        .select("id, description, amount, submitted_date, status, received_at, income_id, notes")
        .eq("school_year_id", yearId)
        .order("submitted_date", { ascending: false });
      if (error) throw error;
      return (data ?? []).map((r) => ({ ...r, amount: Number(r.amount) })) as MunicipalRefund[];
    },
  });
}

/** סך הצפי שעוד ממתין מהעירייה (לשורת הדשבורד). */
export function usePendingMunicipalTotal() {
  const { data } = useMunicipalRefunds();
  return (data ?? []).filter((r) => r.status === "pending").reduce((s, r) => s + r.amount, 0);
}

export function useAddMunicipalRefund() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (r: NewMunicipalRefund) => {
      const yearId = await getActiveYearId();
      if (!yearId) throw new Error("אין שנת לימודים פעילה");
      const { error } = await supabase.from("municipal_refunds").insert({
        school_year_id: yearId,
        description: r.description,
        amount: r.amount,
        submitted_date: r.submitted_date,
        notes: r.notes ?? null,
      });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["municipal-refunds"] }),
  });
}

/** סימון "התקבל": יוצר הכנסה (מקור עירייה, חשבון בית ספר) ומקשר אותה לבקשה. */
export function useMarkMunicipalRefundReceived() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (r: MunicipalRefund) => {
      const yearId = await getActiveYearId();
      if (!yearId) throw new Error("אין שנת לימודים פעילה");
      const today = new Date().toISOString().slice(0, 10);
      const { data: inc, error: incErr } = await supabase
        .from("income")
        .insert({
          school_year_id: yearId,
          income_date: today,
          amount: r.amount,
          source: "iriyah",
          bank_account: "school",
          description: `החזר מהעירייה - ${r.description}`,
        })
        .select("id")
        .single();
      if (incErr) throw incErr;
      const { error: updErr } = await supabase
        .from("municipal_refunds")
        .update({ status: "received", received_at: today, income_id: inc.id, updated_at: new Date().toISOString() })
        .eq("id", r.id);
      if (updErr) throw updErr;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["municipal-refunds"] });
      qc.invalidateQueries({ queryKey: ["income"] });
      qc.invalidateQueries({ queryKey: ["dashboard-summary"] });
    },
  });
}

export function useDeleteMunicipalRefund() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("municipal_refunds").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["municipal-refunds"] }),
  });
}
