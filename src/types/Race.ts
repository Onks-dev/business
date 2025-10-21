export type RaceDistance = '5K' | '10K' | '15K' | '21K' | '42K' | 'Ultra' | 'Other';
export type RaceType = 'Road' | 'Trail' | 'Track' | 'Virtual';
export type Area = 'Cape Town' | 'Johannesburg' | 'Durban' | 'Pretoria' | 'Port Elizabeth' | 'Other';

export interface Race {
  id: string;
  name: string;
  date: string; // ISO date string
  area: Area;
  distance: RaceDistance;
  type: RaceType;
  hasGoodieBag: boolean;
  description: string;
  venue: string;
  price: number;
  website?: string;
}

export interface FilterState {
  area: Area | 'All';
  dateFrom: string;
  dateTo: string;
  distance: RaceDistance | 'All';
  type: RaceType | 'All';
  goodieBagOnly: boolean;
}
