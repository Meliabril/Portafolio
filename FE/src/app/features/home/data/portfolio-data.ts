import {
  Profile,
  PersonalInfoItem,
  Language,
  TechCategory,
  SkillSet,
  Project,
  EducationItem,
} from '../models/portfolio.models';

export const profile: Profile = {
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
};

export const personalInfo: PersonalInfoItem[] = [
  { label: 'Nombre', value: 'Melina Lucía Abril' },
  { label: 'Rol', value: 'Desarrolladora Full Stack' },
  { label: 'Ubicación', value: 'Córdoba, Argentina' },
  { label: 'Formación', value: 'TUP · UTN-FRC' },
];

export const languages: Language[] = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Intermedio (técnico)' },
];

export const techStack: TechCategory[] = [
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
];

export const interests: string[] = [
  'Desarrollo Web',
  'UX/UI',
  'Videojuegos',
  'Inteligencia Artificial',
  'Automatización',
];

export const skills: SkillSet = {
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
};

export const projects: Project[] = [
  {
    name: 'Pokémon TCG Online',
    period: '2026',
    image: '',
    description:
      'Aplicación multijugador inspirada en el Pokémon Trading Card Game, con partidas en tiempo real.',
    contributions: [
      'Autenticación y seguridad implementadas con JWT.',
      'Comunicación en tiempo real mediante WebSockets.',
      'Backend con Spring Boot y frontend en Angular.',
    ],
    tech: ['Angular', 'Spring Boot', 'WebSockets', 'JWT', 'PostgreSQL'],
    github: 'https://github.com',
    demo: 'https://example.com',
  }

];

export const education: EducationItem[] = [
  {
    title: 'Tecnicatura Universitaria en Programación',
    place: 'UTN — Facultad Regional Córdoba',
    period: 'En curso',
  }
];

export const achievements: string[] = [
  'Proyectos universitarios destacados en desarrollo Full Stack.',
  'Participación en hackatones de programación.',
  'Reconocimiento por trabajo en equipo y liderazgo técnico.',
];
