import type { AxiosResponse } from 'axios';
import { apiClient } from '../apiClient';
import type { QuantDataProvider } from './types';

function unwrapResponse<T>(request: Promise<AxiosResponse<T>>): Promise<T> {
  return request.then((response) => response.data);
}

export const apiQuantProvider: QuantDataProvider = {
  getHomePageData() {
    return unwrapResponse(apiClient.get('/dashboard/home'));
  },
  getMarketOverviewData() {
    return unwrapResponse(apiClient.get('/market/overview'));
  },
  getMarketCalendarData() {
    return unwrapResponse(apiClient.get('/market/calendar'));
  },
  getQuotesCenterData() {
    return unwrapResponse(apiClient.get('/market/quotes'));
  },
  getCapitalFlowData() {
    return unwrapResponse(apiClient.get('/market/capital-flow'));
  },
};