import { AppDetailsModel } from "./Application.model";
import { CronJobModel } from "./cron.model";
import { Owned } from "./Operator.model";
import { ProjectModel } from "./Project.model";

export type UserRole = {
  createdat: string;
  deletedAt: string;
  id: number;
  updatedAt: string;
  active: boolean;
  code: number;
  description: string;
  name: string;
};

export interface Condition {
  containerID:  string;
  image:        string;
  imageID:      string;
  lastState:    any;
  name:         string;
  ready:        boolean;
  restartCount: number;
  started:      boolean;
  state:        State;
}

export interface Podstatus {
  condition:  Condition[];
  label:      string;
  label_key:  string;
  namespace:  string;
  podname:    string;
  release_id: string;
  status:     string;
}

export interface State {
  running: Running;
}

export interface Running {
  startedAt: Date;
}

export type EnvironmentState = {
  cname: string;
  certificates: any;
  pod_status: Podstatus[];
  ready: boolean;
  release_id: string;
  state: string;
  external_url: string;
  master_url: string
};

export type EnvironmentOverview = {
  name: string;
  value: string;
  type?: string;
  hidden?: boolean;
  is_running?: boolean;
}

export interface Resource {
  id:              number;
  createdat:       Date;
  name:            string;
  cores:           number;
  memory:          number;
  active:          boolean;
  weight:          number;
  attributes:      string;
  organization_id: number;
  cpu:             number;
  disk:            number;
}

export interface Version {
  info:     Info[];
  name:     string;
  released: string;
  repo:     string;
  tag:      string;
}

export interface IOtherVersion {
  info:     Info[];
  name:     string;
  released: string;
  repo:     string;
  tag:      string;
  deployment_name:string
}

export interface Metric {
  name:                string;
  average_utilization: number;
}

export interface HpaScalar {
  metrics:         Metric[];
  max_replicas:    number;
  min_replicas:    number;
  scale_up_rule:   null;
  scale_down_rule: null;
}

export interface VpaScalar {
  update_mode: string;
  min_allowed_cpu: number;
  min_allowed_memory: string;
  max_allowed_cpu: string;
  max_allowed_memory: string;
  controlled_values:string;
}

export interface AutoScaler {
  enabled: boolean | undefined;
  horizontal_pod_autoscaler: HpaScalar;
  vertical_pod_autoscaler: VpaScalar;
}

export type EnvironmentModel = {
  active:boolean;
  application: AppDetailsModel;
  project: Pick<ProjectModel, "organization_id">;
  id: number;
  application_id: number;
  apply_immediately: boolean;
  file_manager_enabled: null | boolean;
  replicas: number;
  status: string;
  name: string;
  version: Version;
  createdat: string;
  resource:Resource;
  service_type: number;
  addons: AddonModel[];
  last_deployed: string;
  git_branch: string;
  image_tag: string;
  CronJob: CronJobModel[];
  chartVersion: { app_version: string };
  external_secret: any;
  schedules: SchedulesModel;
  auto_scaler: AutoScaler;
  scripts:ScriptsModel;
  external_url: boolean; 
};

export type EnvironmentVariables = {
  system_variables: {
    clients_fqdn: string;
  };
};

/*Insight Module start*/
type Mertic = {
  namespace: string;
};

export type InsightData = {
  metric: Mertic;
  values: any;
};

export type EnvironmentInsight = {
  cpu_usages: InsightData[];
  data_transfer: {
    receive: InsightData[];
    transfer: InsightData[];
  };
  disk_usages: InsightData[];
  memory_usages: InsightData[];
  total_cpu: number;
  total_memory: number;
  total_pv: number;
};

export type HealthCheckModel = {
  title?: string;
  failureThreshold: number;
  initialDelaySeconds: number;
  periodSeconds: number;
  successThreshold: number;
  tcpSocket: TCPSocket;
  timeoutSeconds: number;
  httpGet: {
    host: string;
    scheme: string;
    port: string;
    path: string;
  };
  exec: {
    command: any;
  };
};
/*Insight Module end*/

/*Activity Module start*/
export type CreationTimestamp = {
  Time: string;
};

export type involvedObject = {
  name: string;
};

export type InvolvedObject = {
  Name: string;
};

export type ActivityLogModel = {
  type: string;
  Type: string;
  lastTimestamp: string;
  CreationTimestamp: CreationTimestamp;
  reason: string;
  Reason: string;
  involvedObject: involvedObject;
  InvolvedObject: InvolvedObject;
  message: string;
  Message: string;
};
/*Activity Module end*/

