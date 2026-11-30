
import {Seller} from './seller-interface';

export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  condition: string;
  seller: Seller;
}
