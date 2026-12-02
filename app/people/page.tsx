import { pageMetadata } from "../page-metadata";
import { PageHeader, PeopleGrid } from "../site-components";
import { formerPeople, people } from "../site-data";
import "../reading-pages.css";

export const metadata = pageMetadata(
  "People",
  "Students, researchers, visitors, and alumni of the Tsachy Weissman research group at Stanford.",
  "/people/",
);

export const dynamic = "force-static";

export default function PeoplePage() {
  return (
    <main id="main-content" className="people-reading-page">
      <PageHeader
        compact
        title="People"
        description="Current and former members of the group."
      />

      <div className="content-section people-page">
        <section className="pi-profile-minimal" aria-labelledby="tsachy-weissman">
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
            <h2 id="tsachy-weissman">Tsachy Weissman</h2>
            <p className="pi-title">
              Robert and Barbara Kleist Professor in the School of Engineering
            </p>
            <p className="pi-department">
              Department of Electrical Engineering, Stanford University
            </p>
            <p className="pi-biography">
              Tsachy&apos;s research focuses on Information Theory, Data
              Compression and Communications, Statistical Signal Processing,
              Machine Learning, the interplay between them, and their
              applications, with recent focus on applications to genomic data
              compression and processing.&#8239;He is inventor of several patents and
              involved in several companies as member of the technical board.
              IEEE fellow, he serves on the board of governors of the information
              theory society as well as the editorial boards of the Transactions
              on Information Theory and Foundations and Trends in Communications
              and Information Theory. He is founding Director of the Stanford
              Compression Forum.
            </p>
            <p className="pi-links">
              <a href="https://profiles.stanford.edu/itschak-weissman">
                Stanford profile
              </a>
              {" · "}
              <a href="https://scholar.google.com/citations?user=nTiSnwUAAAAJ&hl=en">
                Google Scholar
              </a>
            </p>
            <section className="selected-honors" aria-labelledby="recognition-title">
              <h3 id="recognition-title">Selected honors</h3>
              <ul>
                <li>
                  <time dateTime="2012">2012</time>
                  <p>Elected Fellow of IEEE.</p>
                </li>
                <li>
                  <time dateTime="2006">2006</time>
                  <p>
                    IEEE Communications Society and Information Theory Society
                    Joint Paper Award, shared with his coauthors for{" "}
                    <cite>Universal Discrete Denoising: Known Channel</cite>.
                  </p>
                </li>
              </ul>
            </section>
          </div>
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
        <p className="reading-updated">
          Last updated <time dateTime="2026-12-02">December 2, 2026</time>.
        </p>
      </div>
    </main>
  );
}
