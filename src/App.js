import logo from './logo.svg';
import './App.css';
import axios from 'axios'
import { useEffect } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';


function App() {
  let {id} = useParams();
  const [input,setInput] =useState("")
  const buttonClick = async() =>{
    id=input;
    console.log(id);
    const response = await axios.get(`http://localhost:5000/${id}`)
    alert(response.data)
  }

  return (
    <div className="App">
      <h1>Farhan Shaikh</h1>
      <label>Enter A Number</label>
      <input 
      onChange={(e)=> setInput(e.target.value)}
      />
      <button onClick={buttonClick}>Submit</button>
      <p></p>
    </div>
  );
}

export default App;
