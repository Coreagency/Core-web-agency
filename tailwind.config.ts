import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1200px"
      }
    },
    extend: {
      fontSize: {
        display: ["clamp(2.5rem, 5vw + 1.5rem, 4rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "section-title": ["clamp(1.75rem, 2.5vw + 0.75rem, 2.5rem)", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
        subsection: ["clamp(1.25rem, 1.5vw + 0.5rem, 1.5rem)", { lineHeight: "1.35" }],
        lead: ["1.25rem", { lineHeight: "1.6" }],
      },
      maxWidth: {
        read: "65ch",
        "read-lg": "75ch",
      },
      lineHeight: {
        heading: "1.2",
        snug: "1.35",
        relaxed: "1.65",
        loose: "1.85",
      },
      spacing: {
        "section": "5rem",
        "section-lg": "6.5rem",
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        }
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease-out forwards"
      }
    }
  },
  plugins: []
};

export default config;
