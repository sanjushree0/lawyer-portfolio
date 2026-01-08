import lawyerImg from "../assets/lawyer.png";

export default function Hero() {
  return (
    

    <section id="home" style={styles.container}>
      {/* Left - Content */}
      <div style={styles.text}>
        <h1 style={styles.name}>Advocate Sivaramakrishnan </h1>
        <h3 style={styles.title}>Practicing Lawyer</h3>
        <p style={styles.desc}>
          Practicing advocate with over 30+ years of experience in Civil, Criminal
          and Property Law. Known for ethical advocacy and client-focused legal
          solutions.
        </p>
      </div>

      {/* Right - Image */}
      <div style={styles.imageWrapper}>
        <img
          src={lawyerImg}
          alt="Lawyer Headshot"
          style={styles.image}
          className="sway"
        />
      </div>
    </section>
  );
}

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "100px 80px",
    backgroundColor: "#d9cfc3", // SAME as image
  },
  text: {
    flex: 1,
  },
  name: {
    fontSize: "42px",
    marginBottom: "10px",
  },
  title: {
    fontSize: "22px",
    color: "#374151",
    marginBottom: "20px",
  },
  desc: {
    fontSize: "18px",
    color: "#4b5563",
    maxWidth: "520px",
    lineHeight: "1.6",
  },
  imageWrapper: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },
  image: {
    width: "320px",
   
    filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.18))",
  },
};