/*CD Module start*/
export type CdHistoryModel = {
  status: string;
  image_tag: string;
  version: number;
  last_deployed: string;
  description: string;
  username: string;
};
/*CD Module end*/

/*PluginVersion model started*/
export type PluginModel = {
  image: string;
  name: string;
  active: boolean;
  id: number;
  description: string;
  createdat:       Date;
  source_url:      string;
  support_ci:      boolean;
  min_cpu:         number;
  min_memory:      number;
  is_add_on:       boolean;
  add_ons:         any;
  plugin_category: any;
  attributes:      string;
  service_detail:  any;
  installed:       boolean;
  external_url:string
};

export type PluginVersionModel = {
  id: number;
  plugin: PluginModel;
  createdat: Date;
  plugin_id: number;
  version: string;
  url: string;
  change_logs: string;
  attributes: string;
  released: Date;
  active: boolean;
  versions: Versions[];
};
/*PluginVersion model ended*/

/*Addons Module start*/
export type AddonCategory = {
  createdat: string;
  deletedAt: string;
  id: number;
  Plugins:PluginModel[];
  updatedAt: string;
  description: string;
  is_add_on: boolean;
  name: string;
  Name: string,
  image: string;
  error: string;
  active: boolean;
};


export type AddonModel = {
  id: number;
  name: string;
  version: Version;
  plugin_version: PluginVersionModel;
  createdat: string;
  variables: any;
  resource: Pick<Resource, "cores" | "memory">,
  updatedat: string;
  replicas: string;
  resource_id: number,
};

export interface AddonStatusModel {
  name: string;
  status: string;
}

export interface AddonServiceDetails {
  master_slave: boolean;
  service_port: string;
  service_type: string;
  service_external_url: string;
}

export interface Branch {
  name: string;
  value: string;
}

/*Addons Module end*/

/*CronJob start */
/*CronJob end */

/*Pod Details started*/
/*Pod Details ended*/

/* Script model started */
export interface ScriptsModel {
  ci_steps: CIPipelineModel[];
  sub_dir:string;
  build?: string;
  run?: string;
  dockerfile?: any;
  ci_variables?:{[key:string]:string}
}

export interface CIPipelineModel {
  command: string;
  name: string;
}

/* Script model ended */


export interface Pod {
  name: string;
  namespace: string;
  containers: Container[];
  labels: Labels;
  annotations: Annotations;
  status: Status;
  created_at: Date;
  match_labels?:Labels
}

export interface PodEvent {
  involvedObject: {
    kind: string;
    name: string;
  };
}

export interface Annotations {
[key:string]:string
}
export interface Container {
  name: string;
  status: string;
  image: string;
  ports: Port[];
  resources: Resources;
  command: null;
  livenessProbe: HealthCheckModel;
  readinessProbe: HealthCheckModel;
  startupProbe: HealthCheckModel;
  volumeMounts: VolumeMount[];
  created_at: Date;
}

export interface TCPSocket {
  port: string;
  host: string;
}

export interface Port {
  containerPort: number;
  name: string;
  protocol: string;
}

export interface Resources {
  limits: Limits;
  requests: Limits;
}

export interface Limits {
  cpu: string;
  memory: string;
}

export interface VolumeMount {
  mountPath: string;
  name: string;
  subPath?: string;
  readOnly?: boolean;
}

export interface Labels {
 [key:string]:string
}

export interface Status {
  phase: string;
  conditions: Condition[];
  hostIP: string;
  podIP: string;
  podIPs: PodIP[];
  startTime: Date;
  containerStatuses: ContainerStatus[];
  qosClass: string;
}

export interface Condition {
  type: string;
  status: string;
  lastProbeTime: null;
  lastTransitionTime: Date;
}

export interface ContainerStatus {
  name: string;
  state: State;
  lastState: LastState;
  ready: boolean;
  restartCount: number;
  image: string;
  imageID: string;
  containerID: string;
  started: boolean;
}

export interface LastState {}

export interface State {
  running: Running;
}

export interface Running {
  startedAt: Date;
}

export interface PodIP {
  ip: string;
}

export interface Storage {
  id: number;
  createdat: Date;
  environment_id: number;
  name: string;
  volume_name: string;
  access_modes: any;
  mount_path: string;
  storage_type: string;
  attached_to: string;
  capacity: number;
  used_storage: any;
  active: boolean;
  user_id: number;
}

export interface BackupModel {
  id: number;
  namespace: string;
  snapshot: string;
  created: number;
  duration: number;
  status: string;
  preserved: boolean;
  name: string;
  remarks:string;
  triggered_by_name: string;
}

