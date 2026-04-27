import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

const primaryNav = [
  { label: '首页', href: '/' },
  { label: '市场', href: '/market/overview' },
  { label: '因子' },
  { label: '策略' },
  { label: '组合' },
  { label: '风控' },
];

const marketNav = [
  { label: '市场概览', href: '/market/overview' },
  { label: '市场日历', href: '/market/calendar' },
  { label: '行情中心', href: '/market/quotes' },
  { label: '资金流向', href: '/market/capital-flow' },
];

export function AppShell() {
  const location = useLocation();
  const showMarketNav = location.pathname.startsWith('/market');

  return (
    <div className="surface-app">
      <header className="topbar">
        <Link to="/" className="brand" aria-label="返回首页">
          <span className="brand__mark">
            <span />
            <span />
          </span>
          <span className="brand__copy">
            <strong>Quant Surface</strong>
            <small>Research Terminal</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="主导航">
          {primaryNav.map((item) =>
            item.href ? (
              <NavLink
                key={item.label}
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) => `main-nav__link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ) : (
              <span key={item.label} className="main-nav__link is-muted">
                {item.label}
              </span>
            ),
          )}
        </nav>

        <div className="topbar__actions">
          <label className="top-search" aria-label="搜索">
            <input type="text" placeholder="搜索代码 / 因子 / 策略" />
          </label>
          <span className="status-pill">模拟环境</span>
          <span className="status-pill">2026/04/27</span>
          <span className="avatar">RQ</span>
        </div>
      </header>

      {showMarketNav ? (
        <div className="subnav">
          {marketNav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => `subnav__link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      ) : null}

      <main className="page-frame">
        <Outlet />
      </main>
    </div>
  );
}
