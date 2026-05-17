export type UserRole = 'client' | 'vendor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface VendorProfile {
  id: string;
  userId: string;
  rating: number;
  completedJobs: number;
  activeTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  verificationStatus: 'verified' | 'pending' | 'unverified';
  specialties: string[];
}
