export interface Job {
  id: string;
  title: string;
  description: string;
  clientId: string;
  clientName: string;
  clientAvatar?: string;
  budgetMin: number;
  budgetMax: number;
  location: string;
  tags: string[];
  postedAt: string;
  bidsCount: number;
  status: 'open' | 'assigned' | 'closed';
  urgency: 'low' | 'medium' | 'high';
}
