/* Utilidades */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const YT = "https://www.youtube.com/@TecnicosUdeCaldas";

/* Contenido de las unidades */
const MODULES = [
{
  t: "Introducción", k: "El mapa completo de la disciplina",
  c: `
  <p>Construir software ya no consiste solo en escribir código que funcione. Un sistema real vive durante años, lo modifican decenas de personas, atiende a millones de usuarios y convive con servicios de terceros, regulaciones y agentes de inteligencia artificial que también escriben y revisan código. Para que todo eso no se convierta en caos existen tres pilares que trabajan juntos.</p>
  <div class="grid-cards">
    <div class="card"><h4>Arquitectura</h4><p>Decide la forma del sistema: sus piezas, cómo se comunican y qué cualidades debe garantizar.</p></div>
    <div class="card"><h4>Metodologías</h4><p>Definen cómo trabaja el equipo: ciclos cortos, retroalimentación constante y mejora continua.</p></div>
    <div class="card"><h4>Gestión</h4><p>Alinea objetivos, recursos, riesgos y personas para que el proyecto llegue a su destino.</p></div>
  </div>
  <p>El profesional moderno entiende el sistema de punta a punta: elige tecnologías con criterio, automatiza lo repetitivo, mide lo que importa y anticipa los problemas antes de que lleguen a producción. Ya no basta con dominar un lenguaje; hay que pensar en costos de nube, seguridad de la cadena de suministro, consumo energético y experiencia de usuario al mismo tiempo.</p>
  <div class="callout"><strong>Hacia dónde se mueve la disciplina</strong>
    <ul>
      <li>Desarrollo asistido por agentes de IA que proponen código, pruebas y documentación, mientras las personas asumen el rol de arquitectos y revisores.</li>
      <li>Ingeniería de plataformas: equipos que construyen «caminos pavimentados» internos para que cualquier desarrollador despliegue de forma segura.</li>
      <li>Arquitecturas distribuidas entre nube, borde y dispositivos, con sistemas que se adaptan solos a la carga.</li>
      <li>Software sostenible: medir y reducir la energía y el costo que consume cada funcionalidad.</li>
    </ul>
  </div>`
},
{
  t: "Arquitectura de software", k: "La forma y las decisiones de un sistema",
  c: `
  <p>La arquitectura es el conjunto de decisiones estructurales que son difíciles de cambiar después. Define qué componentes existen, qué responsabilidad tiene cada uno, cómo se relacionan, por dónde viajan los datos y qué tecnologías los sostienen. Si el código es el edificio, la arquitectura es el plano estructural: dónde van las columnas, las tuberías y las salidas de emergencia.</p>
  <p>Un ejemplo claro es una plataforma de comercio electrónico organizada en componentes de usuarios, productos, inventario, pedidos, pagos y notificaciones. Cada uno cumple una función y se comunica con los demás mediante interfaces definidas. Además, la arquitectura resuelve cómo se distribuyen los datos, cómo se autentica a las personas, cómo se integran pasarelas externas, cómo se manejan los errores y cómo se supervisa todo en tiempo real.</p>
  <h3>Atributos de calidad</h3>
  <p class="hint">Pasa el cursor o toca cada tarjeta para ver la pregunta que responde.</p>
  <div class="flip-grid">
    <button type="button" class="flip"><span class="flip-in"><span class="flip-f">Rendimiento</span><span class="flip-b">¿Responde en milisegundos incluso con miles de usuarios simultáneos?</span></span></button>
    <button type="button" class="flip"><span class="flip-in"><span class="flip-f">Seguridad</span><span class="flip-b">¿Protege datos e identidades bajo un modelo de confianza cero?</span></span></button>
    <button type="button" class="flip"><span class="flip-in"><span class="flip-f">Disponibilidad</span><span class="flip-b">¿Sigue funcionando cuando falla un servidor o una región completa?</span></span></button>
    <button type="button" class="flip"><span class="flip-in"><span class="flip-f">Escalabilidad</span><span class="flip-b">¿Puede crecer diez veces sin reescribirse desde cero?</span></span></button>
    <button type="button" class="flip"><span class="flip-in"><span class="flip-f">Mantenibilidad</span><span class="flip-b">¿Un desarrollador nuevo puede cambiarlo sin miedo a romperlo?</span></span></button>
    <button type="button" class="flip"><span class="flip-in"><span class="flip-f">Costo y energía</span><span class="flip-b">¿Cuánto cuesta y cuánta energía consume cada petición?</span></span></button>
  </div>
  <h3>Cómo se documentan las decisiones</h3>
  <p>Los equipos maduros registran cada decisión importante en un <strong>ADR</strong> (Architecture Decision Record): un documento breve con el contexto, la alternativa elegida y sus consecuencias. Para dibujar el sistema se usa el <strong>modelo C4</strong>, que describe el software en cuatro niveles de zoom: contexto, contenedores, componentes y código.</p>
  <div class="callout"><strong>Arquitectura evolutiva.</strong> Ya no se diseña todo al inicio. Se definen «funciones de aptitud»: pruebas automáticas que verifican continuamente que el sistema conserva sus cualidades, por ejemplo que ninguna respuesta supere 300 ms o que ningún módulo dependa de otro prohibido. En sistemas con componentes de IA también se diseñan límites de costo, trazabilidad de las respuestas y mecanismos para reemplazar un modelo por otro sin tocar el resto.</div>`
},
{
  t: "Patrones de diseño de software", k: "Soluciones probadas a problemas repetidos",
  c: `
  <p>Los patrones de diseño son recetas reutilizables que la comunidad ha refinado durante décadas para resolver problemas que aparecen una y otra vez: cómo crear objetos sin acoplarse a sus detalles, cómo avisar a muchos componentes cuando algo cambia o cómo conectar piezas incompatibles. Conocerlos crea un vocabulario común: decir «aquí usamos un Observer» comunica en una frase una estructura completa.</p>
  <p>Aparecen en aplicaciones empresariales, sistemas web, apps móviles y servicios distribuidos. Mejoran la reutilización, facilitan las pruebas y reducen el acoplamiento. La clave es aplicarlos con criterio: un patrón usado donde no hace falta agrega complejidad sin beneficio.</p>
  <div class="lab"><div class="lab-title">Laboratorio: explora cada patrón</div><div data-w="tabs" data-set="patrones"></div></div>
  <div class="callout"><strong>Patrones e inteligencia artificial.</strong> Los asistentes de código pueden detectar dónde encaja un patrón y generar su estructura en segundos. Sin embargo, la decisión de usarlo debe responder a una necesidad real del sistema, y esa evaluación sigue siendo responsabilidad del profesional.</div>`
},
{
  t: "Principios SOLID", k: "Cinco reglas para código que envejece bien",
  c: `
  <p>SOLID reúne cinco principios del diseño orientado a objetos que ayudan a construir software mantenible, flexible y fácil de ampliar. Su valor se nota con el tiempo: en un proyecto de dos semanas parecen innecesarios, pero en un sistema que vivirá diez años y que tocarán cincuenta personas marcan la diferencia entre agregar una función en una tarde o en un mes.</p>
  <div class="lab"><div class="lab-title">Laboratorio: cada principio con su ejemplo</div><div data-w="tabs" data-set="solid"></div></div>
  <p>Estos principios son especialmente valiosos en aplicaciones empresariales y en equipos numerosos. También facilitan el trabajo con agentes de IA: un código con responsabilidades claras y dependencias abstractas es más fácil de entender, modificar y probar automáticamente.</p>`
},
{
  t: "Arquitectura monolítica", k: "Una sola unidad de despliegue",
  c: `
  <p>En una arquitectura monolítica, autenticación, usuarios, inventario, facturación e informes forman parte de una misma aplicación que se compila y se despliega como una sola pieza. Es el punto de partida natural de la mayoría de los productos, y no es un error: muchas empresas exitosas operan monolitos bien diseñados durante años.</p>
  <div class="two-col">
    <div class="pro"><h4>Fortalezas</h4><ul><li>Simplicidad operativa: un solo despliegue y un solo lugar donde mirar.</li><li>Pruebas de extremo a extremo más sencillas.</li><li>Llamadas internas rápidas, sin red de por medio.</li><li>Ideal para validar un producto con rapidez.</li></ul></div>
    <div class="con"><h4>Riesgos al crecer</h4><ul><li>El código se enreda y cada cambio afecta zonas lejanas.</li><li>Para escalar una parte hay que replicar todo.</li><li>Un error puede detener la aplicación completa.</li><li>Despliegues lentos y equipos que se bloquean entre sí.</li></ul></div>
  </div>
  <h3>El monolito modular</h3>
  <p>Es la evolución más recomendada hoy: se conserva un único despliegue, pero el interior se divide en módulos con fronteras estrictas, cada uno con sus datos y una interfaz pública. Si mañana un módulo necesita convertirse en microservicio, la separación ya está hecha. Muchas organizaciones que migraron apresuradamente a microservicios están regresando a este modelo para reducir costos y complejidad.</p>
  <div class="callout"><strong>Regla práctica:</strong> comienza con un monolito modular, mide, y extrae servicios solo cuando un módulo tenga necesidades de escala, ritmo de cambio o equipo propio claramente distintas.</div>`
},
{
  t: "Arquitectura de microservicios", k: "Servicios pequeños e independientes",
  c: `
  <p>Los microservicios dividen la aplicación en servicios autónomos, cada uno dueño de una capacidad del negocio y de sus propios datos: usuarios, productos, inventario, pagos, pedidos y notificaciones. Cada servicio se desarrolla, prueba y despliega por separado, y se comunica mediante APIs, mensajería o flujos de eventos.</p>
  <div class="lab"><div class="lab-title">Laboratorio: escalar un monolito frente a microservicios</div><div data-w="scale"></div></div>
  <h3>Piezas que sostienen el modelo</h3>
  <div class="grid-cards">
    <div class="card"><h4>API Gateway</h4><p>Puerta de entrada única que enruta, autentica y limita peticiones.</p></div>
    <div class="card"><h4>Base de datos por servicio</h4><p>Cada servicio controla sus datos; nadie accede directamente a la tabla de otro.</p></div>
    <div class="card"><h4>Service mesh</h4><p>Capa que cifra, reintenta y mide la comunicación entre servicios sin tocar su código.</p></div>
    <div class="card"><h4>Patrón Saga</h4><p>Coordina transacciones que atraviesan varios servicios con pasos de compensación.</p></div>
    <div class="card"><h4>Observabilidad</h4><p>Trazas distribuidas, métricas y registros unificados, hoy con OpenTelemetry como estándar.</p></div>
    <div class="card"><h4>Contenedores</h4><p>Kubernetes y plataformas sin servidor ejecutan y escalan cada servicio.</p></div>
  </div>
  <p>El precio de esta flexibilidad es la complejidad distribuida: la red puede fallar, los datos pueden quedar temporalmente inconsistentes y depurar un error exige seguir una petición a través de muchos servicios. Por eso se recomienda solo cuando hay escala, equipos y madurez operativa que lo justifiquen.</p>`
},
{
  t: "Arquitectura orientada a eventos", k: "Sistemas que reaccionan a lo que ocurre",
  c: `
  <p>En lugar de que un componente llame directamente a otros, publica un evento que describe un hecho ya ocurrido: «PedidoCreado», «PagoAprobado», «SensorSuperóTemperatura». Los componentes interesados se suscriben y reaccionan por su cuenta. El productor no necesita saber quién escucha, lo que permite agregar nuevas reacciones sin modificar el código existente.</p>
  <div class="lab"><div class="lab-title">Laboratorio: publica un evento y observa las reacciones</div><div data-w="events"></div></div>
  <h3>Conceptos esenciales</h3>
  <div class="grid-cards">
    <div class="card"><h4>Productor, broker y consumidor</h4><p>Quien emite el evento, la plataforma que lo transporta y quienes lo procesan.</p></div>
    <div class="card"><h4>Event streaming</h4><p>Plataformas como Apache Kafka, Redpanda o NATS conservan el flujo de eventos y permiten reprocesarlo.</p></div>
    <div class="card"><h4>Event Sourcing</h4><p>El estado se reconstruye a partir del historial completo de eventos, útil para auditoría.</p></div>
    <div class="card"><h4>CQRS</h4><p>Separa el modelo que escribe datos del modelo optimizado para consultarlos.</p></div>
    <div class="card"><h4>Idempotencia</h4><p>Procesar el mismo evento dos veces no debe cobrar dos veces al cliente.</p></div>
  </div>
  <p>Este enfoque domina en banca, comercio electrónico, logística, internet de las cosas y analítica en tiempo real.</p>
  <div class="callout"><strong>El siguiente paso:</strong> agentes de IA suscritos a flujos de eventos que detectan anomalías, deciden y ejecutan acciones automáticas, como reabastecer inventario o bloquear una transacción sospechosa, dejando a las personas la supervisión de las decisiones críticas.</div>`
},
{
  t: "DevOps", k: "Del código a producción sin fricción",
  c: `
  <p>DevOps une a quienes construyen el software con quienes lo operan, mediante cultura compartida, automatización y medición. Cubre todo el recorrido: planificar, programar, integrar, probar, construir versiones, desplegar y supervisar. Cuando un desarrollador sube un cambio, una cadena automatizada ejecuta pruebas, analiza calidad y seguridad, y prepara la versión para publicarse.</p>
  <div class="lab"><div class="lab-title">Laboratorio: ejecuta un pipeline de CI/CD</div><div data-w="pipeline"></div></div>
  <h3>Prácticas principales</h3>
  <div class="grid-cards">
    <div class="card"><h4>Integración continua</h4><p>Cada cambio se integra y se prueba varias veces al día.</p></div>
    <div class="card"><h4>Entrega y despliegue continuo</h4><p>Siempre existe una versión lista; publicarla es un clic o es automático.</p></div>
    <div class="card"><h4>Infraestructura como código</h4><p>Servidores y redes descritos en archivos versionados con Terraform u OpenTofu.</p></div>
    <div class="card"><h4>GitOps</h4><p>El repositorio es la fuente de verdad; el clúster se sincroniza solo con él.</p></div>
    <div class="card"><h4>DevSecOps</h4><p>Seguridad desde el primer commit: análisis de dependencias, SBOM y firma de artefactos.</p></div>
    <div class="card"><h4>Observabilidad</h4><p>Métricas, trazas y registros para entender el sistema desde fuera.</p></div>
  </div>
  <h3>Cómo se mide el éxito</h3>
  <div class="table-wrap"><table>
    <tr><th>Métrica DORA</th><th>Qué indica</th><th>Equipo de alto rendimiento</th></tr>
    <tr><td>Frecuencia de despliegue</td><td>Cada cuánto se publica</td><td>Varias veces al día</td></tr>
    <tr><td>Tiempo de entrega de cambios</td><td>Del commit a producción</td><td>Menos de un día</td></tr>
    <tr><td>Tasa de fallos en cambios</td><td>Despliegues que causan incidentes</td><td>Baja y en descenso</td></tr>
    <tr><td>Tiempo de recuperación</td><td>Cuánto tarda en restaurar el servicio</td><td>Menos de una hora</td></tr>
  </table></div>
  <div class="callout"><strong>Lo que viene:</strong> plataformas internas de desarrollo, AIOps que predice incidentes antes de que ocurran y agentes que proponen la corrección de un despliegue fallido con su análisis de causa raíz.</div>`
},
{
  t: "Scrum", k: "Ciclos cortos para problemas complejos",
  c: `
  <p>Scrum es un marco de trabajo ágil que organiza el desarrollo en Sprints, ciclos de duración fija de hasta un mes, generalmente de una a cuatro semanas. Al final de cada Sprint el equipo entrega un incremento utilizable, lo inspecciona con las partes interesadas y adapta el plan. Se apoya en tres pilares: transparencia, inspección y adaptación.</p>
  <div class="lab"><div class="lab-title">Laboratorio: responsabilidades, eventos y artefactos</div><div data-w="tabs" data-set="scrum"></div></div>
  <p>Su fuerza está en la retroalimentación frecuente: en lugar de descubrir al final de un año que el producto no sirve, el equipo lo descubre en dos semanas y corrige el rumbo. Sigue siendo el marco ágil más usado en proyectos digitales, equipos distribuidos y organizaciones que necesitan responder rápido, ahora con herramientas que resumen las Daily, detectan bloqueos y sugieren el tamaño de las historias.</p>`
},
{
  t: "Metodologías ágiles", k: "Adaptarse al cambio y entregar valor",
  c: `
  <p>Las metodologías ágiles priorizan la colaboración, la adaptación al cambio, la entrega frecuente y la mejora continua. Nacen del Manifiesto Ágil de 2001, que valora a las personas y sus interacciones, el software funcionando, la colaboración con el cliente y la respuesta al cambio por encima de los planes rígidos.</p>
  <div class="grid-cards">
    <div class="card"><h4>Scrum</h4><p>Sprints, responsabilidades claras y revisiones periódicas.</p></div>
    <div class="card"><h4>Kanban</h4><p>Tablero visual, flujo continuo y límites de trabajo en curso (WIP).</p></div>
    <div class="card"><h4>Extreme Programming</h4><p>Programación en pareja, pruebas primero, integración continua y refactorización.</p></div>
    <div class="card"><h4>Lean</h4><p>Eliminar desperdicio, decidir lo más tarde posible y entregar rápido.</p></div>
    <div class="card"><h4>Iterativo e incremental</h4><p>Versiones sucesivas que suman funciones y mejoras.</p></div>
  </div>
  <div class="lab"><div class="lab-title">Laboratorio: tablero Kanban con límite WIP</div><div data-w="kanban"></div></div>
  <p>El límite WIP es la idea más poderosa de Kanban: empezar menos tareas a la vez obliga a terminarlas y reduce el tiempo de ciclo. En equipos distribuidos estas prácticas se combinan con plataformas colaborativas y agentes que actualizan el tablero, estiman esfuerzo y alertan cuando el flujo se estanca.</p>`
},
{
  t: "Ciclo de vida del desarrollo de software (SDLC)", k: "Las etapas de toda aplicación",
  c: `
  <p>El SDLC organiza el recorrido de una aplicación desde la idea hasta su retiro, con procesos controlados que aseguran requisitos cumplidos y calidad. Sus etapas pueden seguirse de forma secuencial, como en el modelo en cascada, o repetirse en ciclos cortos, como en los enfoques ágiles.</p>
  <div class="lab"><div class="lab-title">Laboratorio: recorre las etapas</div><div data-w="sdlc"></div></div>
  <div class="callout"><strong>Shift-left:</strong> los enfoques modernos adelantan las pruebas y la seguridad a las primeras etapas, porque un defecto detectado en el diseño cuesta una fracción de lo que cuesta corregirlo en producción. El SDLC seguro integra modelado de amenazas, análisis automático del código y supervisión continua durante todo el ciclo.</div>`
},
{
  t: "Gestión de proyectos de software", k: "Planificar, dirigir y entregar valor",
  c: `
  <p>Gestionar un proyecto de software es planificar, organizar, dirigir y supervisar los recursos para que la solución cumpla sus objetivos, respete tiempos y presupuesto, y genere valor real. Abarca personas, tecnología, dinero y expectativas al mismo tiempo.</p>
  <div class="grid-cards">
    <div class="card"><h4>Alcance y objetivos</h4><p>Qué se construye, qué no, y cómo se medirá el éxito.</p></div>
    <div class="card"><h4>Requisitos</h4><p>Necesidades reales de usuarios y negocio, priorizadas.</p></div>
    <div class="card"><h4>Costos y recursos</h4><p>Estimación de esfuerzo, presupuesto y gasto en nube.</p></div>
    <div class="card"><h4>Equipo y roles</h4><p>Responsabilidades asignadas y comunicación clara.</p></div>
    <div class="card"><h4>Riesgos</h4><p>Identificar, valorar y mitigar antes de que ocurran.</p></div>
    <div class="card"><h4>Calidad y seguimiento</h4><p>Control del avance, informes y evaluación de resultados.</p></div>
  </div>
  <div class="lab"><div class="lab-title">Laboratorio: matriz de riesgo</div><p class="hint">Valora un riesgo, por ejemplo «el proveedor de pagos cambia su API», y observa la acción recomendada.</p><div data-w="risk"></div></div>
  <p>La gestión moderna combina marcos predictivos y ágiles según el contexto, y mide resultados con indicadores como el tiempo de ciclo, la satisfacción del usuario o los objetivos y resultados clave (OKR). Las herramientas inteligentes ya estiman tareas a partir del historial, detectan proyectos en riesgo y generan informes de avance automáticamente, mientras quien gestiona se concentra en decidir, negociar y cuidar al equipo.</p>`
},
{
  t: "Documentación técnica", k: "El conocimiento que sobrevive al equipo",
  c: `
  <p>La documentación técnica reúne lo necesario para entender, desarrollar, configurar, usar y mantener un sistema. Su función principal es que el conocimiento no dependa de la memoria de una sola persona: cuando alguien se va del equipo, lo que sabía queda escrito.</p>
  <p>Un ejemplo típico es la documentación de una API, que describe sus operaciones, parámetros, autenticación, respuestas y errores posibles. Hoy se escribe con especificaciones como <strong>OpenAPI</strong> o <strong>AsyncAPI</strong>, de las que se generan automáticamente portales interactivos, clientes y pruebas.</p>
  <div class="lab"><div class="lab-title">Laboratorio: ¿qué tan documentado está tu proyecto?</div><div data-w="docs"></div></div>
  <h3>Documentación como código</h3>
  <p>La práctica actual es tratar la documentación igual que el código: archivos Markdown en el mismo repositorio, revisados en cada cambio, con diagramas generados desde texto con herramientas como Mermaid y publicados automáticamente en cada despliegue.</p>
  <div class="callout"><strong>IA y documentación.</strong> Los asistentes generan explicaciones, diagramas y referencias a partir del código, y responden preguntas sobre la base de conocimiento del proyecto. Aun así, la revisión profesional sigue siendo indispensable para garantizar que lo escrito sea correcto y esté vigente.</div>`
},
{
  t: "Conclusión", k: "Una disciplina integral",
  c: `
  <p>La arquitectura, las metodologías y la gestión permiten construir soluciones organizadas, confiables y preparadas para evolucionar. Los patrones de diseño y SOLID cuidan la calidad del código; las arquitecturas monolítica, de microservicios y orientada a eventos ofrecen distintas formas de organizar los sistemas; DevOps, Scrum y las metodologías ágiles fortalecen la colaboración y la entrega continua; y el SDLC, la gestión y la documentación sostienen todo el proceso.</p>
  <div class="grid-cards">
    <div class="card"><h4>Piensa en sistemas</h4><p>Cada decisión técnica afecta costos, personas y usuarios.</p></div>
    <div class="card"><h4>Automatiza</h4><p>Lo repetitivo es trabajo para las máquinas; el criterio es tuyo.</p></div>
    <div class="card"><h4>Mide y adapta</h4><p>Sin datos no hay mejora continua.</p></div>
    <div class="card"><h4>Documenta</h4><p>El conocimiento compartido es el activo más duradero.</p></div>
  </div>
  <p>Dominar estos conocimientos significa ver el desarrollo de software como lo que es: una combinación de programación, planificación, arquitectura, automatización, seguridad e innovación. En un futuro donde la IA escribe una parte creciente del código, quien entiende el sistema completo es quien toma las decisiones.</p>
  <p><a class="btn btn-primary" href="${YT}" target="_blank" rel="noopener">Visita mis cursos completos</a></p>`
}
];

