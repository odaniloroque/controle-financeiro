import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                bitcoin: {
                    orange: "#F7931A",
                    light: "#FFA726",
                    dark: "#E67E00",
                },
                'bg-primary': 'rgb(var(--bg-primary) / <alpha-value>)',
                'bg-surface': 'rgb(var(--bg-surface) / <alpha-value>)',
                'text-primary': 'rgb(var(--text-primary) / <alpha-value>)',
                'text-secondary': 'rgb(var(--text-secondary) / <alpha-value>)',
                'border-color': 'rgb(var(--border) / <alpha-value>)',
                'input-bg': 'rgb(var(--input-bg) / <alpha-value>)',
                'input-border': 'rgb(var(--input-border) / <alpha-value>)',
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
                heading: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
};

export default config;
