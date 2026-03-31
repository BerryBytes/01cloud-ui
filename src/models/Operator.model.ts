export interface Provider {
  name: string;
}

export interface Maintainer {
  name: string;
  email: string;
}
export interface Version {
  name: string;
  version: string;
}

export interface Apiservicedefinitions {}

export interface Owned {
  name: string;
  version: Version;
  kind: string;
  displayName: string;
  description: string;
  yamlExample: YAMLExample;
}
export interface Customresourcedefinitions {
  owned: Owned[];
}
export interface Annotations {
  "alm-examples": string;
  capabilities: string;
  categories: string;
  containerImage: string;
  description: string;
  "operators.operatorframework.io/builder": string;
  "operators.operatorframework.io/project_layout": string;
  repository: string;
}

export interface Link {
  url: string;
  name: string;
}
export interface InstallMode {
  type: string;
  supported: boolean;
}
export interface CurrentCSVDesc {
  displayName: string;
  version: string;
  provider: Provider;
  annotations: Annotations;
  keywords: string[];
  links: Link[];
  maintainers: Maintainer[];
  maturity: string;
  description: string;
  installModes: InstallMode[];
  customresourcedefinitions: Customresourcedefinitions;
  apiservicedefinitions: Apiservicedefinitions;
  relatedImages: string[];
}

export interface Channel {
  name: string;
  versions: Version[];
  currentCSV: string;
  currentCSVDesc: CurrentCSVDesc;
}

export interface SetBody {
  constant: string;
}
export interface Step {
  "set-body"?: SetBody;
  to?: string;
}

export interface Parameters {
  period: string;
}

export interface From {
  uri: string;
  steps: Step[];
  parameters: Parameters;
}
export interface Flow {
  from: From;
}

export interface Sink {
  ref: Ref;
}

export interface SourceProperties {
  message: string;
}

export interface Ref {
  kind: string;
  name: string;
  apiVersion: string;
}

export interface Source {
  ref: Ref;
  properties: SourceProperties;
}
export interface Message {
  type: string;
  title: string;
  description: string;
  default?: number;
}

export interface DefinitionProperties {
  period: Message;
  message: Message;
}

export interface Definition {
  title: string;
  required: string[];
  properties: DefinitionProperties;
  description: string;
}

export interface Spec {
  flows?: Flow[];
  sink?: Sink;
  source?: Source;
  flow?: Flow;
  definition?: Definition;
}
export interface Labels {
  app: string;
}

export interface Metadata {
  name: string;
  labels: Labels;
}
export interface YAMLExample {
  kind: string;
  spec: Spec | null;
  metadata: Metadata;
  apiVersion: string;
}
export interface CustomResourceDefinition {
  kind: string;
  name: string;
  description: string;
  displayName: string;
  yamlExample: YAMLExample;
  version: Version;
}

export interface OperatorClass {
  name: string;
  links: Link[];
  imgUrl: string;
  channel: string;
  version: string;
  channels: Channel[];
  keywords: string[];
  provider: string;
  replaces: string;
  thumbUrl: string;
  createdAt: Date;
  categories: string[];
  repository: string;
  description: string;
  displayName: string;
  maintainers: Maintainer[];
  packageName: string;
  containerImage: string;
  globalOperator: boolean;
  capabilityLevel: string;
  longDescription: string;
  versionForCompare: string;
  customResourceDefinitions: CustomResourceDefinition[];
}
export interface OperatorDetails {
  operator: OperatorClass;
}

export interface Operator {
  id: number;
  createdat: Date;
  UpdatedAt: Date;
  DeletedAt: Date;
  package_name: string;
  csv_value: string;
  cluster_request_id: number;
  install_plan_approval: string;
  channel: string;
  installation_mode: string;
  operator_details: OperatorDetails;
  organization_id: number;
}

export interface OperatorStatus {
  Installing: string;
  Succeeded: string;
  Failed: string;
}
