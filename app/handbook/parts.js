import s from './hb.module.css'
const links = [['/', 'HOME'], ['/#about', 'ABOUT US'], ['/#events', 'EVENTS'], ['/handbook', 'HANDBOOK'], ['/gallery', 'GALLERY'], ['/team', 'TEAM']]
export function Shell({ title, intro, children }) {
  return (
    <main className={s.hb}>
      <div id="preloader"></div>
      <header className="header-area" id="navbar">
        <a href="/" className="logo-area"><img src="/img/Mlogo.webp" alt="MatES logo" /></a>
        <div className="nav-switch"><i className="fa fa-bars"></i></div>
        <nav className="nav-menu"><ul>{links.map(([h, t]) => <li key={h}><a href={h}>{t}</a></li>)}</ul></nav>
      </header>
      <div className={s.hero}><h1>{title}</h1><p>{intro}</p></div>
      {children}
      <div className={s.foot}>© MatES, IIT Patna. Developed by MatES Technical Committee.</div>
    </main>
  )
}
export const A = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>
