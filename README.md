# NivelIA

Autoevaluación en español sobre inteligencia artificial en el trabajo. Incluye 18 profesiones y un perfil general. Funciona sin cuentas, claves de API, servicios de IA, paquetes externos ni base de datos.

## Probar en un minuto

Abre `public/index.html` en un navegador moderno. Conserva juntos los archivos de la carpeta `public`. Si recibiste también el archivo independiente NivelIA.html, puedes probarlo directamente. Para editar y publicar usa este proyecto.

## Trabajar en VS Code

1. Extrae el ZIP y abre la carpeta que contiene `package.json` desde **Archivo → Abrir carpeta**.
2. Si quieres usar el servidor incluido, instala [Node.js](https://nodejs.org/) 20 o superior.
3. Abre **Terminal → Nueva terminal** y ejecuta `npm run dev`. En PowerShell también funciona `npm.cmd run dev` o `node server.mjs`.
4. Abre [la aplicación local](http://127.0.0.1:5173) y recarga después de cada cambio. Para detener el servidor, pulsa Ctrl+C.
5. Ejecuta `npm test` para revisar los perfiles, los extremos de puntuación y la comparación por profesión.

No hace falta ejecutar npm install.

## Subir el proyecto a GitHub

Crea un repositorio vacío desde [GitHub](https://github.com/new). En la terminal de la carpeta del proyecto, sustituye TU_USUARIO y el nombre del repositorio por los tuyos.

```sh
git init -b main
git add .
git commit -m "Primera versión de NivelIA"
git remote add origin https://github.com/TU_USUARIO/nivelia.git
git push -u origin main
```

También puedes usar la opción **Publicar en GitHub** de Control de código fuente en VS Code. Sube el código fuente, sin archivos de participantes.

## Publicar en Vercel

1. Abre [Vercel New Project](https://vercel.com/new), conecta GitHub e importa el repositorio.
2. Deja como raíz la carpeta que contiene `vercel.json`. Elige **Other** si se solicita un framework.
3. La configuración incluida utiliza `public` como directorio de salida y deja vacíos los comandos de instalación y compilación. No necesitas variables de entorno. El servidor local solo se utiliza durante el desarrollo.
4. Pulsa **Deploy**. Abre la URL que recibas, termina el cuestionario y verifica la descarga en la versión publicada.

[Configuración oficial de compilación y salida](https://vercel.com/docs/builds/configure-a-build)

## Comparar varias profesiones

Cada participante puede imprimir su plan o descargar un CSV. Si organizas un taller, acuerda de antemano cómo se usarán las respuestas. Recoge solo los CSV que cada persona decida compartir. En el pie de la aplicación pulsa **Comparar resultados** y elige los archivos originales juntos, sin abrirlos y volverlos a guardar en Excel. Verás la cantidad de intentos por profesión y los promedios de puntuación, acceso, uso y conocimientos. Puedes descargar la tabla agrupada.

Cada archivo válido representa un intento. No hay identificación ni deduplicación de personas. El comparador no recibe resultados automáticamente. Los archivos son editables y los resultados no son verificables como credencial. Evita publicar información que permita identificar a participantes de grupos pequeños.

## Qué mide

- **Acceso y apoyo**. Las preguntas 1 a 3 suman hasta nueve puntos. Cuentan el número de herramientas disponibles, con tope de tres, la disponibilidad y el apoyo. Se informa por separado.
- **Uso cotidiano**. Las preguntas 4 a 7 miden frecuencia, variedad de tareas, calidad de las instrucciones y revisión. Cada una vale entre cero y tres puntos según la opción declarada.
- **Conocimientos**. Las preguntas 8 a 15 incluyen seis desafíos comunes y dos situaciones de la profesión elegida. Cada acierto vale un punto.
- **Puntuación global**. Se redondea una sola vez el resultado de 60 × aciertos / 8 + 40 × puntos de uso / 12. Los niveles son Inicial (0–19), Explorador (20–39), Practicante (40–59), Avanzado (60–84) y Referente (85–100).
- **Juego**. Cada respuesta aporta 10 XP y cada acierto añade 10 XP al terminar. El máximo es 230 XP. Se otorgan insignias por finalizar, alcanzar seis aciertos, resolver ambos casos profesionales y acertar las preguntas de privacidad y sesgos.

Los pesos y umbrales son criterios orientativos de diseño. La herramienta no está validada como prueba psicométrica. El uso es autodeclarado y la dificultad de los casos puede variar. Para comparar el uso real declarado entre profesiones, consulta la columna de uso junto con el acceso y el número de intentos.

## Música y animaciones

Los botones de la cabecera activan una música chiptune en bucle y efectos 8-bit, generados en el navegador con Web Audio y sin archivos de audio. Ambos empiezan apagados. Las animaciones se desactivan si el sistema pide reducir el movimiento.

## Privacidad

Las respuestas permanecen en la pestaña mediante sessionStorage cuando está disponible. Para compartir un dispositivo, borra la sesión desde **Privacidad** antes del siguiente participante. Las exportaciones permanecen en el dispositivo. El CSV individual contiene profesión, indicadores y respuestas, sin edad ni sexo. El sexo es obligatorio y la edad opcional; ambos solo aparecen en el ejercicio de sesgos del informe impreso. La aplicación no envía respuestas al proveedor de alojamiento. El servicio de alojamiento puede registrar las solicitudes normales de páginas y recursos.

## Personalización

- `public/quiz.js` reúne los perfiles, las preguntas, los criterios de puntuación y las recomendaciones. Para agregar una profesión, inserta una fila antes de Otra profesión con su nombre, icono o null, tarea, posible error, acción correcta, distractor y criterios de verificación.
- `public/app.js` controla el recorrido, sonido, progreso, revisión y exportaciones.
- `public/compare.js` lee los indicadores de los archivos exportados y calcula promedios.
- `public/style.css` define el aspecto, la adaptación móvil y la impresión.
- `public/art/` contiene los dibujos SVG del juego. Los iconos de interfaz de `public/icons.js` se distribuyen con la licencia de Lucide incluida en `LICENSE-lucide.txt`.
- `tests/quiz.test.cjs` contiene las pruebas automáticas.
