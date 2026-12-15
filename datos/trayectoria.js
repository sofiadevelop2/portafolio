// Habilidades, formación y forma de trabajo con IA.

export const habilidades = [
  { grupo: "Lenguajes", items: ["Python", "Java", "C#", "JavaScript", "PHP", "C", "SQL"] },
  {
    grupo: "Backend",
    items: ["FastAPI", "API REST", "SQLAlchemy", "Alembic", "Pydantic", "JPA / Hibernate", "Entity Framework Core", "JWT", "bcrypt"],
  },
  {
    grupo: "Frontend",
    items: ["HTML semántico", "CSS (Flexbox, Grid)", "Responsive", "React", "Next.js", "React Router", "React Hook Form + Zod"],
  },
  { grupo: "Escritorio", items: ["Java Swing", "Windows Forms"] },
  {
    grupo: "Bases de datos",
    items: ["PostgreSQL", "MySQL", "SQL Server", "Modelo entidad-relación", "Migraciones", "Transacciones y concurrencia"],
  },
  {
    grupo: "Calidad y herramientas",
    items: ["Git y GitHub", "GitHub Actions", "Docker Compose", "pytest", "JUnit", "ruff", "Vercel"],
  },
  {
    grupo: "Análisis y diseño",
    items: ["Relevamiento con entrevistas", "Estudio de factibilidad", "Requerimientos", "Casos de uso", "UML: secuencia y clases", "Requisitos en EARS"],
  },
  {
    grupo: "IA aplicada al desarrollo",
    items: ["Desarrollo guiado por especificaciones", "AGENTS.md y skills", "MCP", "Orquestación de agentes", "Auditoría de código generado"],
  },
];

export const formacion = [
  {
    institucion: "IPESMI · Instituto Privado de Estudios Superiores de Misiones",
    titulo: "Técnica Superior en Analista de Sistemas",
    estado: "Título obtenido",
    texto:
      "Programación en C, Java y C#, bases de datos, análisis y diseño de sistemas, redes, arquitectura de computadoras, sistemas operativos, investigación operativa y práctica profesional.",
  },
  {
    institucion: "Silicon Misiones",
    titulo: "Arquitectos de Orquestación e Ingeniería IA",
    texto:
      "Desarrollo guiado por especificaciones, agentes, MCP, memoria, supervisión humana y pipelines de calidad.",
  },
  {
    institucion: "Silicon Misiones",
    titulo: "Bootcamp Python Backend",
    texto: "FastAPI, PostgreSQL, SQLAlchemy, Alembic, autenticación con JWT, Docker y buenas prácticas de logging.",
  },
  {
    institucion: "Silicon Misiones",
    titulo: "Desarrollo Web Frontend",
    texto: "Tres meses, treinta clases: HTML, CSS, JavaScript, React y Next.js, de la maqueta al despliegue en Vercel.",
  },
  {
    institucion: "Silicon Misiones",
    titulo: "Introducción a la Programación",
    texto: "Algoritmos, pseudocódigo y diagramas de flujo con PSeInt. 32 horas.",
  },
];

export const metodoIA = [
  {
    titulo: "Especifico antes de pedir",
    texto: "Requisitos verificables y criterios de aceptación con los mensajes exactos que va a ver la persona usuaria.",
  },
  {
    titulo: "Registro cada decisión",
    texto: "Qué se eligió, qué se descartó y por qué, para que no se pierda al cerrar la sesión.",
  },
  {
    titulo: "Le pongo reglas al agente",
    texto: "AGENTS.md y skills definen qué puede tocar, qué no y cuándo tiene que preguntar.",
  },
  {
    titulo: "Reviso el plan y verifico el resultado",
    texto: "Contra el criterio de aceptación, no contra el resumen del agente.",
  },
  {
    titulo: "Lo importante lo controla una máquina",
    texto: "Pruebas, análisis de seguridad y escaneo de secretos en cada push.",
  },
];
