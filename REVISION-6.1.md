# Portal Alcalá 6.1 · Supervisión eléctrica
Revisión de código sobre 6.0.1. No acredita conformidad de las instalaciones. Sin publicación en GitHub.

## Criterios para el corte
- Apartamentos. El avance general de cierre reconoce etapas terminadas según los pesos configurados. El plano permite consultar ejecución parcial.
- Seguimiento. Los cortes nuevos de losa y pasillos incluyen fracciones registradas, con el mismo peso por losa y por rubro de pasillo. La opción visual del plano ya no cambia el corte. Comparar con cautela cortes históricos cuya base de cálculo se desconozca.
- Estacionamientos. Las longitudes tienen prioridad sobre el porcentaje manual. Cada sector conserva el mismo peso. Ejemplo con 10/10 m y 0/90 m en dos sectores, el promedio sectorial es 50 % y el metrado instalado es 10 %. Para certificar cantidades, revisar las longitudes y el alcance de cada contrato. No combinar automáticamente busway, ducto y EMT en metros.
- Personal. Una persona por nombre y fecha. Confirmar homónimos y reasignaciones antes de reemplazar. Horas registradas por jornada, sin distribución por varios frentes. Los nombres locales y las copias privadas permanecen sin cifrar.
- Bitácora. Registrar una inspección por alcance. Identificar tramo, circuito, referencia vigente, criterio, evidencia y resultado. Para mediciones, anotar instrumento, unidad y lectura. Indicar empresa y plazo de corrección. Reinspeccionar desde el hallazgo abierto, manteniendo el historial. El cierre de un hallazgo no libera automáticamente todo el nivel.
- Planos. Los sectores son referenciales. Validar límites y actividades aplicables con el responsable de obra antes de adoptar ponderaciones contractuales.
- Informes. El registro de inspecciones alimenta la bitácora y su PDF. El PowerPoint ejecutivo conserva su alcance anterior.

## Prueba antes de publicar
1. Trabajar sobre copia. Conservar el JSON publicado y ambos respaldos privados fuera del repositorio público.
2. En administración, cargar 12 de 40 m en E02 y verificar 30 % en la misma celda y plano. Revisar el registro en modo consulta.
3. Crear una observación, verificar que el porcentaje físico no cambie y cerrar mediante reinspección conforme. Filtrar por Inspección y revisar PDF.
4. Confirmar la navegación móvil, la sincronización y la caché en un entorno de prueba. Revisar todo texto libre antes de publicar. Las inspecciones forman parte del estado compartido.
5. Publicar solo con autorización para exponer las plantas arquitectónicas y los datos agregados. No subir respaldos privados ni sustituir el JSON de producción por datos de prueba.

## Verificación realizada
Sintaxis del script integrado, módulo 6 y service worker. Pruebas aisladas de cálculo en Node con datos sintéticos. No se verificaron interfaz, exportaciones, autenticación ni sincronización en producción.
