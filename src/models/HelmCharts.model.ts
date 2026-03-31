export interface CatalogModel {
  id: string;
  name: string;
  repo: any;
  repo_id: number;
  description: string;
  home: string;
  keywords: string[];
  maintainers: any;
  sources: string[];
  icon: string;
  organization_id: number;
  icon_content_type: string;
  category: string;
  chartVersions: any;
}

export type AuthData = {
  username?: string;
  password?: string;
  header?: string;
  token?: string;
};
export interface ChartAuthorizationModel {
  type: string;
  token?: string;
  data: AuthData;
}

export interface ChartRepoModel {
  id: string;
  name: string;
  url: string;
  repo_type: string;
  filter: string;
  organization_id: number;
  authorization?: ChartAuthorizationModel;
  Filter?:string;
}

export type Port = {
  port: number,
  name: string,
  nodePort: number,
  protocol: string
}

type IngressDetails = {
  ip: string,
  hostname: string
}

export type ServiceDetailItem = {
  metadata: {
    name: string
    namespace: string
  }
  spec: {
    type: string,
    clusterIP: string,
    ports: Port[]
  },
  status: {
    loadBalancer: {
      ingress: IngressDetails[],
    }
  }
}

export interface EnvServiceDetails {
  items: ServiceDetailItem[]
}