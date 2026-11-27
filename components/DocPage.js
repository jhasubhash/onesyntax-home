import Layout from './Layout'
import { projects } from '../data/projects'

// A plain reading page for an app: privacy policy, support, terms. `pages` are its sibling pages.
export default function DocPage({ app, title, description, updated, pages, current, children }) {
  const p = projects.find((x) => x.id === app)
  return (
    <Layout active={app} accent={p.accent} title={`${title} · ${p.name}`} description={description}>
      <main className="doc">
        <nav className="doc-nav">
          <a href={`/${app}`}>&larr; {p.name}</a>
          {pages.map(([label, href]) => <a key={href} href={href} className={href === current ? 'on' : undefined}>{label}</a>)}
        </nav>
        <h1>{title}</h1>
        {updated && <p className="updated">Last updated {updated}</p>}
        {children}
      </main>
    </Layout>
  )
}
