// Props: title, subtitle, total (number of posts in the data)
function Header({ title, subtitle, total }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <span className="count-badge">{total} posts</span>
      </div>
    </header>
  );
}

export default Header;
