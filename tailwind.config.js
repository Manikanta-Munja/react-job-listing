import { fontFamily as _fontFamily } from 'tailwindcss/defaultTheme'

export const theme = {
    extend: {
        fontFamily: {
            sans: ['Roboto', 'sans-serif'],
        },
        gridTemplateColumns: {
            '70/30': '70% 28%'
        }
    },
}