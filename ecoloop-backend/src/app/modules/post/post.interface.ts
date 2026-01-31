import { Types } from 'mongoose';

export type TPostStatus = 'active' | 'sold' | 'inactive';

export type TBagDetail = {
  bagType: '50kg_bag' | '20kg_bag' | 'small_bag' | 'other'; // 
  count: number; 
};

export interface TPost {
  seller: Types.ObjectId;
  bags: TBagDetail[];      
  location: {
    address: string;
    coordinates: { lat: number; lng: number };
  };
  description?: string;
  images: string[];
  status: TPostStatus;
  isUnlocked: boolean;
  collectorId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}