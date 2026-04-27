import clsx from 'clsx';
import type { ReactNode } from 'react';

interface SurfacePanelProps {
  title: string;
  eyebrow?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function SurfacePanel({ title, eyebrow, action, className, children }: SurfacePanelProps) {
  return (
    <section className={clsx('surface-panel', className)}>
      <header className="surface-panel__header">
        <div>
          {eyebrow ? <span className="surface-panel__eyebrow">{eyebrow}</span> : null}
          <h2 className="surface-panel__title">{title}</h2>
        </div>
        {action ? <div className="surface-panel__action">{action}</div> : null}
      </header>
      <div className="surface-panel__body">{children}</div>
    </section>
  );
}
