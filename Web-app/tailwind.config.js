/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        medicalBlue: "#2563EB",
        medicalTeal: "#14B8A6",
        aiPurple: "#6366F1",
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 20px 44px rgba(37, 99, 235, 0.18)",
      },
    },
  },
  plugins: [],
};
