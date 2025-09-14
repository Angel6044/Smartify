// Importar imágenes
import auricularesImg from '../src/assets/images/products/auriculares-gaming.webp';
import tecladoImg from '../src/assets/images/products/teclado-mecanico.webp';
import monitorImg from '../src/assets/images/products/monitor-4k.jpg';
import cargadorImg from '../src/assets/images/products/cargador-inalambrico.webp';
import mouseImg from '../src/assets/images/products/mouse-ergonomico.jpg';
import dashcamImg from '../src/assets/images/products/dash-cam.jpg';

export const products = [
  {
    id: 1,
    name: "Auriculares Gaming RGB",
    price: 89.99,
    category: "Gaming y Entretenimiento",
    description: "Auriculares con sonido envolvente 7.1 y luces RGB personalizables.",
    image: auricularesImg, // Usando importación directa
    stock: 15
  },
  {
    id: 2,
    name: "Teclado Mecánico Pro",
    price: 129.99,
    category: "Gaming y Entretenimiento",
    description: "Teclado mecánico con switches blue y retroiluminación RGB.",
    image: tecladoImg,
    stock: 10
  },
  {
    id: 3,
    name: "Monitor 27'' 4K",
    price: 349.99,
    category: "Computación y Oficina",
    description: "Monitor UHD con tecnología IPS y tiempo de respuesta de 1ms.",
    image: monitorImg,
    stock: 8
  },
  {
    id: 4,
    name: "Cargador Inalámbrico",
    price: 39.99,
    category: "Auto y Movilidad",
    description: "Cargador inalámbrico para coche con soporte ajustable.",
    image: cargadorImg,
    stock: 20
  },
  {
    id: 5,
    name: "Mouse Ergonómico",
    price: 59.99,
    category: "Computación y Oficina",
    description: "Mouse diseñado para prevenir el síndrome del túnel carpiano.",
    image: mouseImg,
    stock: 12
  },
  {
    id: 6,
    name: "Dash Cam 1080p",
    price: 119.99,
    category: "Auto y Movilidad",
    description: "Cámara para dashboard con visión nocturna y sensor de impacto.",
    image: dashcamImg,
    stock: 7
  }
];

// Función para simular llamada a API
export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 1000);
  });
};

// Función para obtener productos por categoría
export const getProductsByCategory = (categoryId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const filteredProducts = products.filter(
        (prod) => prod.category === categoryId
      );
      resolve(filteredProducts);
    }, 1000);
  });
};

// Función para obtener un producto por ID
export const getProductById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find((prod) => prod.id === parseInt(id));
      if (product) {
        resolve(product);
      } else {
        reject(new Error("Producto no encontrado"));
      }
    }, 1000);
  });
};