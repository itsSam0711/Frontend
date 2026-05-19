import React from "react";

export default function AboutUs() {
  const styles = {
    container: {
      marginTop: "80px",
      backgroundColor: "#0a0a0a",
      color: "#ffffff",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "50px 20px",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      marginBottom: "50px",
      textShadow: "0 0 10px #ffffff",
    },
    cardContainer: {
      perspective: "1000px",
    },
    flipCard: {
      backgroundColor: "transparent",
      width: "300px",
      height: "400px",
      border: "2px solid #ffffff",
      borderRadius: "15px",
      perspective: "1000px",
      cursor: "pointer",
    },
    flipCardInner: {
      position: "relative",
      width: "100%",
      height: "100%",
      textAlign: "center",
      transition: "transform 0.8s",
      transformStyle: "preserve-3d",
    },
    flipCardFront: {
      position: "absolute",
      width: "100%",
      height: "100%",
      backfaceVisibility: "hidden",
      borderRadius: "15px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      backgroundColor: "#111111",
    },
    flipCardBack: {
      position: "absolute",
      width: "100%",
      height: "100%",
      backfaceVisibility: "hidden",
      borderRadius: "15px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      backgroundColor: "#1c1c1c",
      transform: "rotateY(180deg)",
    },
    name: { marginBottom: "15px", color: "#00ffff" },
    info: { margin: "3px 0", color: "#cccccc" },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>About Us</h1>
      <div style={styles.cardContainer}>
        <div
          style={styles.flipCard}
          onMouseEnter={(e) =>
            (e.currentTarget.firstChild.style.transform = "rotateY(180deg)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.firstChild.style.transform = "rotateY(0deg)")
          }
        >
          <div style={styles.flipCardInner}>
            <div style={styles.flipCardFront}>
              <h2 style={styles.name}>Tayba Ahmed</h2>
              <p style={styles.info}>Frontend Developer</p>
              <p style={styles.info}>Roll: bsf2207782</p>
              <p style={styles.info}>Semester 7</p>
              <p style={styles.info}>Bachelors in IT</p>
              <p style={styles.info}>University of Education</p>
            </div>
            <div style={styles.flipCardBack}>
              <h2 style={styles.name}>Saim Khan</h2>
              <p style={styles.info}>Backend Developer</p>
              <p style={styles.info}>Roll: bsf2208877</p>
              <p style={styles.info}>Semester 7</p>
              <p style={styles.info}>Bachelors in IT</p>
              <p style={styles.info}>University of Education</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}