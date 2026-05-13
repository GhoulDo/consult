// Tipos del usuario
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'JEFE' | 'SECRETARIA' | 'ASISTENTE' | 'DOMICILIARIO' | 'ADMIN';
  avatar?: string;
  phone?: string;
  isActive: boolean;
  createdAt: Date;
}

// Tipos de cliente
export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  industry?: string;
  isActive: boolean;
  createdAt: Date;
}

// Tipos de suscripción
export type SubscriptionStatus = 'ACTIVA' | 'PAUSADA' | 'CANCELADA' | 'VENCIDA';

export interface Subscription {
  id: string;
  clientId: string;
  planName: string;
  price: number;
  status: SubscriptionStatus;
  startDate: Date;
  endDate?: Date;
}

// Tipos de pago
export type PaymentStatus = 'PENDIENTE' | 'COMPLETADO' | 'FALLIDO' | 'REEMBOLSADO';
export type PaymentMethod = 'EFECTIVO' | 'TRANSFERENCIA' | 'STRIPE';

export interface Payment {
  id: string;
  amount: number;
  status: PaymentStatus;
  method: PaymentMethod;
  dueDate?: Date;
  paidDate?: Date;
}

// Tipos de tarea
export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'ALTA' | 'MEDIA' | 'BAJA';
  status: 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADA';
  dueDate?: Date;
  assignedTo: string;
}

// Tipos de consultoría
export interface Consultancy {
  id: string;
  clientId: string;
  title: string;
  status: 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADA';
  startDate?: Date;
  endDate?: Date;
}

// Tipos de documentos
export interface Document {
  id: string;
  clientId: string;
  title: string;
  fileUrl: string;
  fileType: string;
  uploadedAt: Date;
}

// Tipos para respuestas API
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
