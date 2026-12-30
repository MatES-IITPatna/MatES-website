import { notFound } from 'next/navigation'
import { Shell, A } from '../parts'
import { cats, tools } from '../data'
import { extra, papers, capstone, careers } from '../extra'
import s from '../hb.module.css'
export const dynamicParams = false
export const generateStaticParams = () => cats.map(c => ({ slug: c.slug }))
export default function Page({ params }) {
  const c = cats.find(x => x.slug === params.slug)
  if (!c) notFound()
  const e = extra[c.slug]
  const isR = c.slug === 'research-careers'
  const next = cats.filter(x => x !== c).slice(0, c.slug === 'fundamentals' ? 6 : 1)
  const sections = [['learn', 'What you will learn'], ['path', 'Learning path'], ['resources', 'Resources'], ...(c.slug === 'software' ? [['tools', 'Software directory']] : []), ['books', 'Books'], ['project', 'Mini projects'], ...(isR ? [['papers', 'Research papers'], ['capstone', 'Advanced projects'], ['careers', 'Careers']] : []), ['next', 'Next']]
  const side = <><a href="/handbook">Handbook home</a>{cats.map(x => <a key={x.slug} href={`/handbook/${x.slug}`} aria-current={x === c ? 'page' : undefined}>{x.title}</a>)}</>
  if (c.slug !== 'fundamentals') next.splice(0, 1, cats[(cats.indexOf(c) + 1) % cats.length])
  return (
    <Shell title={c.title} intro={c.intro}>
      <div className={s.doc}>
        <aside className={s.side}>{side}</aside>
        <details className={s.menu}><summary>All categories</summary>{side}</details>
        <article>
          <img className={s.pic} src={`/img/handbook/${c.img}.jpg`} alt={c.title} />
          <p><b>Prerequisites:</b> {c.pre}</p>
          <h2 id="learn">What you will learn</h2>
          {c.topics.map((n, k) => <div key={n}><h3>{n}</h3><p>{e.about[k]}</p></div>)}
          <h2 id="path">Learning path</h2>
          <ul>{c.path.map((t, k) => <li key={t}><b>{['Beginner', 'Intermediate', 'Advanced'][k]}:</b> {t}</li>)}</ul>
          <h2 id="resources">Resources</h2>
          <ul>{c.res.map(([t, u, why]) => <li key={t}><A href={u}>{t}</A>. {why}</li>)}</ul>
          {c.slug === 'software' && <>
            <h2 id="tools">Software directory</h2>
            <ul>{tools.map(([t, use, cost, u]) => <li key={t}><b>{t}</b>: {use}. {cost}. <A href={u}>Download</A></li>)}</ul>
          </>}
          <h2 id="books">Books to read</h2><ul>{e.books.map(x => <li key={x}>{x}</li>)}</ul>
          <h2 id="project">Mini projects</h2><ul>{[c.project, ...e.projects].map(x => <li key={x}>{x}</li>)}</ul>
          {isR && <>
            <h2 id="papers">Research papers to read</h2>
            <ul>{papers.map(([x, why]) => <li key={x}><A href={`https://scholar.google.com/scholar?q=${encodeURIComponent(x)}`}>{x}</A>. {why}</li>)}</ul>
            <h2 id="capstone">Projects after finishing all categories</h2>
            <ul>{capstone.map(x => <li key={x}>{x}</li>)}</ul>
            <h2 id="careers">Careers and research opportunities</h2>
            <p>With a materials degree you can work in industry (steel, automotive, aerospace, semiconductors, energy), join a research lab, study further or move into data roles. Build one project, find a faculty mentor and apply for internships early.</p>
            <ul>{careers.map(([x, u, why]) => <li key={x}><A href={u}>{x}</A>. {why}</li>)}</ul>
          </>}
          <h2 id="next">Learn next</h2>
          <ul>{next.map(x => <li key={x.slug}><a href={`/handbook/${x.slug}`}>{x.title}</a></li>)}</ul>
        </article>
        <nav className={s.toc}><b>On this page</b>{sections.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
      </div>
    </Shell>
  )
}
