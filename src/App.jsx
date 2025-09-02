import { useEffect, useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Set interval to update counter every second
    const interval = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 2000);

    // Cleanup interval when component unmounts
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>⏳ Auto Updating Counter</h1>
      <p style={styles.counter}>{count}</p>
    </div>
  );
};

// ✅ Simple CSS styles
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    padding: "50px",
  },
  heading: {
    color: "#007bff",
    marginBottom: "20px",
  },
  counter: {
    fontSize: "3rem",
    fontWeight: "bold",
    color: "#28a745",
  },
};

export default App;