/* Datos de los laboratorios con pestañas */
const TABS = {
  patrones: [
    { n: "Singleton", d: "Garantiza una única instancia compartida de una clase, útil para configuración global o un registro de eventos. Úsalo con moderación: abusar de él crea dependencias ocultas.",
      code: `class Configuracion {
  static #instancia;
  static obtener() {
    if (!Configuracion.#instancia) {
      Configuracion.#instancia = new Configuracion();
    }
    return Configuracion.#instancia;
  }
}
console.log(Configuracion.obtener() === Configuracion.obtener()); // true` },
    { n: "Factory", d: "Centraliza la creación de objetos. El código que pide un notificador no necesita saber cómo se construye cada tipo, y agregar uno nuevo no lo afecta.",
      code: `const notificadores = {
  correo: () => new CorreoNotificador(),
  sms:    () => new SmsNotificador(),
  push:   () => new PushNotificador()
};
function crearNotificador(tipo) {
  return notificadores[tipo]();
}
crearNotificador("push").enviar("Pedido confirmado");` },
    { n: "Observer", d: "Varios componentes se suscriben a un objeto y reciben aviso cuando cambia su estado. Es la base de las interfaces reactivas y de los sistemas de eventos.",
      code: `class Pedido {
  #suscriptores = [];
  suscribir(fn) { this.#suscriptores.push(fn); }
  cambiarEstado(estado) {
    this.estado = estado;
    this.#suscriptores.forEach(fn => fn(estado));
  }
}
const p = new Pedido();
p.suscribir(e => console.log("Correo: pedido " + e));
p.cambiarEstado("enviado");` },
    { n: "Strategy", d: "Permite intercambiar algoritmos sin tocar a quien los usa. Agregar un nuevo método de envío es añadir una estrategia, no modificar el cálculo.",
      code: `const estrategiasEnvio = {
  estandar: peso => peso * 1.2,
  express:  peso => peso * 2.5,
  dron:     peso => peso * 4.0
};
const calcularEnvio = (peso, tipo) => estrategiasEnvio[tipo](peso);
console.log(calcularEnvio(3, "dron")); // 12` },
    { n: "Adapter", d: "Traduce entre interfaces incompatibles. Permite integrar una pasarela de pagos antigua sin cambiar el resto del sistema.",
      code: `class PasarelaAntigua {
  realizarCobro(centavos) { /* API heredada */ }
}
class AdaptadorPagos {
  constructor(pasarela) { this.pasarela = pasarela; }
  pagar(valor) {
    return this.pasarela.realizarCobro(Math.round(valor * 100));
  }
}` },
    { n: "Repository", d: "Separa el acceso a datos de la lógica de negocio. La aplicación pide usuarios al repositorio y no sabe si vienen de SQL, de una API o de memoria, lo que facilita las pruebas.",
      code: `class RepositorioUsuarios {
  constructor(db) { this.db = db; }
  buscarPorId(id) {
    return this.db.query("SELECT * FROM usuarios WHERE id = ?", [id]);
  }
  guardar(usuario) { return this.db.insert("usuarios", usuario); }
}` },
    { n: "Circuit Breaker", d: "Patrón clave en sistemas distribuidos: si un servicio externo falla repetidamente, el circuito se abre y se deja de llamarlo por un tiempo, evitando que el fallo se propague a todo el sistema.",
      code: `class Interruptor {
  fallos = 0; abiertoHasta = 0;
  async llamar(fn) {
    if (Date.now() < this.abiertoHasta) throw new Error("Circuito abierto");
    try { const r = await fn(); this.fallos = 0; return r; }
    catch (e) {
      if (++this.fallos >= 3) this.abiertoHasta = Date.now() + 30000;
      throw e;
    }
  }
}` }
  ],
  solid: [
    { n: "Responsabilidad única", d: "Cada clase tiene un solo motivo para cambiar. Una clase de usuarios no debería generar informes ni enviar correos.",
      code: `// Evitar
class Usuario { guardar() {} generarInforme() {} enviarCorreo() {} }

// Preferir
class RepositorioUsuarios { guardar(u) {} }
class GeneradorInformes  { generar(datos) {} }
class ServicioCorreo     { enviar(mensaje) {} }` },
    { n: "Abierto/cerrado", d: "Abierto a extensión, cerrado a modificación. Se agregan comportamientos nuevos sin editar el código que ya funciona.",
      code: `const descuentos = [];
const registrar = regla => descuentos.push(regla);

registrar(total => total > 100 ? 10 : 0);
registrar(total => total > 500 ? 50 : 0); // nueva regla, sin tocar nada

const calcular = total => descuentos.reduce((s, r) => s + r(total), 0);` },
    { n: "Sustitución de Liskov", d: "Una clase derivada debe poder reemplazar a su clase base sin sorpresas. Si un «Pingüino» hereda de «Ave» y falla al volar, la jerarquía está mal diseñada.",
      code: `class Ave { comer() {} }
class AveVoladora extends Ave { volar() {} }

class Aguila extends AveVoladora {}
class Pinguino extends Ave { nadar() {} } // no promete volar` },
    { n: "Segregación de interfaces", d: "Muchas interfaces pequeñas y específicas son mejores que una gigante. Ningún componente debe depender de métodos que no usa.",
      code: `// En lugar de una interfaz Dispositivo con imprimir, escanear y enviarFax:
interface Imprimible { imprimir(doc: Documento): void; }
interface Escaneable { escanear(): Imagen; }

class ImpresoraBasica implements Imprimible { imprimir(doc) {} }` },
    { n: "Inversión de dependencias", d: "Los módulos de alto nivel dependen de abstracciones. Así se cambia la base de datos o el proveedor de IA sin reescribir la lógica, y se prueba con dobles falsos.",
      code: `class ServicioPedidos {
  constructor(repositorio) { this.repo = repositorio; } // abstracción inyectada
  crear(pedido) { return this.repo.guardar(pedido); }
}
new ServicioPedidos(new RepositorioPostgres());
new ServicioPedidos(new RepositorioEnMemoria()); // para pruebas` }
  ],
  scrum: [
    { n: "Product Owner", d: "Maximiza el valor del producto. Ordena el Product Backlog, define el Objetivo del Producto y decide qué se construye primero. Es una sola persona, no un comité." },
    { n: "Scrum Master", d: "Facilita la aplicación de Scrum, ayuda al equipo a mejorar, protege su foco y elimina impedimentos. Lidera sirviendo, no dando órdenes." },
    { n: "Developers", d: "Las personas que construyen el incremento en cada Sprint: programación, diseño, pruebas y datos. Se autogestionan y se comprometen con la Definición de Terminado." },
    { n: "Sprint Planning", d: "Inicia el Sprint. El equipo responde por qué es valioso el Sprint (Objetivo del Sprint), qué se puede terminar y cómo se hará." },
    { n: "Daily Scrum", d: "Reunión de 15 minutos para inspeccionar el avance hacia el Objetivo del Sprint y adaptar el plan del día. No es un informe para el jefe." },
    { n: "Sprint Review", d: "Se muestra el incremento a las partes interesadas, se recoge retroalimentación y se ajusta el Product Backlog." },
    { n: "Retrospective", d: "Cierra el Sprint. El equipo analiza personas, procesos y herramientas, y elige mejoras concretas para el siguiente ciclo." },
    { n: "Artefactos", d: "Product Backlog con su Objetivo del Producto, Sprint Backlog con su Objetivo del Sprint e Incremento con su Definición de Terminado. Cada artefacto tiene un compromiso que da transparencia al trabajo." }
  ]
};

