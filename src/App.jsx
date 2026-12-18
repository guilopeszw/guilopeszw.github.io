import Sketch from "./components/Sketch";
import { degree, role, experience, awards, writing, projects, links } from "./data";

const ext = { target: "_blank", rel: "noopener" };

// one row of the file tree; top-level rows are folders that open and close
function Label({ node, top, slash = true }) {
  const text = node.url ? <a href={node.url} {...ext}>{node.label}</a> : node.label;
  return (
    <>
      <span className={top ? "dir" : "leaf"}>
        {node.logo && <img className={"logo " + (node.fx || "")} src={"/logos/" + node.logo} alt="" width="14" height="14" />}
        {text}{top && slash ? "/" : ""}
      </span>
      {node.when && <span className={top ? "meta date closed-only" : "meta date"}>{node.when.replace(" — ", "\u2009–\u2009")}</span>}
    </>
  );
}

// a role starts open while it is current ("now"); past roles start closed.
// on a top-level folder the date moves to the first row once open.
const isOpen = (n, allOpen) => allOpen || !n.when || n.when.includes("now");

function Tree({ nodes, top = false, slash = true, allOpen = false, fixed = false }) {
  return (
    <ul className={top ? "tree" : undefined}>
      {nodes.map((n) => (
        <li key={n.label}>
          {top && fixed ? (
            <>
              <p className="node head"><Label node={{ ...n, when: undefined }} top slash={slash} /></p>
              {n.children && <Tree allOpen nodes={n.children.map((c, i) => (i === 0 && !c.when && n.when ? { ...c, when: n.when, inherited: true } : c))} />}
            </>
          ) : top ? (
            <details open={isOpen(n, allOpen) || undefined}>
              <summary><Label node={n} top slash={slash} /></summary>
              {n.children && (
                <Tree
                  allOpen={allOpen}
                  nodes={n.children.map((c, i) => (i === 0 && !c.when && n.when ? { ...c, when: n.when, inherited: true } : c))}
                />
              )}
            </details>
          ) : n.children && n.when && !n.inherited ? (
            <details className="sub" open={isOpen(n, allOpen) || undefined}>
              <summary className="node"><Label node={n} /></summary>
              <Tree nodes={n.children} allOpen={allOpen} />
            </details>
          ) : (
            <>
              <p className="node"><Label node={n} /></p>
              {n.children && <Tree nodes={n.children} allOpen={allOpen} />}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <main>
      <header className="intro">
        <div>
          <h1>guilherme lopes <span className="degree">{degree}</span></h1>
          <p className="title">
            {role.title} <a href={role.url} {...ext}>{role.company}</a>
          </p>
          <p className="tagline">{role.tagline}</p>
        </div>
        <Sketch />
      </header>

      <section aria-labelledby="experience">
        <h2 id="experience">experience</h2>
        <Tree nodes={experience} top />
      </section>

      <section aria-labelledby="hackathons">
        <h2 id="hackathons">hackathons</h2>
        <Tree nodes={awards} top slash={false} fixed />
      </section>

      <section aria-labelledby="writing">
        <h2 id="writing">writing</h2>
        <ul>
          {writing.map((w) => (
            <li key={w.url} className="row">
              <a href={w.url}>{w.title}</a>
              <span className="meta">with {w.with} · {w.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects">projects</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.name}>
              <a href={p.url} {...ext}>{p.name}</a>
              <p>{p.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <nav aria-label="contact">
          {links.map((l) => (
            <a key={l.label} href={l.url} {...(l.url.startsWith("mailto") ? {} : ext)}>{l.label}</a>
          ))}
        </nav>
      </footer>
    </main>
  );
}
