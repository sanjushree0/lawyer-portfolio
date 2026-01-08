// export default function Contact() {
//   return (
//     <section
//       id="contact"
//       style={{
//         padding: "80px 40px",
//         backgroundColor: "#d9cfc3",
//       }}
//     >
//       <h2 style={{ marginBottom: "20px" }}>Contact</h2>

//       <p><strong>Phone:</strong> +91 XXXXX XXXXX</p>
//       <p><strong>Email:</strong> advocate@email.com</p>
//       <p><strong>WhatsApp:</strong> +91 XXXXX XXXXX</p>
//       <p><strong>Instagram:</strong> @adv.rajeshkumar</p>
//     </section>
//   );
// }




import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaInstagram } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" style={styles.container}>
      <h2 style={styles.heading}>Get in Touch</h2>

      <div style={styles.icons}>
        {/* Phone */}
        <a href="tel:+919876543210" style={styles.iconBox}>
          <FaPhoneAlt />
          <span>Call</span>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.iconBox}
        >
          <FaWhatsapp />
          <span>WhatsApp</span>
        </a>

        {/* Email */}
        <a href="mailto:adv.rajesh@gmail.com" style={styles.iconBox}>
          <FaEnvelope />
          <span>Email</span>
        </a>

        {/* Instagram */}
        <a
          href="https://instagram.com/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.iconBox}
        >
          <FaInstagram />
          <span>Instagram</span>
        </a>
      </div>
    </section>
  );
}

const styles = {
  container: {
    padding: "80px 8%",
    backgroundColor: "#d9cfc3",
    textAlign: "center",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "40px",
  },
  icons: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap",
  },
  iconBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textDecoration: "none",
    color: "#1f2933",
    fontSize: "26px",
    gap: "10px",
    transition: "transform 0.3s ease",
  },
};
