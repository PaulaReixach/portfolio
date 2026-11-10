/* =====================================================================
   CONTENIDO DEL PORTFOLIO  ·  el único archivo que necesitas editar
   ---------------------------------------------------------------------
   - Cualquier texto puede ser:
       "Texto igual en los dos idiomas"
       { es: "Texto en español", en: "Text in English" }
   - Fechas en formato "AAAA-MM". end: null  →  "Actualidad / Present".
   - Para añadir algo, copia un bloque { ... }, pégalo debajo y cámbialo.
     ¡Ojo con las comas entre bloques!
   - Busca "TODO" para ver lo que falta revisar.
   ===================================================================== */

window.CONTENT = {
  /* ---------- Datos personales ---------- */
  profile: {
    name: "Paula Reixach",
    role: "Backend Developer",
    location: "Girona",
    email: "paula.reixachbon@gmail.com",
    linkedin: "https://www.linkedin.com/in/paulareixach/",
    github: "https://github.com/PaulaReixach",
    // CV por idioma: con la web en inglés se descarga "en", en español "es".
    // Si uno vale null, se ofrece el otro.
    // TODO: subir el PDF en inglés a assets/cv/Paula-Reixach-CV-EN.pdf y activarlo abajo.
    cv: {
      es: "assets/cv/Paula-Reixach-CV-ES.pdf",
      en: null, // cuando subas el PDF en inglés, cambia null por "assets/cv/Paula-Reixach-CV-EN.pdf"
    },
  },

  /* ---------- Hero ---------- */
  hero: {
    status: {
      es: "Disponible",
      en: "Available",
    },
    title: {
      es: "Backend developer especializada en Java y Spring Boot",
      en: "Backend developer specialising in Java and Spring Boot",
    },
    tagline: {
      es: "Diseño y construyo servicios que se comunican bien: APIs REST y GraphQL, integración por eventos con Kafka y código respaldado por tests.",
      en: "I design and build services that talk to each other well: REST and GraphQL APIs, event-driven integration with Kafka, and code backed by tests.",
    },
    // "now" ya no se muestra en la portada; "years" es la tarjeta junto a la foto
    now: { label: { es: "Ahora", en: "Now" }, title: "Accenture", text: { es: "para Meliá Hotels International", en: "for Meliá Hotels International" } },
    years: { label: { es: "Experiencia", en: "Experience" }, value: { es: "3 años", en: "3 years" }, text: { es: "construyendo backend", en: "building backend" } },
    // Roles que se escriben solos en la portada
    roles: ["Backend Developer", "Java & Spring Boot", { es: "APIs REST y GraphQL", en: "REST & GraphQL APIs" }, { es: "Kafka y arquitectura por eventos", en: "Kafka & event-driven systems" }],
    // Cifras de la portada (solo datos reales)
    stats: [
      { value: 3, suffix: "", label: { es: "años de experiencia", en: "years of experience" } },
      { value: 3, suffix: "", label: { es: "proyectos destacados", en: "featured projects" } },
      { value: 2, suffix: "", label: { es: "certificaciones ServiceNow", en: "ServiceNow certifications" } },
    ],
    // Cinta de tecnologías que se desliza bajo la portada (los nombres deben existir en LOGOS de main.js)
    mainStack: ["Java 17", "Spring Boot", "Apache Kafka", "GraphQL", "JUnit", "Docker", "PostgreSQL", "Git", "CI/CD"],
  },

  /* ---------- Sobre mí ---------- */
  about: {
    // El primer párrafo se muestra grande; mejor que sean cortos.
    paragraphs: [
      {
        es: "Ingeniera backend con foco en calidad: desarrollo servicios con Java y Spring Boot.",
        en: "Backend engineer focused on quality, building services with Java and Spring Boot.",
      },
      {
        es: "Me especializo en APIs REST y GraphQL y en arquitectura orientada a eventos con Apache Kafka. Actualmente formo parte del equipo de Accenture para Meliá Hotels International.",
        en: "I specialise in REST and GraphQL APIs and event-driven architecture with Apache Kafka. I am currently part of the Accenture team working for Meliá Hotels International.",
      },
    ],
    // Tarjetas de puntos fuertes
    highlights: [
      { icon: "server", title: { es: "Backend robusto", en: "Solid backend" }, text: { es: "Servicios Java 17 y Spring Boot pensados para durar y escalar.", en: "Java 17 and Spring Boot services built to last and scale." } },
      { icon: "flow", title: { es: "Integración por eventos", en: "Event-driven integration" }, text: { es: "Sistemas desacoplados que se comunican con Apache Kafka.", en: "Decoupled systems talking through Apache Kafka." } },
      { icon: "check", title: { es: "Calidad y testing", en: "Quality & testing" }, text: { es: "JUnit, Mockito y CI/CD en cada cambio.", en: "JUnit, Mockito and CI/CD on every change." } },
      { icon: "chat", title: { es: "Comunicación", en: "Communication" }, text: { es: "Explico lo técnico con claridad y trabajo bien en equipo.", en: "I explain technical topics clearly and work well in teams." } },
    ],
    // Mi recorrido (de lo más reciente a lo más antiguo).
    // now: true = lo actual (se marca en color)
    journey: [
      { icon: "server", now: true, years: { es: "2024 – hoy", en: "2024 – now" }, title: { es: "Backend Developer en Accenture", en: "Backend Developer at Accenture" }, text: { es: "Cliente: Meliá Hotels International", en: "Client: Meliá Hotels International" } },
      { icon: "briefcase", years: "2024", title: { es: "Desarrolladora ServiceNow en TeamNow", en: "ServiceNow Developer at TeamNow" }, text: { es: "Certificaciones ServiceNow CSA e ITSM", en: "ServiceNow CSA and ITSM certifications" } },
      { icon: "briefcase", years: "2023", title: { es: "Prácticas en DXC Technology", en: "Internship at DXC Technology" }, text: { es: "Desarrollo web con Angular y consultas a PostgreSQL", en: "Web development with Angular and PostgreSQL queries" } },
      { icon: "cap", years: "2020 – 2024", title: { es: "Grado en Ingeniería Informática", en: "BSc in Computer Engineering" }, text: "Universitat de Girona" },
    ],
    facts: [
      { label: { es: "Experiencia", en: "Experience" }, value: { es: "3 años", en: "3 years" } },
      { label: { es: "Ubicación", en: "Location" }, value: "Girona, ES" },
      { label: { es: "Formación", en: "Education" }, value: { es: "Ingeniería Informática, UdG", en: "Computer Engineering, UdG" } },
      { label: { es: "Idiomas", en: "Languages" }, value: { es: "Catalán, castellano, inglés (intermedio-alto)", en: "Catalan, Spanish, English (upper-intermediate)" } },
    ],
  },

  /* ---------- Experiencia (la más reciente primero) ---------- */
  experience: [
    {
      role: "Software Developer (Backend)",
      company: "Accenture",
      client: "Meliá Hotels International",
      start: "2024-11",
      end: null,
      points: [
        { es: "Desarrollo y mantenimiento de servicios backend con Java 17 y Spring Boot.", en: "Development and maintenance of backend services with Java 17 and Spring Boot." },
        { es: "Integración entre sistemas mediante eventos con Apache Kafka.", en: "Event-driven integration between systems with Apache Kafka." },
        { es: "Diseño y consumo de APIs REST y GraphQL.", en: "Design and consumption of REST and GraphQL APIs." },
        { es: "Tests unitarios con JUnit y Mockito; entrega continua con Docker y pipelines CI/CD.", en: "Unit testing with JUnit and Mockito; continuous delivery with Docker and CI/CD pipelines." },
        { es: "Gestión de contenido multilingüe y regional con Magnolia CMS y JCR.", en: "Multilingual and regional content management with Magnolia CMS and JCR." },
        { es: "Gestión de caché e invalidación de contenidos mediante eventos Kafka.", en: "Cache management and content invalidation driven by Kafka events." },
        // TODO (Paula): añade aquí 1-2 datos concretos, sin inventar: nº de servicios, mercados/idiomas, mejoras logradas.
        // Ejemplo de formato: { es: "Mantengo N servicios ... en X idiomas.", en: "I maintain N services ... in X languages." },
      ],
      tech: ["Java 17", "Spring Boot", "Kafka", "REST", "GraphQL", "Magnolia CMS", "JCR", "JUnit", "Mockito", "Docker", "CI/CD"],
    },
    {
      role: "ServiceNow Developer",
      company: "TeamNow",
      client: null,
      start: "2024-02",
      end: "2024-11",
      points: [
        { es: "Flujos de trabajo personalizados con Workflow Studio y Flow Designer.", en: "Custom workflows with Workflow Studio and Flow Designer." },
        { es: "Business Rules, Client Scripts y Scheduled Jobs para automatizar procesos.", en: "Business Rules, Client Scripts and Scheduled Jobs to automate processes." },
        { es: "Certificaciones ServiceNow CSA (System Administrator) e ITSM.", en: "ServiceNow CSA (System Administrator) and ITSM certifications." },
      ],
      tech: ["ServiceNow", "JavaScript", "Flow Designer"],
    },
    {
      role: { es: "Software Developer (prácticas)", en: "Software Developer (internship)" },
      company: "DXC Technology",
      client: null,
      start: "2023-06",
      end: "2023-08",
      points: [
        { es: "Desarrollo de funcionalidades web con Angular y JavaScript.", en: "Developed web features with Angular and JavaScript." },
        { es: "Consultas a bases de datos con PostgreSQL y SQL*Plus.", en: "Wrote database queries with PostgreSQL and SQL*Plus." },
        { es: "Corrección de incidencias, pruebas y documentación.", en: "Fixed issues, tested and documented the work." },
      ],
      tech: ["Angular", "JavaScript", "PostgreSQL", "SQL*Plus"],
    },
  ],

  /* ---------- Formación (aparece en la trayectoria, después de la experiencia) ---------- */
  education: [
    {
      title: { es: "Grado en Ingeniería Informática", en: "BSc in Computer Engineering" },
      place: "Universitat de Girona",
      start: "2020",
      end: "2024",
    },
    {
      title: { es: "CFGS Educación Infantil", en: "Higher VET diploma in Early Childhood Education" },
      place: "IES Vallvera, Salt",
      start: "2018",
      end: "2020",
    },
  ],

  /* ---------- Certificaciones ---------- */
  certifications: [
    { title: "ServiceNow Certified System Administrator (CSA)", issuer: "ServiceNow" },
    { title: "ServiceNow IT Service Management (ITSM)", issuer: "ServiceNow" },
  ],

  /* ---------- Proyectos ----------
     Cada proyecto tiene su propia página: proyecto.html?p=<slug>
     repo / demo: pon la URL o null si no hay.
     cover: imagen principal, o "flow" para el esquema dibujado.
     Las rutas de imagen son relativas a assets/img/projects/ */
  projectImages: "assets/img/projects/",
  projects: [
    {
      slug: "melia",
      short: "Meliá", // nombre corto para el pie de página
      // TODO: revisar que no incluye nada confidencial del cliente.
      type: { es: "Caso profesional", en: "Professional case" },
      title: { es: "Servicios backend para la plataforma digital de Meliá", en: "Backend services for Meliá's digital platform" },
      subtitle: { es: "Accenture · cliente Meliá Hotels International", en: "Accenture · client Meliá Hotels International" },
      description: {
        es: "Servicios Spring Boot que exponen datos a la web y apps mediante APIs REST y GraphQL, y se sincronizan con otros sistemas a través de eventos Kafka. Cobertura con tests unitarios y despliegue automatizado.",
        en: "Spring Boot services exposing data to web and apps through REST and GraphQL APIs, kept in sync with other systems via Kafka events. Covered by unit tests and deployed automatically.",
      },
      cover: "flow",
      info: {
        status: { es: "En curso", en: "Ongoing" },
        kind: { es: "Desarrollo backend", en: "Backend development" },
        year: { es: "2024 – hoy", en: "2024 – now" },
        team: { es: "Equipo de Accenture", en: "Accenture team" },
      },
      intro: [
        {
          es: "Formo parte del equipo de Accenture que desarrolla y mantiene servicios backend para la plataforma digital de Meliá Hotels International.",
          en: "I am part of the Accenture team that builds and maintains backend services for Meliá Hotels International's digital platform.",
        },
        {
          es: "Los servicios, escritos en Java 17 con Spring Boot, exponen datos a la web y a las apps mediante APIs REST y GraphQL, y se mantienen sincronizados con otros sistemas a través de eventos en Apache Kafka.",
          en: "The services, written in Java 17 with Spring Boot, expose data to web and apps through REST and GraphQL APIs and stay in sync with other systems through Apache Kafka events.",
        },
        {
          es: "También trabajo en la gestión de contenido multilingüe y regional con Magnolia CMS y JCR, y en la caché de esos contenidos, que se invalida mediante eventos Kafka cuando cambian.",
          en: "I also work on multilingual and regional content management with Magnolia CMS and JCR, and on caching that content, which is invalidated through Kafka events whenever it changes.",
        },
        // TODO (Paula): añade aquí 1-2 datos concretos, sin inventar: nº de servicios, mercados/idiomas, mejoras logradas.
      ],
      featuresTitle: "tasks",
      features: [
        { es: "Desarrollo y mantenimiento de servicios backend con Java 17 y Spring Boot", en: "Development and maintenance of backend services with Java 17 and Spring Boot" },
        { es: "Diseño y consumo de APIs REST y GraphQL", en: "Design and consumption of REST and GraphQL APIs" },
        { es: "Integración entre sistemas mediante eventos con Apache Kafka", en: "Event-driven integration between systems with Apache Kafka" },
        { es: "Gestión de contenido multilingüe y regional con Magnolia CMS y JCR", en: "Multilingual and regional content management with Magnolia CMS and JCR" },
        { es: "Gestión de caché e invalidación de contenidos mediante eventos Kafka", en: "Cache management and content invalidation driven by Kafka events" },
        { es: "Tests unitarios con JUnit y Mockito", en: "Unit testing with JUnit and Mockito" },
        { es: "Entrega continua con Docker y pipelines CI/CD", en: "Continuous delivery with Docker and CI/CD pipelines" },
      ],
      results: [],
      challenges: [],
      gallery: [],
      tech: ["Java 17", "Spring Boot", "Kafka", "GraphQL", "Magnolia CMS", "JCR", "JUnit", "Docker"],
      repo: null,
      demo: null,
      note: { es: "Código privado del cliente", en: "Client's private code" },
    },
    {
      slug: "pawsupport",
      short: "PawSupport",
      type: { es: "Proyecto final de grado", en: "Final degree project" },
      title: { es: "PawSupport · plataforma solidaria de cuidado animal", en: "PawSupport · community pet-care platform" },
      subtitle: { es: "Conecta a personas con discapacidad con voluntarios que ayudan a cuidar de sus animales", en: "Connects people with disabilities with volunteers who help care for their pets" },
      description: {
        es: "Conecta a personas con discapacidad con voluntarios para el cuidado de sus animales. API en Node.js con búsqueda avanzada en Elasticsearch, mensajería interna, valoraciones y despliegue con Docker.",
        en: "Connects people with disabilities with volunteers who help care for their pets. Node.js API with advanced Elasticsearch search, internal messaging, ratings and Docker deployment.",
      },
      cover: "pawsupport/main.webp",
      info: {
        status: { es: "Completado", en: "Completed" },
        kind: { es: "Desarrollo full-stack", en: "Full-stack development" },
        year: "2024",
        duration: { es: "6 meses", en: "6 months" },
        team: { es: "Individual", en: "Solo" },
      },
      intro: [
        {
          es: "PawSupport es una aplicación web desarrollada como Proyecto Final del Grado en Ingeniería Informática. Su objetivo es conectar a personas con discapacidad con voluntarios dispuestos a ayudar en el cuidado de sus animales de compañía.",
          en: "PawSupport is a web application built as my Computer Engineering final degree project. It connects people with disabilities with volunteers willing to help look after their pets.",
        },
        {
          es: "Busca mejorar la calidad de vida de las personas con limitaciones motrices o cognitivas y de sus mascotas, fomentando la solidaridad, la inclusión y el bienestar animal. Lo desarrollé de forma autónoma, con metodologías ágiles, para ofrecer una experiencia funcional, segura y accesible.",
          en: "It aims to improve the quality of life of people with motor or cognitive limitations and their pets, promoting solidarity, inclusion and animal welfare. I built it on my own using agile methods, focused on a functional, secure and accessible experience.",
        },
      ],
      features: [
        { es: "Registro y acceso diferenciados para voluntarios y personas con discapacidad", en: "Separate sign-up and login for volunteers and people with disabilities" },
        { es: "Perfiles con habilidades, disponibilidad y tipos de animales", en: "Profiles with skills, availability and types of animals" },
        { es: "Mensajería interna y valoraciones mutuas", en: "Internal messaging and mutual ratings" },
        { es: "Búsqueda y filtrado por ubicación, disponibilidad y habilidades", en: "Search and filtering by location, availability and skills" },
        { es: "Recomendaciones personalizadas según la proximidad", en: "Personalised recommendations based on proximity" },
        { es: "Subida de imágenes en perfiles y valoraciones", en: "Image uploads for profiles and ratings" },
        { es: "Contraseñas cifradas (hash) y varias bases de datos", en: "Hashed passwords and multiple databases" },
        { es: "Interfaz accesible e intuitiva, adaptada a distintas discapacidades", en: "Accessible, intuitive interface adapted to different disabilities" },
      ],
      results: [
        { es: "Proyecto funcional y documentado, entregado dentro de plazo", en: "Working, documented project delivered on time" },
        { es: "Cumple los objetivos de accesibilidad e inclusión", en: "Meets its accessibility and inclusion goals" },
        { es: "Integración completa entre frontend (Angular) y backend (Node.js), con PostgreSQL, Firebase y Elasticsearch", en: "Full integration between frontend (Angular) and backend (Node.js), with PostgreSQL, Firebase and Elasticsearch" },
        { es: "Consolidé conocimientos de tecnologías web, bases de datos, seguridad y gestión ágil", en: "Strengthened my skills in web technologies, databases, security and agile project management" },
      ],
      challenges: [
        { es: "Diseñar un sistema de bases de datos híbrido (relacional y no relacional) para perfiles, imágenes y mensajes", en: "Designing a hybrid (relational and non-relational) database system for profiles, images and messages" },
        { es: "Optimizar las búsquedas con Elasticsearch para responder rápido con grandes volúmenes de datos", en: "Tuning Elasticsearch searches to stay fast with large data volumes" },
        { es: "Integrar varias tecnologías (Angular, Node.js, Docker, Firebase, Elasticsearch) con aprendizaje autodidacta", en: "Integrating several technologies (Angular, Node.js, Docker, Firebase, Elasticsearch) through self-directed learning" },
        { es: "Gestionar el proyecto en solitario: planificación, ejecución y resolución de problemas", en: "Running the project solo: planning, execution and problem solving" },
      ],
      gallery: [
        { src: "pawsupport/main.webp", caption: { es: "Página principal", en: "Home page" } },
        { src: "pawsupport/main2.webp", caption: { es: "Página principal (2)", en: "Home page (2)" } },
        { src: "pawsupport/main3.webp", caption: { es: "Página principal (3)", en: "Home page (3)" } },
        { src: "pawsupport/main4.webp", caption: { es: "Página principal (4)", en: "Home page (4)" } },
        { src: "pawsupport/login.webp", caption: { es: "Inicio de sesión", en: "Login" } },
        { src: "pawsupport/register1.webp", caption: { es: "Registro (1)", en: "Sign-up (1)" } },
        { src: "pawsupport/register2.webp", caption: { es: "Registro (2)", en: "Sign-up (2)" } },
        { src: "pawsupport/register3.webp", caption: { es: "Registro (3)", en: "Sign-up (3)" } },
        { src: "pawsupport/register5.webp", caption: { es: "Registro (4)", en: "Sign-up (4)" } },
        { src: "pawsupport/user.webp", caption: { es: "Perfil de usuario", en: "User profile" } },
        { src: "pawsupport/valoration.webp", caption: { es: "Valoraciones", en: "Ratings" } },
        { src: "pawsupport/chat.webp", caption: { es: "Chat", en: "Chat" } },
        { src: "pawsupport/favoritos.webp", caption: { es: "Favoritos", en: "Favourites" } },
      ],
      tech: ["Angular", "Node.js", "Elasticsearch", "PostgreSQL", "Firebase", "Docker"],
      repo: null, // TODO: URL del repositorio si es público
      demo: null,
    },
    {
      slug: "elasticadoptions",
      short: "ElasticAdoptions",
      type: { es: "Proyecto en equipo", en: "Team project" },
      title: { es: "ElasticAdoptions · sistema de adopción de animales", en: "ElasticAdoptions · animal adoption system" },
      subtitle: { es: "Búsqueda avanzada con Elasticsearch para encontrar a la mascota ideal", en: "Advanced Elasticsearch search to find the right pet" },
      description: {
        es: "Gestión de adopciones con filtros avanzados y resultados optimizados mediante Elasticsearch. Backend en Node.js, despliegue con Docker y diseño previo en Figma.",
        en: "Adoption management with advanced filters and results optimised with Elasticsearch. Node.js backend, Docker deployment and Figma design up front.",
      },
      cover: "website_elastic.webp",
      info: {
        status: { es: "Completado", en: "Completed" },
        kind: { es: "Desarrollo full-stack", en: "Full-stack development" },
        year: "2023",
        duration: { es: "3–6 meses", en: "3–6 months" },
        team: { es: "En equipo", en: "Team" },
      },
      intro: [
        {
          es: "ElasticAdoptions es un sistema web que facilita la adopción de animales mediante un motor de búsqueda avanzado basado en Elasticsearch.",
          en: "ElasticAdoptions is a web system that makes animal adoption easier through an advanced search engine built on Elasticsearch.",
        },
        {
          es: "Permite filtrar por animal, pelaje, color, raza, tamaño, edad o enfermedades, además de buscar por texto libre. Lo desarrollamos en equipo con Angular en el frontend y Node.js en el backend, comunicados por API REST, con Docker para la infraestructura y GitHub para el control de versiones.",
          en: "Users can filter by animal, coat, colour, breed, size, age or illnesses, and also run full-text searches. We built it as a team with Angular on the frontend and Node.js on the backend, connected through a REST API, with Docker for infrastructure and GitHub for version control.",
        },
      ],
      features: [
        { es: "Búsqueda y filtrado por edad, raza, tamaño, pelaje y otros atributos", en: "Search and filtering by age, breed, size, coat and other attributes" },
        { es: "Búsqueda de texto completo para encontrar descripciones concretas", en: "Full-text search to find specific descriptions" },
        { es: "Indexación optimizada para grandes volúmenes de datos", en: "Indexing optimised for large data volumes" },
        { es: "Paginación y ordenación de resultados con criterios personalizables", en: "Pagination and sorting with custom criteria" },
        { es: "Interfaz responsive con Angular", en: "Responsive interface with Angular" },
        { es: "Backend en Node.js con APIs REST para sincronizar los índices", en: "Node.js backend with REST APIs to keep indexes in sync" },
        { es: "Despliegue en contenedores con Docker", en: "Containerised deployment with Docker" },
      ],
      results: [
        { es: "Prueba de concepto funcional entregada dentro de plazo, con búsquedas y filtros en tiempos aceptables", en: "Working proof of concept delivered on time, with searches and filters running at acceptable speeds" },
        { es: "Conexión estable entre frontend y backend", en: "Stable connection between frontend and backend" },
        { es: "Integración con Elasticsearch con resultados dinámicos y filtrados", en: "Elasticsearch integration returning dynamic, filtered results" },
        { es: "Objetivos de desarrollo y colaboración en equipo cumplidos", en: "Development and teamwork goals met" },
      ],
      challenges: [
        { es: "Errores de CORS entre frontend (4200) y backend (3000): resueltos configurando cabeceras y orígenes permitidos", en: "CORS errors between frontend (4200) and backend (3000): fixed by configuring headers and allowed origins" },
        { es: "Inconsistencias de puertos al conectar con Elasticsearch: resueltas ajustando la configuración del backend", en: "Port mismatches when connecting to Elasticsearch: fixed by adjusting the backend configuration" },
        { es: "Optimizar las consultas para mantener tiempos de respuesta rápidos con muchos datos", en: "Tuning queries to keep response times fast with large datasets" },
        { es: "La curva de aprendizaje de Elasticsearch, sobre todo en índices y fragmentación", en: "Elasticsearch's learning curve, especially around indexes and sharding" },
      ],
      gallery: [
        { src: "website_elastic.webp", caption: { es: "Vista principal", en: "Main view" } },
        { src: "filtrado.webp", caption: { es: "Filtrado", en: "Filtering" } },
        { src: "busqueda.webp", caption: { es: "Búsqueda", en: "Search" } },
        { src: "figma.webp", caption: { es: "Diseño en Figma", en: "Figma design" } },
      ],
      tech: ["Angular", "Node.js", "Elasticsearch", "Docker", "Figma"],
      repo: null, // TODO: URL del repositorio si es público
      demo: null,
    },
  ],

  /* ---------- Stack: ordenado como las capas de un servicio backend ----------
     code: etiqueta corta de la capa. */
  stack: [
    { code: "API", group: "APIs", items: ["REST", "GraphQL"] },
    { code: "SRV", group: { es: "Servicios", en: "Services" }, items: ["Java 17", "Spring Boot", "Node.js"] },
    { code: "EVT", group: { es: "Mensajería", en: "Messaging" }, items: ["Apache Kafka"] },
    { code: "DB", group: { es: "Datos", en: "Data" }, items: ["PostgreSQL", "MySQL", "Oracle (SQL*Plus)", "Elasticsearch", "SQL", "PL/SQL"] },
    { code: "QA", group: { es: "Calidad", en: "Quality" }, items: ["JUnit", "Mockito"] },
    { code: "OPS", group: { es: "Infraestructura", en: "Infrastructure" }, items: ["Docker", "CI/CD", "Git"] },
    { code: "+", group: { es: "Otros", en: "Other" }, items: ["JavaScript", "Angular", "Magnolia CMS", "JCR", "ServiceNow (CSA, ITSM)"] },
  ],

  /* ---------- Textos de la interfaz ---------- */
  ui: {
    meta: {
      title: { es: "Paula Reixach · Backend Developer Java", en: "Paula Reixach · Java Backend Developer" },
      description: {
        es: "Backend Developer con 3 años de experiencia en Java 17, Spring Boot, Kafka y APIs REST/GraphQL. Disponible en remoto o híbrido en Girona.",
        en: "Backend Developer with 3 years of experience in Java 17, Spring Boot, Kafka and REST/GraphQL APIs. Available for remote or hybrid roles in Girona.",
      },
    },
    nav: {
      about: { es: "Sobre mí", en: "About" },
      home: { es: "Inicio", en: "Home" },
      experience: { es: "Experiencia", en: "Experience" },
      projects: { es: "Proyectos", en: "Projects" },
      stack: { es: "Habilidades", en: "Skills" },
      education: { es: "Formación", en: "Education" },
      contact: { es: "Contacto", en: "Contact" },
    },
    sections: {
      about: { kicker: { es: "Sobre mí", en: "About" }, title: { es: "Backend Developer especializada en Java", en: "Backend Developer specialising in Java" } },
      experience: { kicker: { es: "Experiencia", en: "Experience" }, title: { es: "Dónde he trabajado", en: "Where I've worked" } },
      projects: { kicker: { es: "Proyectos", en: "Projects" }, title: { es: "Trabajo destacado", en: "Featured work" } },
      stack: { kicker: { es: "Habilidades", en: "Skills" }, title: { es: "Tecnologías que uso", en: "Technologies I use" } },
      education: { kicker: { es: "Formación", en: "Education" }, title: { es: "Estudios y certificaciones", en: "Studies & certifications" } },
      contact: { kicker: { es: "Contacto", en: "Contact" }, title: { es: "Hablemos", en: "Let's talk" } },
    },
    ctaProjects: { es: "Ver proyectos", en: "View projects" },
    ctaContact: { es: "Contactar", en: "Contact me" },
    form: {
      name: { es: "Tu nombre", en: "Your name" },
      email: { es: "Tu email", en: "Your email" },
      message: { es: "Mensaje", en: "Message" },
      send: { es: "Enviar mensaje", en: "Send message" },
      note: { es: "Se abrirá tu aplicación de correo con el mensaje preparado.", en: "Your email app will open with the message ready." },
      subject: { es: "Contacto desde tu portfolio", en: "Contact from your portfolio" },
      required: { es: "Escribe tu nombre y un mensaje.", en: "Please add your name and a message." },
    },
    backTop: { es: "Volver arriba", en: "Back to top" },
    footerTag: { es: "Backend developer en Girona. Java, Spring Boot y Kafka.", en: "Backend developer in Girona. Java, Spring Boot and Kafka." },
    rights: { es: "Todos los derechos reservados.", en: "All rights reserved." },
    api: {
      lead: {
        es: "Soy backend, así que mi perfil también se consulta como una API. Elige un endpoint y envía la petición.",
        en: "I'm a backend developer, so my profile can be queried like an API too. Pick an endpoint and send the request.",
      },
      send: { es: "Enviar", en: "Send" },
      copyJson: { es: "Copiar JSON", en: "Copy JSON" },
      note: { es: "Respuesta simulada en tu navegador con los datos de esta web.", en: "Response simulated in your browser from this site's data." },
      openMail: { es: "Abrir email", en: "Open email" },
    },
    palette: {
      hint: { es: "Navega rápido", en: "Quick navigation" },
      placeholder: { es: "Escribe un comando o busca…", en: "Type a command or search…" },
      empty: { es: "Sin resultados", en: "No results" },
      goTo: { es: "Ir a", en: "Go to" },
      theme: { es: "Cambiar tema claro/oscuro", en: "Toggle light/dark theme" },
      lang: { es: "Switch to English", en: "Cambiar a español" },
      copyEmail: { es: "Copiar email", en: "Copy email" },
      cv: { es: "Descargar CV", en: "Download CV" },
      title: { es: "Paleta de comandos", en: "Command palette" },
    },
    skip: { es: "Saltar al contenido", en: "Skip to content" },
    greeting: { es: "Hola, soy", en: "Hi, I'm" },
    ctaExperience: { es: "Ver experiencia", en: "View experience" },
    education: { es: "Formación", en: "Education" },
    ctaCv: { es: "Descargar CV", en: "Download CV" },
    present: { es: "Actualidad", en: "Present" },
    client: { es: "Cliente", en: "Client" },
    current: { es: "Actual", en: "Current" },
    now: { es: "hoy", en: "now" },
    stackLabel: "Stack",
    footerCols: { sections: { es: "Secciones", en: "Sections" }, more: { es: "Más", en: "More" }, projects: { es: "Proyectos", en: "Projects" } },
    eduDone: { es: "Completado", en: "Completed" },
    certLabel: { es: "Certificación", en: "Certification" },
    stackNote: { es: "Ordenado como las capas de un servicio backend, de la API a la infraestructura.", en: "Ordered like the layers of a backend service, from the API down to infrastructure." },
    project: {
      back: { es: "Todos los proyectos", en: "All projects" },
      view: { es: "Ver proyecto", en: "View project" },
      overview: { es: "Descripción", en: "Overview" },
      features: { es: "Qué hace", en: "What it does" },
      tasks: { es: "Mi trabajo", en: "My work" },
      results: { es: "Resultados", en: "Results" },
      challenges: { es: "Retos y soluciones", en: "Challenges" },
      gallery: { es: "Galería", en: "Gallery" },
      details: { es: "Ficha", en: "Details" },
      status: { es: "Estado", en: "Status" },
      kind: { es: "Tipo", en: "Type" },
      year: { es: "Año", en: "Year" },
      duration: { es: "Duración", en: "Duration" },
      team: { es: "Equipo", en: "Team" },
      repo: { es: "Ver código en GitHub", en: "View code on GitHub" },
      more: { es: "Otros proyectos", en: "More projects" },
      prev: { es: "Anterior", en: "Previous" },
      next: { es: "Siguiente", en: "Next" },
      close: { es: "Cerrar", en: "Close" },
      open: { es: "Ampliar imagen", en: "Enlarge image" },
      flowCaption: { es: "Flujo simplificado: la API recibe la petición, el servicio la procesa y publica eventos en Kafka.", en: "Simplified flow: the API receives the request, the service processes it and publishes events to Kafka." },
      cta: { es: "¿Hablamos?", en: "Let's talk" },
      ctaText: { es: "Si buscas un perfil backend con Java y Spring Boot, escríbeme.", en: "If you're looking for a Java and Spring Boot backend developer, get in touch." },
    },
    code: { es: "Código", en: "Code" },
    demo: "Demo",
    headings: {
      about: { es: "Sobre mí", en: "About me" },
      api: { es: "Explora mi perfil como una API", en: "Explore my profile as an API" },
      experience: { es: "Experiencia y formación", en: "Experience & education" },
      projects: { es: "Proyectos", en: "Projects" },
      stack: { es: "Stack técnico", en: "Tech stack" },
      contact: { es: "¿Hablamos?", en: "Let's talk" },
    },
    contactText: {
      es: "Estoy abierta a nuevas oportunidades como desarrolladora backend, en remoto o en híbrido desde Girona. La forma más rápida de contactar conmigo es por email o LinkedIn.",
      en: "I'm open to new opportunities as a backend developer, remote or hybrid from Girona. The quickest way to reach me is by email or LinkedIn.",
    },
    ctaEmail: { es: "Enviar un email", en: "Send an email" },
    cardRole: { es: "Backend Developer · Java", en: "Backend Developer · Java" },
    flowTitle: { es: "Cómo trabajo", en: "How I build" },
    flowNote: { es: "arquitectura por eventos", en: "event-driven architecture" },
    stackTitle: { es: "Stack principal", en: "Core stack" },
    copy: { es: "Copiar email", en: "Copy email" },
    copied: { es: "Copiado", en: "Copied" },
    cvOther: { es: "(en inglés)", en: "(Spanish version)" },
    themeToLight: { es: "Cambiar a modo claro", en: "Switch to light mode" },
    themeToDark: { es: "Cambiar a modo oscuro", en: "Switch to dark mode" },
    langSwitch: { es: "Switch to English", en: "Cambiar a español" },
    menu: { es: "Menú", en: "Menu" },
    footer: { es: "Hecho a mano con HTML, CSS y JavaScript.", en: "Handmade with HTML, CSS and JavaScript." },
    source: { es: "Código fuente", en: "Source code" },
  },
};
