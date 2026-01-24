# BoardGameVault - Proyecto de Landing Page Interactiva

Bienvenido a BoardGameVault. Este proyecto es una aplicación web que desarrollé con el objetivo de crear una experiencia moderna y fluida para explorar un catálogo de juegos de mesa.

Mi enfoque principal fue demostrar capacidad técnica en la construcción de interfaces complejas, manejo de estado y diseño UI/UX, utilizando un stack tecnológico actual.

## Tecnologías Utilizadas

Para este desarrollo elegí las siguientes herramientas por su rendimiento y escalabilidad:

*   **Next.js 15 (App Router)**: Aprovechando las últimas características del framework para una estructura de rutas sólida y optimizada.
*   **TypeScript**: Para mantener un tipado estricto y reducir errores durante el desarrollo.
*   **Tailwind CSS**: Me permitió prototipar y diseñar la interfaz rápidamente, manteniendo un sistema de diseño consistente sin salir del HTML.
*   **React Icons**: Integración limpia de iconos vectoriales.

## Arquitectura del Proyecto

Organicé el código siguiendo una estructura modular basada en Atomic Design, lo que facilita la escalabilidad y el mantenimiento:

*   `src/components/atoms`: Componentes indivisibles como botones o badges.
*   `src/components/molecules`: Combinaciones de átomos, como las tarjetas de producto o filtros.
*   `src/components/organisms`: Secciones complejas de la página como el Header, Footer o el Catálogo completo.
*   `src/data`: Aquí simulo la base de datos con archivos locales, manteniendo la lógica de datos separada de la vista.

## Funcionalidades y Decisiones Técnicas

### 1. Catálogo con Filtrado en Tiempo Real
Implementé un sistema de filtrado robusto que permite al usuario buscar por nombre, rango de precio, valoración y categoría simultáneamente. Todo el estado se maneja de forma local para una respuesta inmediata.

### 2. Simulación de Latencia (UX)
Como no uso un backend real en esta demo, decidí simular tiempos de carga de red (latencia artificial) al navegar al detalle de un juego o cargar el catálogo. Esto me permitió implementar y mostrar "Skeletons" (pantallas de carga) para mejorar la experiencia de usuario percibida, preparándola para un entorno de producción real.

### 3. Diseño y Estética
Opté por un diseño Dark Mode nativo con toques en colores índigo y púrpura para dar una sensación moderna y de calidad. Utilicé efectos de desenfoque y gradientes para añadir profundidad a la interfaz.

### 4. Características Adicionales
*   **Botón Aleatorio**: Agregué un botón flotante con una animación de giro que selecciona un juego al azar, pensando en el usuario indeciso.
*   **Responsive Design**: Toda la aplicación es completamente responsive, adaptándose desde móviles hasta pantallas de escritorio.

## Cómo ejecutar el proyecto

1.  Clonar el repositorio.
2.  Instalar las dependencias con `npm install`.
3.  Iniciar el servidor de desarrollo con `npm run dev`.
4.  Acceder a `localhost:3000`.

---

Desarrollado por JulioES040
Guatemala, 2025
