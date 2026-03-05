insert into public.services (title, description, icon)
values
  ('Digital strategy', 'Clear goals, positioning, and roadmap before execution.', 'globe'),
  ('Product design', 'Fast UI/UX systems focused on usability and clarity.', 'layout-grid'),
  ('Web engineering', 'Production-grade Next.js platforms with scalable architecture.', 'wand-sparkles'),
  ('Growth optimization', 'Analytics-driven iteration to increase activation and conversion.', 'line-chart')
on conflict do nothing;

insert into public.testimonials (name, role, company, quote, avatar_url)
values
  (
    'Maya Hasan',
    'CMO',
    'FlowFin',
    'Core Web Agency helped us double qualified leads in less than two months.',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80'
  ),
  (
    'Ahmad Salem',
    'Founder',
    'NexaOps',
    'Clear process, strong execution, and an interface our users loved immediately.',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80'
  ),
  (
    'Sara Nasser',
    'Head of Growth',
    'PeakLabs',
    'The team translated our business goals into a measurable product growth plan.',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=120&q=80'
  )
on conflict do nothing;

insert into public.case_studies (slug, title, summary, metrics_json, cover_url, published)
values
  (
    'flowfin-onboarding-revamp',
    'FlowFin onboarding revamp',
    'Redesigned onboarding journey and improved signup activation with faster time-to-value.',
    '{"activation_rate":"+38%","trial_to_paid":"+21%","time_to_launch":"3 weeks"}'::jsonb,
    'https://images.unsplash.com/photo-1551281044-8d8d7f20b4b1?auto=format&fit=crop&w=1200&q=80',
    true
  ),
  (
    'nexaops-website-rebuild',
    'NexaOps website rebuild',
    'Migrated legacy site to modern Next.js architecture and improved lead conversion across key pages.',
    '{"organic_leads":"+44%","core_web_vitals":"95+","bounce_rate":"-27%"}'::jsonb,
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    true
  ),
  (
    'peaklabs-growth-dashboard',
    'PeakLabs growth dashboard',
    'Built a unified dashboard connecting campaign performance with product activation signals.',
    '{"reporting_time":"-60%","decision_speed":"+2x","data_sources":"7"}'::jsonb,
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    true
  ),
  (
    'internal-staging-case-study',
    'Internal staging case study',
    'Draft case study entry reserved for content workflow testing.',
    '{"status":"draft"}'::jsonb,
    'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=1200&q=80',
    false
  )
on conflict (slug) do nothing;
