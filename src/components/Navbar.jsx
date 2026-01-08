// export default function Navbar() {
//   return (
//     <nav style={styles.nav}>
//       <h2 style={styles.logo}>Adv. Rajesh Kumar</h2>

//       <ul style={styles.menu}>
//         <li><a href="#home">Home</a></li>
//         <li><a href="#about">About</a></li>
//         <li><a href="#location">Location</a></li>
//         <li><a href="#contact">Contact</a></li>
//       </ul>
//     </nav>
//   );
// }

// const styles = {
//   nav: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "20px 40px",
//     backgroundColor: "#1f2933",
//     color: "white",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//   },
//   logo: {
//     fontSize: "20px",
//   },
//   menu: {
//     display: "flex",
//     gap: "20px",
//     listStyle: "none",
//   },
// };
 
export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Adv. Rajesh Kumar</h2>

      <ul style={styles.menu}>
        <li><a href="#home" style={styles.link}>Home</a></li>
        <li><a href="#about" style={styles.link}>About</a></li>
        <li><a href="#location" style={styles.link}>Location</a></li>
        <li><a href="#contact" style={styles.link}>Contact</a></li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    backgroundColor: "#1f2933",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    fontSize: "20px",
  },
  menu: {
    display: "flex",
    gap: "20px",
    listStyle: "none",
  },
  link: {
    color: "white",          // ✅ white text
    textDecoration: "none",  // ❌ no underline
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
  },
};
