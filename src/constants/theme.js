/**
 * MusicLife Theme Configuration
 * Colors extracted from the logo design
 */

export const colors = {
  // Primary brand colors from logo
  primary: {
    main: '#111AF2',      // Deep blue from logo
    light: '#121BF0',     // Lighter blue variant
    lighter: '#3A3DB6',   // Even lighter blue
    dark: '#0F17E8',      // Darker blue
    gradient: 'linear-gradient(135deg, #111AF2 0%, #121BF0 100%)',
  },
  
  // Secondary colors
  secondary: {
    purple: '#9333EA',    // Purple accent
    blue: '#2563EB',      // Blue accent
    gradient: 'linear-gradient(135deg, #9333EA 0%, #2563EB 100%)',
  },
  
  // Neutral colors
  neutral: {
    white: '#FFFFFF',
    gray: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    },
  },
  
  // Background gradients
  backgrounds: {
    light: 'linear-gradient(135deg, #F3F4F6 0%, #FFFFFF 50%, #E5E7EB 100%)',
    brandGradient: 'linear-gradient(135deg, #111AF2 0%, #9333EA 100%)',
    purpleToBlue: 'linear-gradient(135deg, #9333EA 0%, #2563EB 100%)',
  },
  
  // Status colors
  status: {
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
}

export const spacing = {
  xs: '0.25rem',    // 4px
  sm: '0.5rem',     // 8px
  md: '1rem',       // 16px
  lg: '1.5rem',     // 24px
  xl: '2rem',       // 32px
  '2xl': '3rem',    // 48px
  '3xl': '4rem',    // 64px
  '4xl': '6rem',    // 96px
}

export const borderRadius = {
  sm: '0.375rem',   // 6px
  md: '0.5rem',     // 8px
  lg: '0.75rem',    // 12px
  xl: '1rem',       // 16px
  '2xl': '1.5rem',  // 24px
  full: '9999px',
}

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
}

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}

export default {
  colors,
  spacing,
  borderRadius,
  shadows,
  breakpoints,
}
