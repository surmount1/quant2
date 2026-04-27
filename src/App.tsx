import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { LoadingState } from './components/LoadingState';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const MarketOverviewPage = lazy(() =>
  import('./pages/MarketOverviewPage').then((module) => ({ default: module.MarketOverviewPage })),
);
const MarketCalendarPage = lazy(() =>
  import('./pages/MarketCalendarPage').then((module) => ({ default: module.MarketCalendarPage })),
);
const QuotesCenterPage = lazy(() =>
  import('./pages/QuotesCenterPage').then((module) => ({ default: module.QuotesCenterPage })),
);
const CapitalFlowPage = lazy(() =>
  import('./pages/CapitalFlowPage').then((module) => ({ default: module.CapitalFlowPage })),
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingState />}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<HomePage />} />
            <Route path="market/overview" element={<MarketOverviewPage />} />
            <Route path="market/calendar" element={<MarketCalendarPage />} />
            <Route path="market/quotes" element={<QuotesCenterPage />} />
            <Route path="market/capital-flow" element={<CapitalFlowPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
