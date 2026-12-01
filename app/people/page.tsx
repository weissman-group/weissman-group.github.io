import { pageMetadata } from "../page-metadata";
import { PageHeader, PeopleGrid } from "../site-components";
import { formerPeople, people } from "../site-data";

export const metadata = pageMetadata(
  "People",
  "Students, researchers, visitors, and alumni of the Tsachy Weissman research group at Stanford.",
  "/people/",
);

export const dynamic = "force-static";

export default function PeoplePage() {
  return (
    <main id="main-content">
      <PageHeader
        compact
        title="People"
        description="Current and former members of the group."
      />

      <div className="content-section people-page">
        <section className="pi-profile-minimal">
          <a
            className="pi-portrait"
            href="https://profiles.stanford.edu/itschak-weissman"
            aria-label="Tsachy Weissman's Stanford profile"
          >
            {/* Official Stanford profile image. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/people/tsachy-weissman.jpg" alt="Tsachy Weissman" />
          </a>
          <div className="pi-copy">
            <p className="people-label">Principal investigator</p>
            <h2>Tsachy Weissman</h2>
            <p className="pi-title">
              Robert and Barbara Kleist Professor in the School of Engineering
            </p>
            <p>
              Tsachy Weissman is Professor of Electrical Engineering at
              Stanford and founding director of the Stanford Compression
              Forum. He studies the science of information, with applications
              across genomics, neuroscience, learning, and technology.
            </p>
            <p>
              <a className="text-link" href="https://profiles.stanford.edu/itschak-weissman">
                Stanford profile ↗
              </a>
              {" · "}
              <a className="text-link" href="https://scholar.google.com/citations?user=nTiSnwUAAAAJ&hl=en">
                Google Scholar ↗
              </a>
            </p>
          </div>
        </section>

        <section className="recognition-section" aria-labelledby="recognition-title">
          <h2 id="recognition-title">Leadership and recognition</h2>
          <ol className="recognition-list">
            <li><span>01</span><p>Robert and Barbara Kleist Professor in the School of Engineering</p></li>
            <li><span>02</span><p>IEEE Fellow</p></li>
            <li><span>03</span><p>Founding Director of the Stanford Compression Forum</p></li>
            <li><span>04</span><p>Recipient of research and teaching distinctions, including best-paper awards from the IEEE Information Theory and Communications Societies</p></li>
          </ol>
        </section>

        <section className="roster-section" aria-labelledby="current-members">
          <h2 id="current-members">Current</h2>

          <div className="roster-group">
            <h3>PhD students</h3>
            <PeopleGrid people={people.phd} />
          </div>

          <div className="roster-group">
            <h3>Collaborators</h3>
            <PeopleGrid people={people.collaborators} />
          </div>
        </section>

        <section className="roster-section" aria-labelledby="visiting-students">
          <h2 id="visiting-students">Visiting students</h2>
          <PeopleGrid people={people.visitors} />
        </section>

        <section className="former-directory" aria-labelledby="former-members">
          <h2 id="former-members">Former</h2>
          <div className="former-groups">
            {formerPeople.map((group) => (
              <section className="former-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.people.map((person) => (
                    <li key={person.name}>
                      {person.href ? <a href={person.href}>{person.name}</a> : person.name}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
