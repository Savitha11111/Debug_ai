import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        macos: {
          blue: "var(--macos-blue)",
          green: "var(--macos-green)",
          red: "var(--macos-red)",
          orange: "var(--macos-orange)",
          yellow: "var(--macos-yellow)",
          purple: "var(--macos-purple)",
          gray: {
            50: "var(--macos-gray-50)",
            100: "var(--macos-gray-100)",
            200: "var(--macos-gray-200)",
            300: "var(--macos-gray-300)",
            400: "var(--macos-gray-400)",
            500: "var(--macos-gray-500)",
            600: "var(--macos-gray-600)",
            700: "var(--macos-gray-700)",
            800: "var(--macos-gray-800)",
            900: "var(--macos-gray-900)",
            950: "var(--macos-gray-950)",
          },
        },
      },
      fontFamily: {
        system: "var(--font-sf-pro)",
        mono: "var(--font-sf-mono)",
      },
      backdropBlur: {
        macos: "20px",
      },
      boxShadow: {
        "macos-sm": "0 1px 3px rgba(0, 0, 0, 0.1)",
        macos: "0 4px 16px rgba(0, 0, 0, 0.1)",
        "macos-lg": "0 8px 32px rgba(0, 0, 0, 0.15)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
