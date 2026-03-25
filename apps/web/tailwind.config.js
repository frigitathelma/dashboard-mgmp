/** @type {import('tailwindcss').Config} */
import formsPlugin from '@tailwindcss/forms';
import containerQueriesPlugin from '@tailwindcss/container-queries';

export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-primary-fixed-variant": "#7e2c00",
        "on-primary": "#591d00",
        "on-error-container": "#ffdad6",
        "secondary-fixed-dim": "#ffb3ac",
        "tertiary": "#eec058",
        "on-tertiary-container": "#090500",
        "on-tertiary-fixed-variant": "#5b4300",
        "on-error": "#690005",
        "secondary": "#ffb3ac",
        "on-secondary-container": "#ff9e96",
        "surface-tint": "#ffb598",
        "surface-variant": "#353534",
        "tertiary-fixed": "#ffdf9f",
        "on-tertiary": "#402d00",
        "inverse-on-surface": "#313030",
        "on-surface-variant": "#dfc0b5",
        "background": "#0F0F0F",
        "on-primary-fixed": "#370e00",
        "inverse-primary": "#a53c00",
        "primary": "#ffb598",
        "inverse-surface": "#e5e2e1",
        "on-secondary": "#680007",
        "error": "#ffb4ab",
        "secondary-container": "#8e1c1c",
        "on-surface": "#FAF5F0",
        "on-background": "#FAF5F0",
        "surface-container-high": "#2a2a2a",
        "surface-container-highest": "#353534",
        "surface-dim": "#131313",
        "on-primary-container": "#4e1800",
        "surface-container-low": "#1c1b1b",
        "tertiary-fixed-dim": "#eec058",
        "outline": "#a78b80",
        "surface": "#0F0F0F",
        "surface-container-lowest": "#0E0E0E",
        "on-secondary-fixed-variant": "#8a1a1a",
        "outline-variant": "#584239",
        "secondary-fixed": "#ffdad6",
        "on-secondary-fixed": "#410003",
        "primary-fixed": "#ffdbce",
        "primary-fixed-dim": "#ffb598",
        "on-tertiary-fixed": "#261a00",
        "surface-container": "#201f1f",
        "tertiary-container": "#977109",
        "primary-container": "#C8531A",
        "error-container": "#93000a",
        "surface-bright": "#3a3939"
      },
      fontFamily: {
        "headline": ["Plus Jakarta Sans", "sans-serif"],
        "body": ["Plus Jakarta Sans", "sans-serif"],
        "label": ["Plus Jakarta Sans", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
    },
  },
  plugins: [
    formsPlugin,
    containerQueriesPlugin
  ],
}
