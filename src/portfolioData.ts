import type { Project, SkillCategory, TimelineItem } from './types'

export const profile = {
  firstName: 'Mouna',
  lastName: 'Boumeaza',
  monogram: 'MB',
  photoUrl: 'profil.png',
  title: 'Étudiante en Génie Informatique',
  introduction:
    'Étudiante en troisième année de Génie Informatique à l’École des Hautes Études d’Ingénierie et Management (EHEIM), je m’intéresse particulièrement au développement informatique et aux nouvelles technologies.',
  email: 'Boumeazamouna4@gmail.com',
  location: 'École des Hautes Études d’Ingénierie et Management (EHEIM)',
  availability: '3ème année - Génie Informatique',
  cvUrl: '',
  social: {
    github: '',
    linkedin: '',
  },
  about:
    'Étudiante en troisième année de Génie Informatique à l’École des Hautes Études d’Ingénierie et Management (EHEIM), je m’intéresse particulièrement au développement informatique et aux nouvelles technologies.\n\nCurieuse, motivée et déterminée à apprendre, je développe progressivement mes compétences en programmation, en conception et en développement web.\n\nMon objectif est de mettre en pratique mes connaissances à travers des projets concrets, de développer mon expérience professionnelle et de continuer à évoluer dans le domaine de l’informatique.',
  interests: [
    'Développement web',
    'Nouvelles technologies',
    'Développement informatique',
  ],
  values: ['Curiosité', 'Motivation', 'Apprentissage continu'],
  method: 'Apprendre par la pratique, analyser les problèmes et améliorer progressivement mes réalisations.',
  formEndpoint: '',
}

export const skills: SkillCategory[] = [
  {
    title: 'Programmation et algorithmique',
    items: [
      'C — programmation fondamentale',
      'C++ — programmation fondamentale',
      'Algorithmique — notions fondamentales',
    ],
  },
  {
    title: 'Développement web',
    items: ['HTML — notions de base', 'CSS — notions de base'],
  },
  {
    title: 'Outils informatiques',
    items: ['Visual Studio Code', 'Microsoft Word', 'Microsoft PowerPoint', 'Canva'],
  },
]

export const personalSkills = [
  'Esprit d’analyse',
  'Capacité d’apprentissage',
  'Travail en équipe',
  'Organisation',
  'Motivation et autonomie',
  'Résolution de problèmes',
]

export const projects: Project[] = [
  {
    id: 'mise-en-relation-stages',
    title: 'Application de mise en relation entre candidats et offres de stage',
    category: 'Projet académique',
    status: 'Prototype',
    summary:
      'Réflexion académique sur une application rapprochant les candidats des offres de stage selon leurs compétences.',
    description:
      'Réflexion sur une application permettant de rapprocher les candidats des offres de stage en tenant compte des compétences et des exigences des recruteurs.',
    features: [
      'Analyse des compétences des candidats',
      'Comparaison des profils avec les exigences des offres de stage',
      'Proposition de recommandations adaptées aux compétences de chaque candidat',
    ],
    technologies: ['Algorithmique', 'Analyse des besoins'],
    role: 'Concept et réflexion académiques',
    problem:
      'Faciliter la mise en relation entre les compétences des candidats et les exigences des offres de stage.',
    choices: 'Identifier les critères de comparaison et structurer les recommandations envisagées.',
    difficulties: 'Définir des critères pertinents pour comparer des profils et des offres.',
    solution:
      'Projet présenté comme une réflexion conceptuelle ; les fonctionnalités restent à développer.',
    imageClass: 'project-visual-one',
    demoUrl: '',
    sourceUrl: '',
    screenshots: [],
  },
  {
    id: 'developpement-web-statique',
    title: 'Développement web statique',
    category: 'Projet académique',
    status: 'Terminé',
    summary: 'Création de pages web statiques en HTML et CSS.',
    description:
      'Création de pages web en HTML et CSS, avec organisation du contenu et conception d’interfaces simples.',
    features: [
      'Structuration des contenus avec HTML',
      'Mise en forme avec CSS',
      'Organisation de interfaces simples',
    ],
    technologies: ['HTML', 'CSS', 'Visual Studio Code'],
    role: 'Conception et réalisation académiques',
    problem: 'Appliquer les bases du développement front-end dans des pages web simples.',
    choices: 'Utiliser HTML pour la structure et CSS pour la présentation.',
    difficulties: 'Organiser clairement le contenu et les styles des pages.',
    solution: 'Création de pages statiques structurées et mises en forme.',
    imageClass: 'project-visual-one',
    demoUrl: '',
    sourceUrl: '',
    screenshots: [],
  },
  {
    id: 'programmation-cpp',
    title: 'Programmation en C++',
    category: 'Projet académique',
    status: 'Terminé',
    summary: 'Réalisation de programmes C++ utilisant tableaux, boucles et algorithmes.',
    description:
      'Réalisation de programmes utilisant les tableaux et les structures conditionnelles, les boucles, ainsi que des algorithmes de recherche et de tri.',
    features: [
      'Manipulation des tableaux',
      'Utilisation des structures conditionnelles et des boucles',
      'Implémentation d’algorithmes de recherche et de tri',
    ],
    technologies: ['C++', 'Algorithmique'],
    role: 'Travaux pratiques de programmation',
    problem: 'Mettre en pratique les bases de la programmation et du raisonnement algorithmique.',
    choices: 'Utiliser des structures fondamentales du langage C++.',
    difficulties: 'Construire une logique correcte et maîtriser les conditions et les boucles.',
    solution: 'Développement de programmes progressifs avec des opérations simples sur les données.',
    imageClass: 'project-visual-one',
    demoUrl: '',
    sourceUrl: '',
    screenshots: [],
  },
]

export const experience: TimelineItem[] = [
  {
    title: 'Travaux pratiques en programmation',
    organization: 'Activité académique',
    period: 'Travaux pratiques',
    description:
      'Réalisation d’exercices pratiques en C et C++. Manipulation des tableaux, des boucles, des conditions et des algorithmes. Développement de la logique informatique et de la résolution de problèmes.',
  },
  {
    title: 'Initiation au développement web',
    organization: 'Activité académique',
    period: 'Travaux pratiques',
    description:
      'Création de pages web avec HTML et CSS. Structuration et mise en forme de contenus web. Utilisation de Visual Studio Code pour le développement.',
  },
]

export const education: TimelineItem[] = [
  {
    title: 'Génie Informatique',
    organization: 'École des Hautes Études d’Ingénierie et Management (EHEIM)',
    period: '3ème année',
    description:
      'Formation axée sur l’informatique, la programmation, les systèmes d’information et le développement logiciel.',
  },
]

export const certifications: Array<{
  title: string
  organization: string
  date: string
  description: string
  verificationUrl?: string
}> = []

export const services: Array<{ title: string; description: string }> = []
