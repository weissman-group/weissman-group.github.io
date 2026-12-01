import { pageMetadata } from "../page-metadata";
import { PageHeader, SectionHeading } from "../site-components";

export const metadata = pageMetadata(
  "Courses",
  "A sequence from probability and information theory to universal compression and modern applications.",
  "/courses/",
);

export const dynamic = "force-static";

const courses = [
  {
    code: "EE 274",
    title: "Data Compression: Theory and Applications",
    term: "Autumn",
    href: "https://stanforddatacompressionclass.github.io/",
  },
  {
    code: "EE 276",
    title: "Information Theory",
    term: "Winter",
    href: "https://web.stanford.edu/class/ee276/",
  },
  {
    code: "EE 278",
    title: "Probability and Statistical Inference",
    term: "Spring",
    href: "https://web.stanford.edu/class/ee278/",
  },
  {
    code: "EE 376C",
    title: "Universal Information Processing",
    term: "Special topics",
    href: "https://ee376c.sites.stanford.edu/",
  },
];

export default function CoursesPage() {
  return (
    <main id="main-content">
      <PageHeader
        compact
        title="Courses"
        description="Selected courses taught by Tsachy Weissman."
      />

      <section className="content-section">
        <SectionHeading number="01" kicker="Teaching" title="Course links" />
        <table className="course-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Title</th>
              <th>Typical term</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.code}>
                <td className="course-code">{course.code}</td>
                <td>{course.title}</td>
                <td>{course.term}</td>
                <td>
                  <a href={course.href}>course ↗</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="content-section">
        <div className="theorem-box">
          <span className="theorem-label">Teaching schedule.</span>
          <p>
            For current teaching, see <a href="https://web.stanford.edu/~tsachy/teaching.html">Tsachy’s teaching page</a>. Check <a href="https://explorecourses.stanford.edu/">Stanford ExploreCourses</a> for term and enrollment details.
          </p>
        </div>
      </section>
    </main>
  );
}
