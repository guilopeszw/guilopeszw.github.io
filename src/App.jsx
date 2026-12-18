import Sketch from "./components/Sketch";
import { role, experience, awards, writing, projects, links } from "./data";

const ext = { target: "_blank", rel: "noopener" };

// a tree leaf: plain text, or a link when the item has a url
function Leaf({ item }) {
  if (typeof item === "string") return <p>{item}</p>;
  return <p><a href={item.url} {...ext}>{item.text}</a></p>;
}

export default function App() {
  return (
    <main>
      <header className="intro">
        <div>
          <h1>guilherme lopes</h1>
          <p className="title">
            {role.title} <a href={role.url} {...ext}>{role.company}</a>
          </p>
          <p className="tagline">{role.tagline}</p>
        </div>
        <Sketch />
      </header>

      <section aria-labelledby="experience">
        <h2 id="experience">experience</h2>
        <ul className="tree">
          {experience.map((e) => (
            <li key={e.org}>
              <details open>
                <summary>
                  <span className="dir">{e.org}/</span>
                  <span className="meta">{e.when}</span>
                </summary>
                <ul>
                  {e.items.map((it) => <li key={it.text || it}><Leaf item={it} /></li>)}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="awards">
        <h2 id="awards">awards</h2>
        <ul className="tree">
          {awards.map((a) => <li key={a.text}><Leaf item={a} /></li>)}
        </ul>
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
