import { collection, addDoc, doc, getDoc } from 'firebase/firestore';
import { db } from './config';

// Crear una nueva orden
export const createOrder = async (orderData) => {
  try {
    const ordersRef = collection(db, 'orders');
    const docRef = await addDoc(ordersRef, {
      ...orderData,
      createdAt: new Date(),
      status: 'pending'
    });
    
    return docRef.id;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

// Obtener orden por ID
export const getOrderById = async (orderId) => {
  try {
    const docRef = doc(db, 'orders', orderId);
    const docSnapshot = await getDoc(docRef);
    
    if (docSnapshot.exists()) {
      return {
        id: docSnapshot.id,
        ...docSnapshot.data()
      };
    } else {
      throw new Error('Orden no encontrada');
    }
  } catch (error) {
    console.error("Error fetching order:", error);
    throw error;
  }
};