export interface Log {
  log: string;
  step: number;
  type: string;
}
  
  export interface LogDataType {
    logs: Log[];
    name: string;
    namespace: string;
    type?: any;
  }
  
  export interface RepositoryImageType {
    name: string;
    repository: string;
    tag: string;
    commit_message: string | null;
  }
  
  export interface CIRequestType {
    environment_id: number;
    namespace: string;
    config_path: string;
    argo_server_url: string;
    name: string;
    image_repo_username: string;
    image_repo_password: string;
    image_repo_service: string;
    image_repo_project: string;
    image_repo_provider: string;
    git_url: string;
    git_branch: string;
    git_username: string;
    ca_file: string;
    git_access_token: string;
    repository_image: RepositoryImageType;
    plugin_url: string;
    author: string;
    commit_message: string;
    base_image: string;
    base_tag: string;
    base_script: string;
    run_script: string;
    clone_environment: any;
  }
  
  export interface LogStep {
    type: string;
    step: number;
  }
  
  
  export interface SpecType {
    Entrypoint: string;
  }
  
  export interface StatusType {
    compressed_nodes: string;
    finished_at: string;
    message: string;
    phase: string;
    started_at: string;
  }
  
  export interface WorkflowType {

    spec: SpecType;
    status: StatusType;
    object_meta: {
      creationTimestamp: string;
      generateName: string;
      generation: number;
      uid: string;
      name: string;
    };
    type_meta: any
  }
  
  export interface WorkflowData {
    ci_request: CIRequestType;
    namespace: string;
    log_steps: LogStep[];
    clone_environment: any;
    pipeline: PipelineModel;
    type?: string;
  }

  export interface PipelineModel {
    name: string;
    namespace: string;
    runner: string;
    message: string;
    tasks: any;
    creation_time: string;
    completion_time: string;
    status: string;
    custom: any;
  }

  export interface LogsProps  {
    name: string,
    task: string, 
    step: string
  }
  
  export interface Pipeline {
    status: string
  }
  
  export interface ClusterWorkFlowLogsProps  {
    pipeline: Pipeline
  }
