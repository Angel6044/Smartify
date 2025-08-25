import React from 'react';
import './App.css'; 
import NavBar from './Components/NavBar/NavBar'; 
import ItemListContainer from './Components/ItemListContainer/ItemListContainer'; 

function App() {
  return (
    <div className="App">
      <NavBar />
      <ItemListContainer greeting="¡Bienvenidos a SMARTIFY, tu tienda de gadgets favorita!" />
    </div>
  );
}

export default App;