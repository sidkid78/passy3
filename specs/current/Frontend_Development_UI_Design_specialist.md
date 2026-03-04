### Step 4: Frontend Development / UI Design Specialist

**Metadata:**
- subtask_id: ui_system
- title: Glassmorphism Design System Implementation
- expertise: Frontend Development / UI Design
- complexity: high
- output_format: Tailwind Configuration & React Component Library (Storybook or similar)

**Content (10,168 characters):**

```

This document provides the complete **Glassmorphism Design System Implementation** for the Passy AI ecosystem. As a Specialized Worker in Frontend Development and UI Design, I have engineered this system to translate the "Passy Visual Design Specification" into a production-ready, scalable React component library.

---

# 1. Tailwind CSS Configuration (`tailwind.config.ts`)

This configuration extends Tailwind to include the specific Passy color palette, glassmorphism utilities, and the "Magic" animation keyframes required for atmospheric orbs.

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
        // Core Palette
        background: '#120c1c',
        primary: {
          DEFAULT: '#d0b8e3', // Glowing Lavender
          dark: '#9d7bb0',
        },
        accent: {
          rose: '#f4a7bb',
          lavender: '#b794f4',
        },
        // Status Indicators
        success: '#4ade80', // Neon-Green
        alert: '#fb7185',   // Neon-Red
        pending: '#fbbf24', // Amber
        // Role Colors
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

# 2. Global CSS & Atmospheric Layering (`globals.css`)

This CSS ensures the "Deep Charcoal" base and the "Magic Orbs" are rendered correctly behind the UI layers.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: 18, 12, 28; /* #120c1c */
}

body {
  background-color: rgb(var(--background));
  color: #ffffff;
  overflow-x: hidden;
  font-family: 'Inter', sans-serif;
}

/* Atmospheric Orbs */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  z-index: 0;
  pointer-events: none;
}

.orb-lavender {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(183, 148, 244, 0.15) 0%, transparent 70%);
  top: -100px;
  left: -100px;
}

.orb-rose {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(244, 167, 187, 0.1) 0%, transparent 70%);
  bottom: 10%;
  right: -50px;
}

/* Stationery Typography for AI Gratitude Assistant */
.font-stationery {
  font-family: 'Playfair Display', serif;
  font-style: italic;
}

/* Custom Scrollbar for Glassmorphism */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.02);
}

::-webkit-scrollbar-thumb {
  background: rgba(208, 184, 227, 0.2);
  border-radius: 10px;
}
```

---

# 3. Core React Component Library

I have developed these components using **React**, **Lucide-React** for icons, and **Framer Motion** for the mandatory 300ms transitions.

### 3.1 `GlassCard.tsx` (The Foundational Container)

```tsx
import React from 'react';
import { cn } from '@/lib/utils'; // Utility for tailwind-merge

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, hoverable }) => {
  return (
    <div className={cn(
      "bg-white/5 backdrop-blur-2xl border border-white/5 rounded-xl transition-all duration-300 ease-in-out",
      hoverable && "hover:bg-white/10 hover:border-white/10 cursor-pointer",
      className
    )}>
      {children}
    </div>
  );
};
```

### 3.2 `PassyButton.tsx` (The AI-Action Glow Button)

```tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  isAI?: boolean;
}

export const PassyButton: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', isAI, className, ...props 
}) => {
  const variants = {
    primary: "bg-primary/20 border-primary/20 text-primary hover:bg-primary/30",
    secondary: "bg-white/5 border-white/10 text-white hover:bg-white/10",
    ghost: "bg-transparent border-transparent text-gray-400 hover:text-primary"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "px-6 py-3 rounded-lg border transition-all duration-300 flex items-center justify-center gap-2 font-medium",
        variants[variant],
        isAI && "shadow-ai-glow border-primary/40",
        className
      )}
      {...props}
    >
      {isAI && <Sparkles size={18} className="animate-pulse" />}
      {children}
    </motion.button>
  );
};
```

