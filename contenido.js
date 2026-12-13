// Edita este archivo y recarga index.html para ver los cambios.
// Todo el texto del sitio vive aquí; sitio.js solo lo acomoda.
window.contenido = {
  intro: "Carlos en los documentos, Chuck para los amigos, Risko en el micrófono. Llevo 10 años construyendo software y desde 2007 rapeo y pinto graffiti. Esta es la cinta completa: lo que hago y lo que me mueve.",

  bio: [
    "Soy ingeniero en sistemas y llevo 10 años desarrollando software. Hoy soy team lead en Accenture y mi terreno es el back end en Java: integraciones, procesos batch y sistemas críticos que mueven mucha información y no pueden fallar en pleno Buen Fin.",
    "Aprendo haciendo. Siempre traigo alguna idea en la cabeza (unas buenas, otras no tanto) y lo que más disfruto es platicarla, construirla y mejorarla sobre la marcha. Así nacieron mis proyectos personales: un juego en línea, una plataforma para la comunidad de airsoft y un cliente de Git con nombre de pug.",
    "Soy de los 90s: casetes, walkman y PlayStation, justo en el cruce de lo análogo a lo digital. Por eso este sitio tiene forma de mixtape.",
    "Fuera de la pantalla: rap y graffiti desde 2007, videojuegos de terror y supervivencia, airsoft, cerro y bosque cuando se puede, y Pusky, mi pug, supervisando todo."
  ],
  fotoBio: { ruta: "assets/fotos/chuck-jardin.jpg", alt: "Chuck de pie en un jardín, frente a una puerta de madera" },

  // La historia del nombre. Cada paso aparece como un eslabón.
  nombre: [
    { valor: "Carlos", nota: "el de los documentos" },
    { valor: "Charlie", nota: "el apodo de siempre" },
    { valor: "Chuck", nota: "el de los amigos" },
    { valor: "Risko", nota: "el del micrófono y el aerosol", destacado: true }
  ],
  notaNombre: "Risko es mi nombre de MC y la firma de mis piezas. Y sí, carlosgarcia.com ya estaba ocupado, pero igual sonaba demasiado frío.",

  // Portada del estuche del casete (en el inicio). Elige una opción:
  //  1) Una foto:            fotoPortada: { ruta: "assets/chuck.jpg", alt: "Retrato de Chuck" },
  //  2) Un collage (hasta 6): collagePortada: [{ ruta: "assets/c1.jpg", alt: "..." }, ...],
  //  3) Nada: se arma un collage automático con ilustraciones.
  fotoPortada: null,
  collagePortada: [
    { ruta: "assets/fotos/risko-retrato.jpg", alt: "" },
    { ruta: "assets/fotos/graffiti-van-2.jpg", alt: "" },
    { ruta: "assets/fotos/airsoft-bandera.jpg", alt: "" },
    { ruta: "assets/fotos/graffiti-muro.jpg", alt: "" },
    { ruta: "assets/fotos/naturaleza-cumbre.jpg", alt: "" },
    { ruta: "assets/fotos/pusky-cachorro.jpg", alt: "" }
  ],

  // Canción opcional: si la agregas, el botón ▶ del casete la reproduce.
  // cancion: { ruta: "assets/audio/archivo.mp3", titulo: "Nombre de la canción" }, o null para la cinta sin audio.
  cancion: { ruta: "assets/audio/amor-por-lo-que-hago.mp3", titulo: "Risko y Tercko · Amor por lo que hago" },

  // "Ahora mismo": se muestra bajo la portada solo si hay valores.
  // Con "repo", la versión (vX.Y.Z) se cambia sola por el último release de GitHub;
  // la que escribas aquí es la que se ve si GitHub no responde.
  ahora: [
    { etiqueta: "Construyendo", valor: "BunkerSoft · perfiles y equipos" },
    { etiqueta: "Recién salido", valor: "GitPusky v1.0.3", repo: "chuckgarcia/GitPusky" },
    { etiqueta: "Se puede jugar", valor: "Pixel Breach v0.17.8", repo: "chuckgarcia/pixel-breach" }
  ],

  // Palabras de la cinta que corre bajo la portada.
  cinta: ["Back end", "Java", "Team lead", "Claude Code", "Rap", "Graffiti", "Survival horror", "Airsoft", "Montaña", "Pusky", "Casetes", "Análogo → Digital"],

  // La línea del tiempo respeta el orden de esta lista. "logros" es opcional.
  experiencia: [
    { periodo: "2026 — Actualidad", puesto: "Proyectos personales", empresa: "Pixel Breach · BunkerSoft · GitPusky",
      descripcion: "Lo que construyo en mi tiempo, con Claude Code como pareja de programación: un juego multijugador publicado, una plataforma para la comunidad de airsoft en México y un cliente de Git de escritorio.",
      logros: [
        "Pixel Breach: tres modos en línea, un modo Arcade de 10 misiones y un servidor de relevo propio en Google Cloud para jugar desde datos móviles.",
        "BunkerSoft: Java 21 con Spring Boot, React 19, PostgreSQL con PostGIS e infraestructura en AWS con Terraform.",
        "GitPusky: app de Electron para macOS y Windows, con instaladores que GitHub Actions genera en cada versión."
      ] },
    { periodo: "2024 — Actualidad", puesto: "Ingeniero de Soporte de Aplicaciones", empresa: "Accenture · Tienda departamental líder en México",
      descripcion: "Desarrollo del sistema de gestión de pedidos (OMS) sobre IBM Sterling: componentes escalables, integración de servicios externos y soporte a la operación en producción.",
      logros: [
        "Reduje el tiempo de sincronización de inventarios en aproximadamente un 90% optimizando flujos de datos y procesando en paralelo.",
        "Construí en GCP un componente desacoplado para generar números de rastreo, más fácil de mantener y escalar.",
        "Creé y mantengo procesos batch que reprocesan mensajes fallidos para no perder pedidos en días de alta venta como el Buen Fin.",
        "Armé la propuesta técnica con la que el cliente aprobó presupuesto y alcance del proyecto.",
        "Atiendo incidentes en producción con análisis de causa raíz y reportes para mantener la operación estable."
      ] },
    { periodo: "2023 — 2024", puesto: "Team Lead · Desarrollador", empresa: "Accenture · Cliente del sector salud y servicios sociales",
      descripcion: "Lideré un equipo de desarrollo: planeación, estimación y entrega de funcionalidades con Jira y Scrum.",
      logros: [
        "Automaticé la validación de solicitudes (datos financieros, patrimoniales y de salud) integrando APIs externas conforme a la regulación: entre 40% y 60% menos tiempo de revisión manual.",
        "Diseño, configuración y desarrollo, con code review de cada pull request para sostener la calidad del equipo.",
        "Reportes de avance, seguimiento de bloqueos y métricas del equipo para entregar de forma continua.",
        "Preparé y presenté demos con el equipo para mostrar lo nuevo a los stakeholders."
      ] },
    { periodo: "2021 — 2023", puesto: "Desarrollador Senior de Aplicaciones", empresa: "Accenture · Plataforma de seguros de vida (ALIP)",
      descripcion: "Funcionalidades para administrar productos de seguros y migración entre versiones de la plataforma, según requerimientos del cliente y la regulación.",
      logros: [
        "Ayudé a partir un monolito en aplicaciones independientes y actualicé interfaces para la migración de servidores.",
        "Coaching técnico al equipo para mejorar la calidad del código y la velocidad de desarrollo.",
        "Trabajo con equipos globales para resolver problemas técnicos e integrar componentes de la plataforma."
      ] },
    { periodo: "2021", puesto: "DevOps de Aplicaciones", empresa: "Accenture · Banco internacional en México",
      descripcion: "Migración de aplicaciones on premise a AWS, con scripts que automatizan el arranque de los servidores de aplicaciones.",
      logros: [
        "Pasé el aprovisionamiento de horas a minutos con plantillas de Terraform (security groups, instancias EC2).",
        "Contribuí al Plan de Recuperación ante Desastres (DRP) de las aplicaciones migradas.",
        "Diagramas de arquitectura y documentación de la infraestructura en AWS."
      ] },
    { periodo: "2020 — 2021", puesto: "Desarrollador Senior de Aplicaciones", empresa: "Accenture · Cadena de autoservicio en México",
      descripcion: "Back end e integraciones entre distintas capas de infraestructura.",
      logros: [
        "Implementé la carga masiva de productos con plantillas de metadatos XML y xlsx, más rápida que el proceso anterior.",
        "Subí la cobertura de pruebas unitarias a más de 80% con JUnit.",
        "Documentación técnica de diseños de solución, flujos e implementación."
      ] },
    { periodo: "2019 — 2020", puesto: "Desarrollador Full Stack Senior", empresa: "Intercam Banco",
      descripcion: "Modernización de los módulos de fondos de ahorro y cuentas de pensión con Angular, Java 8 y ActiveMQ.",
      logros: [
        "Construí un front end nuevo en Angular integrado con los servicios Java existentes.",
        "Actualicé componentes y dependencias obsoletas del back end.",
        "Documentación técnica y coordinación del equipo para entregar a tiempo."
      ] },
    { periodo: "2016 — 2018", puesto: "Desarrollador Full Stack", empresa: "MEIFondos · Cencor",
      descripcion: "Desarrollo para la operación de fondos de inversión e instrumentos financieros.",
      logros: [
        "Optimicé el procesamiento diario de órdenes para sostener más de 120,000 operaciones al día.",
        "Implementé el reproceso de operaciones por fecha para corregir precios, cuidando la integridad de los datos y el cumplimiento regulatorio.",
        "Monitoreo en tiempo real de compra y venta de instrumentos con un dashboard en Clojure.",
        "Di soporte al proyecto para actualizarlo y alinearlo con los requisitos de auditoría de la Comisión Nacional Bancaria y de Valores (CNBV) para operar en el mercado."
      ] }
  ],

  // Formación, certificaciones e idiomas (aparecen bajo la trayectoria).
  formacion: [
    { tipo: "Educación", titulo: "Ingeniería en Sistemas Computacionales", detalle: "Tecnológico de Estudios Superiores de Coacalco", anio: "2010 — 2015" },
    { tipo: "Certificación", titulo: "Java SE 6 Professional Programmer", detalle: "Oracle", anio: "2014" },
    { tipo: "Certificación", titulo: "Scrum Fundamentals Professional Certification", detalle: "", anio: "2020" }
  ],
  idiomas: ["Español (nativo)", "Inglés (B2)"],

  skills: [
    { titulo: "Back end", elementos: ["Java (8 a 21)", "Spring / Spring Boot", "REST APIs", "Multithreading", "Sistemas distribuidos", "ActiveMQ", "Apache Camel", "Microservicios", "IBM Sterling OMS", "Optimización de rendimiento"] },
    { titulo: "Front end", elementos: ["Angular", "React", "TypeScript", "JavaScript", "Canvas", "Electron", "HTML5 · CSS"] },
    { titulo: "DevOps y nube", elementos: ["AWS", "GCP · Cloud Run", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "Jenkins · GitLab CI", "Linux", "Tomcat · WebLogic · WildFly"] },
    { titulo: "Datos y pruebas", elementos: ["SQL", "PostgreSQL · PostGIS", "Procesamiento batch", "JUnit · Mockito", "Testcontainers", "Pruebas de mutación (PIT)", "Playwright"] },
    { titulo: "Desarrollo con IA", elementos: ["Claude Code", "Reglas para agentes (AGENTS.md)", "Skills y hooks propios", "Guardrails automatizados", "Revisión de código generado", "Prompts para imágenes"] },
    { titulo: "Cómo trabajo", elementos: ["Liderazgo de equipos", "Scrum / Agile", "Mentoría técnica", "Code review", "Análisis de causa raíz", "Colaboración con equipos globales"] }
  ],

  // Cómo construyo con IA: solo lo que se puede comprobar en los repositorios.
  ia: {
    intro: "En mis proyectos personales programo en pareja con Claude Code. No se trata de pedir código y pegarlo: le doy reglas, contexto y pruebas que no puede saltarse, y lo que entrega pasa por revisiones automáticas antes de subir.",
    cifras: [
      { valor: "333", de: "335", texto: "commits de BunkerSoft escritos en pareja con Claude" },
      { valor: "63", de: "68", texto: "commits de Pixel Breach, igual" },
      { valor: "6", texto: "skills propias de Claude Code en BunkerSoft" }
    ],
    practicas: [
      { titulo: "Reglas antes que prompts", texto: "Un AGENTS.md y reglas por dominio (identidad, equipos, partidas, contrato de API, despliegue) que el agente lee antes de tocar código. Esas reglas solo cambian con mi aprobación." },
      { titulo: "Candados automáticos", texto: "Pruebas de arquitectura, contrato OpenAPI verificado, revisión de migraciones, un hook que vigila las acciones del agente y otro antes de cada push. Si algo rompe una regla, no sube." },
      { titulo: "Pruebas que sí prueban", texto: "Testcontainers contra una base real, pruebas de mutación con PIT, Playwright de punta a punta y simulaciones de partidas completas en Pixel Breach." },
      { titulo: "Diseño antes de código", texto: "Propuestas en HTML para revisar pantallas antes de construirlas, y reglas escritas para generar arte con IA sin perder la identidad visual." },
      { titulo: "Versiones sin ceremonia", texto: "Conventional Commits que generan versiones semánticas y releases solos; infraestructura como código en AWS y Google Cloud." }
    ]
  },

  // Proyectos. "arte" usa una portada ilustrada ("bunker" o "gitpusky") si no hay imagen.
  proyectos: [
    { titulo: "Pixel Breach", tipo: "Videojuego", estado: "Jugable · v0.17.8", repo: "chuckgarcia/pixel-breach",
      descripcion: "Deathmatch retro de combate cercano en un laberinto, inspirado en Bomberman y Pac-Man. Se juega en el navegador, contra 4 IAs o en línea con amigos, en computadora o celular.",
      puntos: [
        "En línea sin cuentas: compartes un código de 4 letras y juegan hasta 5. Deathmatch, Captura la bandera y Último en pie.",
        "Modo Arcade de 10 misiones, con jefes, combos, récords con iniciales y CONTINUE?.",
        "Cuando no hay conexión directa, la partida pasa por un relevo TURN propio en Google Cloud con credenciales que caducan."
      ],
      etiquetas: ["JavaScript", "Canvas", "WebRTC", "Cloud Run", "coturn"],
      imagen: { ruta: "assets/pixel-breach.png", alt: "Pantalla de título de Pixel Breach v0.17.8: el logo sobre un laberinto de ladrillo con seis soldados en pixel art enfrentándose" },
      enlaces: [
        { texto: "Jugar ahora", url: "https://chuckgarcia.github.io/pixel-breach/" },
        { texto: "Código", url: "https://github.com/chuckgarcia/pixel-breach" }
      ] },
    { titulo: "BunkerSoft", tipo: "Plataforma web", estado: "En construcción", enConstruccion: true, arte: "bunker",
      descripcion: "La plataforma de la comunidad de airsoft en México: jugadores que buscan equipo, equipos que buscan jugadores, y partidas organizadas entre todos.",
      puntos: [
        "Perfil de jugador con código de expediente único y privacidad dato por dato, aplicada en el servidor.",
        "Equipos con rangos y sucesión del mando; partidas, invitaciones y reconocimientos en camino.",
        "Java 21 y Spring Boot, React 19 con Vite y Tailwind, PostgreSQL con PostGIS, todo sobre AWS con Terraform."
      ],
      etiquetas: ["Java 21", "Spring Boot", "React 19", "PostgreSQL · PostGIS", "AWS", "Terraform"] },
    { titulo: "GitPusky", tipo: "App de escritorio", estado: "v1.0.3 · macOS y Windows", repo: "chuckgarcia/GitPusky",
      descripcion: "Un cliente visual de Git para Mac y Windows: grafo de ramas a colores, staging y commits, diffs lado a lado, y un pug que revisa tus commits. Lleva el nombre de Pusky.",
      puntos: [
        "Pusky guardián busca contraseñas y llaves antes de cada commit, y la vista previa muestra cómo quedará el grafo antes de un merge, rebase o reset.",
        "Editor de conflictos con los nombres reales de las ramas, historial de un archivo con autoría por línea, y un tablero con el estado de todos tus repos.",
        "Modo aprendizaje que explica en español cada comando de Git. Instaladores .dmg y .exe generados con GitHub Actions en cada versión."
      ],
      etiquetas: ["Electron", "Node.js", "Git", "GitHub Actions"],
      imagen: { ruta: "assets/gitpusky.jpg", alt: "GitPusky mostrando el grafo de ramas de un repositorio de prueba, con ramas a colores, merges y tags" },
      enlaces: [
        { texto: "Sitio", url: "https://chuckgarcia.github.io/GitPusky/" },
        { texto: "Código", url: "https://github.com/chuckgarcia/GitPusky" }
      ] }
  ],

  // Lado B. Cada bloque tiene su propio estilo según "tema":
  // "rap", "graffiti", "videojuegos", "airsoft", "naturaleza" o "pusky".
  ladoB: [
    {
      tema: "rap", pista: "B1", titulo: "Risko", subtitulo: "MC desde 2007",
      texto: [
        "Escribo y grabo mis letras; los beats son de otros productores. Risko empezó en el micrófono y de ahí se volvió mi nombre para todo lo demás.",
        "Mis canciones están en Spotify: dale play aquí mismo."
      ],
      fotos: [
        { ruta: "assets/fotos/risko-retrato.jpg", alt: "Retrato en blanco y negro de Risko con gorro" },
        { ruta: "assets/fotos/risko-cabina.jpg", alt: "Cabina de grabación con paneles acústicos" },
        { ruta: "assets/fotos/risko-mic.jpg", alt: "Micrófono de estudio con filtro antipop" },
        { ruta: "assets/fotos/risko-retrato-2.jpg", alt: "Risko haciendo señas con las manos, en blanco y negro" }
      ],
      embed: "https://open.spotify.com/embed/artist/7tNVRn0OIlrnaeKct8uuRZ?theme=0",
      enlaces: [
        { texto: "Spotify", url: "https://open.spotify.com/artist/7tNVRn0OIlrnaeKct8uuRZ" },
        { texto: "@risko_soulstreet", url: "https://www.instagram.com/risko_soulstreet/" }
      ]
    },
    {
      tema: "graffiti", pista: "B2", titulo: "Graffiti y dibujo", subtitulo: "Pintando desde 2007",
      texto: [
        "Desde 2007 pinto letras en muros, en cuadros y hasta en una camioneta, que pinté en la Ex Fábrica de Harina, uno de los spots de graffiti más conocidos de la CDMX. Todo con los permisos necesarios. La firma siempre es la misma: RISKO.",
        "Cuando no hay muro, hay lápiz y colores: personajes de caricaturas, videojuegos y cine, dibujados a mano."
      ],
      fotos: [
        { ruta: "assets/fotos/graffiti-muro.jpg", alt: "Pieza de graffiti RISKO en morado y verde sobre un muro" },
        { ruta: "assets/fotos/graffiti-van-2.jpg", alt: "Camioneta pintada con la pieza RISKO en colores neón, en la Ex Fábrica de Harina" },
        { ruta: "assets/fotos/graffiti-cuadros.jpg", alt: "Dos cuadros enmarcados con letras de graffiti colgados en una pared blanca" },
        { ruta: "assets/fotos/graffiti-van.jpg", alt: "Vista lateral de la camioneta pintada con RISKO, en la Ex Fábrica de Harina" }
      ],
      dibujos: [
        { ruta: "assets/fotos/dibujo-mario.jpg", alt: "Dibujo a color de Mario con traje de mapache" },
        { ruta: "assets/fotos/dibujo-joker.jpg", alt: "Dibujo a color del Joker" },
        { ruta: "assets/fotos/dibujo-mcpato.jpg", alt: "Dibujo a color de Rico McPato con sombrero de copa" }
      ]
    },
    {
      tema: "videojuegos", pista: "B3", titulo: "Videojuegos", subtitulo: "Partida guardada",
      texto: [
        "Crecí con la PlayStation y nunca solté el control. Mi debilidad es el terror y la supervivencia: pocas balas, pasillos oscuros y una historia que no te suelta.",
        "También hay lugar para derrapar, acelerar y construir imperios. Y como no me bastaba con jugarlos, hice uno."
      ],
      juegos: [
        { titulo: "The Last of Us", icono: "mochila", genero: "Supervivencia", fav: true },
        { titulo: "Alan Wake 2", icono: "linterna", genero: "Terror", fav: true },
        { titulo: "Resident Evil", icono: "llave", genero: "Survival horror", fav: true },
        { titulo: "Tomb Raider", icono: "antorcha", genero: "Aventura" },
        { titulo: "Crash Team Racing", icono: "kart", genero: "Carreras" },
        { titulo: "Forza", icono: "auto", genero: "Carreras" },
        { titulo: "Age of Empires", icono: "castillo", genero: "Estrategia" },
        { titulo: "Pixel Breach", icono: "assets/iconos/pixel-breach-soldado.png", genero: "Hecho por mí", propio: true, url: "https://chuckgarcia.github.io/pixel-breach/" }
      ]
    },
    {
      tema: "airsoft", pista: "B4", titulo: "Airsoft", subtitulo: "Expediente de campo",
      texto: [
        "Estrategia, trabajo en equipo y tierra en las botas.",
        "Me gusta tanto que estoy construyendo BunkerSoft para que la comunidad en México se encuentre, se organice y juegue más."
      ],
      fotos: [
        { ruta: "assets/fotos/airsoft-tirador.jpg", alt: "Chuck con equipo táctico, casco y réplica, de pie en el campo" },
        { ruta: "assets/fotos/airsoft-bandera.jpg", alt: "Chuck en el campo de juego junto a una bandera amarilla" },
        { ruta: "assets/fotos/airsoft-pusky.jpg", alt: "Chuck en cuclillas con uniforme táctico y Pusky al frente; a su lado, un compañero con el rostro pixelado" }
      ],
      ficha: [
        { k: "Operador", v: "Chuck" },
        { k: "Zona", v: "México" },
        { k: "Unidad canina", v: "Pusky" },
        { k: "Proyecto", v: "BunkerSoft" }
      ],
      enlaces: [{ texto: "Ver BunkerSoft", url: "#proyectos" }]
    },
    {
      tema: "naturaleza", pista: "B5", titulo: "Naturaleza", subtitulo: "Bitácora de campo",
      texto: [
        "Subir un cerro, meterse al bosque, caminar y desconectar para volver con la cabeza clara.",
        "Y si se puede, con Pusky."
      ],
      fotos: [
        { ruta: "assets/fotos/naturaleza-cumbre.jpg", alt: "Chuck con los brazos arriba en la cima de unas rocas, sobre las nubes", nota: "Nº 1 · la cima" },
        { ruta: "assets/fotos/naturaleza-bosque.jpg", alt: "Chuck agachado con Pusky bajo una estructura de troncos en el bosque, junto a una acompañante con el rostro pixelado y un golden retriever", nota: "Nº 2 · entre troncos" },
        { ruta: "assets/fotos/naturaleza-bosque-2.jpg", alt: "Chuck sentado en el bosque con Pusky, un golden retriever y una acompañante con el rostro pixelado", nota: "Nº 3 · en el bosque" }
      ]
    },
    {
      tema: "pusky", pista: "B6", titulo: "Pusky", subtitulo: "Jefe de bienestar",
      texto: [
        "Mi pug. Experto en siestas, crítico de mis horarios y compañero en el campo y en el cerro.",
        "Tiene hasta una app con su nombre: GitPusky."
      ],
      fotos: [
        { ruta: "assets/fotos/pusky-cachorro.jpg", alt: "Pusky de cachorro sentado entre los pies de Chuck", nota: "el primer día" },
        { ruta: "assets/fotos/pusky-chocolate.jpg", alt: "Pusky detrás de una taza de chocolate", nota: "¿y mi chocolate?" },
        { ruta: "assets/fotos/airsoft-pusky.jpg", alt: "Pusky en el campo de airsoft junto a Chuck", nota: "de misión" }
      ]
    }
  ],

  // Contacto. Los enlaces aparecen como botones.
  contacto: {
    texto: "¿Un proyecto, una colaboración, un beat o una buena recomendación de survival horror? Escríbeme.",
    correo: "c.aaron.garcia@hotmail.com",
    enlaces: [
      { texto: "LinkedIn", url: "https://www.linkedin.com/in/carlos-garcia-lopez-linkedin/" },
      { texto: "GitHub", url: "https://github.com/chuckgarcia" },
      { texto: "Instagram", url: "https://www.instagram.com/risko_soulstreet/" },
      { texto: "Spotify", url: "https://open.spotify.com/artist/7tNVRn0OIlrnaeKct8uuRZ" }
    ]
  }
};
