// Proyectos destacados. Cada uno tiene su página en /proyectos/[slug].
// Las secciones opcionales (proceso, hallazgo, citas, capturas, nota)
// solo se muestran si el proyecto las define.
export const proyectos = [
  {
    slug: "feria-misiones",
    tono: "rosa",
    titulo: "FeriaMisiones",
    bajada: "Inscripción a ferias de emprendedores, simple y en un solo lugar",
    resumen:
      "API REST con interfaz web propia que digitaliza la inscripción de emprendedores a las ferias de Misiones: requisitos, postulaciones, cupos y lista de espera.",
    contexto: "Proyecto final · Bootcamp Python Backend · Silicon Misiones",
    fecha: "Diciembre 2026",
    rol: "Desarrollo individual: análisis, backend, base de datos, interfaz y contenedores",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Pydantic",
      "JWT",
      "bcrypt",
      "Docker Compose",
      "nginx",
      "pytest",
      "JavaScript",
    ],
    portada: {
      tipo: "captura",
      src: "/capturas/feria-acceso.webp",
      alt: "Pantalla de acceso de FeriaMisiones, con la ilustración de un puesto de feria y el formulario para iniciar sesión",
      ancho: 1600,
      alto: 1054,
    },
    cifras: [
      { valor: "32", texto: "pruebas automáticas" },
      { valor: "7", texto: "tablas en PostgreSQL" },
      { valor: "1", texto: "comando para levantar todo" },
    ],
    problema:
      "Para participar de una feria, cada emprendedor presenta documentación, espera que la organización la revise y que quede lugar. Hoy ese proceso se maneja con planillas, formularios sueltos y mensajes de WhatsApp: no queda claro quién presentó qué ni en qué orden se ocupan los puestos.",
    solucion: [
      "Dos roles con permisos distintos: organización y emprendedores.",
      "Catálogo de requisitos que la organización valida u observa, y que el emprendedor puede volver a presentar.",
      "Postulación a ferias con cupo: si no hay lugar, la postulación pasa a lista de espera.",
      "Cuando alguien se da de baja, la primera postulación en espera se aprueba sola.",
      "Interfaz web propia, pensada también para el celular.",
      "Base de datos, migraciones, API e interfaz se levantan con un solo comando de Docker.",
    ],
    decisiones: [
      {
        titulo: "Arquitectura en capas",
        texto:
          "Rutas, servicios, repositorios y modelos con reglas propias. Las rutas solo traducen HTTP; las reglas de negocio viven en los modelos, así se prueban sin levantar la API.",
      },
      {
        titulo: "El último puesto no se pisa",
        texto:
          "Dos personas de la organización pueden aprobar el último puesto al mismo tiempo. Lo resolví bloqueando la fila de la feria con SELECT … FOR UPDATE dentro de la transacción.",
      },
      {
        titulo: "Estados con tabla de transiciones",
        texto:
          "La postulación tiene cinco estados. En lugar de una cadena de if, una tabla define qué cambios están permitidos y el modelo la consulta.",
      },
      {
        titulo: "Códigos HTTP que comunican",
        texto:
          "422 para errores de forma, 400 para reglas de negocio, 409 para duplicados y 404 para recursos de otra persona, para no revelar que existen.",
      },
      {
        titulo: "Seguridad desde el inicio",
        texto:
          "Contraseñas con bcrypt, sesiones con JWT, límite de intentos en el inicio de sesión y el registro, y toda la configuración por variables de entorno.",
      },
      {
        titulo: "El esquema evoluciona con migraciones",
        texto:
          "Las tablas se crean y cambian con migraciones de Alembic escritas a mano; la base nunca se arma con create_all.",
      },
    ],
    aprendizajes: [
      "Una regla de negocio bien ubicada simplifica todo lo demás: cuando el modelo sabe validarse, las rutas quedan cortas y las pruebas no necesitan la base.",
      "El código de estado también es parte de la interfaz: elegirlo bien le ahorra trabajo a quien consume la API.",
    ],
    capturas: [
      {
        src: "/capturas/feria-emprendedor.webp",
        alt: "Panel del emprendedor: resumen de postulaciones, requisitos validados, productos y ferias con inscripción abierta",
        ancho: 1280,
        alto: 1385,
        texto: "Panel del emprendedor: requisitos, productos y postulaciones en una sola vista.",
      },
    ],
    enlaces: [{ texto: "Ver el código", url: "https://github.com/sofiadevelop2/feria-misiones" }],
  },
  {
    slug: "kiosmar",
    tono: "lila",
    titulo: "KiosMar",
    bajada: "Sistema de punto de venta para kioscos",
    resumen:
      "Aplicación de escritorio que reemplaza el cuaderno y la caja registradora: ventas, caja por turnos, stock, fiado, compras a proveedores, permisos y auditoría.",
    contexto: "Sistema real para un cliente · Aplicación de escritorio",
    fecha: "Septiembre – noviembre 2026",
    rol: "Desarrollo individual: análisis, diseño, código, base de datos y pruebas",
    stack: ["Java 17", "Swing", "FlatLaf", "Maven", "MySQL", "JPA", "Hibernate", "HikariCP", "jBCrypt", "JUnit", "H2"],
    portada: {
      tipo: "captura",
      src: "/capturas/kiosmar-venta.webp",
      alt: "Punto de venta de KiosMar con cuatro productos en el carrito, el total, el pago en efectivo y el vuelto calculado",
      ancho: 1600,
      alto: 950,
    },
    cifras: [
      { valor: "412", texto: "pruebas automáticas" },
      { valor: "415", texto: "commits" },
      { valor: "13", texto: "migraciones de base de datos" },
    ],
    problema:
      "Un kiosco maneja todo con un cuaderno y la caja registradora: las ventas fiadas, el stock y el dinero de cada turno no quedan registrados, y es imposible saber quién hizo qué.",
    solucion: [
      "Punto de venta con búsqueda por nombre o código de barras, pagos mixtos y fiado.",
      "Caja por turnos con apertura, movimientos y cierre con arqueo.",
      "Stock con movimientos trazables y alertas de mínimo y de vencimiento.",
      "Cuentas corrientes de clientes con límite de crédito.",
      "Compras y cuentas a pagar a proveedores.",
      "Usuarios, roles, permisos y registro de quién hizo qué y cuándo.",
      "Reportes y exportación a CSV.",
    ],
    decisiones: [
      {
        titulo: "Permisos en el servicio, no en el menú",
        texto:
          "Cada servicio verifica el permiso antes de actuar. Aunque una pantalla quedara expuesta, la operación se rechaza igual.",
      },
      {
        titulo: "Nunca vender dos veces la última unidad",
        texto:
          "El descuento de stock es un UPDATE atómico que exige stock suficiente. Si otra venta se llevó la última unidad, se cancela toda la venta.",
      },
      {
        titulo: "Una venta, una transacción",
        texto:
          "Venta, detalle, pagos, stock, caja y fiado se guardan juntos o no se guarda nada. El número de venta sale de una tabla de secuencia, sin choques entre cajas.",
      },
      {
        titulo: "Un inicio de sesión que resiste ataques",
        texto:
          "Contraseñas con BCrypt, mensaje genérico ante un error, bloqueo de 15 minutos tras 5 intentos fallidos y cambio obligatorio de las contraseñas temporales.",
      },
      {
        titulo: "La base con permisos mínimos",
        texto:
          "El programa se conecta con un usuario de MySQL con privilegios acotados, y la contraseña vive fuera del proyecto.",
      },
      {
        titulo: "Pruebas sin tocar MySQL",
        texto: "Las 412 pruebas corren contra una base H2 en memoria, rápidas y repetibles.",
      },
    ],
    aprendizajes: [
      "La concurrencia aparece antes de lo que uno cree: alcanza con dos cajas y un solo producto.",
      "Encabezar cada clase con una frase que diga qué hace y quién la usa hace que el código se lea solo.",
    ],
    capturas: [
      {
        src: "/capturas/kiosmar-cierre.webp",
        alt: "Cierre de turno de KiosMar con el efectivo esperado y los campos para el monto contado y la diferencia",
        ancho: 1000,
        alto: 800,
        angosta: true,
        texto: "Cierre de turno: el sistema calcula el efectivo esperado y registra la diferencia con lo contado.",
      },
      {
        src: "/capturas/kiosmar-ticket.webp",
        alt: "Ticket de venta de KiosMar con número, fecha, vendedor, detalle y forma de pago",
        ancho: 720,
        alto: 540,
        angosta: true,
        texto: "Ticket de cada venta, para imprimir o guardar en PDF.",
      },
      {
        src: "/capturas/kiosmar-reporte-caja.webp",
        alt: "Reporte de caja de KiosMar con un mes de turnos: apertura, ventas, ingresos, egresos, cierre y diferencia",
        ancho: 1600,
        alto: 930,
        texto: "Reportes por turno, con ventas, rentabilidad, fiado y stock, exportables a CSV.",
      },
    ],
    enlaces: [{ texto: "Ver el código", url: "https://github.com/sofiadevelop2/SistemaVentas-KiosMar" }],
  },
  {
    slug: "amelia",
    tono: "salvia",
    titulo: "AMELIA",
    bajada: "Sistema de gestión para un centro de estética",
    resumen:
      "Sistema real para un centro de estética y trabajo final de la carrera: desde las entrevistas con el negocio hasta una aplicación de escritorio con agenda, caja, ventas, stock y reportes.",
    contexto: "Sistema real para un cliente · Trabajo final de Analista de Sistemas · IPESMI",
    fecha: "Marzo – agosto 2025",
    rol: "Relevamiento, análisis, diseño y desarrollo",
    stack: ["C#", ".NET 8", "Windows Forms", "SQL Server", "Entity Framework Core", "Dapper", "BCrypt", "UML"],
    portada: {
      tipo: "captura",
      src: "/capturas/amelia-caja.webp",
      alt: "Control de caja de AMELIA con la sesión abierta, los totales y los movimientos del día",
      ancho: 1600,
      alto: 900,
    },
    cifras: [
      { valor: "4", texto: "entrevistas de relevamiento" },
      { valor: "12", texto: "requerimientos funcionales" },
      { valor: "79", texto: "páginas de análisis y diseño" },
    ],
    problema:
      "El centro de estética trabajaba con agendas en papel y control manual del dinero: turnos superpuestos entre profesionales, cierres de caja sin respaldo y deudas de clientes difíciles de seguir.",
    proceso: [
      {
        titulo: "Relevamiento",
        texto:
          "Cuatro entrevistas con el negocio: operativa diaria y turnos, servicios e insumos, caja, y escalabilidad y seguridad.",
      },
      {
        titulo: "Factibilidad",
        texto: "Estudio de factibilidad económica, técnica y operativa antes de elegir la tecnología.",
      },
      {
        titulo: "Requerimientos",
        texto: "Doce requerimientos funcionales, actores del sistema y matriz de casos de uso por rol.",
      },
      {
        titulo: "Diseño",
        texto: "Flujos detallados, diagramas de casos de uso, de secuencia, entidad-relación y de clases de dominio.",
      },
      {
        titulo: "Desarrollo",
        texto: "Aplicación de escritorio en C# con .NET 8, organizada en cuatro capas.",
      },
    ],
    solucion: [
      "Agenda que cruza horarios y profesionales, y valida la disponibilidad para evitar superposiciones.",
      "Caja por sesiones: exige apertura y cierre, y calcula sola los sobrantes y faltantes.",
      "Ventas que combinan productos y servicios, con pagos parciales y saldo deudor por cliente.",
      "Stock que se descuenta al vender, con productos, servicios, marcas y categorías.",
      "Usuarios con roles, permisos y contraseñas encriptadas.",
      "Reportes para analizar el rendimiento del negocio.",
    ],
    decisiones: [
      {
        titulo: "Cuatro capas en proyectos separados",
        texto: "Entidades, datos, negocio y presentación. Los formularios no conocen la base de datos.",
      },
      {
        titulo: "Repositorios detrás de interfaces",
        texto:
          "Cada repositorio implementa un contrato (IClienteRepository, IProductoRepository…): la capa de negocio depende de interfaces, no de implementaciones.",
      },
      {
        titulo: "Del requisito al módulo",
        texto: "Cada módulo del sistema responde a un requerimiento relevado y a su caso de uso documentado.",
      },
    ],
    aprendizajes: [
      "Las entrevistas cambian el sistema: la caja por sesiones y el saldo deudor surgieron de escuchar cómo se trabaja de verdad.",
      "Un buen diagrama de secuencia ahorra horas de código que después habría que rehacer.",
    ],
    capturas: [
      {
        src: "/capturas/amelia-agenda.webp",
        alt: "Agenda del día de AMELIA con una columna por profesional y el detalle de un turno confirmado",
        ancho: 1600,
        alto: 900,
        texto: "Agenda: una columna por profesional; cada turno muestra estado, horario, profesional y precio.",
      },
      {
        src: "/capturas/amelia-venta.webp",
        alt: "Punto de venta de AMELIA con un producto y un servicio en el carrito, el resumen y las formas de pago",
        ancho: 1600,
        alto: 900,
        texto: "Punto de venta: productos y servicios en el mismo carrito, con opción de registrar un abono.",
      },

      {
        src: "/capturas/amelia-servicios.webp",
        alt: "Catálogo de servicios de AMELIA con categoría, duración, precio y si requiere consentimiento",
        ancho: 1600,
        alto: 900,
        texto: "Servicios: cada uno define su duración, que usa la agenda, y si pide consentimiento firmado.",
      },
      {
        src: "/capturas/amelia-clientes.webp",
        alt: "Listado de clientes de AMELIA con datos de demostración, visitas, última visita y saldo faltante",
        ancho: 1600,
        alto: 900,
        texto: "Clientes con filtros por deuda y por alergias (datos de demostración).",
      },
      {
        src: "/capturas/amelia-reportes.webp",
        alt: "Informe de stock actual de AMELIA con el estado OK o BAJO según el mínimo de cada producto",
        ancho: 1600,
        alto: 900,
        texto: "Reportes: el stock marca en naranja lo que quedó por debajo del mínimo, y se exporta a Excel.",
      },
    ],
    nota: "El código es propietario: está publicado para revisión técnica, no para reutilizarlo.",
    enlaces: [{ texto: "Ver el código", url: "https://github.com/sofiadevelop2/EsteticaApp" }],
  },
  {
    slug: "app-comentarios",
    tono: "manteca",
    titulo: "App de Comentarios",
    bajada: "De vibe coding a desarrollo guiado por especificaciones",
    resumen:
      "Caso de estudio de doce semanas sobre cómo trabajar con agentes de IA sin perder el control: especificación, reglas, verificación y controles automáticos.",
    contexto: "Trayecto Arquitectos de Orquestación e Ingeniería IA · Silicon Misiones",
    fecha: "Septiembre – diciembre 2026",
    rol: "Especificación, supervisión del agente, auditoría y pipeline de calidad",
    stack: ["PHP", "MySQL", "JavaScript", "OpenCode", "MCP", "Engram", "GitHub Actions", "Semgrep", "Gitleaks"],
    portada: {
      tipo: "esquema",
      titulo: "La especificación manda",
      capas: ["requirements.md", "design.md", "AGENTS.md", "skills", ".github/workflows/ci.yml"],
      nota: "Lo importante se impone con mecanismos",
    },
    cifras: [
      { valor: "6/6", texto: "vulnerabilidades detectadas en la auditoría" },
      { valor: "6", texto: "diferencias encontradas entre la especificación y la base" },
      { valor: "11", texto: "semanas de recorrido documentado" },
    ],
    problema:
      "En la primera semana le pedí a una IA «agregá un botón de like» sin ninguna especificación. Rompió la base, borró el botón de eliminar que ya funcionaba y guardó los likes en el navegador. El código compilaba; el sistema no hacía lo que yo quería.",
    proceso: [
      { titulo: "Semana 1 · El sprint fallido", texto: "Documenté los cinco problemas de un pedido sin especificación." },
      { titulo: "Semana 3 · Requisitos", texto: "requirements.md con criterios verificables escritos en EARS." },
      { titulo: "Semana 4 · Diseño", texto: "design.md con cada decisión, sus alternativas y sus consecuencias." },
      {
        titulo: "Semana 5 · Reglas para el agente",
        texto: "AGENTS.md: cuando le pedí likes, el agente se negó citando la regla de alcance.",
      },
      {
        titulo: "Semana 6 · El bucle del agente",
        texto:
          "Tres iteraciones con criterio y límite de corte. El error final lo encontré probando en el navegador, no en el resumen del agente.",
      },
      {
        titulo: "Semana 7 · Datos reales por MCP",
        texto: "Conexión de solo lectura a MySQL, con dos capas de permisos. Frené al agente cuando intentó entrar como root.",
      },
      { titulo: "Semana 8 · Skills", texto: "Separé las reglas de validación en un skill con alcance propio." },
      { titulo: "Semana 9 · Orquestación", texto: "Dos agentes en paralelo con un contrato JSON fijado antes de empezar." },
      {
        titulo: "Semana 10 · Memoria y supervisión",
        texto: "Memoria persistente con Engram por MCP y una matriz de autonomía con controles técnicos.",
      },
      {
        titulo: "Semana 11 · Pipeline de calidad",
        texto:
          "GitHub Actions con pruebas, cobertura de la especificación, Semgrep, auditoría de dependencias y escaneo de secretos.",
      },
    ],
    solucion: [
      "requirements.md con criterios en EARS y design.md con las decisiones registradas como ADR.",
      "anclas.md: tabla única de identificadores, mensajes exactos y contrato de la API.",
      "AGENTS.md en la raíz y en api/, con reglas que se cargan según la carpeta en la que trabaja el agente.",
      "Un skill de validación con su alcance y sus casos de borde.",
      "Conexión a MySQL por MCP con un usuario que solo puede leer.",
      "Un workflow de GitHub Actions con pruebas, cobertura de la especificación y controles de seguridad.",
    ],
    decisiones: [
      {
        titulo: "Dos capas de permisos para la base",
        texto:
          "El usuario de MySQL solo tiene SELECT y el servidor MCP tiene las escrituras desactivadas. Si una capa falla, la otra frena.",
      },
      {
        titulo: "Un límite de iteraciones fijado antes",
        texto: "Tres vueltas como máximo y un criterio de corte declarado de antemano, para no iterar a ciegas.",
      },
      {
        titulo: "Contrato antes de paralelizar",
        texto:
          "Antes de repartir el trabajo entre dos agentes fijé el formato del JSON, los códigos HTTP y los mensajes exactos.",
      },
      {
        titulo: "La especificación gana",
        texto:
          "Si una memoria del agente contradice la especificación, manda la especificación y la memoria se corrige.",
      },
    ],
    hallazgo: {
      titulo: "El bug que no se veía en la pantalla",
      texto:
        "El backend validaba la longitud con strlen, que cuenta bytes, mientras la especificación cuenta caracteres: un comentario de 400 caracteres con tildes se rechazaba siendo válido. Además, MySQL estaba sin modo estricto, así que un texto demasiado largo se guardaba cortado sin avisar. Lo encontré comparando el código con el esquema real consultado por MCP, y la defensa es una prueba automática en el pipeline.",
    },
    citas: [
      "El error no fue confiar en el agente, fue confiar en el formato.",
      "Recordar no es verificar.",
      "Pasé de describir controles a tener controles que me frenan.",
    ],
    aprendizajes: [
      "Sin especificación, «terminado» pasa a significar simplemente «compila».",
      "Una regla en AGENTS.md es una instrucción; un control es algo que falla solo.",
    ],
    nota: "El repositorio contiene la especificación, las reglas del agente y el pipeline de calidad.",
    enlaces: [{ texto: "Ver la especificación", url: "https://github.com/sofiadevelop2/app-comentarios" }],
  },
];

