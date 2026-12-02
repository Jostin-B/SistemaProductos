# Sistema de Productos

Aplicación web desarrollada con HTML, CSS y JavaScript que permite registrar usuarios, iniciar sesión y gestionar productos.

# Requisitos

- Node.js
- Google Chrome
- Visual Studio Code
- Live Server

# Instalación

Abrir el proyecto en Visual Studio Code y ejecutar:

`npm install`

# Ejecutar la aplicación

Abrir el archivo `web/index.html` con Live Server utilizando el puerto 5500.

Usuario de prueba: `admin`

Contraseña: `1234`

Los usuarios y productos se almacenan en LocalStorage. La autenticación es de demostración académica.

# Ejecutar las pruebas

Con Live Server activo, ejecutar:

`npm test`

Si PowerShell bloquea npm, utilizar `npm.cmd install` y `npm.cmd test`.

# Pruebas automatizadas

Se realizaron 18 pruebas utilizando Selenium WebDriver, Mocha y Mochawesome, distribuidas en seis historias de usuario.

- Iniciar sesión.
- Registrar productos.
- Consultar productos.
- Editar productos.
- Eliminar productos.
- Registrar usuario.

# Resultados

- Pruebas ejecutadas: 18.
- Pruebas aprobadas: 18.
- Pruebas fallidas: 0.

Las capturas se encuentran en la carpeta `capturas` y el reporte HTML en `mochawesome-report/mochawesome.html`.

# Historias de usuario

[Proyecto en Jira](https://sistema-productos.atlassian.net/jira/software/projects/SP/boards/1)