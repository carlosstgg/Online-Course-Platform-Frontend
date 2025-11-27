# 💻 App Cursos (Frontend)

Frontend desarrollado en Angular para plataforma educativa. Permite explorar el catálogo de cursos, gestionar perfiles de profesores y administrar temas. Incluye interfaz responsiva, formularios reactivos y conexión fluida a API REST. Diseñado con enfoque en usabilidad y experiencia de usuario para el proyecto final de Aplicaciones Web.

## 🚀 Tecnologías Utilizadas

*   **Angular**: Framework principal para el desarrollo de la aplicación SPA (Single Page Application).
*   **TypeScript**: Lenguaje base para lógica robusta y tipada.
*   **SCSS**: Preprocesador CSS para estilos modulares y variables globales.
*   **HTML5**: Estructura semántica de las vistas.
*   **RxJS**: Manejo de programación reactiva y flujos de datos asíncronos.

## 🛠️ Instalación y Ejecución

1.  **Clonar el repositorio**
    Asegúrate de estar en la carpeta raíz del proyecto o clona este repositorio específico si está separado.
    ```bash
    cd app-cursos
    ```

2.  **Instalar dependencias**
    ```bash
    npm install
    ```

3.  **Configuración**
    *   La aplicación espera que el backend (`api-cursos`) esté corriendo en `http://localhost:3000`.
    *   Verifica el servicio `curso.service.ts` si necesitas cambiar la URL de la API.

4.  **Ejecutar servidor de desarrollo**
    ```bash
    ng serve
    ```
    O si usas npm:
    ```bash
    npm start
    ```
    Abre tu navegador en `http://localhost:4200/`.

## ✨ Funcionalidades Principales

*   **Gestión de Cursos**:
    *   Visualización de catálogo de cursos.
    *   Detalle de curso con información de precio y profesor.
    *   Creación y edición de cursos mediante formularios.
*   **Gestión de Profesores**:
    *   Listado de profesores disponibles.
    *   Registro de nuevos profesores con biografía y contacto.
*   **Administración de Temas**:
    *   Visualización del temario por curso.
    *   CRUD completo para los temas de cada curso.
*   **Interfaz de Usuario**:
    *   Diseño responsivo y moderno.
    *   Navegación fluida entre secciones.

## 📂 Estructura del Proyecto

El código fuente se encuentra en la carpeta `src/app`, organizado principalmente en:

*   **components/**: Contiene la lógica y vista de cada página (Inicio, Catálogo, Detalle, Formularios).
*   **services/**: Servicios para la comunicación HTTP con la API (ej. `curso.service.ts`).
*   **assets/**: Recursos estáticos como imágenes y estilos globales.

---
*Desarrollado para el Proyecto Final de Aplicaciones Web.*
