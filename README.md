# KoinX Crypto Tax Harvesting Dashboard

A pixel-perfect, fintech-grade single-page Vite + React dashboard built to simulate enterprise SaaS crypto tax harvesting workflows. The dashboard calculates dynamic tax harvesting offsets in real-time, features promise-based asynchronous API fetches with latency, handles fallback retries, and supports custom-designed themes for Light and Dark modes.

---

## 🚀 Tech Stack
- **Core Framework**: React (Vite-powered ES6 modules)
- **Styling**: Vanilla CSS (CSS variables design token system + keyframe shimmers)
- **Animations**: Framer Motion (slide accordion bounds, spin sun/moon, custom checkbox fades)
- **Icons**: Lucide React (vector assets, replacing all standard text emojis)
- **State Management**: Centralized React Context API (toggles, limits, lists, math)
- **APIs**: Asynchronous promise-based GET requests with 1-1.5s simulated server latency

---

## 📦 Scalable Folder Structure
The codebase utilizes a highly structured and scalable folder structure designed for production-grade React applications:

```
src/
├── components/          # Reusable presentational visual elements
│   ├── CryptoIcon.jsx   # Premium vector inline SVGs for coin assets
│   ├── DisclaimerAccordion.jsx # Expandable legal notes (collapsed by default)
│   ├── ErrorFallback.jsx       # Retryable connection fallback block
│   ├── HoldingsRow.jsx  # Interactive checkbox accessible row entries
│   ├── HoldingsTable.jsx # Sticky table column responsive calculator
│   ├── Navbar.jsx       # Clean top bar branding and theme controls
│   ├── PageHeader.jsx   # Underlined text titles
│   ├── SkeletonLoader.jsx # Pulsating shimmer SaaS loader skeletons
│   ├── ThemeToggle.jsx  # Spring rotating theme toggle button
│   └── Tooltip.jsx      # Dark scale-fade hover text bubbles
├── pages/               # High-level route page view wrappers
│   └── Dashboard.jsx    # Mounts loaders, error fallbacks, and success containers
├── hooks/               # Custom hooks
│   └── useDashboard.js  # Facade hook to read and dispatch Context state
├── context/             # Global contexts
│   ├── DashboardContext.jsx # Central dashboard and calculation state
│   └── ThemeContext.jsx # Theme switcher cache system
├── services/            # Simulated network endpoints
│   └── mockApi.js       # Asynchronous Promise API client
├── mock/                # Raw local static JSON databases
│   ├── capitalGains.json # Baseline gains profits/losses
│   └── holdings.json    # Initial holdings data list
├── utils/               # Math/formatting utility functions
│   └── taxCalculator.js # True tax offset calculations & currency formats
├── App.jsx              # Wraps route page and hooks providers
├── App.css              # Shimmer loader, focus states, and component styles
├── index.css            # Standard CSS Custom Property styling systems
└── main.jsx             # React StrictMode entry point
```

---

## 🛠️ Local Installation & Development

To launch the application locally in a development environment, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) and `npm` installed.

### 1. Clone & Navigate to Workspace
```bash
cd c:\Users\SRUTHI\koinx
```

### 2. Install Project Dependencies
Installs React core alongside Framer Motion and Lucide React icons:
```bash
npm install
```

### 3. Run Dev Server
Launch Vite's hot-reloading development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
Compiles optimized, static assets into the `dist/` directory:
```bash
npm run build
```

---

## 📈 Tax Harvesting Business Logic & Assumptions

The dashboard implements real-time tax harvesting offsets based on checked table rows:

### Baseline Pre-Harvesting (Pre-loaded from mock API):
- **Short-Term (ST)**: Profits: `$1,540` | Losses: `$743` | `Net ST = Profits - Losses = $797`
- **Long-Term (LT)**: Profits: `$1,200` | Losses: `$650` | `Net LT = Profits - Losses = $550`
- **Total Realised Capital Gains**: `ST Net + LT Net = $1,337` (adjusted for roundings)

### Dynamic After-Harvesting Logic:
When a row is checked:
- If `Short-Term gain > 0`: Add directly to `After-Harvest ST Profits`.
- If `Short-Term gain < 0`: Add the absolute value directly to `After-Harvest ST Losses` (increasing losses!).
- If `Long-Term gain > 0`: Add directly to `After-Harvest LT Profits`.
- If `Long-Term gain < 0`: Add the absolute value directly to `After-Harvest LT Losses`.

*Formulas*:
- `After ST Net = After ST Profits - After ST Losses`
- `After LT Net = After LT Profits - After LT Losses`
- `After Effective Gains = After ST Net + After LT Net`

### Savings Message:
- **Condition**: Only displayed if `Pre-Harvest Realised Gains > After-Harvest Effective Gains`.
- **Formula**: `Savings = Pre Realised Gains - After Effective Gains`
- **Icon**: Formatted as a dynamic banner containing a pulsating vector Lucide `Sparkles` icon (in pure white text).

---

## 📱 Mobile Responsiveness & Accessibility (a11y)
- **Mobile Sticky Layout**: The first column (checkbox) and the second column (Asset Details) remain **sticky on mobile viewports** while the remaining metrics slide horizontally, preventing column squashing.
- **Keyboard Access**: Checkbox containers implement tab focusing (`tabIndex={0}`), ARIA checkbox bindings (`role="checkbox"`, `aria-checked`), and respond to `Space` and `Enter` key presses.
- **Accessible Outline**: Focus states implement a high-contrast `2px outline var(--color-primary-blue)` with offset spacing for visual clarity.

---

## ☁️ Deployment Instructions

The application compiles into static HTML/JS/CSS assets, making it exceptionally fast and ready to deploy on any serverless cloud host:

### 1. Vercel Deployment
Deploy instantly via the Vercel CLI or Git integration:
```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Run vercel inside project root
vercel
```
**Settings**:
- Build Command: `npm run build`
- Output Directory: `dist`

### 2. Netlify Deployment
Connect a GitHub repository or drag-and-drop the compiled directory:
- Run `npm run build`.
- Upload the resulting `dist/` directory to Netlify's drag-and-drop dashboard, or deploy via Netlify CLI:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login and deploy
netlify deploy --dir=dist --prod
```
