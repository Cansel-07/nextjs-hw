import styles from "./page.module.css";

export default function Home() {
  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      minHeight: "100vh", 
      padding: "2rem", 
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#ffffff", 
      color: "#333"
    }}>
      <main style={{ maxWidth: "600px", textAlign: "center" }}>
        {<h1 style={{ color: "#0070f3", fontSize: "2.5rem" }}>Hello, I am Cansel Yilmaz Canturk!</h1>}
        
        <p style={{ fontSize: "1.2rem", lineHeight: "1.6", marginTop: "20px" }}>
          This is my first Nextjs assignment. I successfully ran the code and updated the page!
        </p>

        
        <div style={{ marginTop: "30px", textAlign: "left", border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}>
          <h3>📌My To-Do List for This Month:</h3>
          <ul>
            <li>Fill out the doctoral thesis proposal form. (completed ✅)</li>
            <li>Submit your doctoral thesis proposal form to the committee. (completed ✅)</li>
            <li>Schedule a date for your doctoral qualifying exam. (next step 🚀)</li>
          </ul>
        </div>
      </main>
    </div>
  );
}