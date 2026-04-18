# 📚 Biblioteca Personal — Vue 3 + Vite

Aplicación web para gestionar una colección de libros personales. Desarrollada con **Vue 3**, **Vite**, **Pinia**, **Vue Router** y **JSON Server Auth**.

---

## 🚀 Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| Vue 3 (Composition API) | Framework frontend |
| Vite | Bundler y servidor de desarrollo |
| Pinia | Manejo de estado global |
| Vue Router 4 | Navegación y rutas |
| Axios | Consumo de API REST |
| JSON Server Auth | Backend simulado con autenticación JWT |
| SCSS / CSS Variables | Estilos y diseño responsivo |

---

## 📋 Funcionalidades implementadas

### Entidades
- **Libro**: título, autor, año, páginas, sinopsis, calificación, estado de lectura
- **Categoría**: nombre, descripción, color — *relacionada con Libro*

### CRUD
- ✅ CRUD completo para **Libros** (crear, leer, actualizar, eliminar)
- ✅ CRUD completo para **Categorías**

### Características adicionales
- 🔍 **Buscador** de libros por título y autor
- 🏷️ **Filtro** por categoría y por estado (leído/pendiente)
- 🔗 **Ruta dinámica** para detalle de libro (`/libros/:id`)
- 🔐 **Autenticación** con JSON Server Auth (registro, login, token JWT)
- 🛡️ **Protección de rutas** con Navigation Guards
- 🌍 **Variables de entorno** para URL del backend (`.env`)
- 📱 **Diseño responsivo** adaptable a móvil y escritorio

---

## ⚙️ Instalación y ejecución

### Requisitos previos
- Node.js v18 o superior
- npm v9 o superior

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/biblioteca-app.git
cd biblioteca-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

El archivo `.env` ya está incluido con la configuración por defecto:

```
VITE_API_URL=http://localhost:3001
```

> Si necesitas cambiar el puerto del backend, edita este archivo.

### 4. Iniciar el backend (JSON Server Auth)

Abre una terminal y ejecuta:

```bash
npx json-server-auth db.json --port 3001
```

El backend estará disponible en `http://localhost:3001`

### 5. Iniciar el frontend (Vue + Vite)

En otra terminal (o usa el comando combinado):

```bash
npm run dev
```

La aplicación estará en `http://localhost:5173`

### 6. (Opcional) Iniciar ambos con un solo comando

```bash
npm start
```

---

## 🔑 Cómo usar la aplicación

1. **Registrarse**: Ve a `/register` y crea una cuenta con email y contraseña (mínimo 4 caracteres)
2. **Iniciar sesión**: Usa tus credenciales en `/login`
3. **Explorar libros**: La app incluye 5 libros y 5 categorías de ejemplo cargados en `db.json`
4. **Gestionar**: Crea, edita y elimina libros y categorías desde el panel

---

## 📁 Estructura del proyecto

```
biblioteca-app/
├── db.json                  # Base de datos JSON Server
├── .env                     # Variables de entorno
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.js              # Entrada de la app
    ├── App.vue              # Componente raíz
    ├── assets/
    │   └── main.css         # Estilos globales
    ├── components/
    │   ├── NavBar.vue       # Barra de navegación
    │   ├── LibroModal.vue   # Modal crear/editar libro
    │   └── CategoriaModal.vue
    ├── views/
    │   ├── LoginView.vue
    │   ├── RegisterView.vue
    │   ├── HomeView.vue     # Dashboard con estadísticas
    │   ├── LibrosView.vue   # Lista + CRUD + buscador + filtros
    │   ├── LibroDetailView.vue  # Detalle (ruta dinámica)
    │   └── CategoriasView.vue   # CRUD de categorías
    ├── router/
    │   └── index.js         # Rutas y navigation guards
    ├── services/
    │   ├── authService.js   # Login y registro
    │   ├── libroService.js  # CRUD libros via Axios
    │   └── categoriaService.js
    └── stores/
        └── authStore.js     # Estado global de autenticación (Pinia)
```

---

## 🌐 Rutas de la aplicación

| Ruta | Vista | Protección |
|---|---|---|
| `/login` | Inicio de sesión | Solo invitados |
| `/register` | Registro | Solo invitados |
| `/` | Dashboard / Inicio | Requiere auth |
| `/libros` | Lista de libros | Requiere auth |
| `/libros/:id` | Detalle de libro | Requiere auth |
| `/categorias` | Lista de categorías | Requiere auth |

---

## 📦 Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo Vite
npm run build    # Compilar para producción
npm run preview  # Vista previa del build
npm run server   # Solo backend JSON Server
npm start        # Backend + frontend en paralelo
```
