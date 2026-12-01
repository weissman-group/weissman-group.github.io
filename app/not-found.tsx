/* eslint-disable @next/next/no-html-link-for-pages -- GitHub Pages requires a full document navigation here. */
export default function NotFound() {
  return (
    <main className="content-section" id="main-content">
      <div className="theorem-box">
        <span className="theorem-label">Page not found</span>
        <p>
          The page you requested could not be found. <a href="/">Return home →</a>
        </p>
      </div>
    </main>
  );
}
