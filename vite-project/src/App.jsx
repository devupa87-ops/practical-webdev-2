import React, { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  
  const handleChange = (event) => {
    setName(event.target.value);
  };  

  return (
    <div>
      <h1>Enter Your Name</h1>
      <input type="text" value={name} onChange={handleChange} />
      <h2>Your name is: {name}</h2>
    </div>
  );
}

export default App;