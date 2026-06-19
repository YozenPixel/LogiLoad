export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'available' | 'en_route' | 'on_mission' | 'off_duty';
  phone: string;
  email: string;
  specialties: string[];
  rating: number;
  missionsCompleted: number;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  avatar: string;
  status: 'active' | 'inactive';
  totalMissions: number;
  totalRevenue: number;
  joinedDate: string;
}

export interface Mission {
  id: string;
  clientId: string;
  clientName: string;
  serviceType: string;
  description: string;
  address: string;
  date: string;
  time: string;
  status: 'pending' | 'en_route' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  agents: string[];
  agentCount: number;
  notes: string;
  createdAt: string;
}

export interface Invoice {
  id: string;
  missionId: string;
  clientId: string;
  clientName: string;
  amount: number;
  tax: number;
  total: number;
  status: 'paid' | 'pending' | 'overdue' | 'cancelled';
  issuedDate: string;
  dueDate: string;
  paidDate?: string;
  items: InvoiceItem[];
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Quote {
  id: string;
  missionId: string;
  clientId: string;
  clientName: string;
  amount: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  issuedDate: string;
  validUntil: string;
  items: InvoiceItem[];
}

export interface KPI {
  label: string;
  value: string;
  change: number;
  icon: string;
  color: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  message: string;
  time: string;
  read: boolean;
}

export type Language = 'fr' | 'en';
export type Theme = 'light' | 'dark';