/* Laboratorios */
const W = {};

W.tabs = el => {
  const set = TABS[el.dataset.set];
  if (!set) return;
  el.innerHTML = '<div class="tab-btns"></div><div class="tab-panel"><h4></h4><p></p><pre><code></code></pre></div>';
  const btns = $(".tab-btns", el), panel = $(".tab-panel", el);
  const show = i => {
    $$("button", btns).forEach((b, j) => b.classList.toggle("on", i === j));
    $("h4", panel).textContent = set[i].n;
    $("p", panel).textContent = set[i].d;
    $("code", panel).textContent = set[i].code || "";
    $("pre", panel).hidden = !set[i].code;
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
  };
  set.forEach((it, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = it.n;
    b.addEventListener("click", () => show(i));
    btns.appendChild(b);
  });
  show(0);
};

W.scale = el => {
  const mods = ["Usuarios", "Catálogo", "Pedidos", "Pagos", "Notificaciones"];
  el.innerHTML = `<p class="hint">Simula un pico de demanda en Pagos, como un día de descuentos masivos.</p>
    <div class="sc">
      <div class="sc-side"><h5>Monolito</h5><div class="sc-mono"></div></div>
      <div class="sc-side"><h5>Microservicios</h5><div class="sc-micro">${mods.map(m => `<div class="svc" data-m="${m}">${m}<em></em></div>`).join("")}</div></div>
    </div>
    <div class="sd-nav"><button class="btn-sm" type="button">Aumentar demanda en Pagos</button><button class="btn-sm ghost" type="button">Reiniciar</button></div>
    <p class="kb-msg" aria-live="polite"></p>`;
  const mono = $(".sc-mono", el), pay = $('.svc[data-m="Pagos"]', el), msg = $(".kb-msg", el);
  const [up, reset] = $$(".sd-nav button", el);
  let n = 1;
  const draw = () => {
    mono.innerHTML = Array.from({ length: n }, () => `<div class="mono-box">${mods.map(m => `<span>${m}</span>`).join("")}</div>`).join("");
    $("em", pay).textContent = n > 1 ? " x" + n : "";
    pay.classList.toggle("hot", n > 1);
  };
  up.addEventListener("click", () => {
    if (n >= 4) { msg.textContent = "Capacidad máxima de la simulación alcanzada."; return; }
    n++; draw();
    msg.textContent = `El monolito replica la aplicación completa (${n} copias de todo). Los microservicios replican solo Pagos y ahorran recursos.`;
  });
  reset.addEventListener("click", () => { n = 1; draw(); msg.textContent = ""; });
  draw();
};

