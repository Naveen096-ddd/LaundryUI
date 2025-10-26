import React from 'react';
import './App.css';
 
const Animates = () => {
  const text = "ingapore";
 
  return (
    <span className="city font-small-size" style={{fontSize:'60px'}}>
      S
      <span className="animate">
        {text.split('').map((char, index) => (
          <span key={index} className="char" style={{ '--i': index + 1 }}>
            {char}
          </span>
        ))}
      </span>
    </span>
  );
};
 
export default Animates;