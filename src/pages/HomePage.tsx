import { Chart } from '../components/Chart';
import { MetricCard } from '../components/MetricCard';
import { LoadingState } from '../components/LoadingState';
import { SurfacePanel } from '../components/SurfacePanel';
import { getHomePageData } from '../services/quantService';
import { useServiceData } from '../utils/useServiceData';

export function HomePage() {
  const { data, loading } = useServiceData(getHomePageData);

  if (loading || !data) {
    return <LoadingState />;
  }

  const curveOption = {
    tooltip: { trigger: 'axis' },
    grid: { left: 12, right: 12, top: 18, bottom: 12, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.equityCurve.map((item) => item.label),
      axisLine: { lineStyle: { color: '#d8deea' } },
      axisLabel: { color: '#73819c' },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#e8edf5' } },
      axisLabel: { color: '#73819c' },
    },
    series: [
      {
        data: data.equityCurve.map((item) => item.value),
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { width: 3, color: '#2a6af2' },
        itemStyle: { color: '#2a6af2', borderColor: '#ffffff', borderWidth: 2 },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(42, 106, 242, 0.26)' },
              { offset: 1, color: 'rgba(42, 106, 242, 0.02)' },
            ],
          },
        },
      },
    ],
  };

  const allocationOption = {
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: ['55%', '78%'],
        center: ['50%', '52%'],
        padAngle: 2,
        label: { show: false },
        itemStyle: { borderColor: '#ffffff', borderWidth: 4 },
        data: data.allocation.map((item) => ({ value: item.value, name: item.name, itemStyle: { color: item.color } })),
      },
    ],
  };

  return (
    <div className="page-shell">
      <section className="page-head">
        <div>
          <span className="page-head__eyebrow">Home / Overview</span>
          <h1>{data.headline.title}</h1>
          <p>{data.headline.subtitle}</p>
        </div>
        <div className="page-head__meta">
          <span className="status-pill is-strong">盘前模式</span>
          <span className="page-head__meta-text">{data.headline.updateTime}</span>
        </div>
      </section>

      <section className="metric-grid">
        {data.kpis.map((item) => (
          <MetricCard key={item.label} item={item} />
        ))}
      </section>

      <section className="home-grid">
        <SurfacePanel title="组合权益曲线" eyebrow="Performance" className="home-grid__hero" action={<span className="pill">近 7 日</span>}>
          <div className="hero-panel">
            <div className="hero-panel__copy">
              <span className="hero-panel__tag">Alpha Pulse</span>
              <h3>权益曲线延续温和抬升</h3>
              <p>强势来自北向驱动和 AI 主题因子共振。组合回撤维持在低位，适合继续保持进攻仓位。</p>
              <div className="hero-panel__stats">
                <div>
                  <span>累计收益</span>
                  <strong>+3.04%</strong>
                </div>
                <div>
                  <span>滚动 Sharpe</span>
                  <strong>1.27</strong>
                </div>
                <div>
                  <span>最大回撤</span>
                  <strong>-0.81%</strong>
                </div>
              </div>
            </div>
            <Chart option={curveOption} className="chart chart--hero" />
          </div>
        </SurfacePanel>

        <SurfacePanel title="策略配置" eyebrow="Allocation" className="home-grid__allocation">
          <div className="split-panel">
            <Chart option={allocationOption} className="chart chart--donut" />
            <div className="legend-list">
              {data.allocation.map((item) => (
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

        <SurfacePanel title="策略热区" eyebrow="Strategies" className="home-grid__strategies">
          <div className="strategy-list">
            {data.strategies.map((item) => (
              <article key={item.name} className="strategy-card">
                <div className="strategy-card__head">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.style}</p>
                  </div>
                  <span className="pill is-soft">{item.status}</span>
                </div>
                <div className="strategy-card__stats">
                  <div>
                    <span>PnL</span>
                    <strong className="is-positive">{item.pnl}</strong>
                  </div>
                  <div>
                    <span>换手</span>
                    <strong>{item.turnover}</strong>
                  </div>
                  <div>
                    <span>风险</span>
                    <strong>{item.risk}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel title="因子热力" eyebrow="Factors" className="home-grid__factors">
          <div className="heat-grid">
            {data.factors.map((item) => (
              <article key={item.name} className={`heat-cell is-${item.tone}`}>
                <span>{item.name}</span>
                <strong>{item.value}</strong>
                <small>{item.change}</small>
              </article>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel title="重点提醒" eyebrow="Alerts" className="home-grid__alerts">
          <div className="alert-list">
            {data.alerts.map((item) => (
              <article key={item.title} className={`alert-item is-${item.tone}`}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span>{item.time}</span>
              </article>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel title="执行日历" eyebrow="Schedule" className="home-grid__schedule">
          <div className="timeline-list">
            {data.schedule.map((item) => (
              <article key={item.time} className={`timeline-item is-${item.importance}`}>
                <span className="timeline-item__time">{item.time}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="pill is-outline">{item.category}</span>
              </article>
            ))}
          </div>
        </SurfacePanel>
      </section>
    </div>
  );
}
