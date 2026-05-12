import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0E3B5B",
          50: "#E8F0F5",
          100: "#C5D9E7",
          200: "#8FB3CF",
          300: "#598DB7",
          400: "#2E6793",
          500: "#0E3B5B",
          600: "#0B3150",
          700: "#082740",
          800: "#061D30",
          900: "#031320",
        },
        secondary: {
          DEFAULT: "#2BA6A4",
          50: "#E6F7F6",
          100: "#C0EBEA",
          200: "#80D7D6",
          300: "#40C3C1",
          400: "#2BA6A4",
          500: "#228584",
          600: "#1A6564",
          700: "#114443",
          800: "#092222",
          900: "#041111",
        },
        accent: "#FFFFFF",
        background: "#F7FAFC",
        charcoal: {
          DEFAULT: "#1F2937",
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
        emerald: {
          DEFAULT: "#10B981",
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",
        },
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.7s ease-out forwards",
        "fade-in-down": "fadeInDown 0.5s ease-out forwards",
        "fade-in-left": "fadeInLeft 0.6s ease-out forwards",
        "fade-in-right": "fadeInRight 0.6s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "scale-in": "scaleIn 0.5s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "counter-up": "counterUp 2s ease-out forwards",
        "bounce-subtle": "bounceSoft 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(100%)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 5px rgba(43,166,164,0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(43,166,164,0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        bounceSoft: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient":
          "linear-gradient(135deg, rgba(14,59,91,0.92) 0%, rgba(43,166,164,0.85) 100%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
        "emerald-gradient":
          "linear-gradient(135deg, #10B981 0%, #059669 100%)",
        "primary-gradient":
          "linear-gradient(135deg, #0E3B5B 0%, #164E7A 100%)",
        "teal-gradient":
          "linear-gradient(135deg, #2BA6A4 0%, #228584 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(14, 59, 91, 0.08)",
        "glass-lg": "0 16px 48px rgba(14, 59, 91, 0.12)",
        "card-hover": "0 20px 60px rgba(14, 59, 91, 0.15)",
        emerald: "0 4px 14px rgba(16, 185, 129, 0.3)",
        "emerald-lg": "0 8px 25px rgba(16, 185, 129, 0.4)",
        teal: "0 4px 14px rgba(43, 166, 164, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
