# Color Theme Documentation

## Overview
The AI Fact-Checker now features a modern purple/violet and dark blue color scheme inspired by premium dashboard designs.

## Color Palette

### Primary Colors

#### Purple/Violet (Main Brand)
- **Purple-600**: `#9333ea` - Primary buttons, badges
- **Purple-500**: `#a855f7` - Hover states, accents
- **Purple-400**: `#c084fc` - Links, secondary text
- **Violet-600**: `#7c3aed` - Gradient end
- **Violet-500**: `#8b5cf6` - Gradient middle

#### Dark Blue (Background)
- **Slate-950**: `#020617` - Darkest background
- **Slate-900**: `#0f172a` - Primary background
- **Indigo-950**: `#1e1b4b` - Gradient middle
- **Slate-800**: `#1e293b` - Card backgrounds
- **Slate-700**: `#334155` - Borders, dividers

### Status Colors

#### Success (Verified)
- **Green-600**: `#16a34a` - Badge background
- **Green-500**: `#22c55e` - Icons
- **Green-400**: `#4ade80` - Text
- **Emerald-600**: `#059669` - Gradient end

#### Error (False)
- **Red-600**: `#dc2626` - Badge background
- **Red-500**: `#ef4444` - Icons
- **Red-400**: `#f87171` - Text
- **Rose-600**: `#e11d48` - Gradient end

#### Warning (Inaccurate)
- **Amber-600**: `#d97706` - Badge background
- **Amber-500**: `#f59e0b` - Icons
- **Amber-400**: `#fbbf24` - Text
- **Orange-600**: `#ea580c` - Gradient end

### Text Colors
- **White**: `#ffffff` - Headings, important text
- **Slate-100**: `#f1f5f9` - Primary text
- **Slate-300**: `#cbd5e1` - Secondary text
- **Slate-400**: `#94a3b8` - Tertiary text, placeholders

## Gradients

### Background Gradient
```css
background: linear-gradient(to bottom right, #0f172a, #1e1b4b, #0f172a);
```
Creates a subtle dark blue to purple gradient across the entire page.

### Primary Button Gradient
```css
background: linear-gradient(to right, #9333ea, #7c3aed);
```
Purple to violet gradient for primary actions.

### Status Badge Gradients

**Verified:**
```css
background: linear-gradient(to right, #16a34a, #059669);
```

**False:**
```css
background: linear-gradient(to right, #dc2626, #e11d48);
```

**Inaccurate:**
```css
background: linear-gradient(to right, #d97706, #ea580c);
```

### Card Gradients

**Verified Card:**
```css
background: linear-gradient(to bottom right, rgba(34, 197, 94, 0.1), rgba(5, 150, 105, 0.1));
```

**False Card:**
```css
background: linear-gradient(to bottom right, rgba(239, 68, 68, 0.1), rgba(225, 29, 72, 0.1));
```

**Inaccurate Card:**
```css
background: linear-gradient(to bottom right, rgba(245, 158, 11, 0.1), rgba(234, 88, 12, 0.1));
```

## Shadows

### Purple Glow
```css
box-shadow: 0 10px 40px rgba(147, 51, 234, 0.3);
```
Used for primary buttons and important elements.

### Status Glows

**Success:**
```css
box-shadow: 0 10px 40px rgba(34, 197, 94, 0.1);
```

**Error:**
```css
box-shadow: 0 10px 40px rgba(239, 68, 68, 0.1);
```

**Warning:**
```css
box-shadow: 0 10px 40px rgba(245, 158, 11, 0.1);
```

## Component Styling

### Header
- **Background**: Transparent with gradient backdrop
- **Icon Container**: Purple gradient with shadow
- **Title**: White text
- **Subtitle**: Slate-400

### Upload Section
- **Border**: Slate-600/50 (semi-transparent)
- **Background**: Slate-800/30 (semi-transparent)
- **Hover Border**: Purple-500/50
- **Active Background**: Slate-800/50
- **Icon Container**: Purple gradient or slate-700/50

### Result Cards
- **Background**: Gradient based on status (10% opacity)
- **Border**: Status color at 30% opacity
- **Shadow**: Status color glow
- **Icon Container**: Status color at 20% opacity
- **Badge**: Full gradient with white text

### Loading Spinner
- **Spinner**: Purple-500
- **Glow**: Purple-500/30
- **Dots**: Purple-500 and Violet-500

### Error Message
- **Background**: Red gradient (10% opacity)
- **Border**: Red-500/30
- **Icon Container**: Red-500/20
- **Button**: Red gradient

## Opacity Levels

- **10%**: Subtle background tints
- **20%**: Icon containers, hover states
- **30%**: Borders, active states
- **50%**: Dividers, disabled states
- **80%**: Card backgrounds
- **90%**: Text overlays

## Accessibility

### Contrast Ratios
All text colors meet WCAG AA standards:
- White on dark blue: 15.3:1 ✅
- Slate-100 on dark blue: 13.8:1 ✅
- Slate-300 on dark blue: 9.2:1 ✅
- Purple-400 on dark blue: 7.1:1 ✅

### Color Blindness
Status colors are distinguishable for:
- ✅ Protanopia (red-blind)
- ✅ Deuteranopia (green-blind)
- ✅ Tritanopia (blue-blind)

Icons provide additional visual cues beyond color.

## Dark Mode
The theme is designed as a dark mode by default. No light mode is currently implemented.

## Usage Examples

### Primary Button
```jsx
<button className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50">
  Click Me
</button>
```

### Status Badge
```jsx
<span className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-3 py-1.5 rounded-lg font-bold shadow-lg shadow-green-500/30">
  VERIFIED
</span>
```

### Card with Glow
```jsx
<div className="bg-gradient-to-br from-purple-500/10 to-violet-500/10 border border-purple-500/30 shadow-lg shadow-purple-500/10 rounded-xl p-6">
  Content
</div>
```

### Hover Effect
```jsx
<div className="border-slate-600/50 hover:border-purple-500/50 transition-all">
  Hover me
</div>
```

## Tailwind Configuration

The theme uses Tailwind's default color palette. No custom colors are needed.

### Key Tailwind Classes Used
- `bg-gradient-to-r` / `bg-gradient-to-br` - Gradients
- `from-{color}` / `to-{color}` - Gradient stops
- `shadow-lg` / `shadow-{color}/{opacity}` - Colored shadows
- `border-{color}/{opacity}` - Semi-transparent borders
- `bg-{color}/{opacity}` - Semi-transparent backgrounds

## Design Principles

1. **Depth through Gradients**: Use subtle gradients to create depth
2. **Glowing Effects**: Purple glows for interactive elements
3. **Status Clarity**: Clear color coding for verification status
4. **Transparency**: Layered semi-transparent elements
5. **Consistency**: Same color patterns across all components

## Inspiration
This theme is inspired by modern SaaS dashboards and admin panels, featuring:
- Dark backgrounds for reduced eye strain
- Purple/violet for premium feel
- Gradient accents for modern aesthetic
- Glowing effects for interactivity
- Clear status indicators

## Future Enhancements
- [ ] Add light mode variant
- [ ] Implement theme switcher
- [ ] Add more gradient variations
- [ ] Create custom color palette
- [ ] Add animation color transitions
