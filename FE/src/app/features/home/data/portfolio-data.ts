import { PortfolioData } from '../models/portfolio.models';

export const portfolioData: Record<'es' | 'en', PortfolioData> = {
  es: {
    profile: {
      name: 'Melina Lucía Abril',
      title: 'Desarrolladora Full Stack',
      subtitle: 'Tecnicatura Universitaria en Programación · UTN-FRC',
      location: 'Córdoba, Argentina',
      email: 'meliabril2005@gmail.com',
      github: 'github.com/Meliabril',
      linkedin: 'linkedin.com/in/melina-abril',
      availability: 'Disponible para pasantías, primer empleo y freelance',
      about:
        'Soy estudiante de la Tecnicatura Universitaria en Programación en la UTN-FRC y desarrolladora Full Stack. Me apasiona crear aplicaciones web funcionales, con interfaces intuitivas y código limpio. Disfruto aprender nuevas tecnologías y afrontar desafíos que me permitan seguir creciendo profesionalmente.',
      quote:
        'Disfruto transformar ideas en aplicaciones funcionales, priorizando un código mantenible y una buena experiencia de usuario.',
    },
    personalInfo: [
      { label: 'Nombre', value: 'Melina Lucía Abril' },
      { label: 'Rol', value: 'Desarrolladora Full Stack' },
      { label: 'Ubicación', value: 'Córdoba, Argentina' },
      { label: 'Formación', value: 'TUP · UTN-FRC' },
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Intermedio (técnico)' },
    ],
    techStack: [
      {
        category: 'Frontend',
        items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Angular', 'Tailwind CSS'],
      },
      {
        category: 'Backend',
        items: ['Java', 'Spring Boot', 'REST API', 'JWT'],
      },
      {
        category: 'Bases de datos',
        items: ['PostgreSQL', 'H2', 'MySQL'],
      },
      {
        category: 'Herramientas',
        items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code'],
      },
    ],
    interests: [
      'Desarrollo Web',
      'UX/UI',
      'Videojuegos',
      'Inteligencia Artificial',
      'Automatización',
    ],
    skills: {
      tecnicas: [
        'Desarrollo Full Stack',
        'Diseño de APIs REST',
        'Modelado de bases de datos',
        'Programación orientada a objetos',
        'Git Flow',
      ],
      blandas: [
        'Organización',
        'Resolución de problemas',
        'Trabajo en equipo',
        'Aprendizaje continuo',
        'Responsabilidad',
        'Comunicación',
      ],
    },
    projects: [
      {
        name: 'Pokémon TCG Online',
        period: '2026',
        image: 'assets/icon-Pokemon.png',
        description:
          'Aplicación multijugador inspirada en el Pokémon Trading Card Game, con partidas en tiempo real.',
        contributions: [
          'Autenticación y seguridad implementadas con JWT.',
          'Comunicación en tiempo real mediante WebSockets.',
          'Backend con Spring Boot y frontend en Angular.',
        ],
        tech: ['Angular', 'Spring Boot', 'WebSockets', 'JWT', 'PostgreSQL'],
        github: 'https://github.com/Meliabril/Pokemon-TCG-Online',
        demo: 'https://pokemon-tcg-online-ten.vercel.app',
      },
      {
        name: 'Laboratorio Castillo Chidiak',
        period: '2025',
        image: 'assets/icon-laboratorio.jpg',
        description:
            'Participación activa en el desarrollo de un sistema de software para un laboratorio real, combinando aportes en el desarrollo estructurado de datos, control de calidad y coordinación bajo metodología Scrum.',
    contributions: [
      'Modelado y estructuración de archivos JSON para la inyección y renderizado dinámico de componentes genéricos en la interfaz del sistema (manual de usuario interactivo).',
'Detección, análisis y reporte de fallas (fixes) del sistema al equipo de desarrollo, asegurando la estabilidad del software previo a las entregas al cliente.',
'Creación de diagramas técnicos y de flujo para estructurar los procesos del sistema y facilitar el alineamiento del equipo.',
'Delegación y coordinación de las tareas de documentación, participando activamente en la planificación, seguimiento de sprints y revisiones semanales con el cliente.',
],
tech: ['Angular', 'Spring Boot', 'Scrum', 'Microservicios', 'API REST', 'Docker Compose', 'NGINX', 'Tailwind', 'PrimeNG', 'JSON'],
        github: '',
        demo: '',
},
    ],
    education: [
      {
        title: 'Tecnicatura Universitaria en Programación',
        place: 'UTN — Facultad Regional Córdoba',
        period: '2024 - Actualidad (En curso)',
      },
    ],
    achievements: [
      'Proyectos universitarios destacados en desarrollo Full Stack.',
      'Reconocimiento por trabajo en equipo y liderazgo técnico.',
    ],
  },
  en: {
    profile: {
      name: 'Melina Lucía Abril',
      title: 'Junior Full Stack Developer',
      subtitle: 'Tecnicatura Universitaria en Programación · UTN-FRC',
      location: 'Córdoba, Argentina',
      email: 'meliabril2005@gmail.com',
      github: 'github.com/Meliabril',
      linkedin: 'linkedin.com/in/melina-abril',
      availability: 'Available for internships, first job and freelance',
      about:
        'Junior Full Stack Developer with experience in designing and building robust web applications using Java, Spring Boot, and Angular. Focused on writing clean code, applying design patterns, and optimizing database performance. Solid ability to collaborate in agile environments under Scrum methodology, problem-solving oriented, and committed to continuous learning of new technologies.',
      quote:
        'I enjoy transforming ideas into functional applications, prioritizing maintainable code and a good user experience.',
    },
    personalInfo: [
      { label: 'Name', value: 'Melina Lucía Abril' },
      { label: 'Role', value: 'Junior Full Stack Developer' },
      { label: 'Location', value: 'Córdoba, Argentina' },
      { label: 'Education', value: 'TUP · UTN-FRC' },
    ],
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Technical (Intermediate)' },
    ],
    techStack: [
      {
        category: 'Frontend',
        items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Angular', 'Tailwind CSS'],
      },
      {
        category: 'Backend',
        items: ['Java', 'Spring Boot', 'REST API', 'JWT'],
      },
      {
        category: 'Databases',
        items: ['PostgreSQL', 'H2', 'MySQL'],
      },
      {
        category: 'Tools',
        items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code'],
      },
    ],
    interests: [
      'Web Development',
      'UX/UI',
      'Video Games',
      'Artificial Intelligence',
      'Automation',
    ],
    skills: {
      tecnicas: [
        'Full Stack Development',
        'REST API Design',
        'Database Modeling',
        'Object-Oriented Programming',
        'Git Flow',
      ],
      blandas: [
        'Organization',
        'Problem Solving',
        'Teamwork',
        'Continuous Learning',
        'Responsibility',
        'Communication',
      ],
    },
    projects: [
      {
        name: 'Pokémon TCG Online',
        period: '2026',
        image: 'assets/icon-Pokemon.png',
        description:
            'Multiplayer web game based on the Pokémon TCG card game, developed as a Full Stack application.',
        contributions: [
          'Authentication and security implemented with JWT.',
          'Real-time communication using WebSockets.',
          'Backend with Spring Boot and frontend in Angular.',
        ],
        tech: ['Angular', 'Spring Boot', 'WebSockets', 'JWT', 'PostgreSQL'],
        github: 'https://github.com/Meliabril/Pokemon-TCG-Online',
        demo: 'https://pokemon-tcg-online-ten.vercel.app',
      },
      {
        name: 'Laboratorio Castillo Chidiak',
        period: '2025',
        image: 'assets/icon-laboratorio.jpg',
        description:
            'Active participation in the development of a software system for a real laboratory, combining contributions in structured data development, quality assurance, and coordination under Scrum methodology.',
        contributions: [
          "Modeled and structured JSON files to dynamically inject and render generic components in the system's interface (interactive user manual).",
          'Detected, analyzed, and reported system bugs to the development team.',
          'Created technical and flow diagrams to structure processes.',
          'Managed documentation tasks while participating in Scrum ceremonies.',
        ],
        tech: [
          'Angular',
          'Spring Boot',
          'Scrum',
          'Microservices',
          'REST API',
          'Docker Compose',
          'NGINX',
          'Tailwind',
          'PrimeNG',
          'JSON',
        ],
        github: '',
        demo: '',
      }

    ],
    education: [
      {
        title: 'Tecnicatura Universitaria en Programación',
        place: 'UTN — Facultad Regional Córdoba',
        period: '2024 - Present (In progress)',
      },
    ],
    achievements: [
      'Outstanding university projects in Full Stack development.',
      'Recognition for teamwork and technical leadership.',
    ],
  },
};
