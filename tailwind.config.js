/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                redis: {
                    light: '#FF4438',
                    DEFAULT: '#D82C20',
                    dark: '#A51D14',
                },
                background: {
                    light: '#F8FAFC',
                    dark: '#020617',
                },
                surface: {
                    light: '#FFFFFF',
                    dark: '#0F172A',
                },
                primary: {
                    light: '#3B82F6',
                    dark: '#60A5FA',
                },
            },
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            },
        },
    },
    plugins: [],
}
