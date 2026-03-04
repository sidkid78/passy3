# Passy Glassmorphism Design System

This document provides the complete **Glassmorphism Design System Implementation** for the Passy AI ecosystem.

---

## 1. Tailwind CSS Configuration (`tailwind.config.ts`)

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#120c1c',
        primary: {
          DEFAULT: '#d0b8e3',
          dark: '#9d7bb0',
        },
        accent: {
          rose: '#f4a7bb',
          lavender: '#b794f4',
        },
        success: '#4ade80',
        alert: '#fb7185',
        pending: '#fbbf24',
        role: {
          owner: 'rgba(208, 184, 227, 0.2)',
          planner: 'rgba(99, 102, 241, 0.2)',
          viewer: 'rgba(16, 185, 129, 0.2)',
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
        'orb-lavender': 'radial-gradient(circle, rgba(183, 148, 244, 0.4) 0%, rgba(183, 148, 244, 0) 70%)',
        'orb-rose': 'radial-gradient(circle, rgba(244, 167, 187, 0.3) 0%, rgba(244, 167, 187, 0) 70%)',
      },
      boxShadow: {
        'ai-glow': '0 0 15px rgba(208, 184, 227, 0.15)',
        'neon-green': '0 0 10px rgba(74, 222, 128, 0.3)',
        'neon-red': '0 0 10px rgba(251, 113, 133, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        }
      },
      backdropBlur: {
        '2xl': '40px',
      }
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
};

export default config;
```

---

## 2. Global CSS & Atmospheric Layering (`globals.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: 18, 12, 28;
}

body {
  background-color: rgb(var(--background));
  color: #ffffff;
  overflow-x: hidden;
  font-family: 'Inter', sans-serif;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  z-index: 0;
  pointer-events: none;
}

.orb-lavender {
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(183, 148, 244, 0.15) 0%, transparent 70%);
  top: -100px; left: -100px;
}

.orb-rose {
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(244, 167, 187, 0.1) 0%, transparent 70%);
  bottom: 10%; right: -50px;
}

.font-stationery { font-family: 'Playfair Display', serif; font-style: italic; }

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.02); }
::-webkit-scrollbar-thumb { background: rgba(208, 184, 227, 0.2); border-radius: 10px; }
```

---

## 3. Core React Components

### 3.1 `GlassCard.tsx`
```tsx
export const GlassCard = ({ children, className, hoverable }) => (
  <div className={cn(
    "bg-white/5 backdrop-blur-2xl border border-white/5 rounded-xl transition-all duration-300 ease-in-out",
    hoverable && "hover:bg-white/10 hover:border-white/10 cursor-pointer",
    className
  )}>
    {children}
  </div>
);
```

### 3.2 `PassyButton.tsx`
```tsx
export const PassyButton = ({ children, variant = 'primary', isAI, className, ...props }) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={cn(
      "px-6 py-3 rounded-lg border transition-all duration-300 flex items-center justify-center gap-2 font-medium",
      variant === 'primary' ? "bg-primary/20 border-primary/20 text-primary hover:bg-primary/30" : "bg-white/5 border-white/10 text-white hover:bg-white/10",
      isAI && "shadow-ai-glow border-primary/40",
      className
    )}
    {...props}
  >
    {isAI && <Sparkles size={18} className="animate-pulse" />}
    {children}
  </motion.button>
);
```

### 3.3 `StatusBadge.tsx`
```tsx
export const StatusBadge = ({ status }) => (
  <div className={cn(
    "px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2",
    status === 'confirmed' ? "bg-success/10 text-success border-success/30 shadow-neon-green" : status === 'pending' ? "bg-pending/10 text-pending border-pending/30" : "bg-alert/10 text-alert border-alert/30 shadow-neon-red"
  )}>
    <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", status === 'confirmed' ? "bg-success" : status === 'pending' ? "bg-pending" : "bg-alert")} />
    {status}
  </div>
);
```
