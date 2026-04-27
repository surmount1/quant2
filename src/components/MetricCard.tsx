import type { KpiCard } from '../types/models';

interface MetricCardProps {
  item: KpiCard;
}

export function MetricCard({ item }: MetricCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-card__topline">
        <span className="metric-card__label">{item.label}</span>
        <span className={`metric-card__delta is-${item.direction}`}>{item.delta}</span>
      </div>
      <strong className="metric-card__value">{item.value}</strong>
      {item.note ? <p className="metric-card__note">{item.note}</p> : null}
      {item.series?.length ? (
        <div className="metric-card__sparkline" aria-hidden="true">
          {item.series.map((value, index) => (
            <span key={`${item.label}-${index}`} style={{ height: `${value}%` }} />
          ))}
        </div>
      ) : null}
    </article>
  );
}
