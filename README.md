# 🏥 CITA MEDICAS - Frontend (Angular 21)

Este es el cliente web para la gestión de citas médicas, desarrollado con **Angular 21**. La aplicación consume una API GraphQL para administrar pacientes, médicos y sus agendas en tiempo real.

## 🚀 Características Principales

- **Gestión de Estado con Signals:** Reactividad moderna y eficiente para el manejo de datos de pacientes y citas.
- **Consultas GraphQL:** Integración con Apollo Client para obtener exactamente los datos necesarios, evitando el overfetching.
- **Control Flow Nativo:** Implementación de la nueva sintaxis `@for`, `@if` y `@empty` para un renderizado óptimo.
- **Formularios Reactivos:** Validaciones avanzadas para garantizar la integridad de la información médica.
- **Componentes Standalone:** Arquitectura modular sin necesidad de archivos `AppModule` pesados.

## 🛠️ Stack Tecnológico

- **Framework:** Angular 21 (Signals & Standalone Components)
- **API Client:** Apollo Client (GraphQL)
- **Lenguaje:** TypeScript
- **Estilos:** CSS3 con animaciones personalizadas (Slide-up effects)

## 📁 Estructura del Proyecto

El código fuente se encuentra en la carpeta src/app y está organizado de la siguiente manera:

- `core/`: Contiene la lógica central compartida.
  services/: Servicio de GraphQL centralizado (graphql.service.ts) que maneja todas las peticiones a la API.
  models/: Definiciones de interfaces y tipos de datos de TypeScript.
- `features/`: Módulos de funcionalidades principales:
  dashboard/: Panel principal con estadísticas y resumen.
  patients/: Gestión de pacientes (Listado, Creación, Edición, Eliminación).
  doctors/: Gestión de médicos y sus especialidades.
  appointments/: Agendamiento y visualización de citas médicas.
- `shared/`: Componentes y recursos reutilizables en toda la aplicación (ej. Sidebar, layout).
- `app.routes.ts`: Definición de las rutas de navegación de la aplicación.
- `graphql.provider.ts`: Configuración principal de Apollo Client para la conexión con el backend.

El código fuente se encuentra en la carpeta src/app y está organizado de la siguiente manera:

    core/: Contiene la lógica central compartida.
        services/: Servicio de GraphQL centralizado (graphql.service.ts) que maneja todas las peticiones a la API.
        models/: Definiciones de interfaces y tipos de datos de TypeScript.
    features/: Módulos de funcionalidades principales:
        dashboard/: Panel principal con estadísticas y resumen.
        patients/: Gestión de pacientes (Listado, Creación, Edición, Eliminación).
        doctors/: Gestión de médicos y sus especialidades.
        appointments/: Agendamiento y visualización de citas médicas.
    shared/: Componentes y recursos reutilizables en toda la aplicación (ej. Sidebar, layout).
    app.routes.ts: Definición de las rutas de navegación de la aplicación.
    graphql.provider.ts: Configuración principal de Apollo Client para la conexión con el backend.

## 📦 Instalación y Configuración

1.  **Clonar el repositorio:**

    ```bash
    git clone [https://github.com/EdisonGP/GRAPHQL-ANGULAR-CITA-MEDICA.git](https://github.com/EdisonGP/GRAPHQL-ANGULAR-CITA-MEDICA.git)
    cd nombre-del-repo
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Configurar el endpoint:**
    Asegúrate de que la URL de tu backend de Apollo esté correctamente configurada en los archivos de `environments` o en tu `graphql.provider.ts`.

4.  **Ejecutar en desarrollo:**
    ```bash
    npm start
    ```
    Accede a `http://localhost:4200` en tu navegador.

## Licencia

Este proyecto está licenciado bajo la **MIT License** - consulta el archivo [LICENSE](LICENSE) para más detalles.

---

**Desarrollado por Edison Guaichico** - [Perfil de GitHub](https://github.com/EdisonGP)
