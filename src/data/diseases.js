export const diseases = [
  {
    id: 1,
    name: "Grippe",
    category: "Infectieuse",
    shortDescription: "Infection virale saisonnière commune",
    symptoms: [
      "Fièvre élevée",
      "Maux de tête",
      "Courbatures",
      "Fatigue intense",
      "Toux sèche",
      "Frissons"
    ],
    treatments: [
      "Repos au lit",
      "Hydratation importante",
      "Paracétamol pour la fièvre",
      "Antiviral si prescrit",
      "Isolement pendant 5-7 jours"
    ],
    prevention: [
      "Vaccination annuelle",
      "Lavage fréquent des mains",
      "Éviter les foules en période épidémique",
      "Port du masque si malade"
    ],
    duration: "5-10 jours",
    severity: "Modérée"
  },
  {
    id: 2,
    name: "Hypertension",
    category: "Cardiovasculaire",
    shortDescription: "Pression artérielle élevée chronique",
    symptoms: [
      "Maux de tête",
      "Vertiges",
      "Essoufflement",
      "Saignements de nez",
      "Vision trouble",
      "Bourdonnements d'oreilles"
    ],
    treatments: [
      "Médicaments antihypertenseurs",
      "Régime pauvre en sel",
      "Exercice physique régulier",
      "Gestion du stress",
      "Arrêt du tabac"
    ],
    prevention: [
      "Alimentation équilibrée",
      "Activité physique régulière",
      "Limitation de l'alcool",
      "Gestion du poids",
      "Contrôle médical régulier"
    ],
    duration: "Chronique",
    severity: "Variable"
  },
  {
    id: 3,
    name: "Diabète Type 2",
    category: "Métabolique",
    shortDescription: "Trouble du métabolisme du glucose",
    symptoms: [
      "Soif excessive",
      "Urination fréquente",
      "Fatigue chronique",
      "Vision floue",
      "Cicatrisation lente",
      "Infections fréquentes"
    ],
    treatments: [
      "Régime alimentaire adapté",
      "Exercice physique",
      "Médicaments antidiabétiques",
      "Surveillance glycémique",
      "Insuline si nécessaire"
    ],
    prevention: [
      "Maintien d'un poids santé",
      "Alimentation équilibrée",
      "Activité physique régulière",
      "Dépistage précoce",
      "Éviter le stress chronique"
    ],
    duration: "Chronique",
    severity: "Modérée à sévère"
  },
  {
    id: 4,
    name: "Migraine",
    category: "Neurologique",
    shortDescription: "Maux de tête intenses et récurrents",
    symptoms: [
      "Douleur pulsatile unilatérale",
      "Nausées et vomissements",
      "Sensibilité à la lumière",
      "Sensibilité au bruit",
      "Aura visuelle",
      "Fatigue après la crise"
    ],
    treatments: [
      "Antalgiques spécifiques",
      "Repos dans l'obscurité",
      "Application de froid",
      "Triptans si prescrits",
      "Évitement des déclencheurs"
    ],
    prevention: [
      "Identification des déclencheurs",
      "Régularité du sommeil",
      "Gestion du stress",
      "Hydratation suffisante",
      "Traitement préventif si besoin"
    ],
    duration: "4-72 heures par crise",
    severity: "Modérée à sévère"
  },
  {
    id: 5,
    name: "Asthme",
    category: "Respiratoire",
    shortDescription: "Inflammation chronique des voies respiratoires",
    symptoms: [
      "Essoufflement",
      "Respiration sifflante",
      "Toux persistante",
      "Oppression thoracique",
      "Difficultés nocturnes",
      "Fatigue à l'effort"
    ],
    treatments: [
      "Bronchodilatateurs",
      "Corticostéroïdes inhalés",
      "Évitement des allergènes",
      "Plan d'action personnalisé",
      "Inhalateur de secours"
    ],
    prevention: [
      "Éviter les déclencheurs",
      "Contrôle de l'environnement",
      "Vaccination antigrippale",
      "Exercice physique adapté",
      "Suivi médical régulier"
    ],
    duration: "Chronique",
    severity: "Variable"
  }
];

export const categories = [
  "Toutes",
  "Infectieuse",
  "Cardiovasculaire",
  "Métabolique",
  "Neurologique",
  "Respiratoire"
];