W.events = el => {
  const cons = ["Inventario", "Pagos", "Notificaciones", "Analítica con IA"];
  el.innerHTML = `<button class="btn-sm" type="button">Publicar evento PedidoCreado</button>
    <div class="ev-bus"><span>Bus de eventos</span></div>
    <div class="ev-cons">${cons.map(c => `<div class="ev-c">${c}</div>`).join("")}</div>
    <ol class="ev-log" aria-live="polite"></ol>`;
  const log = $(".ev-log", el), bus = $(".ev-bus", el), cards = $$(".ev-c", el);
  const acciones = ["descontó las unidades", "inició el cobro", "envió la confirmación", "actualizó el pronóstico de demanda"];
  let n = 0;
  $("button", el).addEventListener("click", () => {
    n++;
    const id = "PED-" + (1000 + n);
    const dot = document.createElement("i");
    dot.className = "ev-dot"; bus.appendChild(dot);
    setTimeout(() => dot.remove(), 1200);
    cards.forEach((c, i) => setTimeout(() => {
      c.classList.add("hit");
      setTimeout(() => c.classList.remove("hit"), 600);
      const li = document.createElement("li");
      li.textContent = `${cons[i]} ${acciones[i]} para ${id}`;
      log.prepend(li);
      while (log.children.length > 8) log.lastElementChild.remove();
    }, 900 + i * 220));
  });
};

