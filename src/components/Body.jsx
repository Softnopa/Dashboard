import "./Body.css";

export default function Body() {
  return (
    <div className="body-wrapper">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">DK</div>
          <span className="logo-text">Dashboard Kit</span>
        </div>

        <nav className="nav-menu">
          <a href="#overview" className="nav-link active">
            <span className="icon">chart</span>
            <span>Overview</span>
          </a>
          <a href="#tickets" className="nav-link">
            <span className="icon">ticket</span>
            <span>Tickets</span>
          </a>
          <a href="#ideas" className="nav-link">
            <span className="icon">lightbulb</span>
            <span>Ideas</span>
          </a>
          <a href="#contacts" className="nav-link">
            <span className="icon">users</span>
            <span>Contacts</span>
          </a>
          <a href="#agents" className="nav-link">
            <span className="icon">bot</span>
            <span>Agents</span>
          </a>
          <a href="#articles" className="nav-link">
            <span className="icon">newspaper</span>
            <span>Articles</span>
          </a>
        </nav>

        <div className="nav-footer">
          <a href="#settings" className="nav-link">
            <span className="icon">settings</span>
            <span>Settings</span>
          </a>
          <a href="#subscription" className="nav-link">
            <span className="icon">credit-card</span>
            <span>Subscription</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <section className="metrics">
          <div className="metric-box">
            <p className="metric-label">Unresolved</p>
            <p className="metric-value">60</p>
          </div>
          <div className="metric-box highlight">
            <p className="metric-label">Overdue</p>
            <p className="metric-value">16</p>
          </div>
          <div className="metric-box">
            <p className="metric-label">Open</p>
            <p className="metric-value">43</p>
          </div>
          <div className="metric-box">
            <p className="metric-label">On hold</p>
            <p className="metric-value">64</p>
          </div>
        </section>
        <div className="grid">
          <div className="left">
            <section className="card">
              <div className="card-top">
                <h2>Today's trends</h2>
                <p className="time-text">today Yesterday</p>
              </div>
              <div className="tabs">
                <button className="tab active">Today</button>
                <button className="tab">Yesterday</button>
              </div>
              <div className="chart-area">
                
              </div>
            </section>

            {/* Tickets Card */}
            <section className="card">
              <div className="card-top">
                <h2>Unresolved tickets</h2>
                <a href="#" className="link">View details</a>
              </div>
              <p className="subtitle">Mostly Support</p>
              <div className="tickets">
                <div className="ticket-row">
                  <span>Waiting on Feature Request</span>
                  <span className="count">4238</span>
                </div>
                <div className="ticket-row">
                  <span>Awaiting Customer Response</span>
                  <span className="count">1005</span>
                </div>
                <div className="ticket-row">
                  <span>Awaiting Developer Fix</span>
                  <span className="count">914</span>
                </div>
                <div className="ticket-row">
                  <span>Pending</span>
                  <span className="count">281</span>
                </div>
              </div>
            </section>
          </div>
          <div className="right">
            <section className="card stats">
              <div className="stat">
                <p className="stat-label">Resolved</p>
                <p className="stat-value">449</p>
              </div>
              <div className="stat">
                <p className="stat-label">Received</p>
                <p className="stat-value">426</p>
              </div>
              <div className="stat">
                <p className="stat-label">Average first response time</p>
                <p className="stat-value">33m</p>
              </div>
              <div className="stat">
                <p className="stat-label">Average response time</p>
                <p className="stat-value">3h 8m</p>
              </div>
              <div className="stat">
                <p className="stat-label">Resolution within SLA</p>
                <p className="stat-value">94%</p>
              </div>
            </section>

            {/* Tasks Card */}
            <section className="card">
              <div className="card-top">
                <h2>Tasks</h2>
                <a href="#" className="link">View all</a>
              </div>
              <input type="text" className="task-input" placeholder="Create new task" />
              <div className="tasks">
                <label className="task">
                  <input type="checkbox" />
                  <span>Finish ticket update</span>
                  <span className="badge urgent">URGENT</span>
                </label>
                <label className="task">
                  <input type="checkbox" />
                  <span>Create new ticket example</span>
                  <span className="badge new">NEW</span>
                </label>
                <label className="task">
                  <input type="checkbox" checked />
                  <span>Update ticket report</span>
                  <span className="badge default">DEFAULT</span>
                </label>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
