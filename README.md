# SMARTIFY - Tienda Online de Gadgets

## Descripción del Proyecto

SMARTIFY es una tienda online de gadgets desarrollada en React que permite a los usuarios explorar, filtrar y ver detalles de productos tecnológicos. La aplicación simula un e-commerce completo con catálogo de productos, filtros por categoría y vistas de detalle.

## Características Implementadas

### Funcionalidades Principales
1. **Catálogo general de productos** - Visualización de todos los productos disponibles
2. **Filtrado por categorías** - Filtrado de productos por categorías específicas
3. **Vista de detalle de producto** - Página dedicada con información completa de cada producto
4. **Sistema de routing** - Navegación entre diferentes vistas de la aplicación
5. **Estructura componente-contenedor** - Separación clara entre lógica y presentación

### Categorías de Productos
- Gaming y Entretenimiento
- Computación y Oficina
- Auto y Movilidad

## Tecnologías Utilizadas

- **React 18** - Biblioteca principal para la interfaz de usuario
- **React Router DOM v6** - Manejo de rutas y navegación
- **Vite** - Herramienta de build y desarrollo
- **CSS Vanilla** - Estilos personalizados
- **JavaScript ES6+** - Lógica de la aplicación

## Estructura del Proyecto

```
smartify/
├── public/
│   └── images/
│       └── products/          # Imágenes de productos
├── src/
│   ├── assets/
│       └── images/
│           └── products/          # Imágenes de productos
│   ├── Components/
│   │   ├── CartWidget/        # Componente del carrito
│   │   ├── ItemListContainer/ # Contenedor del listado
│   │   ├── ItemDetailContainer/ # Contenedor de detalle
│   │   ├── ItemList/          # Lista de productos
│   │   ├── Item/              # Tarjeta de producto individual
│   │   ├── ItemDetail/        # Vista detallada de producto
│   │   ├── ItemCount/         # Contador de unidades
│   │   └── NavBar/            # Barra de navegación
│   ├── App.jsx                # Componente principal
│   ├── main.jsx               # Punto de entrada
│   └── products.js            # Datos de productos y funciones
```

## Lo que se Añadió al Proyecto Original

### 1. Sistema de Routing (Nuevo)
- Implementación de React Router DOM para navegación
- Rutas configuradas:
  - `/` - Catálogo principal
  - `/category/:categoryId` - Productos filtrados por categoría
  - `/item/:itemId` - Detalle de producto individual
  - `*` - Página 404 para rutas no existentes

### 2. Estructura Componente-Contenedor (Nuevo)
- **Contenedores** (lógica y estado):
  - `ItemListContainer` - Obtiene y gestiona listados de productos
  - `ItemDetailContainer` - Obtiene y gestiona detalles de productos
  
- **Componentes de Presentación** (UI):
  - `ItemList` - Muestra grid de productos
  - `Item` - Tarjeta individual de producto
  - `ItemDetail` - Vista detallada de producto
  - `ItemCount` - Selector de cantidad de unidades

### 3. Gestión de Datos (Mejorado)
- Sistema de promises para simular llamadas API asíncronas
- Funciones para obtener productos:
  - `getProducts()` - Todos los productos
  - `getProductsByCategory(categoryId)` - Productos por categoría
  - `getProductById(id)` - Producto específico por ID

### 4. Componentes Nuevos
- **ItemDetailContainer**: Contenedor para la vista de detalle
- **ItemDetail**: Componente de presentación para detalles de producto
- **ItemCount**: Contador para seleccionar cantidad de unidades
- **ItemList**: Componente para mostrar listados de productos
- **Item**: Componente individual de producto

### 5. Manejo de Imágenes (Nuevo)
- Implementación de imágenes locales en carpeta `assets/images/`
- Optimización de nombres de archivos para evitar errores de importación
- Rutas absolutas para mejor manejo de assets

### 6. Hooks de React (Nuevo)
- Uso de `useState` para manejo de estado local
- Uso de `useEffect` para efectos secundarios y llamadas a datos
- Uso de `useParams` para obtener parámetros de la URL

## Flujo de la Aplicación

1. El usuario llega a la página principal (`/`) y ve todos los productos
2. Puede filtrar productos por categoría usando la barra de navegación
3. Al hacer clic en un producto, navega a la página de detalle (`/item/:id`)
4. En la página de detalle puede ver información completa y seleccionar cantidad
5. El contador de unidades permite preparar la funcionalidad de carrito (futura implementación)

## Instalación y Ejecución

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```