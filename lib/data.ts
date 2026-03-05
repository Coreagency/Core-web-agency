import { createClient } from "@/lib/supabase/server";
import type { CaseStudy, Lead, LeadStatus, Profile, Service, Testimonial } from "@/lib/supabase/types";

function sanitizeIlikeSearch(value: string, maxLength = 100): string {
  const trimmed = value.trim().slice(0, maxLength);
  return trimmed.replace(/\\/g, "\\\\").replace(/%/g, "\\%").replace(/_/g, "\\_");
}

function startOfToday(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function startOfThisWeek(): string {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function startOfThisMonth(): string {
  const d = new Date();
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export async function getServices() {
  const supabase = await createClient();
  const { data } = await supabase.from("services").select("*").order("created_at", { ascending: false });
  return (data ?? []) as Service[];
}

export async function getTestimonials() {
  const supabase = await createClient();
  const { data } = await supabase.from("testimonials").select("*").order("created_at", { ascending: false });
  return (data ?? []) as Testimonial[];
}

export async function getCaseStudies({ publishedOnly = true }: { publishedOnly?: boolean } = {}) {
  const supabase = await createClient();
  let query = supabase.from("case_studies").select("*").order("created_at", { ascending: false });
  if (publishedOnly) query = query.eq("published", true);
  const { data } = await query;
  return (data ?? []) as CaseStudy[];
}

export async function getCaseStudyBySlug(slug: string, { publishedOnly = true }: { publishedOnly?: boolean } = {}) {
  const supabase = await createClient();
  let query = supabase.from("case_studies").select("*").eq("slug", slug);
  if (publishedOnly) query = query.eq("published", true);
  const { data } = await query.single();
  return (data as CaseStudy | null) ?? null;
}

export async function getLeads({
  search = "",
  status,
  ownerId,
  fromDate,
  toDate,
  view,
  page = 1,
  pageSize = 10
}: {
  search?: string;
  status?: LeadStatus;
  ownerId?: string;
  fromDate?: string;
  toDate?: string;
  view?: "all" | "hot" | "unassigned" | "due" | "won";
  page?: number;
  pageSize?: number;
}) {
  const supabase = await createClient();
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase.from("leads").select("*", { count: "exact" }).order("created_at", { ascending: false }).range(from, to);

  if (status) {
    query = query.eq("status", status);
  }

  if (ownerId) {
    query = query.eq("owner_id", ownerId);
  }

  if (fromDate) {
    query = query.gte("created_at", new Date(fromDate).toISOString());
  }

  if (toDate) {
    const end = new Date(toDate);
    end.setHours(23, 59, 59, 999);
    query = query.lte("created_at", end.toISOString());
  }

  if (view === "hot") {
    query = query.gte("priority", 4);
  }
  if (view === "unassigned") {
    query = query.is("owner_id", null);
  }
  if (view === "due") {
    query = query.not("follow_up_at", "is", null).lte("follow_up_at", new Date().toISOString());
  }
  if (view === "won") {
    query = query.eq("status", "won");
  }

  if (search) {
    const safe = sanitizeIlikeSearch(search, 100);
    if (safe) {
      query = query.or(`name.ilike.%${safe}%,email.ilike.%${safe}%,company.ilike.%${safe}%`);
    }
  }

  const { data, count } = await query;
  return {
    items: (data ?? []) as Lead[],
    count: count ?? 0
  };
}

export async function getLeadsSummary() {
  const supabase = await createClient();
  const todayStart = startOfToday();
  const [totalRes, todayRes] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }),
    supabase.from("leads").select("id", { count: "exact", head: true }).gte("created_at", todayStart)
  ]);
  return {
    total: totalRes.count ?? 0,
    today: todayRes.count ?? 0
  };
}

export async function getLeadPipeline() {
  const supabase = await createClient();
  const { data } = await supabase.from("leads").select("*").order("priority", { ascending: false }).order("created_at", { ascending: false });

  const statuses: LeadStatus[] = ["new", "contacted", "proposal", "won", "lost"];
  const grouped = statuses.reduce(
    (acc, status) => {
      acc[status] = ((data ?? []) as Lead[]).filter((lead) => lead.status === status);
      return acc;
    },
    {} as Record<LeadStatus, Lead[]>
  );

  return grouped;
}

export async function getDueFollowUps() {
  const supabase = await createClient();
  const now = new Date().toISOString();
  const { data } = await supabase
    .from("leads")
    .select("*")
    .not("follow_up_at", "is", null)
    .lte("follow_up_at", now)
    .order("follow_up_at", { ascending: true });

  return (data ?? []) as Lead[];
}

export async function getUserPreference(userId: string, key: string): Promise<unknown | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("user_preferences")
    .select("value")
    .eq("user_id", userId)
    .eq("key", key)
    .single();
  return (data?.value as unknown) ?? null;
}

export type TeamMemberFilter = "all" | "active" | "inactive";

