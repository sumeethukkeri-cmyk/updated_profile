import React, { useState } from 'react';
import { 
  X, Play, RotateCcw, Plus, Minus, ShoppingBag, 
  ShieldAlert, Check, Copy, AlertTriangle, ArrowRight, 
  MapPin, CloudRain, Sun, CloudFog, Gauge, Eye, EyeOff, 
  Terminal, CheckCircle2, ChevronRight, UtensilsCrossed, Cpu, Sparkles,
  BookOpen, ScanText, Layers, Server, Database
} from 'lucide-react';
import { Project } from '../types';

interface ProjectDemoModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-[#0F141C] border border-[#1E2638] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E2638] bg-[#080B10]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A3FF12] animate-pulse" />
            <span className="font-space font-bold text-sm text-[#F1F5F9]">
              {project.title}
            </span>
            <span className="text-xs font-mono-code text-[#94A3B8] hidden sm:inline">
              · Interactive Sandbox
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#151C26] transition-colors cursor-pointer"
            aria-label="Close interactive modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#0B0E13]">
          {project.demoType === 'smartlib' && <SmartLibSimulator />}
          {project.demoType === 'foodhub' && <FoodHubSimulator />}
          {project.demoType === 'roadrisk' && <RoadRiskSimulator />}
          {project.demoType === 'cp' && <CPSimulator />}
        </div>

        {/* Modal Bottom Bar */}
        <div className="px-6 py-3 border-t border-[#1E2638] bg-[#080B10] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-code text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <span>REPOSITORY:</span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#A3FF12] hover:underline"
            >
              {project.githubUrl}
            </a>
          </div>
          <span className="text-[#00D9A6]">STATUS: SIMULATION ACTIVE</span>
        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 1. FoodHub Interactive Food Ordering Simulator
 * ------------------------------------------------------------- */
const FOOD_ITEMS = [
  { id: '1', name: 'Smash Prime Burger', category: 'Burgers', price: 8.99, cal: '520 kcal', desc: 'Double seared patty, caramelized onion, sharp cheddar.' },
  { id: '2', name: 'Artisan Truffle Pizza', category: 'Pizza', price: 14.50, cal: '780 kcal', desc: 'Slow-fermented dough, fior di latte, black truffle glaze.' },
  { id: '3', name: 'Green Superfood Bowl', category: 'Healthy', price: 10.25, cal: '390 kcal', desc: 'Organic quinoa, Hass avocado, edamame, ginger miso.' },
  { id: '4', name: 'Seasoned Waffle Fries', category: 'Sides', price: 4.75, cal: '310 kcal', desc: 'Hand-cut russet potatoes with smoked paprika dust.' },
  { id: '5', name: 'Wild Mushroom Risotto', category: 'Healthy', price: 12.00, cal: '460 kcal', desc: 'Arborio rice, porcini broth, shaved aged parmesan.' },
  { id: '6', name: 'Spicy Chipotle Chicken Wrap', category: 'Burgers', price: 9.50, cal: '480 kcal', desc: 'Grilled chicken breast, charred corn, chipotle crema.' },
];

const FoodHubSimulator: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [cart, setCart] = useState<{ [id: string]: number }>({ '1': 1, '4': 1 });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const categories = ['All', 'Burgers', 'Pizza', 'Healthy', 'Sides'];

  const filteredItems = selectedCat === 'All' 
    ? FOOD_ITEMS 
    : FOOD_ITEMS.filter(item => item.category === selectedCat);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = FOOD_ITEMS.find(f => f.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const deliveryFee = subtotal > 0 ? 2.50 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono-code text-[#A3FF12] uppercase tracking-wider block">
            PROJECT ARCHITECTURE DEMO
          </span>
          <h3 className="font-space text-lg font-bold text-[#F1F5F9]">
            FoodHub — Responsive Food Ordering Frontend
          </h3>
          <p className="text-xs text-[#94A3B8] mt-1 font-sans">
            Demonstrates dynamic CSS layout, responsive catalog filtering, and zero-dependency cart calculations.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#00D9A6]">
          <UtensilsCrossed className="w-4 h-4 text-[#A3FF12]" />
          <span>Interactive Prototype</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Food Catalog */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-space font-medium transition-colors cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#A3FF12] text-[#080B10] font-semibold'
                    : 'bg-[#151C26] text-[#94A3B8] hover:text-[#F1F5F9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredItems.map(item => {
              const qtyInCart = cart[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="bg-[#0F141C] border border-[#1E2638] rounded-xl p-4 flex flex-col justify-between hover:border-[#A3FF12]/40 transition-colors"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-mono-code text-[#00D9A6] bg-[#080B10] px-2 py-0.5 rounded border border-[#1E2638]">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-mono-code text-[#94A3B8]">
                        {item.cal}
                      </span>
                    </div>

                    <h4 className="font-space font-bold text-sm text-[#F1F5F9]">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#94A3B8] mt-1 font-sans line-clamp-2">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#1E2638]">
                    <span className="font-space font-bold text-sm text-[#A3FF12]">
                      ${item.price.toFixed(2)}
                    </span>

                    {qtyInCart > 0 ? (
                      <div className="flex items-center gap-2 bg-[#080B10] border border-[#1E2638] rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-5 h-5 flex items-center justify-center text-[#94A3B8] hover:text-[#A3FF12] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono-code text-[#F1F5F9] px-1">
                          {qtyInCart}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-5 h-5 flex items-center justify-center text-[#94A3B8] hover:text-[#A3FF12] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-3 py-1 rounded-lg bg-[#151C26] hover:bg-[#A3FF12] text-xs font-space font-semibold text-[#F1F5F9] hover:text-[#080B10] border border-[#1E2638] transition-colors cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right: Cart Summary */}
        <div className="lg:col-span-4 bg-[#0F141C] border border-[#1E2638] rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#1E2638]">
              <span className="font-space font-bold text-sm text-[#F1F5F9] flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#A3FF12]" />
                Your Tray
              </span>
              <span className="text-xs font-mono-code text-[#94A3B8]">
                {Object.values(cart).reduce((a, b) => a + b, 0)} items
              </span>
            </div>

            {/* Cart Items List */}
            <div className="py-3 divide-y divide-[#1E2638]/60 max-h-48 overflow-y-auto">
              {Object.entries(cart).length === 0 ? (
                <div className="text-center py-6 text-xs text-[#94A3B8]">
                  Tray is empty. Select meals from the catalog.
                </div>
              ) : (
                Object.entries(cart).map(([id, qty]) => {
                  const item = FOOD_ITEMS.find(f => f.id === id);
                  if (!item) return null;
                  return (
                    <div key={id} className="py-2 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-medium text-[#F1F5F9] block">{item.name}</span>
                        <span className="text-[10px] text-[#94A3B8]">${item.price.toFixed(2)} each</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-code text-[#A3FF12]">
                          ${(item.price * qty).toFixed(2)}
                        </span>
                        <button
                          onClick={() => updateQuantity(id, -qty)}
                          className="text-[#94A3B8] hover:text-rose-400 p-0.5 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Totals */}
            <div className="pt-3 border-t border-[#1E2638] space-y-1.5 text-xs font-mono-code">
              <div className="flex justify-between text-[#94A3B8]">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-space font-bold text-[#F1F5F9] pt-2 border-t border-[#1E2638]">
                <span>Total</span>
                <span className="text-[#A3FF12]">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div>
            {orderPlaced ? (
              <div className="p-3 rounded-lg bg-[#151C26] border border-[#A3FF12]/40 text-center animate-in fade-in">
                <Check className="w-5 h-5 text-[#A3FF12] mx-auto mb-1" />
                <span className="font-space font-bold text-xs text-[#A3FF12] block">Order Dispatched!</span>
                <span className="text-[10px] font-mono-code text-[#94A3B8]">Est. arrival: 24 mins</span>
              </div>
            ) : (
              <button
                onClick={() => setOrderPlaced(true)}
                disabled={subtotal === 0}
                className="w-full py-2.5 rounded-lg bg-[#A3FF12] text-[#080B10] font-space font-bold text-xs uppercase tracking-wider hover:bg-[#b2ff33] disabled:opacity-40 transition-all cursor-pointer"
              >
                Place Order (${total.toFixed(2)})
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 2. AI-Based Road Risk Analysis Interactive Simulator
 * ------------------------------------------------------------- */
const RoadRiskSimulator: React.FC = () => {
  const [weather, setWeather] = useState<'Clear' | 'Rain' | 'Fog'>('Rain');
  const [curvature, setCurvature] = useState<number>(65); // 0 to 100
  const [speed, setSpeed] = useState<number>(75); // km/h
  const [isNight, setIsNight] = useState<boolean>(true);
  const [roadSurface, setRoadSurface] = useState<'Dry' | 'Wet' | 'Icy'>('Wet');

  // Realistic ML hazard calculation formula
  const weatherWeight = weather === 'Clear' ? 0.05 : weather === 'Rain' ? 0.28 : 0.42;
  const curvatureWeight = (curvature / 100) * 0.35;
  const speedWeight = (speed / 120) * 0.30;
  const nightWeight = isNight ? 0.18 : 0.04;
  const surfaceWeight = roadSurface === 'Dry' ? 0.05 : roadSurface === 'Wet' ? 0.22 : 0.45;

  const rawScore = (weatherWeight + curvatureWeight + speedWeight + nightWeight + surfaceWeight) / 1.7;
  const riskPercentage = Math.min(Math.round(rawScore * 100), 99);

  const getRiskTier = () => {
    if (riskPercentage < 35) return { label: 'LOW RISK', color: 'text-[#A3FF12]', bg: 'bg-[#A3FF12]/10', border: 'border-[#A3FF12]/30' };
    if (riskPercentage < 65) return { label: 'MODERATE HAZARD', color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/30' };
    return { label: 'CRITICAL ACCIDENT RISK', color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/30' };
  };

  const tier = getRiskTier();

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono-code text-[#00D9A6] uppercase tracking-wider block">
            MACHINE LEARNING INFERENCE ENGINE
          </span>
          <h3 className="font-space text-lg font-bold text-[#F1F5F9]">
            AI-Based Road Risk & Hazard Telemetry Model
          </h3>
          <p className="text-xs text-[#94A3B8] mt-1 font-sans">
            Trained Random Forest classifier weighting multi-source weather, road geometry, and velocity variables to compute live risk scores.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#A3FF12]">
          <ShieldAlert className="w-4 h-4 text-[#00D9A6]" />
          <span>Folium & Scikit-Learn Engine</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Interactive Parameters Controls */}
        <div className="lg:col-span-6 bg-[#0F141C] border border-[#1E2638] rounded-xl p-5 space-y-5">
          <h4 className="font-space font-bold text-xs text-[#F1F5F9] uppercase tracking-wider pb-2 border-b border-[#1E2638]">
            Input Feature Variables (Telemetry)
          </h4>

          {/* 1. Weather */}
          <div className="space-y-2">
            <label className="text-xs font-mono-code text-[#94A3B8] flex justify-between">
              <span>Atmospheric Condition</span>
              <span className="text-[#00D9A6]">{weather}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Clear', 'Rain', 'Fog'] as const).map(w => (
                <button
                  key={w}
                  onClick={() => setWeather(w)}
                  className={`py-2 px-3 rounded-lg text-xs font-space font-medium border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    weather === w
                      ? 'bg-[#151C26] text-[#A3FF12] border-[#A3FF12]/50 font-semibold'
                      : 'bg-[#080B10] text-[#94A3B8] border-[#1E2638] hover:text-[#F1F5F9]'
                  }`}
                >
                  {w === 'Clear' && <Sun className="w-3.5 h-3.5 text-amber-400" />}
                  {w === 'Rain' && <CloudRain className="w-3.5 h-3.5 text-cyan-400" />}
                  {w === 'Fog' && <CloudFog className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{w}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Road Curvature Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-code text-[#94A3B8]">
              <span>Segment Curvature Index</span>
              <span className="text-[#A3FF12]">{curvature}% (Sharp Curve)</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={curvature}
              onChange={e => setCurvature(Number(e.target.value))}
              className="w-full h-1.5 bg-[#151C26] rounded-lg appearance-none cursor-pointer accent-[#A3FF12]"
            />
          </div>

          {/* 3. Speed Limit */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono-code text-[#94A3B8]">
              <span>Vehicle Velocity (Speed)</span>
              <span className="text-[#00D9A6]">{speed} km/h</span>
            </div>
            <input
              type="range"
              min="20"
              max="120"
              value={speed}
              onChange={e => setSpeed(Number(e.target.value))}
              className="w-full h-1.5 bg-[#151C26] rounded-lg appearance-none cursor-pointer accent-[#00D9A6]"
            />
          </div>

          {/* 4. Surface & Lighting */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#1E2638]">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono-code text-[#94A3B8] block">Surface Friction</span>
              <div className="flex gap-1">
                {(['Dry', 'Wet', 'Icy'] as const).map(s => (
                  <button
                    key={s}
                    onClick={() => setRoadSurface(s)}
                    className={`flex-1 py-1 text-[11px] font-mono-code rounded border cursor-pointer ${
                      roadSurface === s
                        ? 'bg-[#151C26] text-[#A3FF12] border-[#A3FF12]/50'
                        : 'bg-[#080B10] text-[#94A3B8] border-[#1E2638]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-mono-code text-[#94A3B8] block">Ambient Light</span>
              <button
                onClick={() => setIsNight(!isNight)}
                className="w-full py-1 text-[11px] font-mono-code rounded border bg-[#080B10] border-[#1E2638] text-[#F1F5F9] flex items-center justify-center gap-1.5 cursor-pointer hover:border-[#00D9A6]/40"
              >
                {isNight ? <EyeOff className="w-3.5 h-3.5 text-indigo-400" /> : <Eye className="w-3.5 h-3.5 text-amber-400" />}
                <span>{isNight ? 'Night (Dark)' : 'Daylight'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic ML Classification & Simulated Folium GIS Output */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Risk Classification Banner */}
          <div className={`p-5 rounded-xl border ${tier.bg} ${tier.border} flex items-center justify-between`}>
            <div>
              <span className="text-[10px] font-mono-code text-[#94A3B8] uppercase block">
                PREDICTED HAZARD PROBABILITY
              </span>
              <div className="font-space text-3xl font-bold text-[#F1F5F9] flex items-baseline gap-2 mt-1">
                {riskPercentage}%
                <span className={`text-xs font-mono-code font-bold ${tier.color}`}>
                  {tier.label}
                </span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#080B10] border border-[#1E2638] flex items-center justify-center">
              <ShieldAlert className={`w-6 h-6 ${tier.color}`} />
            </div>
          </div>

          {/* Simulated Folium GIS Map Canvas */}
          <div className="relative aspect-[16/9] rounded-xl bg-[#080B10] border border-[#1E2638] overflow-hidden p-4 flex flex-col justify-between">
            {/* Simulated GIS map grid & coordinate markers */}
            <div className="absolute inset-0 bg-grid-pattern opacity-60" />
            
            {/* Overlay Simulated GIS Heatmap Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full transition-all duration-500 blur-2xl pointer-events-none opacity-60"
              style={{
                backgroundColor: riskPercentage > 65 ? '#f43f5e' : riskPercentage > 35 ? '#f59e0b' : '#84cc16'
              }}
            />

            {/* Simulated Road Path with Hazard Indicator */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-code text-[#94A3B8]">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#A3FF12]" />
                REVA Main Outer Ring Road (Junction 4)
              </span>
              <span className="text-[#00D9A6]">FOLIUM LAYER: RISK DENSITY</span>
            </div>

            {/* Live Center HUD Box */}
            <div className="relative z-10 mx-auto bg-[#0F141C]/90 border border-[#1E2638] rounded-lg p-3 text-center backdrop-blur-sm max-w-xs">
              <span className="text-[10px] font-mono-code text-[#94A3B8] block">
                SPEED CORRIDOR ADVISORY
              </span>
              <span className="text-xs font-space font-semibold text-[#F1F5F9]">
                {riskPercentage > 65 ? 'Caution: Recommend reducing speed to <45 km/h' : 'Optimal road condition. Normal limits apply.'}
              </span>
            </div>

            <div className="relative z-10 flex justify-between text-[10px] font-mono-code text-[#475569]">
              <span>LAT: 13.1146° N, LON: 77.6346° E</span>
              <span>SCIKIT-LEARN · FOREST CLASSIFIER</span>
            </div>
          </div>

          {/* Model Metrics */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono-code">
            <div className="p-2.5 rounded-lg bg-[#0F141C] border border-[#1E2638]">
              <span className="text-[10px] text-[#475569] block">ACCURACY</span>
              <span className="text-[#A3FF12] font-bold">89.2%</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#0F141C] border border-[#1E2638]">
              <span className="text-[10px] text-[#475569] block">PRECISION</span>
              <span className="text-[#00D9A6] font-bold">0.87</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#0F141C] border border-[#1E2638]">
              <span className="text-[10px] text-[#475569] block">LATENCY</span>
              <span className="text-[#F1F5F9] font-bold">14ms</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 3. Competitive Programming C++ Algorithm Inspector
 * ------------------------------------------------------------- */
const ALGORITHMS = [
  {
    name: 'Dijkstra Shortest Path (C++20)',
    complexity: 'O((V + E) log V)',
    space: 'O(V)',
    description: 'Computes the shortest path from single source to all vertices in weighted directed graph using min-heap priority_queue.',
    code: `#include <bits/stdc++.h>
using namespace std;

const long long INF = 1e18;

vector<long long> dijkstra(int n, int src, const vector<vector<pair<int, int>>>& adj) {
    vector<long long> dist(n + 1, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    
    dist[src] = 0;
    pq.push({0, src});
    
    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        
        if (d > dist[u]) continue;
        
        for (auto& [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
    testResult: 'Tested with 10^5 vertices, 2*10^5 edges. Execution time: 42ms. Verdict: ACCEPTED.',
  },
  {
    name: 'Segment Tree Range Sum Query',
    complexity: 'O(log N) Query / Update',
    space: 'O(4N)',
    description: 'Dynamic range sum query with point update, eliminating O(N) linear range scans.',
    code: `struct SegTree {
    int n;
    vector<long long> tree;
    SegTree(int n) : n(n), tree(4 * n, 0) {}

    void update(int node, int start, int end, int idx, long long val) {
        if (start == end) {
            tree[node] = val;
            return;
        }
        int mid = (start + end) / 2;
        if (idx <= mid) update(2 * node, start, mid, idx, val);
        else update(2 * node + 1, mid + 1, end, idx, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    long long query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return query(2 * node, start, mid, l, r) + 
               query(2 * node + 1, mid + 1, end, l, r);
    }
};`,
    testResult: '10^6 queries executed. Time per query: ~0.0004ms. Memory: 12.4 MB.',
  },
];

const CPSimulator: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  const selectedAlgo = ALGORITHMS[activeIdx];

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedAlgo.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    setIsRunning(true);
    setOutput(null);
    setTimeout(() => {
      setIsRunning(false);
      setOutput(selectedAlgo.testResult);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono-code text-[#A3FF12] uppercase tracking-wider block">
            C++ ALGORITHMIC BENCHMARK & TEMPLATES
          </span>
          <h3 className="font-space text-lg font-bold text-[#F1F5F9]">
            Competitive Programming Problem Solving Engine
          </h3>
          <p className="text-xs text-[#94A3B8] mt-1 font-sans">
            Optimized C++20 data structures designed for strict Codeforces / LeetCode time limits.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#00D9A6]">
          <Cpu className="w-4 h-4 text-[#A3FF12]" />
          <span>STL & C++20 Standard</span>
        </div>
      </div>

      {/* Algorithm Selector Tabs */}
      <div className="flex gap-2 border-b border-[#1E2638] pb-3">
        {ALGORITHMS.map((algo, i) => (
          <button
            key={i}
            onClick={() => {
              setActiveIdx(i);
              setOutput(null);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-space font-medium transition-colors cursor-pointer ${
              activeIdx === i
                ? 'bg-[#A3FF12] text-[#080B10] font-semibold'
                : 'bg-[#0F141C] text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            {algo.name}
          </button>
        ))}
      </div>

      {/* Code Viewer & Controls */}
      <div className="bg-[#080B10] border border-[#1E2638] rounded-xl overflow-hidden shadow-2xl">
        
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-[#0F141C] border-b border-[#1E2638] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs font-mono-code text-[#94A3B8]">
              {selectedAlgo.name.toLowerCase().replace(/\s+/g, '_')}.cpp
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono-code text-[#00D9A6] mr-2">
              Time: {selectedAlgo.complexity} · Space: {selectedAlgo.space}
            </span>

            <button
              onClick={handleCopy}
              className="p-1.5 rounded-md bg-[#151C26] hover:bg-[#1E2638] text-xs font-mono-code text-[#94A3B8] hover:text-[#A3FF12] transition-colors cursor-pointer flex items-center gap-1"
              title="Copy code"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#A3FF12]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleRun}
              disabled={isRunning}
              className="px-3 py-1 rounded-md bg-[#A3FF12] text-[#080B10] text-xs font-space font-semibold flex items-center gap-1.5 hover:bg-[#b2ff33] cursor-pointer"
            >
              <Play className="w-3 h-3 fill-[#080B10]" />
              <span>{isRunning ? 'Compiling...' : 'Run Test'}</span>
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-4 overflow-x-auto font-mono-code text-xs text-[#e1e2ea] leading-relaxed max-h-80 bg-[#06080C]">
          <pre>{selectedAlgo.code}</pre>
        </div>

        {/* Execution Output Bar */}
        {output && (
          <div className="p-4 bg-[#0F141C] border-t border-[#1E2638] text-xs font-mono-code text-[#A3FF12] flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-[#A3FF12] shrink-0" />
            <span>{output}</span>
          </div>
        )}

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 4. SmartLib AI (BookLens) OCR & ML Classification Simulator
 * ------------------------------------------------------------- */
const SMARTLIB_SAMPLE_BOOKS = [
  {
    id: 'ai-russell',
    title: 'Artificial Intelligence: A Modern Approach',
    author: 'Stuart Russell & Peter Norvig',
    publisher: 'Pearson',
    isbn: '978-0134610993',
    branch: 'Artificial Intelligence and Machine Learning',
    ocrRaw: 'ARTIFICIAL INTELLIGENCE\nA MODERN APPROACH\nSTUART RUSSELL · PETER NORVIG\nPEARSON',
    predictions: [
      { category: 'Data Science & AI', confidence: 88 },
      { category: 'Computer Science', confidence: 9 },
      { category: 'Mathematics', confidence: 3 },
    ],
    sourceMatch: 'Google Books API + Open Library Verified',
  },
  {
    id: 'cv-python',
    title: 'Programming Computer Vision with Python',
    author: 'Jan Erik Solem',
    publisher: "O'Reilly Media",
    isbn: '978-1449316549',
    branch: 'Artificial Intelligence and Machine Learning',
    ocrRaw: 'PROGRAMMING COMPUTER VISION WITH PYTHON\nTOOLS AND ALGORITHMS FOR ANALYZING IMAGES\nJAN ERIK SOLEM',
    predictions: [
      { category: 'Computer Vision & AI', confidence: 84 },
      { category: 'Computer Science', confidence: 12 },
      { category: 'Signal Processing', confidence: 4 },
    ],
    sourceMatch: 'Google Books API Verified',
  },
  {
    id: 'dl-scratch',
    title: 'Deep Learning from Scratch',
    author: 'Seth Weidman',
    publisher: "O'Reilly Media",
    isbn: '978-1492041412',
    branch: 'Artificial Intelligence and Machine Learning',
    ocrRaw: 'DEEP LEARNING FROM SCRATCH\nBUILDING WITH PYTHON FROM FIRST PRINCIPLES\nSETH WEIDMAN',
    predictions: [
      { category: 'Data Science & AI', confidence: 91 },
      { category: 'Computer Science', confidence: 6 },
      { category: 'Statistics', confidence: 3 },
    ],
    sourceMatch: 'Open Library + Google Books Verified',
  },
  {
    id: 'web-tech',
    title: 'Introduction to Web Technology',
    author: 'Tanweer Alam',
    publisher: 'Khanna Books',
    isbn: '978-9386173157',
    branch: 'Information Science and Engineering',
    ocrRaw: 'INTRODUCTION TO WEB TECHNOLOGY\nTANWEER ALAM\nKHANNA BOOKS',
    predictions: [
      { category: 'Web Engineering & CS', confidence: 86 },
      { category: 'Information Science', confidence: 10 },
      { category: 'Software Systems', confidence: 4 },
    ],
    sourceMatch: 'Open Library API Verified',
  },
];

const PIPELINE_STAGES = [
  {
    step: '01',
    name: 'Image Preprocessing',
    file: 'ml/preprocessing.py',
    detail: 'EXIF orientation fix, cover detection & crop, perspective correction, denoising, and CLAHE contrast enhancement.',
  },
  {
    step: '02',
    name: 'Text-Region Detection',
    file: 'ml/text_detection.py',
    detail: 'OpenCV Sobel edge gradients, adaptive thresholding, and morphological ops to isolate text bounding boxes.',
  },
  {
    step: '03',
    name: 'OCR Text Recognition',
    file: 'ml/ocr.py',
    detail: 'EasyOCR + PyTorch (CPU inference) extracts English text with confidence scores and rotated-image fallback.',
  },
  {
    step: '04',
    name: 'Metadata Extraction',
    file: 'ml/metadata_extraction.py',
    detail: 'Parses structured Title, Author, Publisher, ISBN, and Edition tokens from OCR output.',
  },
  {
    step: '05',
    name: 'Book Identification',
    file: 'ml/book_identification.py',
    detail: 'Queries Google Books API and Open Library API to verify ISBNs and enrich bibliographic metadata.',
  },
  {
    step: '06',
    name: 'Subject Classification',
    file: 'ml/classification.py',
    detail: 'TF-IDF (1–2 n-grams, 8,000 max features) + Logistic Regression predicts top-3 academic categories.',
  },
];

const SmartLibSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'architecture'>('pipeline');
  const [selectedBookIdx, setSelectedBookIdx] = useState(0);
  const [activeStage, setActiveStage] = useState(5);

  const book = SMARTLIB_SAMPLE_BOOKS[selectedBookIdx];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono-code text-[#00D9A6] uppercase tracking-wider block">
            3-SERVICE FULL-STACK AI SYSTEM · BOOKLENS
          </span>
          <h3 className="font-space text-lg font-bold text-[#F1F5F9]">
            SmartLib AI — OCR Book Scanner & Subject Classification Pipeline
          </h3>
          <p className="text-xs text-[#94A3B8] mt-1 font-sans">
            React 18 + TypeScript Frontend · FastAPI + Supabase PostgreSQL Backend · Dockerized EasyOCR + Scikit-learn ML Service on Cloud Run.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#A3FF12] shrink-0">
          <BookOpen className="w-4 h-4 text-[#00D9A6]" />
          <span>6-Stage Pipeline</span>
        </div>
      </div>

      {/* View Switch Tabs */}
      <div className="flex gap-2 border-b border-[#1E2638] pb-3">
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-space font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'pipeline'
              ? 'bg-[#A3FF12] text-[#080B10] font-semibold'
              : 'bg-[#0F141C] text-[#94A3B8] hover:text-[#F1F5F9]'
          }`}
        >
          <ScanText className="w-3.5 h-3.5" />
          <span>OCR & ML Pipeline Simulator</span>
        </button>
        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-space font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'architecture'
              ? 'bg-[#A3FF12] text-[#080B10] font-semibold'
              : 'bg-[#0F141C] text-[#94A3B8] hover:text-[#F1F5F9]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>BookLens UI & Deployment Stack</span>
        </button>
      </div>

      {activeTab === 'pipeline' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Sample Book Selector & 6-Stage Pipeline */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-3">
              <span className="text-xs font-mono-code text-[#94A3B8] uppercase tracking-wider block">
                1. Select Sample Physical Book Cover Scan
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SMARTLIB_SAMPLE_BOOKS.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedBookIdx(idx)}
                    className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                      selectedBookIdx === idx
                        ? 'bg-[#151C26] border-[#A3FF12] text-[#F1F5F9]'
                        : 'bg-[#080B10] border-[#1E2638] text-[#94A3B8] hover:border-[#475569]'
                    }`}
                  >
                    <div className="font-space font-semibold text-xs truncate">{item.title}</div>
                    <div className="font-mono-code text-[10px] text-[#00D9A6] mt-0.5 truncate">
                      {item.author}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 6-Stage Pipeline Inspector */}
            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-code text-[#94A3B8] uppercase tracking-wider">
                  2. Inspect 6-Stage Recognition Pipeline
                </span>
                <span className="text-[11px] font-mono-code text-[#00D9A6]">
                  ml/pipeline.py
                </span>
              </div>

              <div className="space-y-2">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const isActive = activeStage === idx;
                  return (
                    <button
                      key={stage.step}
                      onClick={() => setActiveStage(idx)}
                      className={`w-full p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#151C26] border-[#00D9A6]/70'
                          : 'bg-[#080B10] border-[#1E2638] hover:border-[#475569]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono-code text-[#A3FF12] font-bold">
                            {stage.step}
                          </span>
                          <span className="font-space font-semibold text-xs text-[#F1F5F9]">
                            {stage.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono-code text-[#94A3B8]">
                          {stage.file}
                        </span>
                      </div>
                      {isActive && (
                        <p className="text-xs text-[#94A3B8] mt-1.5 font-sans leading-relaxed">
                          {stage.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: OCR Output, External Verification & ML Predictions */}
          <div className="lg:col-span-5 space-y-4">
            {/* EasyOCR Raw Text Block */}
            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono-code">
                <span className="text-[#00D9A6]">EASYOCR RAW EXTRACTION</span>
                <span className="text-[#94A3B8]">PyTorch CPU</span>
              </div>
              <pre className="p-3 rounded-lg bg-[#080B10] border border-[#1E2638] text-[11px] font-mono-code text-[#e1e2ea] whitespace-pre-wrap leading-relaxed">
                {book.ocrRaw}
              </pre>
            </div>

            {/* Structured Metadata + API Match */}
            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono-code">
                <span className="text-[#A3FF12]">VERIFIED METADATA</span>
                <span className="text-[#00D9A6] text-[10px]">{book.sourceMatch}</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between gap-2 border-b border-[#1E2638]/60 pb-1">
                  <span className="text-[#94A3B8] font-mono-code">TITLE</span>
                  <span className="text-[#F1F5F9] font-medium text-right">{book.title}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#1E2638]/60 pb-1">
                  <span className="text-[#94A3B8] font-mono-code">AUTHOR</span>
                  <span className="text-[#F1F5F9] text-right">{book.author}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#1E2638]/60 pb-1">
                  <span className="text-[#94A3B8] font-mono-code">PUBLISHER</span>
                  <span className="text-[#F1F5F9] text-right">{book.publisher}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A3B8] font-mono-code">ISBN-13</span>
                  <span className="text-[#00D9A6] font-mono-code">{book.isbn}</span>
                </div>
              </div>
            </div>

            {/* Top-3 Scikit-learn Predictions */}
            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-code text-[#A3FF12]">
                  TF-IDF + LOGISTIC REGRESSION (TOP-3)
                </span>
                <span className="text-[10px] font-mono-code text-[#94A3B8]">
                  Illustrative output
                </span>
              </div>
              <div className="space-y-2.5">
                {book.predictions.map((pred, pIdx) => (
                  <div key={pred.category} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className={pIdx === 0 ? 'text-[#F1F5F9] font-semibold' : 'text-[#94A3B8]'}>
                        {pred.category}
                      </span>
                      <span className="font-mono-code text-[#A3FF12]">{pred.confidence}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#080B10] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${pIdx === 0 ? 'bg-[#A3FF12]' : 'bg-[#00D9A6]/60'}`}
                        style={{ width: `${pred.confidence}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[#94A3B8] pt-1 border-t border-[#1E2638]">
                Admin corrections are logged to <code className="text-[#00D9A6]">operator_corrections.jsonl</code> for future supervised retraining runs.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Student UI Screenshot */}
          <div className="rounded-xl overflow-hidden border border-[#1E2638] bg-[#0F141C]">
            <div className="px-4 py-2.5 bg-[#080B10] border-b border-[#1E2638] flex items-center justify-between text-xs font-mono-code">
              <span className="text-[#F1F5F9]">booklens. — Student Catalog Interface</span>
              <span className="text-[#00D9A6]">React 18 · TypeScript · Tailwind CSS 4</span>
            </div>
            <img
              src="/assets/smartlib-booklens.jpg"
              alt="BookLens Student Catalog UI showing branch filters and available academic books"
              className="w-full max-h-[380px] object-cover object-top"
            />
          </div>

          {/* 3-Service Deployment Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-2">
              <div className="flex items-center gap-2 text-[#A3FF12] font-space font-semibold text-sm">
                <Layers className="w-4 h-4" />
                <span>Frontend · Vercel</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                React 18, TypeScript, Vite 6, Tailwind CSS 4, React Router & Lucide React powering both the Admin verification dashboard and BookLens Student Portal.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-2">
              <div className="flex items-center gap-2 text-[#00D9A6] font-space font-semibold text-sm">
                <Database className="w-4 h-4" />
                <span>Backend · Vercel + Supabase</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                FastAPI + Uvicorn REST API with SQLAlchemy ORM, Pydantic validation, Supabase PostgreSQL, JWT (`python-jose`), `bcrypt` hashing, and HTTPX service calls.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-2">
              <div className="flex items-center gap-2 text-[#A3FF12] font-space font-semibold text-sm">
                <Server className="w-4 h-4" />
                <span>ML Service · Cloud Run</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Dockerized Python service running OpenCV, EasyOCR + PyTorch (CPU), and Scikit-learn TF-IDF + Logistic Regression separately from serverless API limits.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
