import { UserRole } from "./Environment.model";
import { OrgGroupModel } from "./Organization.model";

export type UserModel = {
  email: string;
  first_name: string;
  last_name: string;
  createdat: string;
  deletedAt: string;
  id: number;
  updatedAt: string;
  active: boolean;
  address_updated: boolean;
  company: string;
  designation: string;
  email_verified: boolean;
  image: string;
  is_admin?: boolean;
  quotas:Quotas;
};
export interface Quotas {
  user_project:      number;
  user_organization: number;
}

export type MemberModel = {
  id: number;
  user: UserModel;
  user_role: string;
};

export type RolesModel = {
  id: number;
  name: string;
};

export interface GateWayType {
  createdAt: string;
  deletedAt: string;
  id: number;
  updatedAt: string;
  active: boolean;
  code: string;
  country: string;
  description: string;
  failure_url: string;
  icon: string;
  init_url: string;
  name: string;
  payment_url: string;
  success_url: string;
}

export interface AddressFormModel {
  country: string;
  city: string;
  state: string;
  street: string;
  postal_code: string;
  promocode: string;
}

export interface PaymentSettingsModel extends AddressFormModel {
  createdAt: string;
  deletedAt: string;
  id: number;
  updatedAt: string;
  discount: number;
  discount_is_percent: boolean;
  enable_discount: boolean;
  user: any;
  user_id: number;
}

export type CountryModel = {
  name: string;
  phone: string;
  countryCode: string;
};

export type EnvironmentUser = {
  user_role_id: string;
  id: number;
  active: boolean;
  email: string;
  environment_id: number;
  group_id: number;
  project_id: number;
  user_id: number;
  user: UserModel;
  user_role: UserRole;
  group: OrgGroupModel;
};

export type AuthProvider = {
  authorizeEndpoint?: string,
  params?: string,
  service_name: string,
  templateType?: number,
  name: string,
  authType?: number,
  config?: any,
  infoLinkUrl?: string,
  infoLinkText?: string
  icon: string,
};

export type LinkedAccountModel = {
  service_name: string,
  service_user_name: string,
  id: number
}

export interface AccessTokenModel {
  id: number;
  createdat: string;
  user_id: number;
  name: string;
  token?: string;
  expiry_date: string;
}