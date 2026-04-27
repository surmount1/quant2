import {
  capitalFlowData,
  homePageData,
  marketCalendarData,
  marketOverviewData,
  quotesCenterData,
} from '../../mocks/quantData';
import type { QuantDataProvider } from './types';

const MOCK_LATENCY = 120;

function resolveMock<T>(data: T): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(data), MOCK_LATENCY);
  });
}

export const mockQuantProvider: QuantDataProvider = {
  getHomePageData() {
    return resolveMock(homePageData);
  },
  getMarketOverviewData() {
    return resolveMock(marketOverviewData);
  },
  getMarketCalendarData() {
    return resolveMock(marketCalendarData);
  },
  getQuotesCenterData() {
    return resolveMock(quotesCenterData);
  },
  getCapitalFlowData() {
    return resolveMock(capitalFlowData);
  },
};