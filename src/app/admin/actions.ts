"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getAdminUser } from "@/lib/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { InquiryStatus } from "@/lib/supabase/database.types";

const statusSchema = z.enum(["new", "contacted", "closed"]);
const uuidSchema = z.string().uuid();
const prioritySchema = z.enum(["low", "medium", "high"]);

export async function signOutAdmin() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateInquiryStatus(
  id: string,
  status: string,
): Promise<{ ok: boolean; error?: string }> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };

  const idParsed = uuidSchema.safeParse(id);
  const statusParsed = statusSchema.safeParse(status);
  if (!idParsed.success || !statusParsed.success) {
    return { ok: false, error: "Invalid input" };
  }

  const supabase = await createSupabaseServerClient();
  const now = new Date().toISOString();
  const actor = user.email ?? user.id;
  const { error } = await supabase
    .from("inquiries")
    .update({ status: statusParsed.data, updated_at: now })
    .eq("id", idParsed.data);

  if (error) {
    console.error("[admin] update inquiry:", error.message);
    return { ok: false, error: "Update failed" };
  }

  await supabase.from("inquiry_activity_log").insert({
    inquiry_id: idParsed.data,
    actor,
    action_type: `status:${statusParsed.data}`,
    note: `Status updated to ${statusParsed.data}`,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/inquiries");
  return { ok: true };
}

export async function updateQuoteRequestStatus(
  id: string,
  status: string,
): Promise<{ ok: boolean; error?: string }> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };

  const idParsed = uuidSchema.safeParse(id);
  const statusParsed = statusSchema.safeParse(status);
  if (!idParsed.success || !statusParsed.success) {
    return { ok: false, error: "Invalid input" };
  }

  const supabase = await createSupabaseServerClient();
  const now = new Date().toISOString();
  const actor = user.email ?? user.id;
  const { error } = await supabase
    .from("quote_requests")
    .update({ status: statusParsed.data, updated_at: now })
    .eq("id", idParsed.data);

  if (error) {
    console.error("[admin] update quote:", error.message);
    return { ok: false, error: "Update failed" };
  }

  await supabase.from("quote_request_activity_log").insert({
    quote_request_id: idParsed.data,
    actor,
    action_type: `status:${statusParsed.data}`,
    note: `Status updated to ${statusParsed.data}`,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/quote-requests");
  return { ok: true };
}

export async function updateInquiryWorkflowFields(
  id: string,
  priority: string,
  assignedTo: string,
): Promise<{ ok: boolean; error?: string }> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };
  const idParsed = uuidSchema.safeParse(id);
  const priorityParsed = prioritySchema.safeParse(priority);
  if (!idParsed.success || !priorityParsed.success) {
    return { ok: false, error: "Invalid input" };
  }

  const supabase = await createSupabaseServerClient();
  const actor = user.email ?? user.id;
  const assignee = assignedTo.trim();
  const { error } = await supabase
    .from("inquiries")
    .update({
      priority: priorityParsed.data,
      assigned_to: assignee || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", idParsed.data);
  if (error) return { ok: false, error: "Update failed" };

  await supabase.from("inquiry_activity_log").insert({
    inquiry_id: idParsed.data,
    actor,
    action_type: "workflow:update",
    note: `Priority=${priorityParsed.data}; Assigned=${assignee || "unassigned"}`,
  });
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
  return { ok: true };
}

export async function updateQuoteWorkflowFields(
  id: string,
  priority: string,
  assignedTo: string,
): Promise<{ ok: boolean; error?: string }> {
  const user = await getAdminUser();
  if (!user) return { ok: false, error: "Unauthorized" };
  const idParsed = uuidSchema.safeParse(id);
  const priorityParsed = prioritySchema.safeParse(priority);
  if (!idParsed.success || !priorityParsed.success) {
    return { ok: false, error: "Invalid input" };
  }

  const supabase = await createSupabaseServerClient();
  const actor = user.email ?? user.id;
  const assignee = assignedTo.trim();
  const { error } = await supabase
    .from("quote_requests")
    .update({
      priority: priorityParsed.data,
      assigned_to: assignee || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", idParsed.data);
  if (error) return { ok: false, error: "Update failed" };

  await supabase.from("quote_request_activity_log").insert({
    quote_request_id: idParsed.data,
    actor,
    action_type: "workflow:update",
    note: `Priority=${priorityParsed.data}; Assigned=${assignee || "unassigned"}`,
  });
  revalidatePath("/admin/quote-requests");
  revalidatePath("/admin");
  return { ok: true };
}