// Proyectos de práctica de los cursos, en tarjetas más chicas.
const REPO_ENTREGAS = "https://github.com/sofiadevelop2/entrega-tareas-silicon-misiones";

export const practicas = [
  {
    titulo: "Generador de contraseñas",
    texto: "Componentes para la longitud, las opciones, el medidor de fuerza y el historial.",
    stack: ["React", "Vite"],
    codigo: `${REPO_ENTREGAS}/tree/password-generator`,
    demo: "https://contrasenas-sofia-de-leon.vercel.app",
  },
  {
    titulo: "Juego de memoria",
    texto: "Tablero mezclado con Fisher-Yates, contador de movimientos, cronómetro y varios tamaños de grilla.",
    stack: ["Next.js", "React"],
    codigo: `${REPO_ENTREGAS}/tree/memory-game`,
    demo: "https://memoria-sofia-de-leon.vercel.app",
  },
  {
    titulo: "API de la Biblioteca",
    texto: "CRUD de libros con filtros, paginación, búsqueda, préstamos y persistencia en JSON.",
    stack: ["Python", "FastAPI"],
    codigo: "https://github.com/sofiadevelop2/api-biblioteca",
  },
  {
    titulo: "Contador de caracteres",
    texto: "Conteo en vivo del texto que se escribe, actualizando el DOM con cada tecla.",
    stack: ["JavaScript", "DOM"],
    codigo: `${REPO_ENTREGAS}/tree/character-counter`,
    demo: "https://contador-sofia-de-leon.vercel.app",
  },
  {
    titulo: "Lista de tareas",
    texto: "Agregar, marcar como hechas y contar tareas creando y modificando elementos del DOM.",
    stack: ["JavaScript", "DOM"],
    codigo: `${REPO_ENTREGAS}/tree/todolist`,
    demo: "https://tareas-sofia-de-leon.vercel.app",
  },
  {
    titulo: "Tarjeta con código QR",
    texto: "Desafío de Frontend Mentor maquetado a partir del diseño y su guía de estilos.",
    stack: ["HTML", "CSS"],
    codigo: `${REPO_ENTREGAS}/tree/qr-code`,
    demo: "https://qr-sofia-de-leon.vercel.app",
  },
];

export { REPO_ENTREGAS };
