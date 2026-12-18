import Sketch from "./components/Sketch";
import { bio, writing, projects, links } from "./data";

const ext = { target: "_blank", rel: "noopener" };

export default function App() {
  return (
    <main>
      <header>
        <Sketch />
        <h1>guilherme lopes</h1>
        {bio.map((p, i) => <p key={i}>{p}</p>)}
      </header>

      <section aria-labelledby="writing">
        <h2 id="writing">writing</h2>
        <ul>
          {writing.map((w) => (
            <li key={w.url}>
              <a href={w.url} {...ext}>{w.title} <span aria-hidden="true">↗</span></a>
              <p>{w.summary}</p>
              <p className="meta">with {w.with} · tela blog · {w.date}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects">projects</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.name}>
              <a href={p.url} {...ext}>{p.name} <span aria-hidden="true">↗</span></a>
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
