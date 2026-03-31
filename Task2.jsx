import React from 'react'
import { useState } from "react";

const Task2 = () => {

    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [bmi, setBmi] = useState(null);
    const [category, setCategory] = useState("");

const calculateBMI = (event) => {
    
    event.preventDefault() 
    const HeightinMeters = height/100
    const bmiValue = (weight / (HeightinMeters * HeightinMeters));
    setBmi(bmiValue);

    if (bmiValue < 18.5) setCategory("Underweight");
    else if ((bmiValue >= 18.5) && (bmiValue <= 24.9)) setCategory("Normal weight");
    else if ( (bmiValue > 24.9) && (bmiValue <= 29.9)) setCategory("Overweight");
    else setCategory("Obese");
 
    };


    return (
        <div>
        
        <br/> <br/>

        <h2>BMI Calculator</h2>

            <form>

                <label>Age : </label>
                <input type="number" />

                 <br/> <br/>

                <label>Gender : </label>
                <select>
                    <option value="">Male</option>
                    <option value="">Female</option>
                </select>

                 <br/> <br/>

                <label>Weight : </label>
                <input type="number" placeholder="Kg" value={weight} onChange={(event) => setWeight(event.target.value)}/>
           
                <br/> <br/>

                <label>Height : </label>
                <input type="number" placeholder="cm" value={height} onChange={(event) => setHeight(event.target.value)}/>

                <br/> <br/>

                <button type="Submit" onClick={calculateBMI}> Calculate BMI</button>
               
            </form>

                    
          <h3>Your BMI: {bmi}</h3>
          <p>Category: {category}</p>

        </div>
    )
    
}

export default Task2
