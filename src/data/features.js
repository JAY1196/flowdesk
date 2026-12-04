import { BarChart3, CheckSquare, Users, UsersRound } from 'lucide-react'

export const CORE_FEATURES = [
  {
    id: 'customer-management',
    title: 'Customer Management',
    description: 'Organize customer records, notes, and recent follow-ups in one searchable directory.',
    icon: Users,
    bgClass: 'bg-voltage-cyan',
    colSpan: 'md:col-span-7',
  },
  {
    id: 'task-management',
    title: 'Task Management',
    description: 'Assign and track work with clear due dates, owners, and priority tags.',
    icon: CheckSquare,
    bgClass: 'bg-toxic-lime',
    colSpan: 'md:col-span-5',
  },
  {
    id: 'business-analytics',
    title: 'Business Analytics',
    description: 'Understand business activity with simple charts for customer growth and revenue.',
    icon: BarChart3,
    bgClass: 'bg-sticker-khaki',
    colSpan: 'md:col-span-5',
  },
  {
    id: 'team-collaboration',
    title: 'Team Collaboration',
    description: 'Keep everyone aligned with shared customer timelines and clear task ownership.',
    icon: UsersRound,
    bgClass: 'bg-riot-pink',
    colSpan: 'md:col-span-7',
  },
]
