export type ProjectStatus = 'planning' | 'design' | 'in-progress' | 'verification' | 'completed';

export interface Milestone {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: string;
  amount: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  clientId: string;
  vendorId: string;
  vendorName: string;
  vendorAvatar?: string;
  status: ProjectStatus;
  budget: number;
  paidAmount: number;
  escrowBalance: number;
  startDate: string;
  endDate?: string;
  milestones: Milestone[];
}
