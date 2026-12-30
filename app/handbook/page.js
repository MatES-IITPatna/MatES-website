import { Shell, A } from './parts'
import { cats } from './data'
import s from './hb.module.css'
export const metadata = { title: 'MatES Handbook' }
export default function Page() {
  return (
    <Shell title="MatES Handbook" intro="A guide for students exploring Metallurgy and Materials Science, from first year to research.">
      <div className={s.wrap}>
        <p><a className={s.cta} href="/handbook/fundamentals">Start here</a></p>
        <div className={s.grid}>
          {cats.map(c => (
            <a key={c.slug} className={s.tile} href={`/handbook/${c.slug}`}>
              <img src={`/img/handbook/${c.img}.jpg`} alt="" /><strong>{c.title}</strong><span>{c.intro}</span>
            </a>
          ))}
        </div>
        <h2>Featured resources</h2>
        <ul>
          <li><A href="https://www.doitpoms.ac.uk/">DoITPoMS</A>: visual teaching material</li>
          <li><A href="https://nptel.ac.in/">NPTEL</A>: structured lecture courses</li>
          <li><A href="https://ocw.mit.edu/">MIT OpenCourseWare</A>: notes, lectures and assignments</li>
        </ul>
        <h2>Projects</h2>
        <ul>{cats.slice(0, 6).map(c => <li key={c.slug}><a href={`/handbook/${c.slug}#project`}>{c.project}</a></li>)}</ul>
        <h2>Research</h2>
        <p><a href="/handbook/research-careers">How to read papers, find internships and plan a career</a></p>
      </div>
    </Shell>
  )
}
