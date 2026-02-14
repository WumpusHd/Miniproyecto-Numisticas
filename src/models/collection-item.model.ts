export interface CollectionItem {
  id: string;
  denomination: string;
  description: string;
  year: number;
  country: string;
  type: 'coin' | 'bill';
  imageUrl: string;
  isForExchange: boolean;
}

export interface ExchangeRequest {
  offeredItemName: string;
  offeredItemDescription: string;
  message: string;
  targetItemId: string;
  userName: string;
  userEmail: string;
}