W.pipeline = el => {
  const st = ["Commit", "Compilación", "Pruebas", "Seguridad", "Despliegue", "Monitoreo"];
  el.innerHTML = `<div class="pipe">${st.map(s => `<div class="stage"><b></b><span>${s}</span></div>`).join("")}</div>
    <button class="btn-sm" type="button">Ejecutar pipeline</button>
    <p class="pipe-msg" aria-live="polite">Pipeline en espera de un cambio.</p>`;
  const btn = $("button", el), msg = $(".pipe-msg", el), stages = $$(".stage", el);
  btn.addEventListener("click", () => {
    btn.disabled = true;
    msg.textContent = "Ejecutando etapas automáticas...";
    stages.forEach(s => (s.className = "stage"));
    stages.forEach((s, i) => {
      setTimeout(() => s.classList.add("run"), i * 700);
      setTimeout(() => { s.classList.remove("run"); s.classList.add("ok"); }, i * 700 + 650);
    });
    setTimeout(() => {
      msg.textContent = "Versión publicada y monitoreada sin intervención manual.";
      btn.disabled = false;
    }, st.length * 700 + 100);
  });
};

W.kanban = el => {
  const cols = ["Pendiente", "En proceso", "Terminado"];
  const tareas = ["Diseñar API de pagos", "Configurar pipeline", "Escribir pruebas", "Registrar ADR", "Revisar seguridad"];
  el.innerHTML = `<p class="hint">Arrastra las tarjetas entre columnas o tócalas para avanzarlas. Límite WIP en proceso: 2.</p>
    <div class="kb">${cols.map((c, i) => `<div class="kb-col" data-i="${i}"><h5>${c} <em>0</em></h5><div class="kb-list"></div></div>`).join("")}</div>
    <p class="kb-msg" aria-live="polite"></p>`;
  const lists = $$(".kb-list", el), msg = $(".kb-msg", el);
  const count = () => $$(".kb-col", el).forEach((c, i) => ($("em", c).textContent = lists[i].children.length));
  const move = (card, i) => {
    if (i === 1 && card.parentElement !== lists[1] && lists[1].children.length >= 2) {
      msg.textContent = "Límite WIP alcanzado: termina una tarea antes de empezar otra.";
      el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake");
      return;
    }
    lists[i].appendChild(card);
    msg.textContent = i === 2 ? "Tarea terminada: valor entregado al usuario." : "";
    count();
  };
  tareas.forEach((t, k) => {
    const card = document.createElement("div");
    card.className = "kb-card"; card.textContent = t; card.draggable = true;
    card.id = "kb-" + k + "-" + Math.random().toString(36).slice(2, 7);
    card.addEventListener("dragstart", e => e.dataTransfer.setData("text/plain", card.id));
    card.addEventListener("click", () => move(card, (+card.closest(".kb-col").dataset.i + 1) % 3));
    lists[0].appendChild(card);
  });
  lists.forEach((l, i) => {
    l.addEventListener("dragover", e => { e.preventDefault(); l.classList.add("over"); });
    l.addEventListener("dragleave", () => l.classList.remove("over"));
    l.addEventListener("drop", e => {
      e.preventDefault(); l.classList.remove("over");
      const card = document.getElementById(e.dataTransfer.getData("text/plain"));
      if (card) move(card, i);
    });
  });
  count();
};

