import { UserModel } from "./Account.model";

export interface BillingHistory {
  id: number;
  createdat: Date;
  UpdatedAt: Date;
  DeletedAt: Date;
  title: string;
  remarks: string;
  user: UserModel | null;
  user_id: number;
  debit: number;
  credit: number;
  balance: number;
  invoice_id: number;
  transaction_id: number;
  date: Date;

}

export interface PaymentSetting {
    id:                  number;
    createdat:           Date;
    UpdatedAt:           Date;
    DeletedAt:           Date;
    user:                number;
    user_id:             number;
    country:             string;
    state:               string;
    city:                string;
    street:              string;
    postal_code:         string;
    promocode:           string;
    discount:            number;
    discount_is_percent: boolean;
    enable_discount:     boolean;
}

export interface PaymentThreshold {
    id:              number;
    createdat:       Date;
    UpdatedAt:       Date;
    DeletedAt:       Date;
    user:            number;
    user_id:         number;
    threshold_limit: number;
    email:           string;
    active:          boolean;
}
export interface InvoiceItem {
  id:         number;
  createdat:  Date;
  UpdatedAt:  Date;
  DeletedAt:  null;
  invoice:    null;
  invoice_id: number;
  user:       null;
  user_id:    number;
  particular: string;
  rate:       number;
  days:       number;
  total:      number;
}

export interface Deduction {
  id:          number;
  createdat:   Date;
  UpdatedAt:   Date;
  DeletedAt:   null;
  name:        string;
  value:       number;
  is_percent:  boolean;
  country:     string;
  description: string;
  attributes:  string;
  date:        Date;
}

interface Promocode {
  Title: string;
  Code: string;
  IsPercent: boolean;
  Discount: number;
  ExpiryDate: string;
  Limit: number;
  Count: number;
  Active: boolean;
}
export interface UserInvoice {
  id:            number;
  createdat:     Date;
  UpdatedAt:     Date;
  DeletedAt:     null;
  title:         string;
  remarks:       string;
  user:          null;
  user_id:       number;
  start_date:    Date;
  end_date:      Date;
  sub_total:     number;
  promo_amount:  number;
  deduct_amount: number;
  total_cost:    number;
  promocode:     Promocode|null;
  promo_code_id: number;
  deduction:     Deduction;
  deduction_id:  number;
  is_paid:       boolean;
  invoice_items: InvoiceItem[];
}

