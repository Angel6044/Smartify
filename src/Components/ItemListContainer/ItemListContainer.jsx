import './ItemListContainer.css'; 

const ItemListContainer = ({ greeting }) => { // Desestructura el prop greeting
  return (
    <div className="item-list-container">
      <h2>{greeting}</h2> {/* Muestra el valor del prop */}
    </div>
  );
};

export default ItemListContainer;