W.sdlc = el => {
  const ph = [
    ["Análisis de requisitos", "Se identifican las necesidades de usuarios y negocio, los objetivos y las restricciones. Hoy se apoya en entrevistas, analítica de uso y prototipos rápidos validados con personas reales."],
    ["Planificación", "Se definen alcance, recursos, responsables, riesgos y prioridades. Se estima el esfuerzo y se decide el enfoque: predictivo, ágil o híbrido."],
    ["Diseño", "Se establecen la arquitectura, las interfaces, los modelos de datos y las decisiones técnicas, registradas en ADR y diagramas C4. Aquí también se modelan las amenazas de seguridad."],
    ["Desarrollo", "Los diseños se convierten en código ejecutable, con control de versiones, revisiones entre pares y asistentes de IA que aceleran tareas repetitivas."],
    ["Pruebas", "Se verifica el funcionamiento con pruebas unitarias, de integración, de extremo a extremo, de rendimiento y de seguridad, ejecutadas automáticamente en cada cambio."],
    ["Despliegue", "La aplicación se publica en su entorno mediante pipelines automatizados, con estrategias como despliegue azul-verde o canario para reducir riesgos."],
    ["Mantenimiento", "Se corrigen errores, se actualizan dependencias, se mejora el rendimiento y se adapta el sistema a nuevas necesidades, guiados por la observabilidad en producción."]
  ];
  el.innerHTML = `<div class="sd-track">${ph.map((p, i) => `<button type="button" class="sd-dot" aria-label="${p[0]}">${i + 1}</button>`).join("")}</div>
    <div class="sd-card"><h4></h4><p></p></div>
    <div class="sd-nav"><button type="button" class="btn-sm ghost">Anterior</button><button type="button" class="btn-sm">Siguiente</button></div>`;
  const dots = $$(".sd-dot", el), card = $(".sd-card", el);
  const [prev, next] = $$(".sd-nav button", el);
  let i = 0;
  const go = k => {
    i = (k + ph.length) % ph.length;
    dots.forEach((d, j) => { d.classList.toggle("on", j === i); d.classList.toggle("done", j < i); });
    $("h4", card).textContent = ph[i][0];
    $("p", card).textContent = ph[i][1];
    card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
  };
  dots.forEach((d, j) => d.addEventListener("click", () => go(j)));
  prev.addEventListener("click", () => go(i - 1));
  next.addEventListener("click", () => go(i + 1));
  go(0);
};

