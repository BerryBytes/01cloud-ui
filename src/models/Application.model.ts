import { UserModel } from "./Account.model"
import { ClusterModel } from "./Cluster.model"
import { EnvironmentModel, HelmEnv, PluginModel } from "./Environment.model"
import { ProjectModel } from "./Project.model"

/*app detail started*/
export interface AppDetailsModel {
  project_id: number;
  project: ProjectModel;
  service_type: number;
  git_repository_info: {
    html_url: string;
    name: string;
  };
  git_repo_url: string;
  image_url: string;
  image_namespace: string;
  image_repo: string;
  chart_id: string;
  chart: any;
  plugin: PluginModel;
  name: string;
  owner: UserModel;
  id: number;
  cluster: ClusterModel;
  createdat: string;
  env: EnvironmentModel[];
  operator_package_name: string;
  active: boolean;
  cluster_id: number;
  git_repository: string;
  git_service: string;
  owner_id: number;
  plugin_id: number;
  environments?:EnvironmentModel[];
  helm_environments?:HelmEnv[]
}
/*app detail ended*/
