import "./music.css";

export default function MusicPage() {
  return (
    <main className="music-page">

      {/* ========================================
          HEADER
      ======================================== */}

      <header className="music-header">
        <h1>Music</h1>

        <p className="music-subtitle">
          Welcome to your music cave.
        </p>
      </header>


      {/* ========================================
          MUSIC SECTIONS
      ======================================== */}

      <div className="music-sections">

        <section className="music-card">
          <h2>🎹 Piano</h2>
          <p>
            Practice piano, track your sessions,
            and keep improving.
          </p>
        </section>

        <section className="music-card">
          <h2>🎸 Guitar</h2>
          <p>
            Keep track of guitar practice,
            songs, and progress.
          </p>
        </section>

        <section className="music-card">
          <h2>🎧 BandLab</h2>
          <p>
            Keep your music projects and
            recordings organized.
          </p>
        </section>

      </div>

    </main>
  );
}