import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { 
  Tree, 
  Flame, 
  TrendUp, 
  TrendDown, 
  ShieldCheck, 
  Leaf, 
  CurrencyDollar,
  Lightning,
  Warning,
  CheckCircle
} from "@phosphor-icons/react"
import { motion, AnimatePresence } from "framer-motion"

interface Scenario {
  id: string
  name: string
  description: string
  woodRatio: number
  costMultiplier: number
  emissionsMultiplier: number
  reliabilityScore: number
  tag: string
  tagColor: string
}

const scenarios: Scenario[] = [
  {
    id: "baseline",
    name: "Baseline Operations",
    description: "Standard dual-feedstock mix optimized for current market conditions",
    woodRatio: 55,
    costMultiplier: 1.0,
    emissionsMultiplier: 1.0,
    reliabilityScore: 94,
    tag: "Current",
    tagColor: "bg-primary"
  },
  {
    id: "wood-spike",
    name: "Wood Price Spike",
    description: "European export demand drives pellet prices up 40%",
    woodRatio: 30,
    costMultiplier: 0.92,
    emissionsMultiplier: 1.15,
    reliabilityScore: 91,
    tag: "Market",
    tagColor: "bg-wood"
  },
  {
    id: "dairy-partnership",
    name: "New Dairy Partnership",
    description: "Expanded methane capture from regional dairy operations",
    woodRatio: 35,
    costMultiplier: 0.85,
    emissionsMultiplier: 1.25,
    reliabilityScore: 96,
    tag: "Growth",
    tagColor: "bg-methane"
  },
  {
    id: "carbon-policy",
    name: "Carbon Credit Boost",
    description: "New policy increases methane capture credits by 50%",
    woodRatio: 25,
    costMultiplier: 0.78,
    emissionsMultiplier: 1.35,
    reliabilityScore: 89,
    tag: "Policy",
    tagColor: "bg-accent"
  }
]

const baseMetrics = {
  cost: 2.4,
  emissions: 12500,
  reliability: 94
}

function AnimatedNumber({ value, decimals = 0, prefix = "", suffix = "" }: { 
  value: number
  decimals?: number
  prefix?: string
  suffix?: string 
}) {
  const [displayValue, setDisplayValue] = useState(value)
  
  useEffect(() => {
    const duration = 500
    const steps = 30
    const increment = (value - displayValue) / steps
    let current = displayValue
    let step = 0
    
    const timer = setInterval(() => {
      step++
      current += increment
      setDisplayValue(current)
      if (step >= steps) {
        setDisplayValue(value)
        clearInterval(timer)
      }
    }, duration / steps)
    
    return () => clearInterval(timer)
  }, [value])
  
  return <span>{prefix}{displayValue.toFixed(decimals)}{suffix}</span>
}

