import { startTransition, useDeferredValue, useState } from 'react';
import { Chart } from '../components/Chart';
import { DataTable, type Column } from '../components/DataTable';
import { MetricCard } from '../components/MetricCard';
import { LoadingState } from '../components/LoadingState';
import { SurfacePanel } from '../components/SurfacePanel';
import { getQuotesCenterData } from '../services/quantService';
import type { QuoteRow } from '../types/models';
import { useServiceData } from '../utils/useServiceData';

export function QuotesCenterPage() {
  const { data, loading } = useServiceData(getQuotesCenterData);
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search.trim().toLowerCase());

  if (loading || !data) {
    return <LoadingState />;
  }

  const rows = data.quotes.filter((item) => {
    if (!deferredSearch) {
      return true;
    }

    return `${item.symbol} ${item.name} ${item.signal}`.toLowerCase().includes(deferredSearch);
  });

  const intradayOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: 10, right: 10, top: 16, bottom: 10, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.intraday.map((item) => item.label),
      axisLabel: { color: '#73819c' },
      axisLine: { lineStyle: { color: '#d8deea' } },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#73819c' },
      splitLine: { lineStyle: { color: '#e8edf5' } },
    },
    series: [
      {
        type: 'line',
        smooth: true,
        data: data.intraday.map((item) => item.value),
        lineStyle: { width: 3, color: '#ff8b5d' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(255, 139, 93, 0.24)' },
              { offset: 1, color: 'rgba(255, 139, 93, 0.03)' },
            ],
          },
        },
        itemStyle: { color: '#ff8b5d' },
      },
    ],
  };

  const columns: Column<QuoteRow>[] = [
    {
      key: 'symbol',
      label: '代码',
      render: (row) => (
        <div>
          <strong>{row.symbol}</strong>
          <div className="table-subtle">{row.name}</div>
        </div>
      ),
    },
    { key: 'last', label: '最新价', align: 'right', render: (row) => row.last },
    { key: 'change', label: '涨跌幅', align: 'right', render: (row) => <span className={`is-${row.tone}`}>{row.change}</span> },
    { key: 'turnover', label: '成交额', align: 'right', render: (row) => row.turnover },
    { key: 'volume', label: '成交量', align: 'right', render: (row) => row.volume },
    { key: 'amplitude', label: '振幅', align: 'right', render: (row) => row.amplitude },
    { key: 'signal', label: '信号', render: (row) => <span className="pill is-soft">{row.signal}</span> },
  ];

  return (
    <div className="page-shell">
      <section className="page-head">
        <div>
          <span className="page-head__eyebrow">Market / Quotes Center</span>
          <h1>行情中心</h1>
          <p>通过搜索、盘口快照和核心标的列表，快速定位日内最值得盯盘的对象。</p>
        </div>
        <div className="page-head__meta">
          <span className="pill">自选池 + 盘口</span>
          <span className="page-head__meta-text">实时 UI 使用 mock 数据演示</span>
        </div>
      </section>

      <section className="metric-grid">
        {data.kpis.map((item) => (
          <MetricCard key={item.label} item={item} />
        ))}
      </section>

      <section className="quotes-grid">
        <SurfacePanel title="自选雷达" eyebrow="Watchlist" className="quotes-grid__watchlist">
          <div className="watch-list">
            {data.watchlist.map((item) => (
              <article key={item.symbol} className="watch-list__item">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.symbol}</p>
                </div>
                <div className="watch-list__meta">
                  <strong>{item.last}</strong>
                  <small className={`is-${item.tone}`}>{item.change}</small>
                </div>
              </article>
            ))}
          </div>
          <div className="sector-pulse">
            {data.sectors.map((item) => (
              <article key={item.name} className={`sector-pulse__item is-${item.tone}`}>
                <strong>{item.name}</strong>
                <span>{item.heat}</span>
                <small>{item.change}</small>
              </article>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel
          title="核心标的行情"
          eyebrow="Quotes"
          className="quotes-grid__table"
          action={
            <label className="table-search" aria-label="搜索标的">
              <input
                value={search}
                onChange={(event) => {
                  const value = event.target.value;
                  startTransition(() => setSearch(value));
                }}
                placeholder="搜索代码 / 名称 / 信号"
              />
            </label>
          }
        >
          <DataTable columns={columns} rows={rows} />
        </SurfacePanel>

        <SurfacePanel title="分时走势" eyebrow="Intraday" className="quotes-grid__intraday">
          <Chart option={intradayOption} className="chart chart--medium" />
        </SurfacePanel>

        <SurfacePanel title="盘口深度" eyebrow="Depth" className="quotes-grid__depth">
          <div className="depth-list">
            {data.depth.map((item) => (
              <article key={item.label} className="depth-list__item">
                <span>{item.label}</span>
                <strong>{item.price}</strong>
                <small className={`is-${item.tone}`}>{item.quantity}</small>
              </article>
            ))}
          </div>
        </SurfacePanel>
      </section>
    </div>
  );
}
