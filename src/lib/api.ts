import { Job } from '@/types/job';
import { Project } from '@/types/project';
import { VendorProfile } from '@/types/user';

// Mock Jobs Feed for Vendors
export const MOCK_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Modern Kitchen Renovation & Island Install',
    description: 'Looking for an experienced contractor to remodel our 250 sq ft kitchen. Needs new cabinets, quartz countertops, plumbing relocated for island sink, and modern recessed lighting. Materials already selected.',
    clientId: 'client-1',
    clientName: 'Sarah Jenkins',
    clientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    budgetMin: 18000,
    budgetMax: 25000,
    location: 'Austin, TX (West Lake Hills)',
    tags: ['Kitchen', 'Renovation', 'Electrical', 'Plumbing'],
    postedAt: '2026-05-17T14:30:00Z',
    bidsCount: 4,
    status: 'open',
    urgency: 'high'
  },
  {
    id: 'job-2',
    title: 'EV Charger Installation - Tesla Wall Connector',
    description: 'Need a licensed electrician to install a Tesla Wall Connector in our 2-car garage. Panel is in the basement directly below, about 30ft run. Requires a new 60A breaker. Permit already pulled.',
    clientId: 'client-2',
    clientName: 'Marcus Chen',
    clientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    budgetMin: 800,
    budgetMax: 1200,
    location: 'Austin, TX (North Loop)',
    tags: ['Electrical', 'EV Charger', 'Garage'],
    postedAt: '2026-05-17T09:15:00Z',
    bidsCount: 2,
    status: 'open',
    urgency: 'medium'
  },
  {
    id: 'job-3',
    title: 'Emergency Main Sewer Line Repair',
    description: 'Sewer line is backed up. Hydro jetting didn\'t solve it, root intrusion detected under the front lawn. Need excavation and replacement of approximately 15 feet of PVC pipe. Immediate start required.',
    clientId: 'client-3',
    clientName: 'David K.',
    clientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    budgetMin: 3500,
    budgetMax: 5000,
    location: 'Austin, TX (South Lamar)',
    tags: ['Plumbing', 'Excavation', 'Emergency'],
    postedAt: '2026-05-17T18:00:00Z',
    bidsCount: 6,
    status: 'open',
    urgency: 'high'
  },
  {
    id: 'job-4',
    title: 'Custom Outdoor Deck & Pergola',
    description: 'Build a beautiful 16x20 pressure-treated cedar deck with an attached 10x12 pergola. Flat backyard, easy access. Looking for high quality craftsmanship with modern hidden fastener systems.',
    clientId: 'client-4',
    clientName: 'Emily & Dan Watson',
    clientAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    budgetMin: 12000,
    budgetMax: 16000,
    location: 'Austin, TX (East Austin)',
    tags: ['Carpentry', 'Outdoor', 'Deck', 'Pergola'],
    postedAt: '2026-05-16T11:00:00Z',
    bidsCount: 9,
    status: 'open',
    urgency: 'low'
  }
];

// Mock Projects for Client and Vendor view
export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Premium Smart Home Automation Install',
    description: 'Whole-house audio, Lutron smart lighting, security system setup, and dual-zone smart climate control integration.',
    clientId: 'client-current',
    vendorId: 'vendor-current',
    vendorName: 'Apex Electrics & Automation',
    vendorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    status: 'in-progress',
    budget: 8500,
    paidAmount: 3500,
    escrowBalance: 5000,
    startDate: '2026-05-10T08:00:00Z',
    milestones: [
      { id: 'm1', title: 'System Architecture & Wiring Rough-In', status: 'completed', dueDate: '2026-05-12', amount: 3500 },
      { id: 'm2', title: 'Smart Switch & Speaker Hardware Mount', status: 'in-progress', dueDate: '2026-05-20', amount: 2500 },
      { id: 'm3', title: 'Programming, Calibration & Client Handover', status: 'pending', dueDate: '2026-05-28', amount: 2500 }
    ]
  },
  {
    id: 'proj-2',
    title: 'Luxury Master Bathroom Retile',
    description: 'Replacing standard tiles with Italian porcelain, building a custom tiled niche, installing a frameless glass door and double vanity relocation.',
    clientId: 'client-current',
    vendorId: 'vendor-2',
    vendorName: 'Stone & Spa Craftsmanship',
    vendorAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    status: 'design',
    budget: 14500,
    paidAmount: 2000,
    escrowBalance: 12500,
    startDate: '2026-05-15T09:00:00Z',
    milestones: [
      { id: 'm4', title: 'Demolition & Surface Prep Waterproofing', status: 'completed', dueDate: '2026-05-16', amount: 2000 },
      { id: 'm5', title: 'Niche Construction & Main Wall Tiling', status: 'pending', dueDate: '2026-05-22', amount: 6000 },
      { id: 'm6', title: 'Shower Base & Vanity Plumb & Glass Install', status: 'pending', dueDate: '2026-05-29', amount: 6500 }
    ]
  }
];

// Mock Vendor Profile
export const MOCK_VENDOR_PROFILE: VendorProfile = {
  id: 'vendor-current',
  userId: 'user-vendor-1',
  rating: 4.9,
  completedJobs: 42,
  activeTier: 'Gold',
  verificationStatus: 'verified',
  specialties: ['Electrical', 'Smart Home Integration', 'HVAC Controls']
};

export const MOCK_EARNINGS = {
  total: 62450,
  monthlyChange: 12.8,
  history: [12000, 14500, 11000, 15400, 18200, 19800, 22450] // Sparkline values
};

export function getJobs() {
  return MOCK_JOBS;
}

export function getProjects() {
  return MOCK_PROJECTS;
}

export function getVendorProfile() {
  return MOCK_VENDOR_PROFILE;
}

export function getEarnings() {
  return MOCK_EARNINGS;
}
