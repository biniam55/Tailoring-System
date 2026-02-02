const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2>Tailoring Shop</h2>
      <div>
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">Sewing</a>
        <a href="#">Orders</a>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#111",
    color: "#fff",
  },
};

export default Navbar;
