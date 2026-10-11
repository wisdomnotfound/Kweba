import "./drawing.css";

export default function DrawingPage() {
  return (
    <main className="drawing-page">

      {/* ========================================
          HEADER
      ======================================== */}

      <header className="drawing-header">
        <div>
          <p className="drawing-small-title">
            MYCAVE / DRAWING
          </p>

          <h1>Drawing</h1>

          <p className="drawing-subtitle">
            Create, practice, and keep your ideas.
          </p>
        </div>

        <a href="/" className="drawing-back-button">
          ← Back to MyCave
        </a>
      </header>


      {/* ========================================
          CURRENT PROJECT
      ======================================== */}

      <section className="drawing-card current-project">

        <div className="drawing-card-heading">
          <div>
            <p className="drawing-section-label">
              CURRENT PROJECT
            </p>

            <h2>What are you drawing?</h2>
          </div>

          <span className="drawing-status">
            In progress
          </span>
        </div>

        <div className="drawing-project-info">

          <div className="drawing-info-box">
            <span>Project</span>
            <strong>Untitled Drawing</strong>
          </div>

          <div className="drawing-info-box">
            <span>Started</span>
            <strong>Oct 10, 2026</strong>
          </div>

          <div className="drawing-info-box">
            <span>Progress</span>
            <strong>40%</strong>
          </div>

        </div>

        <button className="drawing-button">
          Continue Drawing
        </button>

      </section>


      {/* ========================================
          DRAWING OVERVIEW
      ======================================== */}

      <section className="drawing-grid">

        <div className="drawing-card">

          <p className="drawing-section-label">
            THIS MONTH
          </p>

          <h2>Drawing Progress</h2>

          <div className="drawing-big-number">
            8
            <span> drawings</span>
          </div>

          <div className="drawing-progress-bar">
            <div className="drawing-progress-fill"></div>
          </div>

          <p className="drawing-muted-text">
            8 drawings created this month.
          </p>

        </div>


        <div className="drawing-card">

          <p className="drawing-section-label">
            PROJECTS
          </p>

          <h2>Active Projects</h2>

          <div className="drawing-big-number">
            3
          </div>

          <p className="drawing-muted-text">
            projects currently in progress.
          </p>

        </div>

      </section>


      {/* ========================================
          RECENT DRAWINGS
      ======================================== */}

      <section className="drawing-card">

        <div className="drawing-card-heading">

          <div>
            <p className="drawing-section-label">
              RECENT
            </p>

            <h2>Recent Drawings</h2>
          </div>

          <button className="drawing-text-button">
            View all
          </button>

        </div>


        <div className="drawing-history">

          <div className="drawing-history-row">
            <div>
              <strong>Character Sketch</strong>
              <span>Oct 10, 2026</span>
            </div>

            <strong>Finished</strong>
          </div>


          <div className="drawing-history-row">
            <div>
              <strong>Environment Study</strong>
              <span>Oct 8, 2026</span>
            </div>

            <strong>In progress</strong>
          </div>


          <div className="drawing-history-row">
            <div>
              <strong>Portrait Practice</strong>
              <span>Oct 5, 2026</span>
            </div>

            <strong>Finished</strong>
          </div>

        </div>

      </section>

    </main>
  );
}