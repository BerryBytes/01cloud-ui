import { UserModel } from "./Account.model";
import { AppDetailsModel } from "./Application.model";
import { ServiceDetailItem } from "./HelmCharts.model";
import { OrganizationModel } from "./Organization.model";
import { OrganizationActivity } from "./Organization.model";



export interface ProjectModel {
  id: number;
  active:boolean;
  organization_id: number;
  name: string;
  subscription_id: number;
  image: string;
  description: string;
  project_code: string;
  base_domain: string;
  cluster_scope: number;
  region: string;
  logging: string;
  monitoring: string;
  optimize_cost: boolean;
  dedicated_lb: boolean;
  tags: string;
  subscription:SubscriptionModel;
  applications:AppDetailsModel[];
  user:UserModel;
  user_id:UserModel["id"];
  variables:Variables;
  createdat?:string
}

export interface Variables {
  id:    number;
  key:   string;
  type:  string;
  value: string;
}
/*Subscription List started*/ 
export interface SubscriptionModel{
    id: number,
    name: string,
    price: number,
    apps: number,
    memory: number,
    cores: number,
    disk_space: number,
    data_transfer: number,
    backups: number,
    no_of_user: number,
    cluster: number,
    active: boolean,
    resource_list: any
}

export interface SubscriptionSettings{
    autoPlay: boolean,
    animation: "slide"|"fade"|undefined,
    cycleNavigation: boolean,
    navButtonsAlwaysInvisible: boolean,
  }
  
export interface SubscriptionListModel{
    selectedIndex?: number,
    matches?: any,
    subscriptionList: SubscriptionModel[],
    isLowerSubscription?:(subscription: SubscriptionModel) => boolean,
    handleSubscriptionClick:(subscription: SubscriptionModel)=>void;
    selectedSubscriptionId: number,
  }


export interface SubscriptionCardModel{
    details: SubscriptionModel,
    cardDisabled?: boolean|void,
    selectedSubscriptionId: number,
    handleSubscriptionClick:(subscription: SubscriptionModel)=>void;
    currentOrganization?: OrganizationModel
}
/*Subscription List ended*/ 

/* Load Balancer started */
export interface LoadbalancerStatusModel{
  status: string
  service: ServiceDetailItem,
}

export interface LoadbalancerInfoModel{
  id: number
  image:string
  name: string,
  createdat: string,
  cluster:{
  zone: string
  }
}

/* Load Balancer ended */

export interface ProjectActivity extends OrganizationActivity{
  
}
