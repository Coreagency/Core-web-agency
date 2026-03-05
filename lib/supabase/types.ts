export type LeadStatus = "new" | "contacted" | "proposal" | "won" | "lost";

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  project_type: string | null;
  budget_range: string | null;
  timeline: string | null;
  goal: string | null;
  status: LeadStatus;
  priority: number;
  owner_name: string | null;
  owner_id: string | null;
  follow_up_at: string | null;
  last_contacted_at: string | null;
  follow_up_count: number;
  message: string;
  created_at: string;
};

export type Profile = {
  id: string;
  full_name: string | null;
  role: "admin" | "member";
  is_active?: boolean;
  created_at: string;
};

export type FollowUpJob = {
  id: string;
  lead_id: string;
  send_at: string;
  status: "pending" | "processing" | "sent" | "failed";
  attempts: number;
  last_error: string | null;
  created_at: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string | null;
  created_at: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar_url: string | null;
  created_at: string;
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  metrics_json: Record<string, string | number> | null;
  cover_url: string | null;
  challenge: string | null;
  approach: string | null;
  outcome: string | null;
  published: boolean;
  created_at: string;
};