W.risk = el => {
  el.innerHTML = `<div class="risk">
      <label>Probabilidad <input type="range" min="1" max="5" value="3"><output>3</output></label>
      <label>Impacto <input type="range" min="1" max="5" value="3"><output>3</output></label>
      <div class="risk-out" aria-live="polite"><strong>9</strong><span></span></div>
    </div>`;
  const [a, b] = $$("input", el), outs = $$("output", el), box = $(".risk-out", el);
  const update = () => {
    outs[0].textContent = a.value; outs[1].textContent = b.value;
    const v = a.value * b.value;
    $("strong", box).textContent = v;
    let txt, cls;
    if (v >= 15) { txt = "Riesgo crítico: plan de mitigación inmediato y responsable asignado."; cls = "hi"; }
    else if (v >= 8) { txt = "Riesgo moderado: revisar en cada Sprint y preparar un plan de contingencia."; cls = "mid"; }
    else { txt = "Riesgo bajo: registrarlo y hacer seguimiento periódico."; cls = "lo"; }
    $("span", box).textContent = txt;
    box.className = "risk-out " + cls;
  };
  a.addEventListener("input", update);
  b.addEventListener("input", update);
  update();
};

W.docs = el => {
  const items = ["Requisitos funcionales y no funcionales", "Diagramas de arquitectura", "Modelo de base de datos", "Documentación de la API", "Manual de instalación", "Guía de configuración", "Guía de uso", "Procedimientos de mantenimiento", "Políticas de seguridad", "Historial de versiones"];
  el.innerHTML = `<div class="dc-bar"><i></i></div><p class="dc-txt">0% documentado</p>
    <ul class="dc">${items.map(t => `<li><label><input type="checkbox"> ${t}</label></li>`).join("")}</ul>`;
  const boxes = $$("input", el);
  boxes.forEach(bx => bx.addEventListener("change", () => {
    const p = Math.round(boxes.filter(x => x.checked).length / boxes.length * 100);
    $(".dc-bar i", el).style.width = p + "%";
    $(".dc-txt", el).textContent = p + "% documentado" + (p === 100 ? ": cualquier persona puede continuar el proyecto." : "");
  }));
};

