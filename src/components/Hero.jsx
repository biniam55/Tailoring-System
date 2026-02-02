const Hero = () => {
  return (
    <section style={styles.hero}>
      <h1>Style Made Just For You</h1>
      <p>Buy ready-made clothes or order custom wool sewing easily.</p>
      <div>
        <button style={styles.btn}>Shop Ready-Made</button>
        <button style={styles.outline}>Order Sewing</button>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    padding: "80px 20px",
    textAlign: "center",
    background: "#f5f5f5",
  },
  btn: {
    padding: "12px 20px",
    margin: "10px",
    background: "#111",
    color: "#fff",
    border: "none",
  },
  outline: {
    padding: "12px 20px",
    margin: "10px",
    border: "1px solid #111",
    background: "transparent",
  },
};

export default Hero;
