import { LoadingState } from '../components/LoadingState';
import { SurfacePanel } from '../components/SurfacePanel';
import { getMarketCalendarData } from '../services/quantService';
import { useServiceData } from '../utils/useServiceData';

const weekLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function MarketCalendarPage() {
  const { data, loading } = useServiceData(getMarketCalendarData);

  if (loading || !data) {
    return <LoadingState />;
  }

  return (
    <div className="page-shell">
      <section className="page-head">
        <div>
          <span className="page-head__eyebrow">Market / Calendar</span>
          <h1>市场日历</h1>
          <p>把宏观、政策、财报和调仓窗口放在同一个时序视图里，方便盘前排布优先级。</p>
        </div>
        <div className="page-head__meta">
          <span className="status-pill is-strong">{data.monthLabel}</span>
          <span className="page-head__meta-text">高优先级事件 4 个</span>
        </div>
      </section>

      <section className="calendar-grid">
        <SurfacePanel title="月度事件视图" eyebrow="Calendar" className="calendar-grid__board" action={<span className="pill">同步宏观 / 财报</span>}>
          <div className="calendar-board">
            <div className="calendar-board__weekdays">
              {weekLabels.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="calendar-board__days">
              {data.days.map((item, index) => (
                <article
                  key={`${item.label}-${index}`}
                  className={`calendar-day is-${item.density}${item.outside ? ' is-outside' : ''}${item.focus ? ' is-focus' : ''}`}
                >
                  <strong>{item.label}</strong>
                  <div className="calendar-day__tags">
                    {item.tags?.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </SurfacePanel>

        <SurfacePanel title="当日重点事件" eyebrow="Events" className="calendar-grid__events">
          <div className="timeline-list">
            {data.events.map((item) => (
              <article key={`${item.time}-${item.title}`} className={`timeline-item is-${item.importance}`}>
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

        <SurfacePanel title="财报雷达" eyebrow="Earnings" className="calendar-grid__earnings">
          <div className="simple-list">
            {data.earnings.map((item) => (
              <article key={`${item.date}-${item.company}`} className="simple-list__item">
                <div>
                  <strong>{item.company}</strong>
                  <p>{item.focus}</p>
                </div>
                <div className="simple-list__meta">
                  <span>{item.date}</span>
                  <small>{item.status}</small>
                </div>
              </article>
            ))}
          </div>
        </SurfacePanel>

        <SurfacePanel title="政策窗口" eyebrow="Windows" className="calendar-grid__policy">
          <div className="policy-list">
            {data.policyWindows.map((item) => (
              <article key={item.title} className={`policy-card is-${item.level}`}>
                <span>{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </SurfacePanel>
      </section>
    </div>
  );
}
