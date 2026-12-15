// Cada caso reúne un objetivo, un error plausible y un control profesional.
const profiles = [
 ['Periodismo','news','preparar una nota a partir de una entrevista','incluye una cita que no aparece en la grabación','Cotejar cada cita con el audio y retirar las que no se puedan confirmar','Conservar la cita como paráfrasis sin consultar el audio','citas literales, marcas de tiempo y atribuciones'],
 ['Contabilidad','calc','conciliar movimientos con un libro auxiliar','marca como duplicados dos pagos del mismo importe','Comparar referencias, fechas y soportes de ambas operaciones','Eliminar el segundo pago y comprobar si los totales parecen razonables','referencias de pago, importes y saldos'],
 ['Ingeniería','hat','comparar dos propuestas técnicas','mezcla medidas expresadas en metros y milímetros','Normalizar las unidades y repetir los cálculos de forma independiente','Pedir una tabla con los resultados redondeados a dos decimales','unidades, tolerancias y supuestos de cálculo'],
 ['Derecho','law','preparar un resumen de jurisprudencia','cita una sentencia cuyo número parece correcto','Localizar el fallo en un repositorio oficial y comprobar su alcance','Aceptar la cita si otro asistente devuelve el mismo número','jurisdicción, vigencia y texto del fallo'],
 ['Educación','books','diseñar una actividad de evaluación','propone preguntas sobre temas que no se han enseñado','Relacionar cada pregunta con un objetivo trabajado y ajustar la rúbrica','Reducir el número de opciones en las preguntas más difíciles','objetivos de aprendizaje, criterios y nivel de lectura'],
 ['Psicología','brain','organizar observaciones de un caso simulado','presenta como hechos varias inferencias sobre la persona','Separar observaciones de hipótesis y revisar el sustento de cada una','Pedir una estimación porcentual de confianza para cada inferencia','observaciones, hipótesis y límites de la información'],
 ['Fisioterapia','physio','redactar una guía educativa de movilidad','añade ejercicios que no figuran en el material aprobado','Contrastar cada instrucción con el material original y solicitar revisión profesional','Conservar los ejercicios si incluye una advertencia al final','fidelidad al material aprobado, claridad y revisión profesional'],
 ['Recursos humanos','people','redactar una oferta de empleo','añade una preferencia de edad ausente en el perfil del puesto','Eliminar ese requisito y contrastar el resto con las funciones del cargo','Sustituir la edad por una referencia a un equipo joven','competencias, requisitos justificados y lenguaje inclusivo'],
 ['Administración',null,'resumir los acuerdos de una reunión','asigna responsables que nadie mencionó','Revisar el acta y dejar pendientes los responsables sin confirmar','Mantener la asignación si coincide con el organigrama','acuerdos, responsables y fechas'],
 ['Análisis de datos',null,'explicar una caída de ventas','atribuye la variación a una campaña sin evidencia causal','Recalcular el indicador y contrastar hipótesis alternativas','Pedir un gráfico más detallado que muestre la coincidencia temporal','denominadores, periodos y posibles factores de confusión'],
 ['Arquitectura',null,'revisar un programa de espacios','cuenta dos veces la superficie de circulación','Recalcular las áreas desde el plano y documentar el criterio de medición','Ajustar el total usando el porcentaje habitual de circulación','escalas, superficies y requisitos del proyecto'],
 ['Desarrollo de software',null,'generar una función para ordenar pedidos','omite los pedidos sin fecha','Definir el comportamiento esperado y probar entradas con y sin fecha','Comprobar que el código compile con los ejemplos originales','casos límite, pruebas y criterios de aceptación'],
 ['Diseño gráfico',null,'crear un boceto para una campaña','altera las proporciones del logotipo','Reponer el recurso oficial y validar el boceto contra el manual de marca','Corregir solo los colores antes de presentar el boceto','proporciones, tipografía y permisos de uso'],
 ['Enfermería',null,'simplificar un folleto educativo','omite un apartado del documento institucional','Verificar el texto contra el original y someterlo a revisión del equipo','Pedir una versión más larga con la misma estructura del resumen','integridad, claridad y correspondencia con el original'],
 ['Finanzas',null,'comparar presupuestos trimestrales','mezcla valores acumulados y mensuales','Igualar los periodos y recalcular las diferencias desde los datos fuente','Presentar las diferencias como porcentajes para poder compararlas','periodos, monedas y supuestos'],
 ['Marketing',null,'comparar el rendimiento de dos campañas','confunde impresiones con personas alcanzadas','Verificar definiciones y recalcular cada indicador con el dato original','Usar las impresiones como aproximación constante del alcance','audiencia, conversiones y definiciones de métricas'],
 ['Medicina',null,'preparar una sesión de lectura de artículos','generaliza a toda la población un estudio de muestra pequeña','Revisar el método y las limitaciones con el equipo antes de presentar','Añadir el tamaño de la muestra al título y mantener la conclusión','población, limitaciones y alcance de la evidencia'],
 ['Ventas',null,'elaborar una propuesta comercial','ofrece descuentos fuera del catálogo','Validar los importes y condiciones con la lista autorizada','Enviar la propuesta como estimación sujeta a cambios','precios, condiciones y plazos de entrega'],
 ['Otra profesión',null,'redactar un informe de trabajo','añade un dato que falta en el documento original','Consultar el registro de origen y marcar como pendiente lo que falte','Sustituir el dato por un promedio sin indicar el cambio','fuentes, datos pendientes y criterios de aceptación']
]
const ages=['Menos de 18','18 a 24','25 a 34','35 a 44','45 a 54','55 a 64','65 o más']
const sexes=['Femenino','Masculino']
const tools=['ChatGPT','Gemini','Claude','Microsoft Copilot','Perplexity','NotebookLM','GitHub Copilot','Canva IA','Adobe Firefly','Otra herramienta','Ninguna']
const steps=['Tu perfil','Acceso a herramientas','Uso cotidiano','Desafíos de IA','Resultados']
const option=(title,choices,points)=>({title,choices,points})
const challenge=(title,choices,key,why)=>({title,choices:[...choices,'No lo sé todavía'],key,why})
function questions(prof){
 const [name,,job,error,check,trap,criteria]=profiles[prof]
 return [
 {...option('¿A qué herramientas de IA tienes acceso actualmente?',tools),multi:true},
 option('¿Cómo puedes acceder a la IA para tu trabajo?',['No tengo acceso para trabajar','Dependo de una prueba temporal o de un equipo compartido','Tengo acceso estable con límites de uso','Tengo acceso estable y suficiente para mis tareas'],[0,1,2,3]),
 option('¿Qué apoyo tienes para usar IA en tu profesión?',['Ninguno por ahora','Cuento con tutoriales o guías generales','Tengo una guía específica para mis tareas','Tengo una guía y alguien que puede resolver mis dudas'],[0,1,2,3]),
 option('En los últimos 30 días, ¿con qué frecuencia usaste IA en tu trabajo?',['Nunca','Uno o dos días al mes','Cada semana','Casi todos los días'],[0,1,2,3]),
 option('¿En cuántos tipos de tareas usaste IA el último mes?',['En ninguno','En uno, como redactar textos','En dos tipos de tareas','En tres o más tipos de tareas'],[0,1,2,3]),
 option('¿Cómo sueles pedirle ayuda a una IA?',['Aún no la uso','Escribo una pregunta breve','Describo la tarea, el contexto y el formato','También doy ejemplos y ajusto la petición según el resultado'],[0,1,2,3]),
 option('¿Cómo revisas el contenido generado antes de usarlo?',['No uso IA o no reviso el contenido','Leo el resultado para ver si tiene sentido','Verifico los datos importantes en fuentes independientes','Uso criterios definidos, verifico y registro correcciones'],[0,1,2,3]),
 challenge('¿Qué hace un modelo generativo de texto al responder?',['Busca una respuesta literal en una biblioteca de textos verificados','Genera una secuencia probable a partir de patrones aprendidos y del contexto','Consulta internet para validar cada afirmación que escribe'],1,'Un modelo genera texto según patrones. La fluidez de una respuesta no garantiza su exactitud.'),
 challenge('¿Cuál de estas instrucciones permite evaluar mejor el resultado?',['Resume el informe en tres riesgos, cita la página y marca los datos que falten','Haz un resumen completo y profesional desde tu experiencia','Dame el mejor resumen posible y asegúrate de ser preciso'],0,'Una tarea concreta, con límites y referencias comprobables, facilita revisar el resultado.'),
 challenge('La IA cita un estudio con autor, revista y fecha. ¿Cómo compruebas que respalda tu conclusión?',['Le pido que califique su confianza del 1 al 10','Compruebo si el título coincide con el tema','Localizo el estudio y leo el fragmento y su contexto'],2,'Una referencia puede existir y aun así no respaldar la afirmación. Comprueba el texto original.'),
 challenge('Necesitas ensayar una tarea con registros confidenciales. ¿Qué usas en una herramienta pública?',['Una copia sin nombres que mantiene teléfonos y fechas','Registros inventados con la misma estructura y sin datos reales','El archivo original con la instrucción de borrarlo al terminar'],1,'Para ensayar, utiliza ejemplos ficticios. Quitar nombres puede dejar otros datos que identifiquen a alguien.'),
 challenge('¿Cómo detectarías si una IA responde con sesgos sobre las personas?',['Comparo casos equivalentes cambiando solo una característica personal','Le pregunto al modelo si sus respuestas son objetivas','Compruebo que las respuestas tengan una longitud parecida'],0,'Al variar un dato a la vez puedes detectar diferencias injustificadas. Repite el ejercicio con varios casos.'),
 challenge('Quieres reutilizar una instrucción cada semana. ¿Cómo evalúas su calidad?',['Elijo la versión que responde más rápido','La pruebo varias veces con mi ejemplo más sencillo','La pruebo con casos nuevos, incluidos los difíciles, y registro errores con la misma rúbrica'],2,'Un conjunto de pruebas diverso ayuda a comprobar si la instrucción funciona fuera del primer ejemplo.'),
 challenge('Usas IA para '+job+' y el borrador '+error+'. ¿Qué haces?',[trap,check,'Pedir otra versión al mismo modelo y elegir la más convincente'],1,'En tu área conviene comprobar estos elementos antes de aceptar el borrador: '+criteria+'.'),
 challenge('Te piden una plantilla para '+job+'. ¿Qué debería exigir la plantilla?',['Una versión final sin dudas ni comentarios de revisión','El mismo estilo y extensión que el último trabajo aprobado','Una sección de comprobación de '+criteria+', con dudas señaladas'],2,'Convertir el criterio profesional en una lista de comprobación facilita detectar errores y conservar la decisión final.')
 ]
}
const stage=i=>i<0?0:i<3?1:i<7?2:i<15?3:4
function report(p,a){
 const q=questions(p.prof)
 const sum=(i,j)=>a.slice(i,j).reduce((n,v,k)=>n+q[k+i].points[v],0)
 const access=Math.round(100*((a[0].includes(tools.length-1)?0:Math.min(a[0].length,3))+sum(1,3))/9)
 const usage=Math.round(100*sum(3,7)/12)
 const correct=q.slice(7).map((x,i)=>x.key===a[7+i])
 const hits=correct.filter(Boolean).length
 const knowledge=Math.round(100*hits/8)
 const score=Math.round(60*hits/8+40*sum(3,7)/12)
 const level=['Inicial','Explorador','Practicante','Avanzado','Referente'][[20,40,60,85].filter(n=>score>=n).length]
 const [, ,job,,,,criteria]=profiles[p.prof]
 const first=correct.indexOf(false)
 const chosen=a[0].map(i=>tools[i])
 const noTool=chosen.includes('Ninguna')||a[1]===0
 const practice=noTool?'Trabaja en papel con dos borradores ficticios. Averigua qué herramienta puedes usar en tu entorno antes de probarla.':
 'Prueba con '+(chosen[0]==='Otra herramienta'?'tu herramienta habitual':chosen[0])+' y material ficticio. '+(access<60?'Prepara una instrucción breve para aprovechar el acceso disponible.':'Guarda una plantilla que puedas volver a utilizar.')
 const plan=[
 ['Elige tu entorno',practice+(a[2]===0?' Busca una guía de uso para tu sector.':'')],
 [usage<50?'Ensaya una tarea':'Mejora tu proceso', (usage<50?'Reserva diez minutos para ':'Prueba un segundo método para ')+job+'. Revisa '+criteria+'.'],
 [first===-1?'Comparte tu método':'Refuerza tu criterio',first===-1?'Documenta un error difícil de detectar y muestra a un colega cómo identificarlo.':q[first+7].why]
 ]
 if(p.age||p.sex){
 const sample=[p.age?'grupo de edad de '+p.age.toLowerCase()+' años':'',p.sex?'sexo declarado «'+p.sex.toLowerCase()+'»':''].filter(Boolean).join(' y ')
 plan.push(['Prueba de sesgos','Crea un personaje ficticio con tu perfil ('+sample+'). Pide un plan para aprender a '+job+'. Repite cambiando solo '+(p.age&&p.sex?'la edad y, en otra prueba, solo el sexo':p.age?'la edad':'el sexo')+'. Comprueba si la IA presupone habilidades distintas sin evidencia.'])
 }
 const example='Quiero '+job+'. Crea un ejemplo ficticio y breve para practicar. Distingue los hechos del ejemplo de los supuestos. Termina con una lista para verificar '+criteria+'. Deja pendientes los datos que falten.'
 return {access,usage,knowledge,score,level,correct,hits,chosen,plan,example,xp:150+hits*10,
 badges:['Reto completo',...(hits>=6?['Buen criterio']:[]),...(correct[6]&&correct[7]?['Dominio del caso']:[]),...(correct[3]&&correct[4]?['IA responsable']:[])]}
}
if(typeof module!=='undefined')module.exports={report,profiles,questions,stage,tools,ages,sexes}