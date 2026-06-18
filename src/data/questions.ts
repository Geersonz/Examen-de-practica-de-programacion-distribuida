import type { Question } from '@/types/exam';

export const questionBank: Question[] = [
  // ==================== UNIDAD 1: Sistemas Distribuidos ====================
  {
    id: 1,
    unit: 1,
    question: "¿Qué son los sistemas distribuidos según el documento de López Fuentes?",
    options: [
      "Hardware especializado para grandes empresas",
      "Piezas de software que coordinan acciones de varias computadoras mediante el intercambio de mensajes",
      "Sistemas operativos centralizados de alto rendimiento",
      "Redes locales de uso exclusivo para servidores"
    ],
    correctAnswer: 1,
    explanation: "Los sistemas distribuidos son piezas de software que sirven para coordinar las acciones de varias computadoras mediante el intercambio de mensajes."
  },
  {
    id: 2,
    unit: 1,
    question: "¿Cuál es la diferencia fundamental entre sistemas distribuidos y sistemas centralizados?",
    options: [
      "Los centralizados son más baratos que los distribuidos",
      "Los sistemas centralizados se caracterizan por un único punto de control donde todos los datos y procesamiento son gestionados por un servidor central",
      "Los distribuidos no pueden compartir recursos",
      "Los centralizados no usan redes de comunicación"
    ],
    correctAnswer: 1,
    explanation: "A diferencia de los sistemas distribuidos, los sistemas centralizados se caracterizan por un único punto de control, donde todos los datos y el procesamiento son gestionados por un servidor o autoridad central."
  },
  {
    id: 3,
    unit: 1,
    question: "¿Qué componentes requieren los sistemas distribuidos según el texto?",
    options: [
      "Un solo procesador y memoria compartida",
      "Componentes concurrentes, una red de comunicación y un mecanismo de sincronización",
      "Solo una base de datos central",
      "Un sistema operativo monolítico"
    ],
    correctAnswer: 1,
    explanation: "Los sistemas distribuidos requieren componentes concurrentes, una red de comunicación y un mecanismo de sincronización."
  },
  {
    id: 4,
    unit: 1,
    question: "¿Qué es un sistema operativo de red?",
    options: [
      "Un sistema que solo permite ejecutar aplicaciones en la nube",
      "Software diseñado para gestionar y coordinar las actividades de una red de computadoras, administrando recursos compartidos",
      "Un sistema operativo para computadoras sin conexión a internet",
      "Un protocolo de comunicación entre servidores"
    ],
    correctAnswer: 1,
    explanation: "Un sistema operativo de red es un software diseñado para gestionar y coordinar las actividades de una red de computadoras, administrando recursos compartidos como impresoras, archivos y servicios."
  },
  {
    id: 5,
    unit: 1,
    question: "¿Qué característica de los sistemas distribuidos oculta al usuario los detalles de funcionamiento de la arquitectura subyacente?",
    options: [
      "Escalabilidad",
      "Transparencia",
      "Flexibilidad",
      "Seguridad"
    ],
    correctAnswer: 1,
    explanation: "La transparencia constituye una característica inherente a los sistemas distribuidos cuyo propósito es ocultar al usuario los detalles de funcionamiento o la arquitectura subyacente del sistema."
  },
  {
    id: 6,
    unit: 1,
    question: "¿Qué aspecto del diseño de sistemas distribuidos permite que ante la falla de un nodo, otro pueda asumir sus tareas?",
    options: [
      "Desempeño",
      "Confiabilidad",
      "Escalabilidad",
      "Flexibilidad"
    ],
    correctAnswer: 1,
    explanation: "La confiabilidad posibilita que, ante la eventualidad de la falla de un nodo de cómputo, otro pueda asumir las tareas asignadas previamente, garantizando la continuidad operativa."
  },
  {
    id: 7,
    unit: 1,
    question: "¿Qué permite la escalabilidad en un sistema distribuido?",
    options: [
      "Ocultar los detalles de funcionamiento al usuario",
      "La adición de capacidad de cómputo a la arquitectura existente",
      "La comunicación entre diferentes componentes",
      "La protección de la información ante riesgos"
    ],
    correctAnswer: 1,
    explanation: "La escalabilidad permite la adición de capacidad de cómputo a la arquitectura existente."
  },
  {
    id: 8,
    unit: 1,
    question: "Según Tanenbaum (1997), ¿qué es una red de computadoras?",
    options: [
      "Un conjunto de computadoras conectadas a un solo servidor",
      "Una colección interconectada de computadoras autónomas capaces de intercambiar información",
      "Un sistema de cableado para oficinas",
      "Un tipo de sistema operativo especializado"
    ],
    correctAnswer: 1,
    explanation: "Según Tanenbaum (1997), una red de computadoras es una colección interconectada de computadoras autónomas que son capaces de intercambiar información."
  },
  {
    id: 9,
    unit: 1,
    question: "¿En qué modo de operación los datos viajan en una sola dirección?",
    options: [
      "Half-duplex",
      "Full-duplex",
      "Simplex",
      "Multiplex"
    ],
    correctAnswer: 2,
    explanation: "En la comunicación simplex los datos viajan en una sola dirección."
  },
  {
    id: 10,
    unit: 1,
    question: "¿Qué tipo de red conecta múltiples usuarios en una parte geográfica pequeña, generalmente no mayor a 1 km?",
    options: [
      "WAN (Wide Area Network)",
      "MAN (Metropolitan Area Network)",
      "LAN (Local Area Network)",
      "PAN (Personal Area Network)"
    ],
    correctAnswer: 2,
    explanation: "Las redes de área local (LAN) conectan múltiples usuarios en una parte geográfica pequeña, generalmente no mayor a 1 km."
  },
  {
    id: 11,
    unit: 1,
    question: "¿Qué tipo de red abarca una amplia región geográfica como ciudades, países o continentes?",
    options: [
      "LAN",
      "MAN",
      "WAN",
      "PAN"
    ],
    correctAnswer: 2,
    explanation: "Las redes de área amplia (WAN) conectan múltiples usuarios en una amplia región geográfica, como entre ciudades, países o continentes."
  },
  {
    id: 12,
    unit: 1,
    question: "En el modelo cliente-servidor, ¿cuál es la función del servidor?",
    options: [
      "Solicitar servicios y recursos a otras computadoras",
      "Realizar ciertas tareas denominadas servicios que son solicitadas por los clientes",
      "Conectar diferentes redes entre sí",
      "Proteger la red de intrusiones externas"
    ],
    correctAnswer: 1,
    explanation: "En el modelo cliente-servidor, una computadora llamada servidor puede realizar ciertas tareas denominadas servicios, y el cliente es la computadora que solicita los servicios."
  },
  {
    id: 13,
    unit: 1,
    question: "¿Qué es un proxy en arquitectura de sistemas distribuidos?",
    options: [
      "Un tipo de virus informático",
      "Un servidor intermediario entre las peticiones de recursos que realiza un cliente a otro servidor",
      "Un protocolo de seguridad para redes",
      "Un sistema de respaldo de datos"
    ],
    correctAnswer: 1,
    explanation: "Un proxy es un servidor que se emplea como intermediario entre las peticiones de recursos que realiza un cliente a otro servidor."
  },
  {
    id: 14,
    unit: 1,
    question: "¿Qué característica define a la arquitectura peer-to-peer (P2P)?",
    options: [
      "Existen servidores dedicados que brindan servicios específicos",
      "Cada computadora tiene capacidades similares y ninguna máquina está dedicada a servir a las demás",
      "Se requiere un intermediario para toda comunicación",
      "Todas las computadoras dependen de un servidor central"
    ],
    correctAnswer: 1,
    explanation: "La arquitectura peer-to-peer asume que cada computadora tiene capacidades similares y que ninguna máquina está dedicada a servir a las demás."
  },
  {
    id: 15,
    unit: 1,
    question: "¿Qué es un clúster en sistemas distribuidos?",
    options: [
      "Un tipo de virus que se propaga entre computadoras",
      "Conjuntos o conglomerados de computadoras construidos con hardware común que se comportan como una única computadora",
      "Un protocolo de comunicación inalámbrica",
      "Un sistema de almacenamiento en la nube"
    ],
    correctAnswer: 1,
    explanation: "Un clúster hace referencia a conjuntos o conglomerados de computadoras construidos mediante el uso de hardware común y que se comportan como si fueran una única computadora."
  },
  {
    id: 16,
    unit: 1,
    question: "¿Qué es el cómputo grid?",
    options: [
      "Un sistema de almacenamiento distribuido",
      "Un paradigma del cómputo distribuido para la gestión coordinada de recursos informáticos remotos",
      "Un tipo de red de área local",
      "Un sistema operativo para supercomputadoras"
    ],
    correctAnswer: 1,
    explanation: "El cómputo grid es un paradigma del cómputo distribuido, frecuentemente usado para indicar una infraestructura de gestión de recursos distribuidos que se centra en el acceso coordinado a los recursos informáticos remotos."
  },
  {
    id: 17,
    unit: 1,
    question: "¿Qué es el middleware en sistemas distribuidos?",
    options: [
      "Un tipo de hardware especializado",
      "Software que proporciona servicios comunes como acceso a bases de datos e impresión, eliminando la necesidad de programarlos a la medida",
      "Un protocolo de comunicación de bajo nivel",
      "Un sistema de respaldo automático"
    ],
    correctAnswer: 1,
    explanation: "El middleware es software que proporciona servicios comunes (como acceso a bases de datos o impresión) que en la primera generación de sistemas distribuidos debían ser desarrollados por las propias aplicaciones."
  },

  // ==================== UNIDAD 2: Procesos y Comunicación ====================
  {
    id: 18,
    unit: 2,
    question: "¿Qué es un proceso en el contexto de sistemas operativos?",
    options: [
      "Un archivo guardado en el disco duro",
      "El conjunto formado por las instrucciones de un programa, su estado de ejecución y su memoria de trabajo",
      "Un tipo de conexión de red",
      "Un componente físico de la computadora"
    ],
    correctAnswer: 1,
    explanation: "En informática, un proceso es el conjunto formado por las instrucciones de un programa destinadas a ser ejecutadas, su estado de ejecución en un momento dado y su memoria de trabajo."
  },
  {
    id: 19,
    unit: 2,
    question: "¿Qué es un hilo (thread) en sistemas operativos?",
    options: [
      "Un dispositivo de hardware para conectar redes",
      "Una tarea que puede ser ejecutada al mismo tiempo con otra tarea, dentro del contexto de un proceso",
      "Un tipo de base de datos distribuida",
      "Un protocolo de seguridad"
    ],
    correctAnswer: 1,
    explanation: "Un hilo es una tarea que puede ser ejecutada al mismo tiempo con otra tarea. Es una secuencia de código en ejecución dentro del contexto de un proceso y requiere la supervisión de un proceso padre."
  },
  {
    id: 20,
    unit: 2,
    question: "¿Qué son los multihilos?",
    options: [
      "Múltiples computadoras conectadas en red",
      "Una característica que permite a una aplicación realizar varias tareas a simultáneamente agrupando hilos",
      "Un tipo de sistema operativo",
      "Un protocolo de comunicación"
    ],
    correctAnswer: 1,
    explanation: "Cuando se agrupan varios hilos son denominados multihilos, los cuales pueden ser manipulados todos de una vez. Es una característica que permite a una aplicación realizar varias tareas a la vez."
  },
  {
    id: 21,
    unit: 2,
    question: "En un sistema distribuido, ¿qué rol cumple el cliente?",
    options: [
      "Espera pasivamente las solicitudes de otros nodos",
      "Es el elemento que solicita y usa el servicio, teniendo una postura proactiva",
      "Gestiona la seguridad de la red",
      "Almacena todas las bases de datos del sistema"
    ],
    correctAnswer: 1,
    explanation: "En un sistema distribuido, el cliente es el elemento que solicita y usa el servicio. Tiene una postura proactiva, trabajando en una tarea específica e invocando al servidor cuando necesita datos u operaciones."
  },
  {
    id: 22,
    unit: 2,
    question: "¿Cómo se describe la posición del servidor en un sistema distribuido?",
    options: [
      "Proactiva, ya que inicia las comunicaciones",
      "Reactiva, ya que se encuentra inactivo hasta que recibe una petición de servicio",
      "Aleatoria, dependiendo del tipo de red",
      "Exclusiva, solo atiende a un cliente a la vez"
    ],
    correctAnswer: 1,
    explanation: "Generalmente se considera que un servidor tiene una posición reactiva en el sistema, ya que se encuentra inactivo hasta que recibe una petición de servicio."
  },
  {
    id: 23,
    unit: 2,
    question: "¿Qué es la Llamada a Procedimiento Remoto (RPC)?",
    options: [
      "Un programa que ejecuta código solo en la máquina local",
      "Un programa que utiliza una computadora para ejecutar código en otra máquina remota como si fuera local",
      "Un protocolo para transferir archivos entre servidores",
      "Un sistema de autenticación de usuarios"
    ],
    correctAnswer: 1,
    explanation: "La Llamada a Procedimiento Remoto (RPC) es un programa que utiliza una computadora para ejecutar código en otra máquina remota sin tener que preocuparse por las comunicaciones entre ambas, de forma que parezca que se ejecuta en local."
  },
  {
    id: 24,
    unit: 2,
    question: "¿Qué es la sincronización de procesos en sistemas distribuidos?",
    options: [
      "La eliminación de procesos no necesarios",
      "El proceso de coordinar las actividades de múltiples procesos que se ejecutan en diferentes nodos",
      "La creación automática de copias de seguridad",
      "Un sistema de cifrado de datos"
    ],
    correctAnswer: 1,
    explanation: "La sincronización de procesos en sistemas distribuidos se refiere al proceso de coordinar las actividades de múltiples procesos que se ejecutan en diferentes nodos de un sistema distribuido."
  },
  {
    id: 25,
    unit: 2,
    question: "¿Qué es la sincronización del reloj en sistemas distribuidos?",
    options: [
      "Un método para apagar todos los nodos al mismo tiempo",
      "Un método para sincronizar los valores del reloj de los nodos con un reloj de referencia externo o interno",
      "Un sistema para medir la velocidad de la red",
      "Un protocolo de transferencia de archivos"
    ],
    correctAnswer: 1,
    explanation: "La sincronización del reloj es un método para sincronizar los valores del reloj de los nodos en un sistema distribuido con el uso de un reloj de referencia externo o un valor de reloj interno."
  },
  {
    id: 26,
    unit: 2,
    question: "¿Qué es una transacción distribuida?",
    options: [
      "Una operación que solo afecta una base de datos local",
      "Una operación que afecta a varios nodos o bases de datos distribuidas y debe cumplir con las propiedades ACID",
      "Un tipo de conexión de red inalámbrica",
      "Un sistema de copias de seguridad automáticas"
    ],
    correctAnswer: 1,
    explanation: "Una transacción distribuida es una operación que afecta a varios nodos o bases de datos distribuidas, y debe cumplir con las propiedades ACID (Atomicidad, Consistencia, Aislamiento y Durabilidad)."
  },
  {
    id: 27,
    unit: 2,
    question: "¿Qué significa el acrónimo ACID en transacciones distribuidas?",
    options: [
      "Automated Computer Integrated Development",
      "Atomicidad, Consistencia, Aislamiento y Durabilidad",
      "Advanced Communication Interface Device",
      "Automated Control of Information Data"
    ],
    correctAnswer: 1,
    explanation: "ACID significa Atomicidad, Consistencia, Aislamiento y Durabilidad. Son propiedades que garantizan la correcta ejecución de las transacciones distribuidas."
  },
  {
    id: 28,
    unit: 2,
    question: "¿Qué es una transacción anidada?",
    options: [
      "Una transacción que solo usa un servidor",
      "Una transacción formada por un conjunto de transacciones jerárquicas que facilitan la gestión de transacciones complejas",
      "Un tipo de error en sistemas distribuidos",
      "Un protocolo de comunicación entre nodos"
    ],
    correctAnswer: 1,
    explanation: "Una transacción anidada está formada por un conjunto de transacciones, cada una de las cuales puede estar a su vez formada por transacciones. Proporciona una estructura jerárquica que facilita la gestión de transacciones complejas."
  },
  {
    id: 29,
    unit: 2,
    question: "¿Qué es un sistema operativo distribuido?",
    options: [
      "Un sistema que solo funciona en una computadora",
      "Un sistema que distribuye la carga entre varios servidores de hardware informático para mejorar rendimiento y disponibilidad",
      "Un sistema operativo para dispositivos móviles",
      "Un tipo de software antivirus distribuido"
    ],
    correctAnswer: 1,
    explanation: "Un sistema operativo distribuido es un sistema que distribuye la carga entre varios servidores de hardware informático, proporcionando un mejor rendimiento y disponibilidad."
  },
  {
    id: 30,
    unit: 2,
    question: "¿Cuál de los siguientes NO es un ejemplo de sistema operativo disponible en versión distribuida según el documento?",
    options: [
      "UNIX",
      "Linux",
      "Windows",
      "MS-DOS"
    ],
    correctAnswer: 3,
    explanation: "Según el documento, la mayoría de los sistemas operativos están disponibles en versiones distribuidas, incluyendo UNIX, Linux y Windows. MS-DOS no es mencionado."
  },
  {
    id: 31,
    unit: 2,
    question: "¿Qué es la comunicación en grupos en sistemas distribuidos?",
    options: [
      "Comunicación solo entre dos nodos",
      "Comunicación entre procesos de uno a muchos donde los grupos son dinámicos y se pueden crear o destruir",
      "Un protocolo de seguridad para redes locales",
      "Un sistema de mensajería instantánea"
    ],
    correctAnswer: 1,
    explanation: "La comunicación en grupos implica comunicación entre procesos de uno a muchos. Los grupos son dinámicos, lo cual implica que se pueden crear nuevos grupos y destruir grupos anteriores."
  },
  {
    id: 32,
    unit: 2,
    question: "¿Qué propiedad ACID garantiza que una transacción se complete correctamente en todos los nodos o se deshaga en todos ellos?",
    options: [
      "Aislamiento",
      "Atomicidad",
      "Consistencia",
      "Durabilidad"
    ],
    correctAnswer: 1,
    explanation: "La Atomicidad garantiza que una transacción se complete correctamente en todos los nodos, o si ocurre algún fallo, se deshaga de manera segura en todos ellos."
  },
  {
    id: 33,
    unit: 2,
    question: "¿Qué es el sesgo de reloj en sistemas distribuidos?",
    options: [
      "Un método para sincronizar relojes perfectamente",
      "La diferencia acumulada en el periodo de oscilación del cristal de cuarzo que hace variar el reloj de la computadora respecto a un reloj real",
      "Un protocolo de comunicación",
      "Un tipo de virus informático"
    ],
    correctAnswer: 1,
    explanation: "El sesgo de reloj ocurre porque las computadoras utilizan un cristal de cuarzo que oscila a una frecuencia predecible, pero la diferencia en el periodo de oscilación se acumula a lo largo de muchas oscilaciones."
  },
  {
    id: 34,
    unit: 2,
    question: "¿Cuál es la función de la gestión de transacciones distribuidas?",
    options: [
      "Aumentar la velocidad de la red",
      "Coordinar los nodos de manera que una transacción se complete correctamente en todos ellos o se deshaga de manera segura",
      "Diseñar interfaces de usuario",
      "Crear copias de seguridad automáticas"
    ],
    correctAnswer: 1,
    explanation: "La gestión de transacciones distribuidas es responsable de coordinar los nodos de manera que una transacción se complete correctamente en todos ellos, o si ocurre algún fallo, se deshaga de manera segura en todos ellos."
  },

  // ==================== UNIDAD 3: Node.js ====================
  {
    id: 35,
    unit: 3,
    question: "¿Qué es Node.js según el documento?",
    options: [
      "Un framework de frontend para crear interfaces de usuario",
      "Un entorno en tiempo de ejecución multiplataforma, de código abierto, basado en JavaScript y asíncrono",
      "Un sistema operativo para servidores",
      "Un tipo de base de datos NoSQL"
    ],
    correctAnswer: 1,
    explanation: "Node.js es un entorno en tiempo de ejecución multiplataforma, de código abierto, para la capa del servidor, basado en JavaScript, asíncrono, con E/S de datos en una arquitectura orientada a eventos y basado en el motor V8 de Google."
  },
  {
    id: 36,
    unit: 3,
    question: "¿Sobre qué motor está basado Node.js?",
    options: [
      "SpiderMonkey de Mozilla",
      "JavaScriptCore de Safari",
      "V8 de Google",
      "Chakra de Microsoft"
    ],
    correctAnswer: 2,
    explanation: "Node.js está basado en el motor V8 de Google."
  },
  {
    id: 37,
    unit: 3,
    question: "¿Qué son los Koans en el contexto de la programación?",
    options: [
      "Un tipo de base de datos",
      "Pequeños trozos de código donde se sustituye parte del mismo para que el alumno complete el código correcto",
      "Un protocolo de red",
      "Un sistema operativo"
    ],
    correctAnswer: 1,
    explanation: "Los Koans consisten en pequeños trozos de código donde se sustituye alguna parte del mismo con guiones bajos, asemejándose al estilo de ejercicios de rellenar, que el alumno deberá completar."
  },
  {
    id: 38,
    unit: 3,
    question: "¿Qué es CommonJS?",
    options: [
      "Un framework de frontend",
      "Una serie de pautas para crear un sistema de módulos en el ecosistema Javascript que surge alrededor de 2009",
      "Un tipo de base de datos",
      "Un protocolo de comunicación en tiempo real"
    ],
    correctAnswer: 1,
    explanation: "CommonJS surge cerca de 2009 como una serie de pautas para crear un sistema de módulos en el ecosistema Javascript, ya que oficialmente carecía de uno."
  },
  {
    id: 39,
    unit: 3,
    question: "¿Para qué se utiliza el módulo HTTP en Node.js?",
    options: [
      "Para manejar datos binarios",
      "Para crear servidores HTTP y realizar peticiones HTTP",
      "Para trabajar con el protocolo UDP",
      "Para crear interfaces gráficas"
    ],
    correctAnswer: 1,
    explanation: "Node.js incluye un potente módulo HTTP integrado que permite crear servidores HTTP y realizar peticiones HTTP, siendo esencial para construir aplicaciones web y APIs."
  },
  {
    id: 40,
    unit: 3,
    question: "¿Qué método del módulo HTTP crea un servidor que escucha solicitudes en un puerto especificado?",
    options: [
      "createClient()",
      "createServer()",
      "listenPort()",
      "startHTTP()"
    ],
    correctAnswer: 1,
    explanation: "El método createServer() del módulo HTTP crea un servidor HTTP que escucha las solicitudes en un puerto especificado y ejecuta una función de callback para cada solicitud."
  },
  {
    id: 41,
    unit: 3,
    question: "¿Para qué se utiliza el módulo Buffer en Node.js?",
    options: [
      "Para crear servidores web",
      "Para manejar datos binarios",
      "Para conectar con bases de datos",
      "Para enviar correos electrónicos"
    ],
    correctAnswer: 1,
    explanation: "El módulo Buffer en Node.js se utiliza para manejar datos binarios. Los búferes son similares a los arrays de enteros pero de longitud fija."
  },
  {
    id: 42,
    unit: 3,
    question: "¿Qué hace el método Buffer.alloc()?",
    options: [
      "Crea un búfer sin inicializar la memoria",
      "Crea un nuevo búfer del tamaño especificado, inicializado con ceros",
      "Elimina un búfer existente",
      "Convierte un búfer a string"
    ],
    correctAnswer: 1,
    explanation: "Buffer.alloc() crea un nuevo búfer del tamaño especificado, inicializado con ceros."
  },
  {
    id: 43,
    unit: 3,
    question: "¿Qué hace el método Buffer.allocUnsafe()?",
    options: [
      "Crea un búfer inicializado con ceros de forma segura",
      "Crea un nuevo búfer del tamaño especificado, pero no inicializa la memoria",
      "Libera memoria del búfer",
      "Copia un búfer a otro"
    ],
    correctAnswer: 1,
    explanation: "Buffer.allocUnsafe() crea un nuevo búfer del tamaño especificado, pero no inicializa la memoria, siendo más rápido pero potencialmente menos seguro."
  },
  {
    id: 44,
    unit: 3,
    question: "¿Qué es el módulo dgram en Node.js?",
    options: [
      "Un módulo para crear servidores web",
      "Una abstracción que permite trabajar con UDP en Node.js",
      "Un módulo para manejar archivos",
      "Un sistema de plantillas HTML"
    ],
    correctAnswer: 1,
    explanation: "Node.js proporciona el módulo dgram, que es una abstracción que permite trabajar con UDP, útil para enviar mensajes de un ordenador/servidor a otro."
  },
  {
    id: 45,
    unit: 3,
    question: "¿Qué protocolo utiliza el módulo Net de Node.js?",
    options: [
      "UDP",
      "HTTP",
      "TCP (Protocolo de Control de Transmisión)",
      "FTP"
    ],
    correctAnswer: 2,
    explanation: "El módulo Net es uno de los módulos de red principales de Node.js, que permite crear servidores y clientes TCP (Protocolo de Control de Transmisión)."
  },
  {
    id: 46,
    unit: 3,
    question: "¿Qué características tiene TCP según el documento?",
    options: [
      "Entrega no confiable y sin orden",
      "Entrega fiable, ordenada y comprobada por errores de un flujo de bytes",
      "Solo transmite texto plano",
      "No verifica errores en la transmisión"
    ],
    correctAnswer: 1,
    explanation: "TCP ofrece una entrega fiable, ordenada y comprobada por errores de un flujo de bytes entre aplicaciones que se ejecutan en dispositivos en red."
  },
  {
    id: 47,
    unit: 3,
    question: "¿Qué diferencia hay entre el módulo Net y el módulo HTTP en Node.js?",
    options: [
      "No hay diferencia, son lo mismo",
      "El módulo Net ofrece capacidades de red de nivel inferior, dando más control sobre el protocolo de comunicación que HTTP",
      "HTTP es más rápido que Net",
      "Net solo funciona en Windows"
    ],
    correctAnswer: 1,
    explanation: "A diferencia del módulo HTTP, que se construye sobre el módulo Net, el módulo Net ofrece capacidades de red de nivel inferior, dando más control sobre el protocolo de comunicación."
  },
  {
    id: 48,
    unit: 3,
    question: "¿Qué es EventEmitter en Node.js?",
    options: [
      "Un módulo para conectar con MongoDB",
      "Una clase del módulo events que permite que los objetos emitan eventos y registren oyentes",
      "Un framework para crear aplicaciones web",
      "Un tipo de servidor HTTP"
    ],
    correctAnswer: 1,
    explanation: "EventEmitter es una clase disponible como parte del módulo events de Node.js. Permite que los objetos puedan emitir eventos y registrar oyentes para esos eventos."
  },
  {
    id: 49,
    unit: 3,
    question: "¿Qué patrones de diseño permite implementar EventEmitter?",
    options: [
      "MVC y MVP",
      "Observador (Observer) y Publicador/Suscriptor (Publisher/Subscriber)",
      "Singleton y Factory",
      "Adapter y Decorator"
    ],
    correctAnswer: 1,
    explanation: "EventEmitter es especialmente útil para implementar patrones de diseño basados en eventos, como el patrón Observador (Observer) o el patrón Publicador/Suscriptor (Publisher/Subscriber)."
  },
  {
    id: 50,
    unit: 3,
    question: "¿Cuál es la función principal del módulo Stream en Node.js?",
    options: [
      "Crear interfaces de usuario",
      "Manejar datos de forma continua y eficiente",
      "Conectar con bases de datos SQL",
      "Generar reportes automáticos"
    ],
    correctAnswer: 1,
    explanation: "El módulo Stream en Node.js permite manejar datos de forma continua y eficiente, siendo uno de los módulos de propósito más general."
  },
  {
    id: 51,
    unit: 3,
    question: "¿Cuál es una característica clave de la arquitectura de Node.js?",
    options: [
      "Es síncrona y bloqueante",
      "Es asíncrona con E/S no bloqueante orientada a eventos",
      "Solo funciona en Windows",
      "No soporta JavaScript moderno"
    ],
    correctAnswer: 1,
    explanation: "Node.js es asíncrono, con E/S de datos en una arquitectura orientada a eventos, lo que lo hace ideal para crear programas de red altamente escalables."
  },

  // ==================== UNIDAD 4: Express, Socket.IO, MongoDB ====================
  {
    id: 52,
    unit: 4,
    question: "¿Qué es Express según el documento?",
    options: [
      "Una base de datos NoSQL",
      "Un framework web de Node.js, mínimo y flexible, para crear aplicaciones web y APIs",
      "Un sistema operativo",
      "Un protocolo de comunicación"
    ],
    correctAnswer: 1,
    explanation: "Express es un framework web de Node.js, mínimo y flexible, que sirve para crear aplicaciones web y APIs de forma más sencilla."
  },
  {
    id: 53,
    unit: 4,
    question: "¿Cuál es la función principal de Express?",
    options: [
      "Reemplazar completamente Node.js",
      "Dar una capa básica para manejar rutas, solicitudes y respuestas sin ocultar lo que hace Node.js por debajo",
      "Crear bases de datos automáticamente",
      "Generar código JavaScript automáticamente"
    ],
    correctAnswer: 1,
    explanation: "La función principal de Express es dar una capa básica para manejar rutas, solicitudes y respuestas sin ocultar lo que hace Node.js por debajo."
  },
  {
    id: 54,
    unit: 4,
    question: "¿Qué significa que Express sea un framework 'no opinado'?",
    options: [
      "Que no tiene documentación",
      "Que no impone una estructura de archivos estricta ni una base de datos en particular, dando flexibilidad al desarrollador",
      "Que no funciona con bases de datos",
      "Que no permite crear APIs"
    ],
    correctAnswer: 1,
    explanation: "Express es considerado un framework 'no opinado', lo que significa que no impone una estructura de archivos estricta ni una base de datos en particular, otorgando total flexibilidad al desarrollador."
  },
  {
    id: 55,
    unit: 4,
    question: "¿Qué es el objeto Request (req) en Express?",
    options: [
      "La respuesta que envía el servidor al cliente",
      "La solicitud HTTP entrante realizada por un cliente que contiene toda la información enviada",
      "Un middleware de autenticación",
      "Una base de datos integrada"
    ],
    correctAnswer: 1,
    explanation: "El objeto Request (req) en Express representa la solicitud HTTP entrante realizada por un cliente al servidor, conteniendo toda la información enviada."
  },
  {
    id: 56,
    unit: 4,
    question: "¿Qué información contiene el objeto Request en Express?",
    options: [
      "Solo la dirección IP del cliente",
      "URL, parámetros de ruta y consulta, cabeceras y cuerpo de la solicitud",
      "Solo el nombre del usuario",
      "La contraseña del servidor"
    ],
    correctAnswer: 1,
    explanation: "El objeto Request contiene datos clave como: URL, parámetros de ruta y consulta, cabeceras (Headers) y cuerpo de la solicitud (Body)."
  },
  {
    id: 57,
    unit: 4,
    question: "¿Qué es el objeto Response (res) en Express?",
    options: [
      "La solicitud del cliente",
      "La solución que brinda el servidor web después de procesar lo necesario",
      "Un tipo de base de datos",
      "Un módulo de Node.js"
    ],
    correctAnswer: 1,
    explanation: "El objeto Response en Express es la solución que brinda el servidor web después de hacer lo que necesita para darle respuesta al cliente."
  },
  {
    id: 58,
    unit: 4,
    question: "¿Qué es Connect en el ecosistema de Node.js?",
    options: [
      "Una base de datos NoSQL",
      "Un framework de middleware que Express adoptó y expandió",
      "Un protocolo de red",
      "Un sistema operativo"
    ],
    correctAnswer: 1,
    explanation: "Connect es un framework de middleware para Node.js que Express adoptó y expandió en sus primeras versiones."
  },
  {
    id: 59,
    unit: 4,
    question: "¿Qué es un middleware en Express?",
    options: [
      "Un tipo de base de datos",
      "Una función que tiene acceso a los objetos req y res, y a la siguiente función de middleware en el ciclo de solicitud-respuesta",
      "Un protocolo de seguridad",
      "Un sistema de plantillas HTML"
    ],
    correctAnswer: 1,
    explanation: "Un middleware es fundamentalmente una función que tiene acceso a los objetos req y res, y a la siguiente función de middleware en el ciclo de solicitud-respuesta (habitualmente llamada next)."
  },
  {
    id: 60,
    unit: 4,
    question: "¿Qué es Socket.IO?",
    options: [
      "Una base de datos relacional",
      "Una biblioteca de JavaScript que permite comunicación bidireccional en tiempo real entre servidor y clientes web",
      "Un sistema operativo distribuido",
      "Un framework de CSS"
    ],
    correctAnswer: 1,
    explanation: "Socket.IO es una biblioteca de JavaScript que permite una comunicación bidireccional en tiempo real entre el servidor y los clientes web."
  },
  {
    id: 61,
    unit: 4,
    question: "¿Qué tecnología utiliza Socket.IO principalmente para la comunicación en tiempo real?",
    options: [
      "AJAX",
      "WebSocket",
      "FTP",
      "SMTP"
    ],
    correctAnswer: 1,
    explanation: "Socket.IO establece una conexión persistente y de baja latencia utilizando la tecnología WebSocket."
  },
  {
    id: 62,
    unit: 4,
    question: "Si un cliente no admite WebSockets, ¿qué hace Socket.IO?",
    options: [
      "Muestra un error y no conecta",
      "Utiliza otras técnicas como long polling o Server-Sent Events (SSE) para lograr la conexión",
      "Requiere que el usuario actualice el navegador",
      "Se desconecta automáticamente"
    ],
    correctAnswer: 1,
    explanation: "Si el cliente no admite WebSockets, Socket.IO utiliza otras técnicas como long polling o Server-Sent Events (SSE) para lograr la conexión."
  },
  {
    id: 63,
    unit: 4,
    question: "¿Qué es MongoDB?",
    options: [
      "Un sistema de gestión de bases de datos relacional",
      "Un sistema de gestión de bases de datos NoSQL orientado a documentos JSON/BSON",
      "Un framework web",
      "Un protocolo de red"
    ],
    correctAnswer: 1,
    explanation: "MongoDB es un sistema de gestión de bases de datos NoSQL orientado a documentos diseñado para almacenar datos en forma de documentos JSON/BSON."
  },
  {
    id: 64,
    unit: 4,
    question: "¿Por qué la integración entre Node.js y MongoDB es fluida?",
    options: [
      "Porque fueron creados por la misma empresa",
      "Porque Node.js trabaja de forma nativa con objetos JavaScript y MongoDB almacena documentos similares a JSON",
      "Porque usan el mismo lenguaje de programación interno",
      "Porque requieren la misma licencia"
    ],
    correctAnswer: 1,
    explanation: "Debido a que Node.js trabaja de forma nativa con objetos JavaScript, la integración con MongoDB es sumamente fluida ya que no requiere transformaciones complejas de datos."
  },
  {
    id: 65,
    unit: 4,
    question: "¿Qué tipo de datos almacena MongoDB?",
    options: [
      "Tablas relacionales con filas y columnas",
      "Documentos similares a objetos JSON agrupados en colecciones",
      "Archivos de texto plano",
      "Imágenes binarias únicamente"
    ],
    correctAnswer: 1,
    explanation: "MongoDB guarda la información en documentos (similares a objetos JSON) agrupados en colecciones, permitiendo modelos de datos flexibles."
  },
  {
    id: 66,
    unit: 4,
    question: "¿Qué ventaja ofrece MongoDB en cuanto a esquemas de datos?",
    options: [
      "Requiere esquemas rígidos predefinidos",
      "Permite esquemas flexibles donde los documentos de una misma colección no necesitan tener exactamente los mismos campos",
      "Solo permite un tipo de dato por colección",
      "No permite modificar el esquema después de crear la base de datos"
    ],
    correctAnswer: 1,
    explanation: "MongoDB permite esquemas flexibles, donde los documentos de una misma colección no necesitan tener exactamente los mismos campos."
  },
  {
    id: 67,
    unit: 4,
    question: "¿Cuál es el flujo de trabajo en una aplicación Express según el documento?",
    options: [
      "Se basa exclusivamente en funciones síncronas",
      "Se basa en el concepto de middleware que crea una estructura de tubería o pipeline",
      "Requiere un compilador especial",
      "Solo funciona con bases de datos SQL"
    ],
    correctAnswer: 1,
    explanation: "El flujo de trabajo dentro de una aplicación Express se basa en el concepto de middleware que crea una estructura de 'tubería' o pipeline."
  },
  {
    id: 68,
    unit: 4,
    question: "¿Qué ocurre cuando un cliente intenta conectarse al servidor mediante Socket.IO?",
    options: [
      "Se conecta inmediatamente sin verificación",
      "Se inicia un proceso de negociación para determinar el mejor método de comunicación",
      "Requiere una contraseña obligatoriamente",
      "Solo funciona con navegadores Chrome"
    ],
    correctAnswer: 1,
    explanation: "Cuando un cliente intenta conectarse al servidor mediante Socket.IO, se inicia un proceso de negociación entre ambos extremos para determinar el mejor método de comunicación."
  },
  {
    id: 69,
    unit: 4,
    question: "¿Qué hace que Express simplifique el desarrollo web con Node.js?",
    options: [
      "Oculta completamente el funcionamiento de Node.js",
      "Introduce el concepto de enrutamiento y gestión de vistas eliminando código repetitivo",
      "Genera código automáticamente sin intervención del desarrollador",
      "Reemplaza el motor V8 de Node.js"
    ],
    correctAnswer: 1,
    explanation: "Express simplifica el desarrollo introduciendo el concepto de enrutamiento y la gestión de vistas, eliminando el código repetitivo (boilerplate) que requiere Node.js puro."
  },
  {
    id: 70,
    unit: 4,
    question: "¿En qué tipo de aplicaciones es especialmente útil Socket.IO según el documento?",
    options: [
      "Solo en aplicaciones de contabilidad",
      "Chats o sistemas colaborativos que requieren comunicación en tiempo real",
      "Procesamiento de imágenes estáticas",
      "Compilación de código fuente"
    ],
    correctAnswer: 1,
    explanation: "Socket.IO es crucial para construir aplicaciones como chats o sistemas colaborativos que requieren comunicación bidireccional en tiempo real."
  },
  {
    id: 71,
    unit: 4,
    question: "¿Cuál es la ventaja principal de Socket.IO en entornos restringidos?",
    options: [
      "Es más rápido que WebSocket puro",
      "Degrada su transporte automáticamente a técnicas como AJAX Long Polling si WebSockets no están disponibles",
      "No funciona en entornos restringidos",
      "Requiere menos memoria que otras alternativas"
    ],
    correctAnswer: 1,
    explanation: "En entornos restringidos, Socket.IO degrada su transporte de manera automática y transparente a técnicas como AJAX Long Polling o Eventos del Servidor (SSE)."
  },
  {
    id: 72,
    unit: 4,
    question: "¿Por qué fue creado MongoDB según el documento?",
    options: [
      "Para reemplazar completamente las bases de datos SQL",
      "Para resolver problemas cuando las aplicaciones requieren flexibilidad en el esquema, alto rendimiento y escalabilidad horizontal",
      "Para funcionar exclusivamente con Java",
      "Para almacenar solo datos numéricos"
    ],
    correctAnswer: 1,
    explanation: "MongoDB fue creado para resolver problemas que surgen cuando las aplicaciones requieren flexibilidad en el esquema, alto rendimiento y escalabilidad horizontal en entornos con grandes volúmenes de datos."
  },
];

