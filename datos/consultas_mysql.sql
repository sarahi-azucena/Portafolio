-- Datos ficticios. Crear tabla y luego importar ventas.csv con el asistente de MySQL Workbench, omitiendo encabezados.
CREATE DATABASE IF NOT EXISTS portafolio_ventas;
USE portafolio_ventas;
CREATE TABLE IF NOT EXISTS ventas (
 id INT PRIMARY KEY, fecha DATE NOT NULL, categoria VARCHAR(50) NOT NULL,
 producto VARCHAR(80) NOT NULL, precio_unitario DECIMAL(10,2) NOT NULL,
 costo_unitario DECIMAL(10,2) NOT NULL, unidades INT NOT NULL
);
-- Indicadores
SELECT COUNT(*) AS registros, SUM(unidades) AS unidades,
 SUM(precio_unitario*unidades) AS ingresos,
 SUM((precio_unitario-costo_unitario)*unidades) AS margen_bruto,
 100*SUM((precio_unitario-costo_unitario)*unidades)/NULLIF(SUM(precio_unitario*unidades),0) AS margen_pct
FROM ventas;
SELECT categoria, SUM(precio_unitario*unidades) AS ingresos FROM ventas GROUP BY categoria ORDER BY ingresos DESC;
SELECT DATE_FORMAT(fecha,'%Y-%m') AS mes,SUM(precio_unitario*unidades) AS ingresos FROM ventas GROUP BY mes ORDER BY mes;
SELECT producto,SUM(unidades) AS unidades,SUM((precio_unitario-costo_unitario)*unidades) AS margen_bruto FROM ventas GROUP BY producto ORDER BY unidades DESC, producto;
