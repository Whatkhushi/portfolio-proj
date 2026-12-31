import Image from "next/image";
import Nav from "@/components/Nav";
import {
  about, achievements, closetTwin, education, experience, highlights,
  leadership, profile, projects, rentShield, skills,
} from "@/content/site";

function Section({ id, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function RepoLink({ name, href }) {
  return <a className="link" href={href}>View {name} on GitHub</a>;
}

function List({ items }) {
  return <ul className="list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav name={profile.name} />
      <main id="main">
        <section id="top" className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>{profile.name}</h1>
              <p className="headline">{profile.headline}</p>
              <p className="intro">{profile.intro}</p>
              <div className="actions">
                <a className="button" href="#projects">View projects</a>
                <a className="button quiet" href={`mailto:${profile.email}`}>Email me</a>
              </div>
            </div>
            <dl className="highlights">
              {highlights.map(({ value, label }) => (
                <div key={label}><dt>{value}</dt><dd>{label}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <Section id="about" title="About">
          <div className={profile.photo ? "about with-photo" : "about"}>
            <div>{about.map((text) => <p key={text}>{text}</p>)}</div>
            {profile.photo && <Image {...profile.photo} sizes="(max-width: 800px) 100vw, 360px" />}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="split">
            <div className="meta">
              <h3>{experience.company}</h3>
              <p>{experience.formerly}</p>
              <p className="strong">{experience.role}</p>
              <p>{experience.dates}</p>
              <p>{experience.place}</p>
            </div>
            <div>
              <p className="lead">{experience.lead}</p>
              <ol className="pipeline" aria-label="How the pipeline works">
                {experience.pipeline.map(({ step, note }) => (
                  <li key={step}><strong>{step}</strong><span>{note}</span></li>
                ))}
              </ol>
              <dl className="results">
                {experience.results.map(({ value, label }) => (
                  <div key={label}><dt>{value}</dt><dd>{label}</dd></div>
                ))}
              </dl>
              <div className="points">
                {experience.points.map(({ title, text }) => (
                  <div key={title}><h4>{title}</h4><p>{text}</p></div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <article className="feature">
            <header className="feature-head">
              <h3>{closetTwin.name} <span>{closetTwin.year}</span></h3>
              <p className="lead">{closetTwin.summary}</p>
              <p className="recognition">{closetTwin.recognition}</p>
            </header>
            <div className="shots">
              {closetTwin.images.map(({ src, alt, caption }, i) => (
                <figure key={src}>
                  <Image src={src} alt={alt} width={1440} height={900} sizes={i === 0 ? "(max-width: 800px) 100vw, 720px" : "(max-width: 800px) 100vw, 440px"} />
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="columns">
              <div><h4>Why we built it</h4><p>{closetTwin.problem}</p></div>
              <div><h4>How it works</h4><List items={closetTwin.engineering} /></div>
            </div>
            <dl className="features">
              {closetTwin.features.map(({ title, text }) => (
                <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
              ))}
            </dl>
            <div className="columns">
              <div><h4>What we learned</h4><List items={closetTwin.learned} /></div>
              <div><h4>What we would do next</h4><List items={closetTwin.next} /></div>
            </div>
            <p className="stack">{closetTwin.stack}</p>
            <RepoLink name={closetTwin.name} href={closetTwin.repo} />
          </article>

          <article className="feature side">
            <div>
              <h3>{rentShield.name} <span>{rentShield.year}</span></h3>
              <p className="lead">{rentShield.summary}</p>
              <List items={rentShield.points} />
              <p className="stack">{rentShield.stack}</p>
              <RepoLink name={rentShield.name} href={rentShield.repo} />
            </div>
            <Image src={rentShield.image.src} alt={rentShield.image.alt} width={1440} height={900} sizes="(max-width: 800px) 100vw, 580px" />
          </article>

          <div className="more">
            {projects.map(({ name, context, text, stack, repo }) => (
              <article key={name} className="split">
                <div className="meta"><h3>{name}</h3><p>{context}</p></div>
                <div><p>{text}</p><p className="stack">{stack}</p><RepoLink name={name} href={repo} /></div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical skills">
          <dl className="skills">
            {skills.map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}
          </dl>
        </Section>

        <Section id="achievements" title="Achievements">
          <ul className="achievements">
            {achievements.map(({ result, from, name, text }) => (
              <li key={name}>
                <p className="result">{result}<span>{from}</span></p>
                <div><h3>{name}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="leadership" title="Leadership">
          <div className="roles">
            {leadership.map(({ role, org, dates, text }) => (
              <article key={role}>
                <h3>{role}</h3><p className="strong">{org}</p><p className="muted">{dates}</p><p>{text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          {education.map(({ school, detail, dates, score }) => (
            <article className="school" key={school}>
              <div><h3>{school}</h3><p>{detail}</p></div>
              <div><p className="strong">{score}</p><p className="muted">{dates}</p></div>
            </article>
          ))}
        </Section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <p>For roles, projects or a conversation about either, email is the best way to reach me.</p>
          <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <nav aria-label="Profiles">
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.leetcode}>LeetCode</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
