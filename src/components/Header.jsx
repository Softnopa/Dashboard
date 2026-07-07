import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <h1>Overview</h1>
      </div>
      <div className="header-right">
        <input type="text" className="search-input" placeholder="Search..." />
        <button className="icon-btn">bell</button>
        <div className="user-section">
          <span className="user-name">James Ferdinand</span>
          <div className="avatar">JF</div>
        </div>
      </div>
    </header>
  );
}
