import {Evenement} from "../modeles/evenement";
export const evenements: Evenement[]=[
    {
        id:1,
        titre:"Introduction à l'intelligence artificielle",
        description:"un atelier pratique pour découvrir les bases de l'intelligence artificielle et ses applications avec Python.",
        categorie:'atelier',
        club: 'IEEE Student Branch',
        date:new Date('2027-01-15T09:00:00'),
        lieu:'Grand Amphi - Iset Radés',
        capacite:30,
        placesReservees:18,
        gratuit:true
    },
    {
        id:2,
        titre:"Conférence sur la cybersécurité",
        description: 'Une conférence pour comprendre les menaces informatiques actuelles et les bonnes pratiques de sécurité.',
        categorie:'conference',
        club: 'Securinets',
        date:new Date('2027-01-20T10:00:00'),
        lieu:'Salle de lecture - Iset Radés',
        capacite:50,
        placesReservees:50,
        gratuit:true
    },
    {
        id:3,
        titre: 'Hackathon Innovation 2027',
        description: 'Un challenge de programmation en équipe pour développer des solutions innovantes à des problèmes réels.',
        categorie: 'competition',
        club: 'IEEE Student Branch',
        date:new Date('2027-02-05T08:30:00'),
        lieu:'Laboratoire Informatique',
        capacite:40,
        placesReservees:39,
        gratuit:false
    },
    {
        id:4,
        titre:"Sortie découverte à Sidi Bou Saïd",
        description:"Une journée de découverte et de partage pour les étudiants dans un cadre culturel.",
        categorie:'sortie',
        club: 'AIESEC',
        date:new Date('2027-02-12T08:00:00'),
        lieu:'Sidi Bou Saïd, Tunis',
        capacite:60,
        placesReservees:18,
        gratuit:false
    },
    {
        id:5,
        titre:"Développement web avec Angular",
        description:'Un atelier pour apprendre à construire des applications web modernes avec Angular et TypeScript.',
        categorie:'atelier',
        club: 'GDG onCampus',
        date:new Date('2027-02-18T13:00:00'),
        lieu:'Salle I9 - Iset Radés',
        capacite:20,
        placesReservees:8,
        gratuit:true
    },
    {
        id:6,
        titre:"Entrepreneuriat et startups",
        description:"Des intervenants partageront leurs expériences dans la création et le développement de startups.",
        categorie:'conference',
        club: 'Enactus',
        date:new Date('2026-11-20T14:00:00'),
        lieu:'Salle des conférences',
        capacite:60,
        placesReservees:35,
        gratuit:true
    },
    {
        id:7,
        titre:"Compétition de programmation",
        description:"une compétition ouverte aux étudiants pour tester leurs compétences en algorithmique et résolution de problèmes.",
        categorie:'competition',
        club: 'Club Informatique',
        date:new Date('2027-03-01T09:00:00'),
        lieu:'Laboratoire 2',
        capacite:35,
        placesReservees:12,
        gratuit:false
    },
    {
        id:8,
        titre:"Journée de sensibilisation écologique",
        description:"Une journée dédiée à la protection de l’environnement avec des activités et des échanges entre étudiants.",
        categorie:'sortie',
        club: 'club Environnement',
        date:new Date('2027-03-10T09:30:00'),
        lieu:'Parc du belvédère - Tunis',
        capacite:45,
        placesReservees:20,
        gratuit:true
    }
];