function FeedstockMixVisualization({ woodRatio }: { woodRatio: number }) {
  const methaneRatio = 100 - woodRatio
  const circumference = 2 * Math.PI * 80
  const woodDash = (woodRatio / 100) * circumference
  const methaneDash = (methaneRatio / 100) * circumference
  
  return (
    <div className="relative w-56 h-56 mx-auto">
      <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
        <motion.circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          strokeWidth="24"
          className="stroke-wood"
          initial={false}
          animate={{
            strokeDasharray: `${woodDash} ${circumference}`,
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        <motion.circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          strokeWidth="24"
          className="stroke-methane"
          initial={false}
          animate={{
            strokeDasharray: `${methaneDash} ${circumference}`,
            strokeDashoffset: -woodDash,
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Energy Mix</span>
        <span className="text-3xl font-bold font-heading text-foreground">{woodRatio}%</span>
        <span className="text-xs text-muted-foreground">Wood</span>
      </div>
    </div>
  )
}

function MetricCard({ 
  title, 
  value, 
  baseline, 
  icon: Icon, 
  format,
  tooltip
}: { 
  title: string
  value: number
  baseline: number
  icon: React.ElementType
  format: (v: number) => { value: number; decimals: number; prefix: string; suffix: string }
  tooltip: string
}) {
  const change = ((value - baseline) / baseline) * 100
  const isPositive = title === "Operational Cost" ? change < 0 : change > 0
  const formatted = format(value)
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card className="bg-card border-border hover:border-primary/50 transition-colors cursor-help">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg bg-secondary">
                  <Icon className="w-5 h-5 text-primary" weight="duotone" />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={change.toFixed(1)}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`flex items-center gap-1 text-sm font-medium ${
                      isPositive ? "text-methane" : change === 0 ? "text-muted-foreground" : "text-wood"
                    }`}
                  >
                    {change !== 0 && (
                      isPositive ? <TrendUp className="w-4 h-4" /> : <TrendDown className="w-4 h-4" />
                    )}
                    <span>{change > 0 ? "+" : ""}{change.toFixed(1)}%</span>
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{title}</p>
              <p className="text-2xl font-bold font-heading">
                <AnimatedNumber 
                  value={formatted.value} 
                  decimals={formatted.decimals}
                  prefix={formatted.prefix}
                  suffix={formatted.suffix}
                />
              </p>
            </CardContent>
          </Card>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-xs">
          <p>{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

function ScenarioCard({ 
  scenario, 
  isSelected, 
  onClick 
}: { 
  scenario: Scenario
  isSelected: boolean
  onClick: () => void 
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card 
        className={`cursor-pointer transition-all duration-200 ${
          isSelected 
            ? "border-primary bg-primary/10 shadow-lg shadow-primary/20" 
            : "border-border hover:border-muted-foreground/50 bg-card"
        }`}
        onClick={onClick}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <Badge className={`${scenario.tagColor} text-xs`}>{scenario.tag}</Badge>
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                <CheckCircle className="w-5 h-5 text-primary" weight="fill" />
              </motion.div>
            )}
          </div>
          <h3 className="font-heading font-semibold text-foreground mb-1">{scenario.name}</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">{scenario.description}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function FeedstockLegend({ woodRatio }: { woodRatio: number }) {
  return (
    <div className="flex justify-center gap-8 mt-4">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-wood" />
        <Tree className="w-4 h-4 text-wood" weight="duotone" />
        <span className="text-sm text-muted-foreground">Wood Pellets</span>
        <span className="text-sm font-semibold text-foreground">{woodRatio}%</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-methane" />
        <Flame className="w-4 h-4 text-methane" weight="duotone" />
        <span className="text-sm text-muted-foreground">Methane</span>
        <span className="text-sm font-semibold text-foreground">{100 - woodRatio}%</span>
      </div>
    </div>
  )
}

export default function App() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(scenarios[0])
  const [manualMode, setManualMode] = useState(false)
  const [woodRatio, setWoodRatio] = useState(selectedScenario.woodRatio)
  
  const isExtremeRatio = woodRatio < 15 || woodRatio > 85
  
  const currentCost = manualMode 
    ? baseMetrics.cost * (1 + (woodRatio - 55) * 0.008)
    : baseMetrics.cost * selectedScenario.costMultiplier
    
  const currentEmissions = manualMode
    ? baseMetrics.emissions * (1 + (55 - woodRatio) * 0.008)
    : baseMetrics.emissions * selectedScenario.emissionsMultiplier
    
  const currentReliability = manualMode
    ? Math.max(75, 94 - Math.abs(woodRatio - 50) * 0.15)
    : selectedScenario.reliabilityScore

  const handleScenarioSelect = (scenario: Scenario) => {
    setSelectedScenario(scenario)
    setManualMode(false)
    setWoodRatio(scenario.woodRatio)
  }
  
  const handleSliderChange = (value: number[]) => {
    setWoodRatio(value[0])
    setManualMode(true)
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/20">
              <Lightning className="w-6 h-6 text-primary" weight="fill" />
            </div>
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
              Agrion Energy
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Dual-Feedstock Scenario Modeling — See how our adaptive strategy maintains resilience across market conditions
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1 space-y-3">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground font-medium mb-4">
              Select Scenario
            </h2>
            {scenarios.map((scenario) => (
              <ScenarioCard
                key={scenario.id}
                scenario={scenario}
                isSelected={!manualMode && selectedScenario.id === scenario.id}
                onClick={() => handleScenarioSelect(scenario)}
              />
            ))}
          </div>

          <div className="lg:col-span-2">
            <Card className="bg-card border-border mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-heading flex items-center justify-between">
                  <span>Feedstock Mix Optimization</span>
                  {manualMode && (
                    <Badge variant="outline" className="text-xs">Manual Override</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeedstockMixVisualization woodRatio={woodRatio} />
                <FeedstockLegend woodRatio={woodRatio} />
                
                <div className="mt-8 px-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">Adjust Mix Manually</span>
                    {isExtremeRatio && (
                      <div className="flex items-center gap-1 text-wood text-xs">
                        <Warning className="w-4 h-4" />
                        <span>Single-source risk elevated</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <Tree className="w-5 h-5 text-wood" weight="duotone" />
                    <Slider
                      value={[woodRatio]}
                      onValueChange={handleSliderChange}
                      min={10}
                      max={90}
                      step={1}
                      className="flex-1"
                    />
                    <Flame className="w-5 h-5 text-methane" weight="duotone" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-3 gap-4">
              <MetricCard
                title="Operational Cost"
                value={currentCost}
                baseline={baseMetrics.cost}
                icon={CurrencyDollar}
                format={(v) => ({ value: v, decimals: 2, prefix: "$", suffix: "M/yr" })}
                tooltip="Annual operational costs including feedstock procurement, processing, and logistics"
              />
              <MetricCard
                title="Emissions Avoided"
                value={currentEmissions}
                baseline={baseMetrics.emissions}
                icon={Leaf}
                format={(v) => ({ value: v / 1000, decimals: 1, prefix: "", suffix: "k tCO₂e" })}
                tooltip="Total greenhouse gas emissions prevented through methane capture and wood waste diversion"
              />
              <MetricCard
                title="Supply Reliability"
                value={currentReliability}
                baseline={baseMetrics.reliability}
                icon={ShieldCheck}
                format={(v) => ({ value: v, decimals: 1, prefix: "", suffix: "%" })}
                tooltip="Probability of maintaining uninterrupted energy delivery under supply chain disruptions"
              />
            </div>

            <Card className="mt-6 bg-secondary/50 border-border">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/20 shrink-0">
                    <ShieldCheck className="w-5 h-5 text-primary" weight="duotone" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      Dual-Feedstock Advantage
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {manualMode ? (
                        `At ${woodRatio}% wood / ${100 - woodRatio}% methane, operations ${
                          isExtremeRatio 
                            ? "approach single-source risk thresholds. Diversity benefits are reduced."
                            : "maintain strong resilience with balanced feedstock diversity."
                        }`
                      ) : (
                        selectedScenario.id === "baseline"
                          ? "Our balanced mix ensures continuous operations regardless of individual feedstock disruptions."
                          : selectedScenario.id === "wood-spike"
                          ? "Shifting to methane-heavy operations absorbs wood price volatility while maintaining delivery commitments."
                          : selectedScenario.id === "dairy-partnership"
                          ? "Expanded methane access improves economics and boosts emissions capture from agricultural sources."
                          : "Policy incentives make methane capture economically optimal while maximizing environmental credits."
                      )}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