export interface HelmEnv {
  action:            string;
  active:            boolean;
  application:       AppDetailsModel;
  application_id:    number;
  apply_immediately: boolean;
  chart_version:     any;
  chart_version_id:  string;
  ci_request:        any;
  createdat:         Date;
  id:                number;
  name:              string;
  schedules: SchedulesModel;
  scripts:           any;
  status:            string;
  values:            string;
  version:           any;
}

export interface SchedulesModel {
  enabled: boolean;
  start: string;
  stop: string;
  time_zone: string;
  type: string;
  created_at?: string;
}

export type BackUpRestoreType = {
  name: string;
  created: number;
  triggered_by_name: string;
  status: string;
}

export interface InitContainerType {
  id?: number;
  createdat?: Date;
  EnvironmentID?: number;
  image?: string;
  name?: string;
  command?: string;
  active?: boolean;
}


export interface Versions {
  name:     string;
  versions: Version[];
}
export interface OtherVersions {
  name:     string;
  versions: Version[];
  selectedVersion:string
}

export interface Info {
  icon:    string;
  name:    string;
  version: string;
}


/* environment create model started */
export interface SystemDetail {
  environment: string,
  resource: Resource;
  replicas: number,
  gitBranch: string,
  support_pv: boolean,
  storage: {
      path: string
      size: number
      storageClass: string
  },
  auto_scaler:{
    horizontal_pod_autoscaler: Pick<HpaScalar, "min_replicas" | "max_replicas" >,
    enabled: boolean;
    vertical_pod_autoscaler: VpaScalar;
    advanced_scheduling: AdvanceScheduling;
  }
 
  enable_loadbalancer: boolean;
  load_balancer_id: number;
}

export interface AdvanceScheduling {
  max_skew: number;
  min_domains: number;
  topology_key: string;
  when_unsatisfiable: string;
  label_selector: {
    key: string;
    value: string;
  },
  match_label_keys: string;
  node_affinity_policy: string;
  node_taint_policy: string;
}

export interface IOtherVersion {
  info: Info[];
  name: string;
  released: string;
  repo: string;
  tag: string;
  deployment_name: string;
}

export interface CompleteData {
  external_secret:{
    enabled: boolean
  },
  external_logger:any;
  systemDetail: SystemDetail,
  application_id: number,
  versionId: number,
  version: Pick<Version, "name" | "repo">,
  other_version: IOtherVersion[],
  generalsformData:{
      wordpressBlogName: string
      wordpressEmail: string
  },
  user_variables: any,
  service_type: number,
  InitContainers: any[],
  scripts: Pick<ScriptsModel, "run" | "build">,
  deployment_strategy:{
      rollingUpdate:{
          maxSurge: number
      }
  },
  prevent_default_build: boolean,
  apply_immediately: boolean,
  triggers:{
      isPush: boolean;
      isTag:  boolean;
  },
}

export interface LoggerModel {
  enabled:            boolean;
  provider:           string;
  additional_setting: AdditionalSetting;
  aws_credential:     Logger_Aws;
  elastic_credential:Logger_Elastic;
  loki_credential: Logger_Loki;
  kafka_credential:Logger_Kafka;
  gcp_credential:Logger_Gcp;

}
export interface Logger_Gcp{
bucket:string;
key_file:string;
project:string;
}
export interface Logger_Kafka{
default_topic:string;
format_type:string;
host:string;
}
export interface Logger_Loki{
 host:string;
}
export interface Logger_Elastic{
  password:string;
  scheme:string;
}

export interface AdditionalSetting {
  [key:string]: string;
}

export interface Logger_Aws {
  access_key: string;
  secret_key: string;
  bucket:     string;
  region:     string;
}

/* environment create model ended */

export interface IdeploymentStrategy {
  ABTesting: ABTestingStrategy;
  blueGreen: blueGreenStrategy;
  canary: CanaryStrategy;
  rollingUpdate: RollingUpdateStrategy;
}

export interface ABTestingStrategy {
  analysis: {
    interval: string;
    iterations: number;
    threshold: number;
  };
}

export interface blueGreenStrategy extends ABTestingStrategy {}

export interface CanaryStrategy {
  analysis: {
    interval: string;
    maxWeight: number;
    stepWeight: number;
    threshold: number;
  };
}

export interface RollingUpdateStrategy {
  maxSurge: number;
}

export type DeploymentValue=Partial<ABTestingStrategy>|Partial<CanaryStrategy>|Partial<RollingUpdateStrategy>