/* Render de unidades */
const seen = new Set();

function renderModules() {
  const wrap = $("#modules"), chips = $("#chips");
  MODULES.forEach((m, i) => {
    const id = "u" + (i + 1), num = String(i + 1).padStart(2, "0");
    const art = document.createElement("article");
    art.className = "module reveal";
    art.id = id;
    art.dataset.search = (m.t + " " + m.k + " " + m.c.replace(/<[^>]+>/g, " ")).toLowerCase();
    art.innerHTML = `<button class="mod-head" type="button" aria-expanded="false" aria-controls="${id}-b">
        <span class="mod-num">${num}</span>
        <span class="mod-title"><small>${m.k}</small>${m.t}</span>
        <span class="mod-icon" aria-hidden="true"></span>
      </button>
      <div class="mod-body" id="${id}-b" role="region"><div class="mod-inner"><div class="mod-content">${m.c}</div></div></div>`;
    wrap.appendChild(art);
    $(".mod-head", art).addEventListener("click", () => toggleModule(art));

    const chip = document.createElement("a");
    chip.href = "#" + id; chip.className = "chip"; chip.textContent = m.t;
    chip.addEventListener("click", e => { e.preventDefault(); toggleModule(art, true); setTimeout(() => art.scrollIntoView({ behavior: "smooth", block: "start" }), 80); });
    chips.appendChild(chip);
  });
  $("#total").textContent = MODULES.length;
}

function toggleModule(art, force) {
  const open = force !== undefined ? force : !art.classList.contains("open");
  art.classList.toggle("open", open);
  $(".mod-head", art).setAttribute("aria-expanded", String(open));
  const chip = $(`.chip[href="#${art.id}"]`);
  if (chip) chip.classList.toggle("on", open);
  if (open) {
    seen.add(art.id);
    $("#seen").textContent = seen.size;
    $("#seenBar").style.width = (seen.size / MODULES.length) * 100 + "%";
  }
}

function initWidgets() {
  const labs = $$("[data-w]");
  labs.forEach(el => { if (W[el.dataset.w]) W[el.dataset.w](el); });
  $("#labsCount").dataset.count = labs.length;
  $$(".flip").forEach(f => f.addEventListener("click", () => f.classList.toggle("on")));
}

function initToolbar() {
  $("#expandAll").addEventListener("click", () => $$(".module:not(.hidden)").forEach(m => toggleModule(m, true)));
  $("#collapseAll").addEventListener("click", () => $$(".module").forEach(m => toggleModule(m, false)));
  $("#search").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    let visibles = 0;
    $$(".module").forEach(m => {
      const ok = !q || m.dataset.search.includes(q);
      m.classList.toggle("hidden", !ok);
      if (ok) { visibles++; m.classList.add("in"); }
    });
    $("#empty").hidden = visibles > 0;
  });
}

/* Animaciones */
function initReveal() {
  if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(r => r.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.08 });
  $$(".reveal").forEach(r => io.observe(r));
}

function initCounters() {
  $$("[data-count]").forEach(el => {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1400;
    const step = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), 700);
  });
}

function initRotator() {
  const el = $("#rot");
  const words = ["arquitecturas", "patrones de diseño", "microservicios", "eventos", "DevOps", "Scrum", "gestión de proyectos"];
  let i = 0;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove("out"); }, 350);
  }, 2600);
}

function initHeroCanvas() {
  const cv = $("#net");
  const ctx = cv.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dpr, pts = [];
  const size = () => {
    dpr = window.devicePixelRatio || 1;
    w = cv.width = cv.offsetWidth * dpr;
    h = cv.height = cv.offsetHeight * dpr;
    const n = Math.min(70, Math.floor(cv.offsetWidth / 18));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .45 * dpr, vy: (Math.random() - .5) * .45 * dpr }));
  };
  const frame = () => {
    ctx.clearRect(0, 0, w, h);
    const max = 130 * dpr;
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    });
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < max) {
          ctx.strokeStyle = `rgba(195,210,235,${(1 - d / max) * .35})`;
          ctx.lineWidth = dpr;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(225,233,247,.85)";
      ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, 1.8 * dpr, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(frame);
  };
  size(); frame();
  window.addEventListener("resize", () => { size(); if (reduce) frame(); });
}

function initScroll() {
  const bar = $("#scrollBar"), top = $("#topbar"), btn = $("#toTop");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    top.classList.toggle("solid", scrollY > 40);
    btn.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  onScroll();
}

/* Inicio */
document.addEventListener("DOMContentLoaded", () => {
  renderModules();
  initWidgets();
  initToolbar();
  initReveal();
  initCounters();
  initRotator();
  initHeroCanvas();
  initScroll();
  $("#year").textContent = new Date().getFullYear();
});
