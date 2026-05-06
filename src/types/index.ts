export interface Cat {
  id: string;
  name: string;
  color: string;
  breed: string;
  avatarUrl?: string;
  createdAt: Date;
}

export type CareType = 'feeding' | 'litter' | 'water' | 'medicine';

export interface CareRecord {
  id: string;
  userId: string;
  catId: string;
  type: CareType;
  notes?: string;
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface CareTypeInfo {
  type: CareType;
  label: string;
  icon: string;
  color: string;
}
