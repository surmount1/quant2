import { Chart } from '../components/Chart';
import { DataTable, type Column } from '../components/DataTable';
import { MetricCard } from '../components/MetricCard';
import { LoadingState } from '../components/LoadingState';
import { SurfacePanel } from '../components/SurfacePanel';
import { getCapitalFlowData } from '../services/quantService';
import type { CapitalStockRow } from '../types/models';
import { useServiceData } from '../utils/useServiceData';

export function CapitalFlowPage() {
  const { data, loading } = useServiceData(getCapitalFlowData);

  if (loading || !data) {
    return <LoadingState />;
  }

  const sectorOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: 16, right: 16, top: 14, bottom: 12, containLabel: true },
    xAxis: {
      type: 'value',
      axisLabel: { color: '#73819c', formatter: '{value} 亿' },
      splitLine: { lineStyle: { color: '#e8edf5' } },
    },
    yAxis: {
      type: 'category',
      data: data.sectorFlows.map((item) => item.name),
      axisLabel: { color: '#42506a' },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'bar',
        data: data.sectorFlows.map((item) => ({ value: item.value, itemStyle: { color: item.tone === 'positive' ? '#2a6af2' : '#ff8b5d', borderRadius: 8 } })),
        barWidth: 16,
      },
    ],
  };

  const northboundOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: 10, right: 10, top: 20, bottom: 10, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.northboundTrend.map((item) => item.label),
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
        data: data.northboundTrend.map((item) => item.value),
        lineStyle: { width: 3, color: '#2a6af2' },
        itemStyle: { color: '#2a6af2' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(42, 106, 242, 0.24)' },
              { offset: 1, color: 'rgba(42, 106, 242, 0.03)' },
            ],
          },
        },
      },
    ],
  };

  const mixOption = {
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: ['52%', '76%'],
        label: { show: false },
        itemStyle: { borderColor: '#ffffff', borderWidth: 3 },
        data: data.institutionMix.map((item) => ({ value: item.value, name: item.name, itemStyle: { color: item.color } })),
      },
    ],
  };

  const columns: Column<CapitalStockRow>[] = [
    {
      key: 'symbol',
      label: '标的',
      render: (row) => (
        <div>
          <strong>{row.name}</strong>
          <div className="table-subtle">{row.symbol}</div>
        </div>
      ),
    },
    { key: 'netInflow', label: '净流入', align: 'right', render: (row) => <span className={`is-${row.tone}`}>{row.netInflow}</span> },
    { key: 'participation', label: '机构参与', align: 'right', render: (row) => row.participation },
    { key: 'close', label: '收盘价', align: 'right', render: (row) => row.close },
  ];

  return (
    <div className="page-shell">
      <section className="page-head">
        <div>
          <span className="page-head__eyebrow">Market / Capital Flow</span>
          <h1>资金流向</h1>
          <p>重点观察行业流向、北向节奏和机构参与结构，判断增量资金真实偏好。</p>
        </div>
        <div className="page-head__meta">
          <span className="pill">主力 + 北向 + 机构</span>
          <span className="page-head__meta-text">资金主线偏向电子和电力设备</span>
        </div>
      </section>

      <section className="metric-grid">
        {data.kpis.map((item) => (
          <MetricCard key={item.label} item={item} />
        ))}
      </section>

      <section className="flow-grid">
        <SurfacePanel title="行业净流入" eyebrow="Sectors" className="flow-grid__sectors">
          <Chart option={sectorOption} className="chart chart--wide" />
        </SurfacePanel>

        <SurfacePanel title="北向资金曲线" eyebrow="Northbound" className="flow-grid__northbound">
          <Chart option={northboundOption} className="chart chart--medium" />
        </SurfacePanel>

        <SurfacePanel title="机构参与结构" eyebrow="Mix" className="flow-grid__mix">
          <div className="split-panel is-vertical">
            <Chart option={mixOption} className="chart chart--donut" />
            <div className="legend-list">
              {data.institutionMix.map((item) => (
                <div key={item.name} className="legend-list__item">
                  <span className="legend-list__swatch" style={{ background: item.color }} />
                  <div>
                    <strong>{item.name}</strong>
                    <small>{item.value}%</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SurfacePanel>

        <SurfacePanel title="个股净流入榜" eyebrow="Stocks" className="flow-grid__stocks">
          <DataTable columns={columns} rows={data.stocks} compact />
        </SurfacePanel>

        <SurfacePanel title="时序脉冲" eyebrow="Timeline" className="flow-grid__timeline">
          <div className="timeline-list">
            {data.timeline.map((item) => (
              <article key={`${item.time}-${item.text}`} className="timeline-item is-medium">
                <span className="timeline-item__time">{item.time}</span>
                <div>
                  <h3>{item.text}</h3>
                </div>
                <span className={`pill ${item.tone === 'positive' ? '' : 'is-warm'}`}>{item.tone === 'positive' ? '流入' : '流出'}</span>
              </article>
            ))}
          </div>
        </SurfacePanel>
      </section>
    </div>
  );
}