export async function getTeamMembers(filter: TeamMemberFilter = "all") {
  const supabase = await createClient();
  let query = supabase.from("profiles").select("*").order("created_at", { ascending: false });
  if (filter === "active") query = query.eq("is_active", true);
  if (filter === "inactive") query = query.eq("is_active", false);
  const { data } = await query;
  return (data ?? []) as Profile[];
}

export async function getAnalyticsSummary() {
  const supabase = await createClient();
  const since = new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString();

  const [views, conversions, bookClicks, followUps, byLocale, rawEvents] = await Promise.all([
    supabase.from("analytics_events").select("id", { count: "exact", head: true }).eq("event_name", "page_view").gte("created_at", since),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact", head: true })
      .in("event_name", ["lead_submitted", "contact_form_completed"])
      .gte("created_at", since),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact", head: true })
      .in("event_name", ["navbar_book_call_click"])
      .gte("created_at", since),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact", head: true })
      .eq("event_name", "follow_up_sent")
      .gte("created_at", since),
    supabase.from("analytics_events").select("locale").eq("event_name", "page_view").gte("created_at", since)
      ,
    supabase.from("analytics_events").select("event_name, created_at").gte("created_at", since)
  ]);

  const localeCount = (byLocale.data ?? []).reduce(
    (acc, item) => {
      const key = item.locale || "unknown";
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const trendMap = new Map<string, { views: number; conversions: number }>();
  for (let i = 29; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    trendMap.set(key, { views: 0, conversions: 0 });
  }

  (rawEvents.data ?? []).forEach((event) => {
    const day = event.created_at.slice(0, 10);
    const current = trendMap.get(day);
    if (!current) return;
    if (event.event_name === "page_view") current.views += 1;
    if (event.event_name === "lead_submitted" || event.event_name === "contact_form_completed") current.conversions += 1;
  });

  return {
    pageViews: views.count ?? 0,
    conversions: conversions.count ?? 0,
    bookClicks: bookClicks.count ?? 0,
    followUpsSent: followUps.count ?? 0,
    conversionRate: (views.count ?? 0) > 0 ? (((conversions.count ?? 0) / (views.count ?? 1)) * 100).toFixed(1) : "0.0",
    localeViews: localeCount
      ,
    trend: Array.from(trendMap.entries()).map(([date, stats]) => ({ date, ...stats }))
  };
}

export async function getVisitorsSummary() {
  const supabase = await createClient();
  const [todayStart, weekStart, monthStart] = [startOfToday(), startOfThisWeek(), startOfThisMonth()];

  const [today, thisWeek, thisMonth] = await Promise.all([
    supabase.from("analytics_events").select("id", { count: "exact", head: true }).eq("event_name", "page_view").gte("created_at", todayStart),
    supabase.from("analytics_events").select("id", { count: "exact", head: true }).eq("event_name", "page_view").gte("created_at", weekStart),
    supabase.from("analytics_events").select("id", { count: "exact", head: true }).eq("event_name", "page_view").gte("created_at", monthStart)
  ]);

  return {
    today: today.count ?? 0,
    thisWeek: thisWeek.count ?? 0,
    thisMonth: thisMonth.count ?? 0
  };
}

export type TopPageRow = { path: string; views: number };

export async function getTopPages(limit = 10, sinceDays = 30): Promise<TopPageRow[]> {
  const supabase = await createClient();
  const since = new Date(Date.now() - sinceDays * 24 * 60 * 60 * 1000).toISOString();
  const { data } = await supabase
    .from("analytics_events")
    .select("path")
    .eq("event_name", "page_view")
    .gte("created_at", since);

  const pathCounts = new Map<string, number>();
  (data ?? []).forEach((row) => {
    const path = row.path || "/";
    pathCounts.set(path, (pathCounts.get(path) ?? 0) + 1);
  });

  return Array.from(pathCounts.entries())
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, limit);
}

export type LeadSourceRow = { source: string; count: number };

const LEAD_SOURCE_EVENTS: { event: string; label: string }[] = [
  { event: "contact_form_completed", label: "Contact form" },
  { event: "lead_submitted", label: "Lead submitted" },
  { event: "navbar_book_call_click", label: "Book call" }
];

export async function getLeadSources(sinceDays = 30): Promise<LeadSourceRow[]> {
  const supabase = await createClient();
  const since = new Date(Date.now() - sinceDays * 24 * 60 * 60 * 1000).toISOString();
  const { data } = await supabase
    .from("analytics_events")
    .select("event_name")
    .in("event_name", LEAD_SOURCE_EVENTS.map((e) => e.event))
    .gte("created_at", since);

  const counts = new Map<string, number>();
  LEAD_SOURCE_EVENTS.forEach(({ event, label }) => counts.set(label, 0));
  (data ?? []).forEach((row) => {
    const found = LEAD_SOURCE_EVENTS.find((e) => e.event === row.event_name);
    if (found) counts.set(found.label, (counts.get(found.label) ?? 0) + 1);
  });

  return Array.from(counts.entries()).map(([source, count]) => ({ source, count }));
}

export function getConversionRate(views: number, conversions: number): string {
  return views > 0 ? (((conversions / views) * 100).toFixed(1)) : "0.0";
}
