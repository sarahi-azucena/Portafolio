# Portafolio de práctica — Sarahi Morales

## Abrir
Descomprime el ZIP y abre index.html en tu navegador. No requiere servidor para consultar la versión entregada. CV y fotografía se dejan pendientes.

## Proyecto 1: análisis de datos
Pregunta: ¿qué categorías producen mayores ingresos y cómo varían los ingresos mensuales?
- datos/ventas.csv: 72 filas de ventas ficticias generadas de forma determinista; no es información de una empresa.
- datos/consultas_mysql.sql: crea una tabla y permite ejecutar consultas después de importar el CSV en MySQL Workbench.
- datos/analizar.cjs: lee y valida el CSV, agrega con SQL en SQLite y genera el informe y resultados JSON.
- datos/index.html: informe reproducible con visualizaciones.

Para repetir el análisis, instala Node.js con soporte node:sqlite (la versión utilizada es 24) y ejecuta desde la carpeta principal: node datos/analizar.cjs
En Excel abre el CSV usando Datos > Desde texto/CSV, delimitador coma, y crea una tabla dinámica por categoría y mes. No hay archivo Excel precreado ni ejecución verificada en MySQL; el SQL se incluye como ejercicio.

## Proyecto 2: gestor de inventario
- programacion/index.html: formulario, búsqueda e indicadores.
- programacion/app.js: CRUD, validación y persistencia local.
- Pruebas manuales propuestas: agrega código nuevo, intenta duplicarlo, edita existencias a 5, filtra por código, elimina el registro, recarga.
Los registros iniciales son ficticios. No tiene autenticación, base de datos en servidor ni sincronización multiusuario. No es un sistema de producción. La persistencia bajo file:// depende del navegador; si falla, servir la carpeta con un servidor local de confianza.

## Siguiente etapa
Personaliza la página con fotografía, CV, GitHub y LinkedIn. Documenta tus propias pruebas y explica las consultas. No atribuyas a trabajo profesional los ejercicios de práctica.
