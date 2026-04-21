# Sistema de gafetes - Frontend

Este repositorio contiene el código fuente del Frontend para el **Sistema de gafetes**, una plataforma automatizada de acceso a contenido restringido desarrollada como parte del Examen Práctico Integrador de Ingeniería en Sistemas Computacionales (2026).

La aplicación permite a los estudiantes solicitar acceso a material exclusivo validando su correo institucional y folio de pago, mostrando un Gafete Digital dinámico una vez que el backend y la automatización autorizan la solicitud.

## Características Principales

* **Interfaz Dinámica:** Renderizado condicional basado en estados (`idle`, `Procesando`, `Aceptado`, `Error`).
* **Long Polling:** Implementación de un ciclo de consulta automatizado (`setInterval`) que verifica el estatus de la solicitud cada 5 segundos sin recargar la página.
* **Diseño Premium:** Interfaz de usuario moderna utilizando principios de *Glassmorphism*, modo oscuro y animaciones CSS fluidas para una experiencia de usuario de alta gama.
* **Validación en Tiempo Real:** Manejo de errores y retroalimentación visual inmediata para el usuario.

## Tecnologías Utilizadas

* **Librería Core:** [React](https://reactjs.org/)
* **Build Tool:** [Vite](https://vitejs.dev/) (para un entorno de desarrollo ultrarrápido)
* **Cliente HTTP:** [Axios](https://axios-http.com/) (para comunicación con la API REST)
* **Estilos:** CSS3 Puro

## Prerrequisitos

Para ejecutar este proyecto localmente, necesitas tener instalado:
* [Node.js](https://nodejs.org/) (v16 o superior)
* npm o yarn

> **Nota:** Este frontend requiere que el [Backend de Node.js/Express](URL_DE_TU_REPO_BACKEND_AQUI) esté en ejecución en el puerto `3000` para funcionar correctamente.

## Instalación y Configuración Local

Sigue estos pasos para levantar el entorno de desarrollo:

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/tu-usuario/gatekeeper-frontend.git](https://github.com/tu-usuario/gatekeeper-frontend.git)
   cd gatekeeper-frontend

2. **Instalar las dependencias:**
   ```bash
      npm install

3. **Ejecutar el servidor de desarrollo:**
   ```bash
      npm run dev
