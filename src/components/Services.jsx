const Services = () => {
  return (
    <section style={styles.section}>
      <h2>Our Services</h2>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Ready-Made Clothes</h3>
          <p>Select from available sizes and designs.</p>
        </div>

        <div style={styles.card}>
          <h3>Wool Sewing</h3>
          <p>Order custom tailoring and get measured in-shop.</p>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: { padding: "50px 20px", textAlign: "center" },
  cards: { display: "flex", justifyContent: "center", gap: "20px" },
  card: {
    padding: "20px",
    border: "1px solid #ddd",
    width: "250px",
  },
};

export default Services;
