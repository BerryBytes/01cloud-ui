import { UserModel } from "./Account.model";
import { PluginModel } from "./Environment.model"  
import { AppDetailsModel } from "./Application.model";
import { EnvironmentModel } from "./Environment.model";
import { ProjectModel } from "./Project.model";

export interface OrganizationModel {
  id: number;
  createdat: Date;
  UpdatedAt: Date;
  DeletedAt: any;
  name: string;
  description: string;
  domain: string;
  image: string;
  user: UserModel;
  user_id: number;
  organization_plan_id: number;
  plugins: PluginModel;
  members: MembersModel[];
}

export type OrgGroupModel = {
  id: number;
  createdat: string;
  name: string;
  Name: string;
  organization_id: number;
  members: UserModel[];
};

export type DNSModel = {
  id: number;
  provider: string;
  name?: string;
  access_key?: string;
  secret_key?: string;
  base_domain?: string;
  region: string;
  zone_id?: string;
  credentials?: string;
  project_id?: string;
  active?: boolean;
  tls?: string;
  organization_id?: number;
  createdat?:Date
};

export type Regions = {
  items: Array<string>;
  validation: string;
  description: string;
};

export type MembersModel = {
  id: number;
  createdat: string;
  user: UserModel;
  user_id: number;
  organization_id: number;
  user_role: number;
}

export interface OrganizationActivity {
  id: number;
  createdat: Date;
  user: UserModel;
  user_id: number;
  project: ProjectModel;
  project_id: number;
  application: AppDetailsModel;
  application_id: number;
  environment: EnvironmentModel;
  environment_id: number;
  organization_id: number;
  action: string;
  module: string;
  active: boolean;
  remarks: string;
  extras?: any;
}

export interface Registry {
active: boolean;
createdat: string;
id: number;
name: string;
organization_id: number;
password: string;
project_name: string;
provider: string;
service: string;
user_name: string;
config: any
}