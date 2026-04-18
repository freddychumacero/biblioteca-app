# INFORME DE PROYECTO DE DESARROLLO WEB

**Asignatura:** Desarrollo de Aplicaciones Web
**Estudiante:** Freddy Einard Chumacero Cors
**Fecha de entrega:** 18 de abril de 2026
**Repositorio:** https://github.com/freddychumacero/biblioteca-app

---

## 1. DESCRIPCIÓN GENERAL

Se desarrolló una aplicación web de gestión de biblioteca personal denominada **Biblioteca App**, que permite a usuarios autenticados administrar su colección de libros y categorías. La aplicación implementa un flujo CRUD completo, autenticación con JWT, filtros de búsqueda y un diseño responsivo con estética editorial.

---

## 2. TECNOLOGÍAS UTILIZADAS

### Frontend
| Tecnología | Versión | Propósito |
|---|---|---|
| Vue 3 | 3.4.21 | Framework principal con Composition API |
| Vite | 5.2.0 | Bundler y servidor de desarrollo |
| Vue Router | 4.3.0 | Enrutamiento del lado del cliente |
| Pinia | 2.1.7 | Gestión de estado global |
| Axios | 1.6.7 | Cliente HTTP para consumo de API REST |

### Backend (simulado)
| Tecnología | Versión | Propósito |
|---|---|---|
| JSON Server Auth | 2.1.0 | API REST con autenticación JWT y bcrypt |
| JSON Server | 0.17.4 | Base de datos en archivo JSON |
| Concurrently | 8.2.2 | Ejecución simultánea de frontend y backend |

### Tipografía y estilos
- **Google Fonts:** Playfair Display (títulos) y DM Sans (cuerpo)
- **CSS Variables** para sistema de diseño coherente con tema oscuro editorial

---

## 3. ARQUITECTURA DEL PROYECTO

```
biblioteca-app/
├── db.json                    # Base de datos JSON con datos de prueba
├── .env.example               # Variables de entorno documentadas
├── vite.config.js             # Configuración del bundler (alias @/src)
│
└── src/
    ├── main.js                # Punto de entrada — registra Pinia y Router
    ├── App.vue                # Componente raíz con NavBar condicional
    │
    ├── assets/
    │   └── main.css           # Sistema de diseño global (600+ líneas)
    │
    ├── components/            # Componentes reutilizables
    │   ├── NavBar.vue         # Navegación sticky con menú mobile
    │   ├── LibroModal.vue     # Formulario modal para crear/editar libros
    │   └── CategoriaModal.vue # Formulario modal para crear/editar categorías
    │
    ├── views/                 # Páginas de la aplicación
    │   ├── LoginView.vue      # Inicio de sesión
    │   ├── RegisterView.vue   # Registro de usuario
    │   ├── HomeView.vue       # Dashboard con estadísticas
    │   ├── LibrosView.vue     # Gestión completa de libros
    │   ├── LibroDetailView.vue# Detalle individual de libro
    │   └── CategoriasView.vue # Gestión de categorías
    │
    ├── router/
    │   └── index.js           # Rutas y guards de navegación
    │
    ├── services/              # Capa de comunicación con la API
    │   ├── authService.js     # Login y registro
    │   ├── libroService.js    # CRUD de libros
    │   └── categoriaService.js# CRUD de categorías
    │
    └── stores/
        └── authStore.js       # Estado global de autenticación (Pinia)
```

---

## 4. FUNCIONALIDADES IMPLEMENTADAS

### 4.1 Autenticación y Autorización
- Registro de usuarios con validación de email (regex) y contraseña
- Inicio de sesión con credenciales email/contraseña
- Autenticación basada en **JWT** gestionado por JSON Server Auth (con hash bcrypt)
- Persistencia de sesión en `localStorage`
- **Guards de navegación** en Vue Router:
  - Rutas con `requiresAuth: true` redirigen al login si no hay sesión
  - Rutas con `guest: true` redirigen al home si ya hay sesión activa
- Cierre de sesión con limpieza de estado y redirección automática

### 4.2 Gestión de Libros (CRUD completo)
- **Crear:** formulario modal con campos título, autor, año, páginas, sinopsis, portada (URL), categoría, estado de lectura y calificación
- **Leer:** listado en tabla con toda la información y miniaturas de portada
- **Actualizar:** edición en el mismo modal con datos precargados
- **Eliminar:** confirmación antes de borrar con feedback visual
- **Detalle:** vista individual con layout de dos columnas y portada a color de categoría

