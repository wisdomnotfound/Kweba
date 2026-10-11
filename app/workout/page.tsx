import "./workout.css";

export default function WorkoutPage() {
  return (
    <main className="workout-page">

      {/* ========================================
          HEADER
      ======================================== */}

      <header className="workout-header">
        <div>
          <p className="workout-small-title">MYCAVE / WORKOUT</p>
          <h1>Workout</h1>
          <p className="workout-subtitle">
            Keep moving. Keep building.
          </p>
        </div>

        <a href="/" className="back-button">
          ← Back to MyCave
        </a>
      </header>


      {/* ========================================
          TODAY'S WORKOUT
      ======================================== */}

      <section className="workout-card today-card">

        <div className="card-heading">
          <div>
            <p className="section-label">TODAY</p>
            <h2>What are you working on?</h2>
          </div>

          <span className="status-badge">
            Not started
          </span>
        </div>

        <div className="workout-info">

          <div className="info-box">
            <span>Workout</span>
            <strong>Upper Body</strong>
          </div>

          <div className="info-box">
            <span>Duration</span>
            <strong>45 min</strong>
          </div>

          <div className="info-box">
            <span>Exercises</span>
            <strong>6</strong>
          </div>

        </div>

        <button className="start-button">
          Start Workout
        </button>

      </section>


      {/* ========================================
          PROGRESS
      ======================================== */}

      <section className="dashboard-grid">

        <div className="workout-card">

          <p className="section-label">THIS WEEK</p>
          <h2>Weekly Progress</h2>

          <div className="progress-number">
            3 <span>/ 5 workouts</span>
          </div>

          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>

          <p className="progress-text">
            2 more workouts to reach your weekly goal.
          </p>

        </div>


        <div className="workout-card">

          <p className="section-label">STREAK</p>
          <h2>Keep it going</h2>

          <div className="streak-number">
            7
          </div>

          <p className="streak-text">
            day workout streak
          </p>

        </div>

      </section>


      {/* ========================================
          RECENT WORKOUTS
      ======================================== */}

      <section className="workout-card">

        <div className="card-heading">
          <div>
            <p className="section-label">HISTORY</p>
            <h2>Recent Workouts</h2>
          </div>

          <button className="text-button">
            View all
          </button>
        </div>

        <div className="workout-history">

          <div className="history-row">
            <div>
              <strong>Upper Body</strong>
              <span>Oct 10, 2026</span>
            </div>

            <strong>45 min</strong>
          </div>

          <div className="history-row">
            <div>
              <strong>Leg Day</strong>
              <span>Oct 8, 2026</span>
            </div>

            <strong>52 min</strong>
          </div>

          <div className="history-row">
            <div>
              <strong>Cardio</strong>
              <span>Oct 6, 2026</span>
            </div>

            <strong>30 min</strong>
          </div>

        </div>

      </section>

    </main>
  );
}