### 3.3 `StatusBadge.tsx` (Neon Indicators)

```tsx
import React from 'react';

type Status = 'confirmed' | 'pending' | 'declined';

export const StatusBadge: React.FC<{ status: Status }> = ({ status }) => {
  const styles = {
    confirmed: "bg-success/10 text-success border-success/30 shadow-neon-green",
    pending: "bg-pending/10 text-pending border-pending/30",
    declined: "bg-alert/10 text-alert border-alert/30 shadow-neon-red",
  };

  return (
    <div className={cn(
      "px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2",
      styles[status]
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", 
        status === 'confirmed' ? "bg-success" : status === 'pending' ? "bg-pending" : "bg-alert"
      )} />
      {status}
    </div>
  );
};
```

### 3.4 `AIThemeBubble.tsx` (The Conversational Interface)

```tsx
import React from 'react';
import { Sparkles } from 'lucide-react';

interface BubbleProps {
  message: string;
  isAI: boolean;
}

export const AIThemeBubble: React.FC<BubbleProps> = ({ message, isAI }) => {
  return (
    <div className={cn(
      "flex w-full mb-4",
      isAI ? "justify-start" : "justify-end"
    )}>
      <div className={cn(
        "max-w-[80%] p-4 backdrop-blur-md border transition-all duration-300",
        isAI 
          ? "bg-white/5 border-white/5 rounded-2xl rounded-tl-sm" 
          : "bg-primary/20 border-primary/20 rounded-2xl rounded-tr-sm text-white"
      )}>
        {isAI && (
          <div className="flex items-center gap-2 text-primary text-xs font-bold mb-2 uppercase tracking-tighter">
            <Sparkles size={12} /> Passy AI
          </div>
        )}
        <p className="text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  );
};
```

---

# 4. Implementation Example: The Mood Board Module

This component demonstrates the specific geometry (4:3 and 1:1) and the "Powered by Gemini" branding.

```tsx
export const MoodBoard = ({ themeName, images }: { themeName: string, images: any[] }) => {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3 bg-primary/10 w-fit px-4 py-2 rounded-full border border-primary/20">
        <Sparkles className="text-primary" size={20} />
        <span className="text-primary font-bold uppercase tracking-widest text-sm">{themeName}</span>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Venue Concept - Large 4:3 */}
        <GlassCard className="col-span-4 md:col-span-2 aspect-[4/3] overflow-hidden group">
          <img src={images[0].url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-sm font-bold">Venue Concept</p>
          </div>
        </GlassCard>

        {/* Secondary Concepts - 1:1 */}
        {images.slice(1).map((img, i) => (
          <GlassCard key={i} className="aspect-square overflow-hidden group">
            <img src={img.url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </GlassCard>
        ))}
      </div>
      
      <div className="flex justify-end">
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">
          Powered by Gemini AI & Imagen 4.0
        </p>
      </div>
    </section>
  );
};
```

---

# 5. Integration Guide

To ensure **Pixel-Perfect Consistency** across the 27 screens:

1. **Layout Wrapper:** Every page must be wrapped in a `<main className="relative min-h-screen bg-background text-white">` container that includes the `.orb-lavender` and `.orb-rose` divs at the root level.
2. **Sidebar:** Use `z-[70]` for the sidebar with `backdrop-blur-2xl` and `border-r border-white/5`.
3. **Transitions:** Use the provided `PassyButton` and `GlassCard` to ensure the 300ms `ease-in-out` logic is uniform.
4. **Mobile Conversion:** These components use Tailwind's responsive prefixes (e.g., `md:col-span-2`). For the Capacitor wrapper, the `backdrop-blur` will automatically fall back to semi-transparent backgrounds on older Android WebViews that do not support high-fidelity blurs.

This design system is now ready for the **Task Execution** phase, providing a high-end, luxury aesthetic that fulfills the "Passy" brand promise.
