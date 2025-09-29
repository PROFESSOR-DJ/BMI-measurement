import { useState, useRef } from "react";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const resultRef = useRef(null); 

  
  const calculateBMI = (e) => {
    e.preventDefault();

    if (!weight || !height) {
      alert("⚠ Please enter both weight and height");
      return;
    }

    const heightInMeters = height / 100; //cm to m
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);

    let category = "";
    if (bmiValue < 18.5) category = "Underweight 😕";
    else if (bmiValue >= 18.5 && bmiValue < 24.9) category = "Normal ✅";
    else if (bmiValue >= 25 && bmiValue < 29.9) category = "Overweight ⚠";
    else category = "Obese 🚨";

    
    if (resultRef.current) {
      resultRef.current.innerHTML = `
        <h3>Your BMI: ${bmiValue}</h3>
        <p>Status: ${category}</p>
      `;
    }
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", alignContent: "center" }}>
      <h2>BMI Calculator</h2>
      <form onSubmit={calculateBMI}>
        <div style={{ marginBottom: "10px" }}>
          <label>Weight (kg): </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Height (cm): </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>
        <button type="submit">Calculate</button>
      </form>

      
      <div
        id="bmiResult"
        ref={resultRef}
        style={{ marginTop: "20px", background: "#3a3a3aff", padding: "10px" }}
      ></div>
    </div>
  );
}

export default App;