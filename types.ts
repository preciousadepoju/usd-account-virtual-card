
export interface Transaction {
  id: string;
  merchant: string;
  category: string;
  date: string;
  time: string;
  amount: number;
  status: 'success' | 'pending' | 'failed' | 'completed' | 'terminated';
  type: 'inflow' | 'outflow';
  icon: string;
  ref: string;
}

export interface Card {
  id: string;
  lastFour: string;
  holder: string;
  expiry: string;
  cvv: string;
  type: string;
  nickname: string;
  status: 'active' | 'frozen' | 'terminated';
  spent: number;
  limit: number;
}
