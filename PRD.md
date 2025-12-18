# Agrion Energy Dual-Feedstock Scenario Modeling Tool

An interactive scenario modeling tool that demonstrates how Agrion Energy's dual-feedstock strategy (wood pellets + methane) provides resilience and optimization across various market conditions.

**Experience Qualities**:
1. **Analytical** - Users should feel empowered with data-driven insights that clearly communicate complex feedstock economics
2. **Dynamic** - The interface should respond fluidly to scenario changes, showing real-time impact on costs, emissions, and reliability
3. **Professional** - The tool should convey enterprise credibility befitting an energy company's strategic planning tool

**Complexity Level**: Light Application (multiple features with basic state)
- The app requires scenario selection, dynamic feedstock mix adjustments, and real-time visualization of multiple KPIs (costs, emissions, reliability), but operates within a single view without complex navigation.

## Essential Features

### 1. Scenario Selector
- **Functionality**: Allows users to select from predefined scenarios (baseline, wood price spike, new dairy partnership, carbon policy changes)
- **Purpose**: Demonstrates how external factors impact optimal feedstock mix
- **Trigger**: Click on scenario cards or dropdown
- **Progression**: Select scenario → System auto-adjusts feedstock mix → Metrics update → Visual comparison to baseline
- **Success criteria**: Scenario selection triggers immediate, visible changes to all dashboard metrics

### 2. Feedstock Mix Visualizer
- **Functionality**: Animated visualization showing the proportion of wood pellets vs methane in current energy mix
- **Purpose**: Makes abstract feedstock ratios tangible and memorable
- **Trigger**: Automatic on scenario change, or manual adjustment via sliders
- **Progression**: View current mix → Adjust manually or via scenario → See mix animate to new state
- **Success criteria**: Clear visual distinction between feedstock sources with smooth transitions

### 3. Impact Metrics Dashboard
- **Functionality**: Displays three key metrics - operational costs, carbon emissions avoided, and supply reliability score
- **Purpose**: Quantifies the business case for dual-feedstock strategy
- **Trigger**: Updates automatically when feedstock mix changes
- **Progression**: View baseline metrics → Apply scenario → Compare new metrics with change indicators
- **Success criteria**: All three metrics update with clear positive/negative change indicators

### 4. Manual Override Controls
- **Functionality**: Sliders allowing users to manually adjust wood/methane ratio within realistic bounds
- **Purpose**: Enables exploration beyond preset scenarios
- **Trigger**: User interaction with slider controls
- **Progression**: Drag slider → Mix visualization updates → Metrics recalculate → Feasibility indicator shown
- **Success criteria**: Smooth slider interaction with immediate visual feedback

## Edge Case Handling
- **Extreme ratios**: Warn users when manual adjustments approach operational limits (e.g., >90% single source)
- **Rapid changes**: Debounce slider inputs to prevent UI jank during fast adjustments
- **Mobile touch**: Ensure sliders are touch-friendly with adequate hit targets

## Design Direction
The design should evoke confidence, technical sophistication, and environmental responsibility. Think control room meets sustainability report—clean data visualization with organic undertones suggesting natural energy sources.

## Color Selection
- **Primary Color**: `oklch(0.45 0.12 160)` - Deep teal representing clean energy and stability
- **Secondary Colors**: 
  - Wood/Biomass: `oklch(0.55 0.12 55)` - Warm amber for wood pellets
  - Methane: `oklch(0.60 0.15 145)` - Fresh green for captured methane
- **Accent Color**: `oklch(0.75 0.15 85)` - Vibrant lime for positive metrics and CTAs
- **Background**: `oklch(0.14 0.02 250)` - Deep navy-charcoal for professional dark theme
- **Foreground/Background Pairings**:
  - Background (Deep Navy #1a1d2e): White text (#FFFFFF) - Ratio 14:1 ✓
  - Primary (Deep Teal): White text - Ratio 7:1 ✓
  - Accent (Lime): Dark text (#1a1d2e) - Ratio 8:1 ✓

## Font Selection
Typography should balance technical credibility with modern accessibility. Using Space Grotesk for headings (geometric, technical feel) paired with Inter for body text (highly legible for data).

- **Typographic Hierarchy**:
  - H1 (Page Title): Space Grotesk Bold/32px/tight letter spacing
  - H2 (Section Headers): Space Grotesk Semibold/24px/normal
  - H3 (Card Titles): Space Grotesk Medium/18px/normal
  - Body: Inter Regular/14px/1.5 line height
  - Metrics (Large Numbers): Space Grotesk Bold/36px/tight
  - Labels: Inter Medium/12px/uppercase/wide letter spacing

## Animations
Animations should reinforce data relationships and provide satisfying feedback. The feedstock mix visualization uses smooth morphing transitions (300ms ease-out) when ratios change. Metric changes use count-up animations for numbers. Scenario cards have subtle hover lifts. Loading states use pulsing gradients rather than spinners.

## Component Selection
- **Components**:
  - Card (shadcn): Scenario cards with hover states, metric display cards
  - Slider (shadcn): Feedstock ratio adjustment with custom track colors
  - Badge (shadcn): Status indicators, scenario tags
  - Tooltip (shadcn): Explanatory hovers for metrics and technical terms
  - Progress (shadcn): Reliability score visualization
  - Tabs (shadcn): Potential for switching between overview/detailed views
- **Customizations**:
  - Custom donut/pie chart for feedstock mix visualization using CSS/SVG
  - Animated metric counters
  - Gradient progress bars for emissions
- **States**:
  - Scenario cards: default, hover (lift + glow), selected (border highlight + checkmark)
  - Sliders: default, active (expanded thumb), disabled (grayed)
  - Metrics: stable (neutral), improving (green pulse), declining (amber)
- **Icon Selection**: 
  - Tree for wood pellets
  - Flame/Fire for methane
  - TrendUp/TrendDown for metric changes
  - ShieldCheck for reliability
  - Leaf for emissions
  - CurrencyDollar for costs
- **Spacing**: Base unit 4px, cards use p-6, gaps between sections 8, internal card gaps 4
- **Mobile**: Stack scenario cards vertically, feedstock visualization remains central, metrics in 2x2 grid, sliders full-width with larger touch targets
