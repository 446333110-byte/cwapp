import { Cat, CareRecord, User, CareTypeInfo, CareType } from '../types';

export const cats: Cat[] = [
  {
    id: '1',
    name: '歪歪',
    color: '橘色',
    breed: '田园猫',
    createdAt: new Date('2020-01-15'),
  },
  {
    id: '2',
    name: '扭扭',
    color: '黑白',
    breed: '奶牛猫',
    createdAt: new Date('2021-03-20'),
  },
  {
    id: '3',
    name: '泡面',
    color: '三花',
    breed: '田园猫',
    createdAt: new Date('2022-06-10'),
  },
];

export const careTypeInfo: Record<CareType, CareTypeInfo> = {
  feeding: { type: 'feeding', label: '喂食', icon: '🍖', color: 'bg-orange-500' },
  litter: { type: 'litter', label: '铲猫砂', icon: '🚽', color: 'bg-purple-500' },
  water: { type: 'water', label: '喂水', icon: '💧', color: 'bg-blue-500' },
  medicine: { type: 'medicine', label: '喂药', icon: '💊', color: 'bg-green-500' },
};

const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

export const mockRecords: CareRecord[] = [
  {
    id: '1',
    userId: '1',
    catId: '1',
    type: 'feeding',
    notes: '吃了半罐猫粮',
    createdAt: new Date(today.getTime() - 2 * 60 * 60 * 1000),
  },
  {
    id: '2',
    userId: '1',
    catId: '2',
    type: 'feeding',
    notes: '吃了一些干粮',
    createdAt: new Date(today.getTime() - 3 * 60 * 60 * 1000),
  },
  {
    id: '3',
    userId: '2',
    catId: '3',
    type: 'water',
    createdAt: new Date(today.getTime() - 1 * 60 * 60 * 1000),
  },
  {
    id: '4',
    userId: '1',
    catId: '1',
    type: 'litter',
    createdAt: new Date(today.getTime() - 4 * 60 * 60 * 1000),
  },
  {
    id: '5',
    userId: '2',
    catId: '2',
    type: 'medicine',
    notes: '驱虫药',
    createdAt: new Date(today.getTime() - 5 * 60 * 60 * 1000),
  },
  {
    id: '6',
    userId: '1',
    catId: '1',
    type: 'feeding',
    createdAt: new Date(today.getTime() - 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
  },
  {
    id: '7',
    userId: '2',
    catId: '3',
    type: 'litter',
    createdAt: new Date(today.getTime() - 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000),
  },
];

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'user1@example.com',
    name: '家庭成员A',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    email: 'user2@example.com',
    name: '家庭成员B',
    createdAt: new Date('2024-01-02'),
  },
];
