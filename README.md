# SMARTIFY - Tienda Online de Gadgets

## Descripción del Proyecto

SMARTIFY es una tienda online de gadgets desarrollada en React que permite a los usuarios explorar, filtrar, ver detalles de productos tecnológicos y realizar compras completas. La aplicación simula un e-commerce completo con catálogo de productos, sistema de carrito, checkout y gestión de órdenes.

## 🚀 Características Implementadas

### Funcionalidades Principales
1. **Catálogo general de productos** - Visualización de todos los productos disponibles
2. **Filtrado por categorías** - Filtrado de productos por categorías específicas
3. **Vista de detalle de producto** - Página dedicada con información completa de cada producto
4. **Sistema de carrito de compras** - Gestión completa del carrito con Context API
5. **Proceso de checkout** - Formulario de compra con confirmación de orden
6. **Sistema de routing** - Navegación entre diferentes vistas de la aplicación
7. **Estructura componente-contenedor** - Separación clara entre lógica y presentación
8. **Integración con Firebase** - Base de datos en la nube para productos y órdenes

### Categorías de Productos
- Gaming y Entretenimiento
- Computación y Oficina
- Auto y Movilidad

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca principal para la interfaz de usuario
- **React Router DOM v6** - Manejo de rutas y navegación
- **Vite** - Herramienta de build y desarrollo
- **Firebase Firestore** - Base de datos en la nube
- **Context API** - Estado global para el carrito de compras
- **CSS Vanilla** - Estilos personalizados y responsivos
- **JavaScript ES6+** - Lógica de la aplicación

## 📁 Estructura del Proyecto Actualizada

```
smartify/
├── public/
│   └── images/
│       └── products/          # Imágenes de productos
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── products/      # Imágenes de productos
│   ├── components/
│   │   ├── Cart/              # Componente del carrito
│   │   │   ├── Cart.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── Cart.css
│   │   ├── CartWidget/        # Widget del carrito en navbar
│   │   ├── Checkout/          # Proceso de checkout
│   │   │   ├── CheckoutForm.jsx
│   │   │   └── Checkout.css
│   │   ├── Common/            # Componentes compartidos
│   │   │   ├── Loader.jsx
│   │   │   └── EmptyState.jsx
│   │   ├── ItemListContainer/ # Contenedor del listado
│   │   ├── ItemDetailContainer/ # Contenedor de detalle
│   │   ├── ItemList/          # Lista de productos
│   │   ├── Item/              # Tarjeta de producto individual
│   │   ├── ItemDetail/        # Vista detallada de producto
│   │   ├── ItemCount/         # Contador de unidades
│   │   └── NavBar/            # Barra de navegación
│   ├── context/
│   │   └── CartContext.jsx    # Context del carrito
│   ├── services/
│   │   └── firebase/
│   │       ├── config.js      # Configuración de Firebase
│   │       ├── products.js    # Servicios de productos
│   │       └── orders.js      # Servicios de órdenes
│   ├── App.jsx                # Componente principal
│   ├── main.jsx               # Punto de entrada
│   └── products.js            # Datos mock de productos
```

## 🔄 Actualizaciones y Mejoras Implementadas

### 1. **Sistema de Carrito de Compras Completo** ✅
- **CartContext**: Estado global del carrito usando Context API
- **Gestión de items**: Agregar, remover, actualizar cantidades
- **Cálculo automático**: Totales y subtotales en tiempo real
- **Persistencia**: Mantiene el estado durante la sesión

### 2. **Integración con Firebase Firestore** ✅
- **Base de datos en la nube**: Almacenamiento de productos y órdenes
- **Servicios optimizados**: 
  - `getProducts()` - Obtener todos los productos
  - `getProductsByCategory()` - Filtrar por categoría
  - `getProductById()` - Obtener producto específico
  - `createOrder()` - Crear nueva orden de compra

### 3. **Proceso de Checkout Completo** ✅
- **Formulario de compra**: Datos del cliente y envío
- **Validaciones**: Campos obligatorios y validaciones básicas
- **Confirmación de orden**: Resumen de compra y número de orden
- **Experiencia de usuario**: Estados de carga y mensajes de éxito/error

### 4. **Componentes Nuevos Implementados** ✅
- **Cart**: Vista completa del carrito de compras
- **CartItem**: Item individual dentro del carrito
- **CartWidget**: Indicador del carrito en la navbar
- **CheckoutForm**: Formulario de finalización de compra
- **Loader**: Componente de carga durante fetch de datos
- **EmptyState**: Estados vacíos con mensajes descriptivos

### 5. **Mejoras de UX/UI** ✅
- **Diseño responsive**: Adaptable a todos los dispositivos
- **Estilos profesionales**: Colores, sombras y transiciones
- **Feedback visual**: Estados hover, disabled y loading
- **Mensajes informativos**: Stock, confirmaciones, errores

### 6. **Gestión de Estado Mejorada** ✅
- **Separación de responsabilidades**: Contenedores vs Componentes de presentación
- **Hooks personalizados**: `useCart` para acceso al contexto
- **Manejo de errores**: Try-catch y estados de error
- **Optimizaciones**: useEffect dependencies y cleanups

## 🎯 Flujo Completo de la Aplicación

1. **Página principal** (`/`) - Catálogo general de productos
2. **Filtrado por categoría** (`/category/:id`) - Productos filtrados
3. **Detalle de producto** (`/item/:id`) - Información completa + selector de cantidad
4. **Carrito de compras** (`/cart`) - Gestión de items y cantidades
5. **Checkout** (`/checkout`) - Formulario de compra y confirmación
6. **Confirmación de orden** - Resumen con número de orden generado

## 📊 Estructura de Datos

### Producto (Firestore)
```javascript
{
  id: "string",
  name: "string",
  price: number,
  category: "string",
  description: "string", 
  image: "string",
  stock: number,
  featured: boolean
}
```

### Orden (Firestore)
```javascript
{
  id: "string",
  buyer: {
    name: "string",
    email: "string", 
    phone: "string",
    address: "string",
    city: "string",
    zipCode: "string"
  },
  items: Array<CartItem>,
  total: number,
  totalItems: number,
  date: "timestamp",
  status: "string"
}
```

### Item del Carrito (Context)
```javascript
{
  id: "string",
  name: "string",
  price: number,
  image: "string",
  quantity: number,
  stock: number
}
```

## 🔧 Instalación y Ejecución

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Instalar dependencias
npm install

# Configurar variables de entorno
# Crear archivo .env con:
VITE_FIREBASE_API_KEY=tu-api-key
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-project-id
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu-sender-id
VITE_FIREBASE_APP_ID=tu-app-id

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

## ⚙️ Configuración de Firebase

1. Crear proyecto en [Firebase Console](https://console.firebase.google.com)
2. Activar Firestore Database
3. Configurar reglas de seguridad (para desarrollo):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
4. Crear colección "products" con la estructura definida

## 🎨 Características de Diseño

- **Interfaz moderna**: Diseño limpio y profesional
- **Responsive**: Adaptable a móviles, tablets y desktop
- **Accesibilidad**: Navegación intuitiva y feedback claro
- **Performance**: Carga optimizada y estados de loading
- **Experiencia de usuario**: Flujo de compra simplificado

## 🔮 Próximas Mejoras Potenciales

- [ ] Sistema de autenticación de usuarios
- [ ] Historial de pedidos por usuario
- [ ] Búsqueda y filtros avanzados
- [ ] Sistema de reviews y ratings
- [ ] Integración con pasarela de pago real
- [ ] Modo oscuro
- [ ] Wishlist/favoritos
- [ ] Notificaciones push