export const getQuestionsByUnit = (units: number[]): Question[] => {
  return questionBank.filter(q => units.includes(q.unit));
};

const shuffleArray = <T>(items: T[]): T[] => {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const randomizeQuestionOptions = (question: Question): Question => {
  const originalIndices = question.options.map((_, index) => index);
  const shuffledIndices = shuffleArray(originalIndices);

  const options = shuffledIndices.map(index => question.options[index]);
  const correctAnswer = shuffledIndices.findIndex(index => index === question.correctAnswer);

  return {
    ...question,
    options,
    correctAnswer,
  };
};

export const generateRandomExam = (questionCount: number, selectedUnits: number[]): Question[] => {
  const availableQuestions = getQuestionsByUnit(selectedUnits);
  
  // Fisher-Yates shuffle de preguntas
  const shuffled = [...availableQuestions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled
    .slice(0, Math.min(questionCount, shuffled.length))
    .map(randomizeQuestionOptions);
};

export const unitNames: Record<number, string> = {
  1: 'Unidad 1: Sistemas Distribuidos',
  2: 'Unidad 2: Procesos y Comunicación',
  3: 'Unidad 3: Node.js',
  4: 'Unidad 4: Express, Socket.IO y MongoDB',
};

export const unitColors: Record<number, string> = {
  1: 'bg-blue-500',
  2: 'bg-emerald-500',
  3: 'bg-amber-500',
  4: 'bg-rose-500',
};
