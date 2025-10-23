import type { Config } from "tailwindcss"

export default {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				primary: "#2A8FB3",
				secondary: "#3B3B3B",
			},
			backgroundImage: {
				hero: "url('/images/hero.jpg')",
				search: "url('/images/search-hero.png')",
				gif: "url('/images/hero.gif')",
				greet: "url('/images/landing/greet.jpg')",
			},
		},
	},
	plugins: [],
} satisfies Config
