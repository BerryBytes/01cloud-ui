
import { OrganizationModel } from "./Organization.model";

export interface NodeGroupDetail {
  disk_size: string;
  disk_type: string;
  preemptible: boolean;
  instance_type: string;
  max_node_count: number;
  min_node_count: number;
  node_group_name: string;
  node_autoscaling: boolean;
  node_group_labels: any[];
  initNodeHelperText: string;
  initial_node_count: number;
}

export interface CloudStorage {
  provider:string;
  region:string;
  access_key:string;
  secret_key:string;
  project_id:string;
}

export interface ClusterModel {
  id: number;
  createdat: Date;
  UpdatedAt: Date;
  DeletedAt: null;
  name: string;
  context: string;
  configPath: string;
  token: string;
  region: string;
  provider: string;
  project_name: string;
  zone: string;
  dns_id: number;
  labels: string;
  nodes: number;
  pv_capacity: number;
  weight: number;
  attributes: string;
  ArgoServerUrl: string;
  PrometheusServerUrl: string;
  cloud_storage: CloudStorage;
  image_registry_id: number;
  active: boolean;
  organization_id: number;
  total_memory: number;
  provision_percentage: number;
  cluster_request: null;
  cluster_request_id: number;
  color: string;
  storage_class:string;
  project_id: string;
  credentials: string;
  access_key: string;
  secret_key: string;
}
export interface NFSDetail {
  filestore_instance_name: string;
  filestore_tier:          string;
  filestore_zone:          string;
  filestore_capacity:      string;
}
export interface ClusterDetailsModel {
  id: number;
  createdat: Date;
  UpdatedAt: Date;
  DeletedAt: null;
  cluster_name: string;
  cluster_version: string;
  region: string;
  zone: string;
  provider: string;
  project_id: string;
  credentials: string;
  access_key: string;
  secret_key: string;
  vpc_name: string;
  subnet_cidr_range: string;
  network_cidr: string;
  network_policy: boolean;
  pvc_write_many: boolean;
  active: boolean;
  status: string;
  type: string;
  tls: string;
  nfs_detail: NFSDetail;
  regional_cluster: boolean;
  remove_default_node_pool: boolean;
  node_group_count: number;
  node_group_detail: NodeGroupDetail[];
  organization: OrganizationModel;
  organization_id: number;
  cluster: ClusterModel;
  cluster_id: number;
}



export interface ClusterCreateModel
  extends Pick<
    ClusterDetailsModel,
    | "subnet_cidr_range"
    | "network_cidr"
    | "cluster_version"
    | "pvc_write_many"
    | "nfs_detail"
    | "remove_default_node_pool"
    | "cluster_name"
    | "vpc_name"
    |"provider"
    |"project_id"
  | "region"
  | "access_key"
  | "secret_key"
  | "credentials"
  > {
  image_registry_id: number;
  zone:string[];
}

export interface ClusterPackageModel {
  chart: string;
  description: string;
  icon: string;
  name: string;
  namespace: string;
  optional: boolean;
  title: string;
  status?: string;
  required_dns?: any;
  needs?: any;
}

export interface Repositories {
  name: string;
  url: string;
}

export interface Templates {
  name: string;
  packages: any[];
}

export interface ClusterPackageConfig {
  packages: ClusterPackageModel[];
  repositories: Repositories[];
  templates: Templates[];
}

export type TclusterProvider = {
  id: number;
  provider: string;
  name: string;
  image: string;
}
