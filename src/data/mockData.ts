import type { Service, Testimonial, BlogPost, Agent, Client, Mission, Invoice, Quote, KPI, Notification } from '../types';

export const services: Service[] = [
  {
    id: 'handling',
    title: 'Manutention',
    description: 'Services professionnels de manutention pour tous types de marchandises. Nos équipes qualifiées assurent une manipulation sécurisée et efficace.',
    icon: 'Package',
    features: ['Chargement/Déchargement', 'Stockage organisé', 'Manutention de matériel lourd', 'Inventaire et suivi', 'Personnel certifié'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
  },
  {
    id: 'disinfection',
    title: 'Désinfection',
    description: 'Services de désinfection complets pour entreprises et collectivités. Protocoles stricts respectant les normes en vigueur.',
    icon: 'SprayCan',
    features: ['Désinfection professionnelle', 'Protocoles certifiés', 'Produits écologiques', 'Intervention rapide', 'Certification biocide'],
    image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=800&q=80',
  },
  {
    id: 'cleaning',
    title: 'Nettoyage Professionnel',
    description: 'Solutions de nettoyage adaptées à vos locaux professionnels. Entretien régulier ou intervention ponctuelle.',
    icon: 'Sparkles',
    features: ['Nettoyage bureaux', 'Nettoyage industriel', 'Vitrerie', 'Entretien locaux', 'Nettoyage fin de chantier'],
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
  },
  {
    id: 'logistics',
    title: 'Logistique',
    description: 'Solutions logistiques complètes pour optimiser votre supply chain et la gestion de vos flux.',
    icon: 'Truck',
    features: ['Transport de marchandises', 'Gestion de stock', 'Préparation de commandes', 'Livraison express', 'Supply chain management'],
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
  },
  {
    id: 'other',
    title: 'Autres Services',
    description: 'Des services sur mesure pour répondre à vos besoins spécifiques en matière d\'intervention professionnelle.',
    icon: 'MoreHorizontal',
    features: ['Services sur mesure', 'Conseil et audit', 'Formation', 'Assistance technique', 'Solutions personnalisées'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    role: 'Directrice Logistique',
    company: 'Transports Dupont',
    content: 'Une équipe professionnelle et réactive. La gestion de nos opérations de manutention n\'a jamais été aussi fluide. Je recommande vivement leurs services.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
  },
  {
    id: '2',
    name: 'Pierre Dubois',
    role: 'PDG',
    company: 'Groupe Industriel Français',
    content: 'Le service de désinfection de nos locaux a été impeccable. Respect total des normes et communication excellente tout au long de l\'intervention.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
  },
  {
    id: '3',
    name: 'Marie Leroy',
    role: 'Responsable des Opérations',
    company: 'Clinique Santé Plus',
    content: 'Un partenaire de confiance pour nos besoins de nettoyage professionnel. La qualité du service est constante et le personnel est toujours courtois.',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
  },
  {
    id: '4',
    name: 'Thomas Bernard',
    role: 'Directeur Supply Chain',
    company: 'LogiCorp France',
    content: 'Solutions logistiques innovantes et équipe hautement qualifiée. Notre productivité a augmenté de 35% depuis que nous travaillons avec eux.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Les bonnes pratiques de manutention en entrepôt',
    excerpt: 'Découvrez les méthodes essentielles pour optimiser la sécurité et l\'efficacité de vos opérations de manutention.',
    content: 'La manutention en entrepôt est un pilier fondamental de la logistique moderne. Dans cet article, nous explorons les meilleures pratiques pour garantir à la fois la sécurité des opérateurs et l\'efficacité des opérations...',
    author: 'Jean Dupont',
    date: '2024-01-15',
    category: 'Manutention',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    readTime: '5 min',
  },
  {
    id: '2',
    title: 'Protocoles de désinfection : ce qu\'il faut savoir',
    excerpt: 'Guide complet sur les protocoles de désinfection professionnelle et leur importance pour la santé publique.',
    content: 'La désinfection professionnelle est devenue une priorité pour les entreprises. Cet article détaille les protocoles standard, les produits utilisés et les certifications nécessaires...',
    author: 'Dr. Anne Petit',
    date: '2024-01-10',
    category: 'Désinfection',
    image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=800&q=80',
    readTime: '7 min',
  },
  {
    id: '3',
    title: 'Optimiser la logistique de votre entreprise',
    excerpt: 'Stratégies éprouvées pour améliorer l\'efficacité de votre chaîne logistique et réduire les coûts opérationnels.',
    content: 'Une logistique bien huilée est essentielle à la compétitivité d\'une entreprise. Nous partageons nos conseils pour optimiser chaque maillon de votre supply chain...',
    author: 'Marc Moreau',
    date: '2024-01-05',
    category: 'Logistique',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
    readTime: '6 min',
  },
  {
    id: '4',
    title: 'L\'importance du nettoyage professionnel dans les espaces de travail',
    excerpt: 'Un environnement de travail propre améliore la productivité et le bien-être des employés.',
    content: 'Le nettoyage professionnel va bien au-delà de l\'esthétique. Il contribue directement à la santé des employés, à leur productivité et à l\'image de marque de l\'entreprise...',
    author: 'Sophie Legrand',
    date: '2024-01-02',
    category: 'Nettoyage',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
    readTime: '4 min',
  },
];

export const agents: Agent[] = [
  { id: 'A1', name: 'Lucas Moreau', role: 'Chef d\'équipe', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80', status: 'available', phone: '+33 6 12 34 56 78', email: 'lucas.moreau@interv.fr', specialties: ['Manutention', 'Logistique'], rating: 4.9, missionsCompleted: 234 },
  { id: 'A2', name: 'Camille Petit', role: 'Technicien de désinfection', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80', status: 'on_mission', phone: '+33 6 23 45 67 89', email: 'camille.petit@interv.fr', specialties: ['Désinfection', 'Nettoyage'], rating: 4.8, missionsCompleted: 189 },
  { id: 'A3', name: 'Hugo Bernard', role: 'Manutentionnaire', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80', status: 'available', phone: '+33 6 34 56 78 90', email: 'hugo.bernard@interv.fr', specialties: ['Manutention'], rating: 4.7, missionsCompleted: 156 },
  { id: 'A4', name: 'Emma Dubois', role: 'Chef de projet logistique', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80', status: 'en_route', phone: '+33 6 45 67 89 01', email: 'emma.dubois@interv.fr', specialties: ['Logistique', 'Manutention'], rating: 4.9, missionsCompleted: 278 },
  { id: 'A5', name: 'Nathan Leroy', role: 'Agent de nettoyage', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80', status: 'off_duty', phone: '+33 6 56 78 90 12', email: 'nathan.leroy@interv.fr', specialties: ['Nettoyage'], rating: 4.5, missionsCompleted: 112 },
  { id: 'A6', name: 'Léa Martin', role: 'Technicienne polyvalente', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80', status: 'available', phone: '+33 6 67 89 01 23', email: 'lea.martin@interv.fr', specialties: ['Désinfection', 'Nettoyage', 'Manutention'], rating: 4.8, missionsCompleted: 201 },
];

export const clients: Client[] = [
  { id: 'C1', name: 'Sophie Martin', company: 'Transports Dupont', email: 'sophie.martin@td.fr', phone: '+33 1 23 45 67 89', address: '12 Rue du Commerce, 75001 Paris', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80', status: 'active', totalMissions: 45, totalRevenue: 89000, joinedDate: '2023-03-15' },
  { id: 'C2', name: 'Pierre Dubois', company: 'Groupe Industriel Français', email: 'pierre.dubois@gif.fr', phone: '+33 1 34 56 78 90', address: '45 Avenue de l\'Industrie, 69002 Lyon', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80', status: 'active', totalMissions: 78, totalRevenue: 156000, joinedDate: '2022-11-20' },
  { id: 'C3', name: 'Marie Leroy', company: 'Clinique Santé Plus', email: 'marie.leroy@sp.fr', phone: '+33 1 45 67 89 01', address: '8 Boulevard Médical, 13008 Marseille', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80', status: 'active', totalMissions: 34, totalRevenue: 72000, joinedDate: '2023-06-01' },
  { id: 'C4', name: 'Thomas Bernard', company: 'LogiCorp France', email: 'thomas.bernard@lc.fr', phone: '+33 1 56 78 90 12', address: '23 Rue de la Logistique, 69007 Lyon', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80', status: 'active', totalMissions: 92, totalRevenue: 210000, joinedDate: '2022-08-10' },
  { id: 'C5', name: 'Julie Blanc', company: 'Hôtel Palace Paris', email: 'julie.blanc@hp.fr', phone: '+33 1 67 89 01 23', address: '1 Rue du Luxe, 75008 Paris', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80', status: 'inactive', totalMissions: 12, totalRevenue: 28000, joinedDate: '2023-09-05' },
];

export const missions: Mission[] = [
  { id: 'M1', clientId: 'C1', clientName: 'Transports Dupont', serviceType: 'Manutention', description: 'Déchargement de 2 camions de marchandises diverses et stockage en entrepôt', address: '12 Rue du Commerce, 75001 Paris', date: '2024-01-20', time: '08:00', status: 'in_progress', priority: 'high', agents: ['A1', 'A3'], agentCount: 2, notes: 'Prévoir transpalette et chariot', createdAt: '2024-01-18' },
  { id: 'M2', clientId: 'C2', clientName: 'Groupe Industriel Français', serviceType: 'Désinfection', description: 'Désinfection complète des locaux administratifs et ateliers de production', address: '45 Avenue de l\'Industrie, 69002 Lyon', date: '2024-01-21', time: '09:00', status: 'pending', priority: 'medium', agents: ['A2'], agentCount: 1, notes: 'Protocole renforcé exigé', createdAt: '2024-01-19' },
  { id: 'M3', clientId: 'C3', clientName: 'Clinique Santé Plus', serviceType: 'Nettoyage', description: 'Nettoyage approfondi des salles d\'opération et des chambres', address: '8 Boulevard Médical, 13008 Marseille', date: '2024-01-20', time: '06:00', status: 'completed', priority: 'urgent', agents: ['A6'], agentCount: 1, notes: 'Zone stérile - respect strict des normes', createdAt: '2024-01-17' },
  { id: 'M4', clientId: 'C4', clientName: 'LogiCorp France', serviceType: 'Logistique', description: 'Préparation et expédition de 500 colis pour la campagne promotionnelle', address: '23 Rue de la Logistique, 69007 Lyon', date: '2024-01-22', time: '07:30', status: 'pending', priority: 'high', agents: ['A4'], agentCount: 1, notes: 'Commande urgente - délai serré', createdAt: '2024-01-19' },
  { id: 'M5', clientId: 'C1', clientName: 'Transports Dupont', serviceType: 'Manutention', description: 'Besoin de 4 manutentionnaires demain à 8h pour décharger un camion', address: '12 Rue du Commerce, 75001 Paris', date: '2024-01-21', time: '08:00', status: 'pending', priority: 'medium', agents: [], agentCount: 4, notes: '', createdAt: '2024-01-20' },
  { id: 'M6', clientId: 'C2', clientName: 'Groupe Industriel Français', serviceType: 'Autre', description: 'Audit de sécurité des installations de manutention', address: '45 Avenue de l\'Industrie, 69002 Lyon', date: '2024-01-23', time: '10:00', status: 'pending', priority: 'low', agents: [], agentCount: 1, notes: 'Prévoir EPI complets', createdAt: '2024-01-20' },
  { id: 'M7', clientId: 'C4', clientName: 'LogiCorp France', serviceType: 'Logistique', description: 'Réorganisation complète du stock zone A et inventaire', address: '23 Rue de la Logistique, 69007 Lyon', date: '2024-01-20', time: '08:00', status: 'en_route', priority: 'high', agents: ['A4', 'A1'], agentCount: 2, notes: '', createdAt: '2024-01-18' },
];

export const invoices: Invoice[] = [
  { id: 'INV-001', missionId: 'M3', clientId: 'C3', clientName: 'Clinique Santé Plus', amount: 1200, tax: 240, total: 1440, status: 'paid', issuedDate: '2024-01-20', dueDate: '2024-02-03', paidDate: '2024-01-22', items: [{ description: 'Nettoyage approfondi - salles d\'opération', quantity: 1, unitPrice: 800, total: 800 }, { description: 'Nettoyage chambres', quantity: 4, unitPrice: 100, total: 400 }] },
  { id: 'INV-002', missionId: 'M1', clientId: 'C1', clientName: 'Transports Dupont', amount: 850, tax: 170, total: 1020, status: 'pending', issuedDate: '2024-01-20', dueDate: '2024-02-03', items: [{ description: 'Manutention - déchargement 2 camions', quantity: 2, unitPrice: 300, total: 600 }, { description: 'Location transpalette', quantity: 1, unitPrice: 250, total: 250 }] },
  { id: 'INV-003', missionId: 'M7', clientId: 'C4', clientName: 'LogiCorp France', amount: 2100, tax: 420, total: 2520, status: 'pending', issuedDate: '2024-01-20', dueDate: '2024-02-03', items: [{ description: 'Réorganisation stock zone A', quantity: 8, unitPrice: 200, total: 1600 }, { description: 'Inventaire complet', quantity: 1, unitPrice: 500, total: 500 }] },
  { id: 'INV-004', missionId: 'M2', clientId: 'C2', clientName: 'Groupe Industriel Français', amount: 1800, tax: 360, total: 2160, status: 'overdue', issuedDate: '2024-01-05', dueDate: '2024-01-19', items: [{ description: 'Désinfection locaux administratifs', quantity: 1, unitPrice: 1000, total: 1000 }, { description: 'Désinfection ateliers', quantity: 1, unitPrice: 800, total: 800 }] },
];

export const quotes: Quote[] = [
  { id: 'Q-001', missionId: 'M5', clientId: 'C1', clientName: 'Transports Dupont', amount: 2400, status: 'sent', issuedDate: '2024-01-20', validUntil: '2024-02-03', items: [{ description: '4 manutentionnaires - 8h', quantity: 32, unitPrice: 50, total: 1600 }, { description: 'Chef d\'équipe', quantity: 8, unitPrice: 100, total: 800 }] },
  { id: 'Q-002', missionId: 'M6', clientId: 'C2', clientName: 'Groupe Industriel Français', amount: 1500, status: 'draft', issuedDate: '2024-01-20', validUntil: '2024-02-03', items: [{ description: 'Audit de sécurité - forfait', quantity: 1, unitPrice: 1500, total: 1500 }] },
];

export const kpis: KPI[] = [
  { label: 'Missions totales', value: '156', change: 12.5, icon: 'ClipboardList', color: '#f97316' },
  { label: 'En cours', value: '8', change: -3.2, icon: 'PlayCircle', color: '#22c55e' },
  { label: 'Terminées', value: '143', change: 15.8, icon: 'CheckCircle', color: '#3b82f6' },
  { label: 'Factures générées', value: '€45,200', change: 8.4, icon: 'FileText', color: '#a855f7' },
  { label: 'Revenus du mois', value: '€28,500', change: 22.1, icon: 'TrendingUp', color: '#f97316' },
];

export const notifications: Notification[] = [
  { id: 'N1', type: 'info', message: 'Nouvelle mission attribuée à Lucas Moreau', time: 'Il y a 5 min', read: false },
  { id: 'N2', type: 'success', message: 'Mission M3 terminée avec succès', time: 'Il y a 30 min', read: false },
  { id: 'N3', type: 'warning', message: 'Facture INV-004 en retard de paiement', time: 'Il y a 2h', read: false },
  { id: 'N4', type: 'info', message: 'Équipe en route pour la mission M7', time: 'Il y a 3h', read: true },
  { id: 'N5', type: 'success', message: 'Nouveau client inscrit : Julie Blanc', time: 'Il y a 1 jour', read: true },
];

export const expertiseData = {
  certifications: [
    { title: 'ISO 9001:2015', description: 'Système de management de la qualité certifié', icon: 'Award' },
    { title: 'Certification Biocide', description: 'Agrément pour les produits de désinfection', icon: 'Shield' },
    { title: 'CQP Manutention', description: 'Certificat de Qualification Professionnelle', icon: 'GraduationCap' },
    { title: 'Label RSE', description: 'Responsabilité Sociétale des Entreprises', icon: 'Heart' },
  ],
  methods: [
    { title: 'Méthode 5S', description: 'Organisation et standardisation des postes de travail' },
    { title: 'Lean Management', description: 'Optimisation continue des processus' },
    { title: 'PDCA', description: 'Plan-Do-Check-Act pour l\'amélioration continue' },
    { title: 'Analyse des risques', description: 'Évaluation et prévention des risques professionnels' },
  ],
  stats: [
    { value: '15+', label: 'Années d\'expérience' },
    { value: '500+', label: 'Clients satisfaits' },
    { value: '5000+', label: 'Missions réalisées' },
    { value: '99%', label: 'Taux de satisfaction' },
  ],
};

export const revenueByMonth = [
  { month: 'Jan', revenu: 18500, missions: 12 },
  { month: 'Fév', revenu: 22100, missions: 15 },
  { month: 'Mar', revenu: 19800, missions: 14 },
  { month: 'Avr', revenu: 25200, missions: 18 },
  { month: 'Mai', revenu: 23500, missions: 16 },
  { month: 'Juin', revenu: 28500, missions: 20 },
  { month: 'Juil', revenu: 31200, missions: 22 },
  { month: 'Août', revenu: 26800, missions: 19 },
  { month: 'Sep', revenu: 29500, missions: 21 },
  { month: 'Oct', revenu: 32100, missions: 23 },
  { month: 'Nov', revenu: 34800, missions: 25 },
  { month: 'Déc', revenu: 28500, missions: 20 },
];

export const revenueByWeek: { label: string; revenu: number; missions: number }[] = [
  { label: 'S1', revenu: 4200, missions: 3 },
  { label: 'S2', revenu: 5100, missions: 4 },
  { label: 'S3', revenu: 4800, missions: 3 },
  { label: 'S4', revenu: 4400, missions: 3 },
  { label: 'S5', revenu: 5300, missions: 4 },
  { label: 'S6', revenu: 5600, missions: 4 },
  { label: 'S7', revenu: 5200, missions: 3 },
  { label: 'S8', revenu: 6000, missions: 4 },
  { label: 'S9', revenu: 4800, missions: 3 },
  { label: 'S10', revenu: 4500, missions: 3 },
  { label: 'S11', revenu: 5200, missions: 4 },
  { label: 'S12', revenu: 5900, missions: 4 },
  { label: 'S13', revenu: 6200, missions: 5 },
  { label: 'S14', revenu: 5800, missions: 4 },
  { label: 'S15', revenu: 5400, missions: 4 },
  { label: 'S16', revenu: 6100, missions: 5 },
  { label: 'S17', revenu: 6700, missions: 5 },
  { label: 'S18', revenu: 7200, missions: 6 },
  { label: 'S19', revenu: 6800, missions: 5 },
  { label: 'S20', revenu: 6400, missions: 5 },
  { label: 'S21', revenu: 7100, missions: 5 },
  { label: 'S22', revenu: 7500, missions: 6 },
  { label: 'S23', revenu: 7800, missions: 6 },
  { label: 'S24', revenu: 7400, missions: 5 },
  { label: 'S25', revenu: 7000, missions: 5 },
  { label: 'S26', revenu: 7900, missions: 6 },
  { label: 'S27', revenu: 8200, missions: 6 },
  { label: 'S28', revenu: 8600, missions: 7 },
  { label: 'S29', revenu: 8000, missions: 6 },
  { label: 'S30', revenu: 6500, missions: 5 },
  { label: 'S31', revenu: 6900, missions: 5 },
  { label: 'S32', revenu: 7300, missions: 6 },
  { label: 'S33', revenu: 7700, missions: 6 },
  { label: 'S34', revenu: 8100, missions: 6 },
  { label: 'S35', revenu: 7400, missions: 5 },
  { label: 'S36', revenu: 7000, missions: 5 },
  { label: 'S37', revenu: 6800, missions: 5 },
  { label: 'S38', revenu: 7200, missions: 6 },
  { label: 'S39', revenu: 7600, missions: 6 },
  { label: 'S40', revenu: 8300, missions: 7 },
  { label: 'S41', revenu: 8700, missions: 7 },
  { label: 'S42', revenu: 9100, missions: 7 },
  { label: 'S43', revenu: 8500, missions: 6 },
  { label: 'S44', revenu: 8200, missions: 6 },
  { label: 'S45', revenu: 8800, missions: 7 },
  { label: 'S46', revenu: 9200, missions: 7 },
  { label: 'S47', revenu: 8600, missions: 6 },
  { label: 'S48', revenu: 7100, missions: 5 },
];

export type Period = '7j' | '30j' | '90j' | '12mois';

export function filterRevenueByPeriod(period: Period) {
  switch (period) {
    case '7j':
      return revenueByWeek.slice(-1);
    case '30j':
      return revenueByWeek.slice(-4);
    case '90j':
      return revenueByWeek.slice(-12);
    case '12mois':
      return revenueByMonth;
  }
}

export function filterMissionsByPeriod(period: Period) {
  const now = new Date('2024-01-24');
  const daysMap: Record<Period, number> = { '7j': 7, '30j': 30, '90j': 90, '12mois': 365 };
  const days = daysMap[period];
  const cutoff = new Date(now);
  cutoff.setDate(cutoff.getDate() - days);
  return missions.filter(m => new Date(m.createdAt) >= cutoff);
}

export function filterInvoicesByPeriod(period: Period) {
  const now = new Date('2024-01-24');
  const daysMap: Record<Period, number> = { '7j': 7, '30j': 30, '90j': 90, '12mois': 365 };
  const days = daysMap[period];
  const cutoff = new Date(now);
  cutoff.setDate(cutoff.getDate() - days);
  return invoices.filter(i => new Date(i.issuedDate) >= cutoff);
}

export const serviceTypeDistribution = [
  { name: 'Manutention', value: 85, color: '#f97316' },
  { name: 'Désinfection', value: 45, color: '#22c55e' },
  { name: 'Nettoyage', value: 62, color: '#3b82f6' },
  { name: 'Logistique', value: 38, color: '#a855f7' },
  { name: 'Autres', value: 15, color: '#6b7280' },
];

export const processSteps = [
  { step: 1, title: 'Demande', description: 'Vous soumettez votre demande via notre formulaire ou par téléphone', icon: 'FileText' },
  { step: 2, title: 'Devis', description: 'Nous vous établissons un devis personnalisé sous 24h', icon: 'FileCheck' },
  { step: 3, title: 'Planification', description: 'Nous planifions l\'intervention selon vos contraintes', icon: 'Calendar' },
  { step: 4, title: 'Intervention', description: 'Nos équipes qualifiées réalisent la prestation', icon: 'Users' },
  { step: 5, title: 'Suivi', description: 'Nous assurons un suivi qualité et vous accompagnons', icon: 'HeartHandshake' },
];
