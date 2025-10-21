export interface Transaction {
  id: number;
  type: string;
  category: string;
  amount: number;
  createdAt: string;
  updatedAt?: string;
}
