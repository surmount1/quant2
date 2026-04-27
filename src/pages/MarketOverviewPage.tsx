import { Chart } from '../components/Chart';
import { MetricCard } from '../components/MetricCard';
import { LoadingState } from '../components/LoadingState';
import { SurfacePanel } from '../components/SurfacePanel';
import { getMarketOverviewData } from '../services/quantService';
import { useServiceData } from '../utils/useServiceData';

export function MarketOverviewPage() {
  const { data, loading } = useServiceData(getMarketOverviewData);

  if (loading || !data) {
    return <LoadingState />;
  }

  const trendOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: 16, right: 16, top: 20, bottom: 12, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.trend.map((item) => item.label),
      axisLabel: { color: '#73819c' },
      axisLine: { lineStyle: { color: '#d8deea' } },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#73819c', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#e8edf5' } },
    },
    series: [
      {
        type: 'line',
        smooth: true,
        data: data.trend.map((item) => item.value),
        lineStyle: { width: 3, color: '#1bbf9f' },
        itemStyle: { color: '#1bbf9f' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(27, 191, 159, 0.28)' },
              { offset: 1, color: 'rgba(27, 191, 159, 0.02)' },
            ],
          },
        },
      },
    ],
  };

  const breadthOption = {
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: ['52%', '74%'],
        label: { show: false },
        data: data.breadth.map((item) => ({ value: item.value, name: item.name, itemStyle: { color: item.color } })),
      },
    ],
  };

  return (
    <div className="page-shell">
      <section className="page-head">
        <div>
          <span className="page-head__eyebrow">Market / Overview</span>
          <h1>市场概览</h1>
          <p>聚合指数走势、市场宽度、行业热区与消息流，快速完成盘面判断。</p>
        </div>
        <div className="page-head__meta">
          <span className="pill">A 股主盘</span>
          <span className="page-head__meta-text">跨市场情绪已同步</span>
        </div>
      </section>

      <section className="metric-grid">
        {data.kpis.map((item) => (
          <MetricCard key={item.label} item={item} />
        ))}
      </section>

      <section className="market-grid">
        <SurfacePanel title="指数走势" eyebrow="Trend" className="market-grid__trend" action={<span className="pill is-soft">沪深 300</span>}>
          <Chart option={trendOption} className="chart chart--wide" />
        </SurfacePanel>

        <SurfacePanel title="市场宽度" eyebrow="Breadth" className="market-grid__breadth">
          <div className="split-panel is-vertical">
            <Chart option={breadthOption} className="chart chart--donut" />
            <div className="breadth-list">
              {data.breadth.map((item) => (
                <div key={item.name} className="breadth-list__item">
                  <span className="legend-list__swatch" style={{ background: item.color }} />
                  <strong>{item.name}</strong>
                  <small>{item.value}</small>
                </div>
              ))}
            </div>
          </div>
        </SurfacePanel>

        <SurfacePanel title="行业热区" eyebrow="Sectors" className="market-grid__sectors">
          <div className="heat-grid heat-grid--wide">
            {data.sectors.map((item) => (
              <article key={item.name} className={`heat-cell is-${item.tone}`}>
                <span>{item.name}</span>
                <strong>{item.value}</strong>
                <small>{item.change}</small>
              </article>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel title="异动榜" eyebrow="Momentum" className="market-grid__movers">
          <div className="rank-list">
            {data.movers.map((item, index) => (
              <article key={item.name} className="rank-item">
                <span className="rank-item__index">0{index + 1}</span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
                <div className="rank-item__meta">
                  <strong>{item.score}</strong>
                  <small className={`is-${item.tone}`}>{item.change}</small>
                </div>
              </article>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel title="消息流" eyebrow="News" className="market-grid__news">
          <div className="news-list">
            {data.news.map((item) => (
              <article key={`${item.time}-${item.title}`} className="news-item">
                <span>{item.time}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.source}</p>
                </div>
              </article>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel title="资金面摘要" eyebrow="Flow" className="market-grid__flows">
          <div className="flow-list">
            {data.flows.map((item) => (
              <article key={item.name} className="flow-item">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.ratio}</p>
                </div>
                <strong className={`is-${item.tone}`}>{item.inflow}</strong>
              </article>
            ))}
          </div>
        </SurfacePanel>
      </section>
    </div>
  );
}
