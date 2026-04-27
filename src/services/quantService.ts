import { apiQuantProvider } from './providers/apiQuantProvider';
import { mockQuantProvider } from './providers/mockQuantProvider';
import type { QuantDataProvider } from './providers/types';

const providerMap: Record<string, QuantDataProvider> = {
  api: apiQuantProvider,
  mock: mockQuantProvider,
};

const activeProvider = providerMap[import.meta.env.VITE_DATA_PROVIDER ?? 'mock'] ?? mockQuantProvider;

export function getHomePageData() {
  return activeProvider.getHomePageData();
}

export function getMarketOverviewData() {
  return activeProvider.getMarketOverviewData();
}

export function getMarketCalendarData() {
  return activeProvider.getMarketCalendarData();
}

export function getQuotesCenterData() {
  return activeProvider.getQuotesCenterData();
}

export function getCapitalFlowData() {
  return activeProvider.getCapitalFlowData();
}