### 4.3 Gestión de Categorías (CRUD completo)
- Creación con nombre, descripción y selección de color (paleta predefinida + selector nativo HTML5)
- Visualización en grid responsivo con contador de libros por categoría
- Edición y eliminación con modal de confirmación
- Filtrado por nombre y descripción en tiempo real

### 4.4 Dashboard con Estadísticas
- Saludo personalizado basado en el email del usuario
- Cuatro métricas clave: total de libros, libros leídos, pendientes y total de categorías
- Carrusel de libros recientes (últimos 4 registros)
- Carga paralela de datos con `Promise.all()`

### 4.5 Búsqueda y Filtros (LibrosView)
- Búsqueda de texto libre por título y autor
- Filtro por categoría (dropdown)
- Filtro por estado de lectura (leído / pendiente)
- Los tres filtros funcionan simultáneamente mediante `computed` reactivo
- Contador de resultados filtrados

### 4.6 Diseño Responsivo
- NavBar colapsable para dispositivos móviles
- Grids adaptativos: 4 columnas (escritorio) → 2 (tablet) → 1 (móvil)
- Breakpoints en 768px y 640px
- Animaciones CSS: `fadeIn`, `slideUp`, `spin`

---

## 5. MODELO DE DATOS

### Colección `usuarios`
```json
{
  "id": 1,
  "email": "usuario@ejemplo.com",
  "password": "<hash bcrypt>"
}
```

### Colección `categorias`
```json
{
  "id": 1,
  "nombre": "Ficción",
  "descripcion": "Novelas y cuentos de ficción literaria",
  "color": "#6366f1"
}
```

### Colección `libros`
```json
{
  "id": 1,
  "titulo": "Cien años de soledad",
  "autor": "Gabriel García Márquez",
  "anio": 1967,
  "paginas": 471,
  "sinopsis": "La saga de la familia Buendía...",
  "categoriaId": 1,
  "leido": true,
  "calificacion": 5,
  "portada": "https://covers.openlibrary.org/b/id/8231856-L.jpg"
}
```

**Datos de prueba incluidos:** 5 categorías y 5 libros clásicos precargados.

---

## 6. PATRONES Y BUENAS PRÁCTICAS APLICADAS

| Patrón | Implementación |
|---|---|
| **Capa de servicios** | `authService`, `libroService`, `categoriaService` desacoplan la lógica HTTP de los componentes |
| **Estado global con Pinia** | Solo para autenticación; el estado local de UI permanece en cada componente |
| **Componentes modales reutilizables** | `LibroModal` y `CategoriaModal` funcionan para crear y editar según el prop recibido |
| **Computed reactivo** | Filtros múltiples calculados sin mutar el array original |
| **Guards de navegación** | Protección declarativa mediante meta-campos en las rutas |
| **Variables de entorno** | URL de la API en `.env` con `.env.example` documentado para otros desarrolladores |
| **Alias de importación** | `@` apunta a `/src`, simplificando las rutas de importación |
| **Tokens de autorización** | `getHeaders()` inyecta el JWT en cada petición autenticada |

---

## 7. INSTRUCCIONES DE EJECUCIÓN

### Requisitos previos
- Node.js 18+ instalado

### Pasos
```bash
# 1. Clonar el repositorio
git clone https://github.com/freddychumacero/biblioteca-app.git
cd biblioteca-app

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env

# 4. Iniciar la aplicación (backend + frontend)
npm start
```

### URLs de acceso
| Servicio | URL |
|---|---|
| Aplicación web | http://localhost:5173 |
| API REST | http://localhost:3001 |
| Endpoint de usuarios | http://localhost:3001/users |
| Endpoint de libros | http://localhost:3001/libros |
| Endpoint de categorías | http://localhost:3001/categorias |

> **Nota:** Al iniciar por primera vez, la base de usuarios estará vacía. Se debe crear una cuenta desde la pantalla de Registro para poder acceder a la aplicación.

---

## 8. CONCLUSIONES

El proyecto **Biblioteca App** demuestra la implementación de una aplicación web moderna utilizando el ecosistema de Vue 3. Se cubrieron los conceptos de Composition API, gestión de estado centralizado con Pinia, enrutamiento protegido con Vue Router, consumo de API REST con Axios y autenticación mediante JWT. La arquitectura por capas (vistas, componentes, servicios, stores) refleja buenas prácticas de organización de código en proyectos frontend escalables.

---

*Freddy Einard Chumacero Cors — Abril 2026*
