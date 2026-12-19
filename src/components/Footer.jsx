// Props: name, year
function Footer({ name, year }) {
  return (
    <footer className="site-footer">
      <p>&copy; {year} {name}</p>
    </footer>
  );
}

export default Footer;
