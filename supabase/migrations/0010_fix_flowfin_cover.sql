-- Fix FlowFin case study cover: use same working Unsplash image as NexaOps card
update public.case_studies
set cover_url = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
where slug = 'flowfin-onboarding-revamp';
