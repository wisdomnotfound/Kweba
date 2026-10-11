import "./cash.css";

export default function CashPage() {
  return (
    <main className="cash-page">

      {/* ========================================
          HEADER
      ======================================== */}

      <header className="cash-header">

        <div>
          <p className="cash-small-title">
            MYCAVE / CASH
          </p>

          <h1>Cash</h1>

          <p className="cash-subtitle">
            Know where your money goes.
          </p>
        </div>

        <a href="/" className="cash-back-button">
          ← Back to MyCave
        </a>

      </header>


      {/* ========================================
          BALANCE
      ======================================== */}

      <section className="cash-card cash-balance-card">

        <div className="cash-card-heading">

          <div>
            <p className="cash-section-label">
              CURRENT BALANCE
            </p>

            <h2>₱12,450.00</h2>
          </div>

          <span className="cash-status">
            AVAILABLE
          </span>

        </div>

        <div className="cash-balance-details">

          <div>
            <span>Income</span>
            <strong>₱18,000</strong>
          </div>

          <div>
            <span>Expenses</span>
            <strong>₱5,550</strong>
          </div>

        </div>

      </section>


      {/* ========================================
          MONEY OVERVIEW
      ======================================== */}

      <section className="cash-grid">

        <div className="cash-card">

          <p className="cash-section-label">
            THIS MONTH
          </p>

          <h2>Income</h2>

          <div className="cash-big-number">
            ₱18,000
          </div>

          <p className="cash-muted-text">
            Total money received this month.
          </p>

        </div>


        <div className="cash-card">

          <p className="cash-section-label">
            THIS MONTH
          </p>

          <h2>Expenses</h2>

          <div className="cash-big-number">
            ₱5,550
          </div>

          <p className="cash-muted-text">
            Total money spent this month.
          </p>

        </div>

      </section>


      {/* ========================================
          QUICK ACTIONS
      ======================================== */}

      <section className="cash-card">

        <div className="cash-card-heading">

          <div>
            <p className="cash-section-label">
              MONEY
            </p>

            <h2>Quick Actions</h2>
          </div>

        </div>

        <div className="cash-actions">

          <button className="cash-action-button">
            + Add Income
          </button>

          <button className="cash-action-button">
            − Add Expense
          </button>

        </div>

      </section>


      {/* ========================================
          RECENT TRANSACTIONS
      ======================================== */}

      <section className="cash-card">

        <div className="cash-card-heading">

          <div>
            <p className="cash-section-label">
              HISTORY
            </p>

            <h2>Recent Transactions</h2>
          </div>

          <button className="cash-text-button">
            View all
          </button>

        </div>


        <div className="cash-history">

          <div className="cash-history-row">

            <div>
              <strong>Allowance</strong>
              <span>Oct 10, 2026</span>
            </div>

            <strong className="cash-income">
              +₱5,000
            </strong>

          </div>


          <div className="cash-history-row">

            <div>
              <strong>Food</strong>
              <span>Oct 10, 2026</span>
            </div>

            <strong className="cash-expense">
              −₱250
            </strong>

          </div>


          <div className="cash-history-row">

            <div>
              <strong>Transportation</strong>
              <span>Oct 9, 2026</span>
            </div>

            <strong className="cash-expense">
              −₱120
            </strong>

          </div>

        </div>

      </section>

    </main>
  );
}