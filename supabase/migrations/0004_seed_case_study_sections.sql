update public.case_studies
set
  challenge = 'FlowFin needed a clearer onboarding flow to convert trial users into active product users.',
  approach = 'We redesigned onboarding steps, simplified form fields, and introduced contextual guidance.',
  outcome = 'Activation and trial-to-paid conversion improved significantly in under one month.'
where slug = 'flowfin-onboarding-revamp';

update public.case_studies
set
  challenge = 'NexaOps had a legacy marketing site that was slow and difficult to iterate on.',
  approach = 'We rebuilt the site on Next.js with a modular content structure and performance-first implementation.',
  outcome = 'Organic leads increased while bounce rates dropped across key landing pages.'
where slug = 'nexaops-website-rebuild';

update public.case_studies
set
  challenge = 'PeakLabs teams were making growth decisions with fragmented data from multiple tools.',
  approach = 'We built a unified dashboard linking campaign, funnel, and activation events.',
  outcome = 'Reporting became faster and decision cycles improved with a single source of truth.'
where slug = 'peaklabs-growth-dashboard';
