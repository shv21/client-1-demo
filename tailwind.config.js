/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1769AA',
        secondary: '#16A6A1',
        navy: '#102A43',
        soft: '#F7FAFC',
        ink: '#334155',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(16, 42, 67, 0.08)',
        lift: '0 20px 50px rgba(16, 42, 67, 0.14)',
      },
    },
  },
  plugins: [],
};
