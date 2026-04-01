import { useState, useRef } from "react";
import React from 'react'

const Task3 = () => {

    const inputRef = useRef(null)
    const [income, setIncome] = useState("");
    const [existingEMI, setExistingEMI] = useState("");
    const [tenure, setTenure] = useState("");
    const [result, setResult] = useState(null);

const calculateLoan = (event) => {

    event.preventDefault() 
    inputRef.current.focus()
    setIncome('')
    setExistingEMI('')
    setTenure('')
            
    const emiCapacity = income * 0.4;

    const netEMI = emiCapacity - existingEMI;

    if (netEMI <= 0) {
      setResult("Not eligible for loan");
      return;
    }

    const loanAmount = netEMI * tenure * 12;

    setResult(loanAmount);
    
  }
    return (
        <div>
        
        <h2>Loan Eligibility Calculator</h2>
        <br /><br />

        <input autoFocus value={income} type="number" ref = {inputRef} placeholder="Monthly Income (₹)"   onChange={(event) => setIncome(event.target.value)} />
        <br /><br />

        <input type="number" placeholder="Existing EMI (₹)" value={existingEMI} onChange={(event) => setExistingEMI(event.target.value)}/>
        <br /><br />

        <input type="number"  placeholder="Tenure (Years)"  value={tenure}  onChange={(event) => setTenure(event.target.value)} />
        <br /><br />

        <button onClick={calculateLoan}>Calculate</button>

        <p> Eligible Loan Amount : {result}</p>

        </div>
        
    )
}

export default Task3




