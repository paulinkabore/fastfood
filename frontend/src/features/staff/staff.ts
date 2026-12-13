export type StaffRole = 'CASHIER' | 'COOK' | 'WAITER' | 'COURIER';
export type AnyRole = 'MANAGER' | StaffRole;

export type StaffMember = {
  userId: string;
  email: string;
  fullName: string;
  role: AnyRole;
  isActive: boolean;
};

export const ASSIGNABLE: StaffRole[] = ['CASHIER', 'COOK', 'WAITER'];

export const ROLE_INFO: Record<AnyRole, { label: string; screen: string; style: string }> = {
  MANAGER: {
    label: 'Gérant',
    screen: 'Gestion',
    style: 'bg-violet-50 text-violet-700',
  },
  CASHIER: {
    label: 'Caissier',
    screen: 'Caisse',
    style: 'bg-sky-50 text-sky-700',
  },
  COOK: {
    label: 'Cuisinier',
    screen: 'Cuisine',
    style: 'bg-amber-50 text-amber-700',
  },
  WAITER: {
    label: 'Serveur',
    screen: 'Serveur',
    style: 'bg-emerald-50 text-emerald-700',
  },
  COURIER: {
    label: 'Ancien livreur',
    screen: 'Aucun',
    style: 'bg-rose-50 text-rose-700',
  },
};