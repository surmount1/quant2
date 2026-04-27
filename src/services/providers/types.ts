import type {
  CapitalFlowData,
  HomePageData,
  MarketCalendarData,
  MarketOverviewData,
  QuotesCenterData,
} from '../../types/models';

export interface QuantDataProvider {
  getHomePageData(): Promise<HomePageData>;
  getMarketOverviewData(): Promise<MarketOverviewData>;
  getMarketCalendarData(): Promise<MarketCalendarData>;
  getQuotesCenterData(): Promise<QuotesCenterData>;
  getCapitalFlowData(): Promise<CapitalFlowData>;
}