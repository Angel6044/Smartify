import React from 'react';
import './App.css'; // Mantenemos el archivo de estilos
import NavBar from './Components/NavBar/NavBar'; // Importa el componente NavBar
import ItemListContainer from './Components/ItemListContainer/ItemListContainer'; // Importa el componente ItemListContainer

function App() {
  return (
    <div className="App">
      <NavBar />
      <ItemListContainer greeting="¡Bienvenidos a SMARTIFY, tu tienda de gadgets favorita!" />
    </div>
  );
}

export default App;