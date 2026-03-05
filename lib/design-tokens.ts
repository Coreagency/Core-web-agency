/**
 * Design system tokens for Core Web Agency.
 * Use for spacing, typography, radii, shadows, and container widths.
 */

export const designTokens = {
  spacing: {
    section: "5rem",
    "section-lg": "6.5rem",
    block: "2.5rem",
    element: "1.5rem",
    tight: "0.5rem",
  },
  typography: {
    display: "clamp(2.5rem, 5vw + 1.5rem, 4rem)",
    "section-title": "clamp(1.75rem, 2.5vw + 0.75rem, 2.5rem)",
    subsection: "clamp(1.25rem, 1.5vw + 0.5rem, 1.5rem)",
    lead: "1.25rem",
    body: "1rem",
    small: "0.875rem",
    "ar-body-lineHeight": "1.9",
    "ar-heading-lineHeight": "1.4",
  },
  radii: {
    card: "0.25rem",
    button: "0.25rem",
    input: "0.25rem",
  },
  shadows: {
    card: "0 1px 2px rgba(0,0,0,0.04)",
    dropdown: "0 2px 8px rgba(0,0,0,0.06)",
  },
  container: {
    content: "1200px",
    narrow: "65ch",
    "narrow-lg": "75ch",
  },
} as const;

export type DesignTokens = typeof designTokens;
