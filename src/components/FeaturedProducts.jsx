const FeaturedProducts = () => {
  return (
    <section style={styles.section}>
      <h2>Popular Items</h2>

      <div style={styles.grid}>
        {[1, 2, 3].map((item) => (
          <div key={item} style={styles.card}>
            <h4>Classic Shirt</h4>
            <p>1200 ETB</p>
            <button>Order</button>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: { padding: "50px 20px", textAlign: "center" },
  grid: { display: "flex", gap: "20px", justifyContent: "center" },
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    width: "200px",
  },
};

export default FeaturedProducts;
