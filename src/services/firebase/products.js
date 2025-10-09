import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  query, 
  where
} from 'firebase/firestore';
import { db } from './config';

// Obtener todos los productos
export const getProducts = async () => {
  try {
    console.log('Fetching all products from Firestore...');
    const productsRef = collection(db, 'products');
    const querySnapshot = await getDocs(productsRef);
    
    const products = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    console.log('Products fetched:', products);
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

// Obtener productos por categoría
export const getProductsByCategory = async (categoryId) => {
  try {
    console.log('Fetching products by category:', categoryId);
    const productsRef = collection(db, 'products');
    const q = query(productsRef, where('category', '==', categoryId));
    const querySnapshot = await getDocs(q);
    
    const products = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    console.log('Category products:', products);
    return products;
  } catch (error) {
    console.error("Error fetching products by category:", error);
    throw error;
  }
};

// Obtener producto por ID
export const getProductById = async (itemId) => {
  try {
    console.log('Fetching product by ID:', itemId);
    const docRef = doc(db, 'products', itemId);
    const docSnapshot = await getDoc(docRef);
    
    if (docSnapshot.exists()) {
      const product = {
        id: docSnapshot.id,
        ...docSnapshot.data()
      };
      console.log('Product found:', product);
      return product;
    } else {
      console.log('Product not found with ID:', itemId);
      throw new Error('Producto no encontrado');
    }
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    throw error;
  }
};

// Obtener productos destacados 
export const getFeaturedProducts = async () => {
  try {
    const productsRef = collection(db, 'products');
    const q = query(productsRef, where('featured', '==', true));
    const querySnapshot = await getDocs(q);
    
    const products = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return products;
  } catch (error) {
    console.error("Error fetching featured products:", error);
    throw error;
  }
};