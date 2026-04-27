export type Tone = 'positive' | 'negative' | 'neutral';
export type Importance = 'high' | 'medium' | 'low';

export interface KpiCard {
  label: string;
  value: string;
  delta: string;
  direction: Tone;
  note?: string;
  series?: number[];
}

export interface SeriesPoint {
  label: string;
  value: number;
}

export interface PieSlice {
  name: string;
  value: number;
  color: string;
}

export interface HeatCell {
  name: string;
  value: string;
  change: string;
  tone: Tone;
}

export interface StrategyCard {
  name: string;
  style: string;
  pnl: string;
  turnover: string;
  risk: string;
  status: string;
}

export interface AlertItem {
  title: string;
  description: string;
  time: string;
  tone: Tone;
}

export interface TimelineItem {
  time: string;
  title: string;
  category: string;
  importance: Importance;
  description: string;
}

export interface RankedRow {
  name: string;
  score: string;
  change: string;
  detail: string;
  tone: Tone;
}

export interface NewsItem {
  time: string;
  title: string;
  source: string;
}

export interface FlowRow {
  name: string;
  inflow: string;
  ratio: string;
  tone: Tone;
}

export interface CalendarDay {
  label: number;
  outside?: boolean;
  focus?: boolean;
  density: 'none' | 'light' | 'busy';
  tags?: string[];
}

export interface EarningsItem {
  date: string;
  company: string;
  focus: string;
  status: string;
}

export interface PolicyWindow {
  title: string;
  date: string;
  level: Importance;
  note: string;
}

export interface WatchItem {
  name: string;
  symbol: string;
  last: string;
  change: string;
  tone: Tone;
}

export interface QuoteRow {
  symbol: string;
  name: string;
  last: string;
  change: string;
  turnover: string;
  volume: string;
  amplitude: string;
  signal: string;
  tone: Tone;
}

export interface DepthRow {
  label: string;
  price: string;
  quantity: string;
  tone: Tone;
}

export interface SectorPulse {
  name: string;
  heat: string;
  change: string;
  tone: Tone;
}

export interface FlowBar {
  name: string;
  value: number;
  tone: Tone;
}

export interface CapitalStockRow {
  symbol: string;
  name: string;
  netInflow: string;
  participation: string;
  close: string;
  tone: Tone;
}

export interface FlowEvent {
  time: string;
  text: string;
  tone: Tone;
}

export interface HomePageData {
  headline: {
    title: string;
    subtitle: string;
    updateTime: string;
  };
  kpis: KpiCard[];
  equityCurve: SeriesPoint[];
  allocation: PieSlice[];
  strategies: StrategyCard[];
  factors: HeatCell[];
  alerts: AlertItem[];
  schedule: TimelineItem[];
}

export interface MarketOverviewData {
  kpis: KpiCard[];
  trend: SeriesPoint[];
  breadth: PieSlice[];
  sectors: HeatCell[];
  movers: RankedRow[];
  news: NewsItem[];
  flows: FlowRow[];
}

export interface MarketCalendarData {
  monthLabel: string;
  days: CalendarDay[];
  events: TimelineItem[];
  earnings: EarningsItem[];
  policyWindows: PolicyWindow[];
}

export interface QuotesCenterData {
  kpis: KpiCard[];
  watchlist: WatchItem[];
  quotes: QuoteRow[];
  intraday: SeriesPoint[];
  depth: DepthRow[];
  sectors: SectorPulse[];
}

export interface CapitalFlowData {
  kpis: KpiCard[];
  sectorFlows: FlowBar[];
  northboundTrend: SeriesPoint[];
  institutionMix: PieSlice[];
  stocks: CapitalStockRow[];
  timeline: FlowEvent[];
}
