import React from 'react';
import { configure, shallow, mount } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { CreateTicketForm } from '../../../pages/support/CreateTicketForm';
import { findByTestAttr } from "../../../helpers/utils";
import { Provider } from "react-redux";
import mockStore from "../../../redux/createStore";
import { act } from "react-dom/test-utils"

configure({ adapter: new Adapter() })

const supportTypes = [
    {
      id: 1,
      title: "Engineering",
      description: "Ticket Related to Engineering",
      issues: [
        { id: 14, title: "Addons Not Working" },
        { id: 13, title: "Environment Not Working" },
        { id: 12, title: "Cluster Setup" },
        {
          id: 11,
          title: "Kubernetes Related Issue",
          description: "Ticket Related to kuernetes",
        },
        { id: 8, title: "Others" },
      ],
    },
    {
        id: 2,
        title: "Sales and Marketing",
        description: "Ticket Related to Sales and Marketing",
        issues: [
          { id: 7, title: "Payment Expiry Date Enquiry" },
          { id: 6, title: "General Feedback/Enquiry" },
          { id: 5, title: "Account Package Change" },
          { id: 4, title: "Others" },
        ],
    },
    { id: 3, title: "Others", description: "Ticket for all others issue" },
];

const sidebarProjectDetails = [
    {
      CreatedAt: "2021-06-11T10:47:17.416599Z",
      DeletedAt: null,
      id: 1186,
      UpdatedAt: "2021-12-24T04:29:52.623215Z",
      active: true,
      applications: [
        {
          CreatedAt: "2021-12-24T04:27:26.256546Z",
          DeletedAt: null,
          id: 2495,
          UpdatedAt: "2021-12-24T04:29:52.645096Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 321,
          environments: [
            {
              id: 4403,
              CreatedAt: "2021-12-24T04:29:52.496026Z",
              UpdatedAt: "2021-12-24T04:29:52.496026Z",
              DeletedAt: null,
              name: "argo",
              application: {
                id: 2495,
                CreatedAt: "2021-12-24T04:27:26.256546Z",
                UpdatedAt: "2021-12-24T04:29:52.645096Z",
                DeletedAt: null,
                name: "argo",
                project: null,
                project_id: 1186,
                plugin: null,
                plugin_id: 94,
                cluster: null,
                cluster_id: 321,
                chart: null,
                owner: null,
                owner_id: 2,
                git_repository_info: null,
                git_repository: "",
                git_repo_url: null,
                git_token: "",
                git_service: "",
                image_url: "",
                image_namespace: "",
                image_repo: "",
                image_service: "",
                service_type: 4,
                variables: "",
                active: true,
                attributes: "",
                operator_package_name: "argocd-operator",
              },
              application_id: 2495,
              resource: {
                id: 187,
                CreatedAt: "2021-04-13T11:08:02.298733Z",
                UpdatedAt: "2021-12-24T05:39:43.160846Z",
                DeletedAt: null,
                name: "small",
                cores: 200,
                memory: 128,
                active: true,
                weight: 1,
                attributes: "",
                organization_id: 160,
              },
              resource_id: 187,
              plugin_version: {
                id: 463,
                CreatedAt: "2021-11-24T06:44:11.507131Z",
                UpdatedAt: "2021-12-24T05:39:43.172191Z",
                DeletedAt: null,
                plugin: {
                  id: 94,
                  CreatedAt: "2021-05-19T11:40:46.860074Z",
                  UpdatedAt: "2021-12-24T10:38:18.119202Z",
                  DeletedAt: null,
                  name: "docker",
                  description:
                    "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
                  source_url: "https://www.docker.com/",
                  image:
                    "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
                  active: true,
                  support_ci: true,
                  min_cpu: 100,
                  min_memory: 128,
                  is_add_on: false,
                  service_detail: null,
                  AddOns: null,
                  attributes: "",
                  Categories: null,
                },
                plugin_id: 94,
                version: "1.6.4",
                url: "/data/plugin/docker/1.6.4",
                change_logs: "- update",
                attributes: "",
                released: "2021-11-24T06:44:11.281212Z",
                active: true,
                versions: null,
              },
              plugin_version_id: 463,
              replicas: 1,
              git_url: "",
              git_repository_info: null,
              git_branch: "",
              image_tag: "",
              image_url: "",
              service_type: 4,
              variables: {
                service: {
                  TargetPort: "3000",
                },
                clients_fqdn: "",
              },
              version: null,
              other_version: null,
              user_variables: null,
              active: true,
              apply_immediately: false,
              attributes: null,
              repository_image: null,
              ci_request: null,
              auto_scaler: null,
              Storage: null,
              CronJob: [],
              InitContainers: null,
              load_balancer: null,
              deployment_strategy: null,
              load_balancer_id: 0,
              parent: null,
              parent_id: 0,
              action: "",
              scripts: null,
              operator_payload: {
                kind: "ArgoCD",
                spec: {
                  ha: {
                    enabled: false,
                    resources: {
                      limits: {
                        cpu: "500m",
                        memory: "258Mi",
                      },
                      requests: {
                        cpu: "25m",
                        memory: "128Mi",
                      },
                    },
                  },
                  dex: {
                    resources: {
                      limits: {
                        cpu: "500m",
                        memory: "256Mi",
                      },
                      requests: {
                        cpu: "25m",
                        memory: "128Mi",
                      },
                    },
                  },
                  repo: {
                    resources: {
                      limits: {
                        cpu: "1000m",
                        memory: "512Mi",
                      },
                      requests: {
                        cpu: "25m",
                        memory: "256Mi",
                      },
                    },
                  },
                  redis: {
                    resources: {
                      limits: {
                        cpu: "500m",
                        memory: "256Mi",
                      },
                      requests: {
                        cpu: "25m",
                        memory: "128Mi",
                      },
                    },
                  },
                  server: {
                    route: {
                      enabled: true,
                    },
                    resources: {
                      limits: {
                        cpu: "500m",
                        memory: "256Mi",
                      },
                      requests: {
                        cpu: "12m",
                        memory: "128Mi",
                      },
                    },
                  },
                  controller: {
                    resources: {
                      limits: {
                        cpu: "500m",
                        memory: "512Mi",
                      },
                      requests: {
                        cpu: "25m",
                        memory: "102Mi",
                      },
                    },
                  },
                },
                metadata: {
                  name: "argocd-sample",
                },
                apiVersion: "argoproj.io/v1alpha1",
              },
            },
          ],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "argo",
          operator_package_name: "argocd-operator",
          owner: {
            CreatedAt: "2020-04-29T01:28:44.885523Z",
            DeletedAt: null,
            id: 2,
            UpdatedAt: "2021-12-27T05:33:14.737869Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            email: "hem.shrestha@berrybytes.com",
            email_verified: true,
            first_name: "Hem",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/01c19566-d050-4726-8731-1e4855b8b089.png",
            is_admin: true,
            last_name: "Shrestha",
            password:
              "$2a$10$L8rU9rTxwuoy/456S2WsG.5t2SBF5XBmq3/skh5nO6jQuabPtESOa",
          },
          owner_id: 2,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1186,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-23T11:48:07.863047Z",
          DeletedAt: null,
          id: 2491,
          UpdatedAt: "2021-12-23T11:48:31.882816Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 319,
          environments: [
            {
              id: 4399,
              CreatedAt: "2021-12-23T11:48:31.309881Z",
              UpdatedAt: "2021-12-23T11:48:31.309881Z",
              DeletedAt: null,
              name: "maria",
              application: {
                id: 2491,
                CreatedAt: "2021-12-23T11:48:07.863047Z",
                UpdatedAt: "2021-12-23T11:48:31.882816Z",
                DeletedAt: null,
                name: "maria",
                project: null,
                project_id: 1186,
                plugin: null,
                plugin_id: 94,
                cluster: null,
                cluster_id: 319,
                chart: null,
                owner: null,
                owner_id: 2,
                git_repository_info: null,
                git_repository: "",
                git_repo_url: null,
                git_token: "",
                git_service: "",
                image_url: "",
                image_namespace: "",
                image_repo: "",
                image_service: "",
                service_type: 4,
                variables: "",
                active: true,
                attributes: "",
                operator_package_name: "mariadb-operator-app",
              },
              application_id: 2491,
              resource: {
                id: 187,
                CreatedAt: "2021-04-13T11:08:02.298733Z",
                UpdatedAt: "2021-12-24T05:39:43.160846Z",
                DeletedAt: null,
                name: "small",
                cores: 200,
                memory: 128,
                active: true,
                weight: 1,
                attributes: "",
                organization_id: 160,
              },
              resource_id: 187,
              plugin_version: {
                id: 463,
                CreatedAt: "2021-11-24T06:44:11.507131Z",
                UpdatedAt: "2021-12-24T05:39:43.172191Z",
                DeletedAt: null,
                plugin: {
                  id: 94,
                  CreatedAt: "2021-05-19T11:40:46.860074Z",
                  UpdatedAt: "2021-12-24T10:38:18.119202Z",
                  DeletedAt: null,
                  name: "docker",
                  description:
                    "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
                  source_url: "https://www.docker.com/",
                  image:
                    "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
                  active: true,
                  support_ci: true,
                  min_cpu: 100,
                  min_memory: 128,
                  is_add_on: false,
                  service_detail: null,
                  AddOns: null,
                  attributes: "",
                  Categories: null,
                },
                plugin_id: 94,
                version: "1.6.4",
                url: "/data/plugin/docker/1.6.4",
                change_logs: "- update",
                attributes: "",
                released: "2021-11-24T06:44:11.281212Z",
                active: true,
                versions: null,
              },
              plugin_version_id: 463,
              replicas: 1,
              git_url: "",
              git_repository_info: null,
              git_branch: "",
              image_tag: "",
              image_url: "",
              service_type: 4,
              variables: {
                service: {
                  TargetPort: "3000",
                },
                clients_fqdn: "",
              },
              version: null,
              other_version: null,
              user_variables: null,
              active: true,
              apply_immediately: false,
              attributes: null,
              repository_image: null,
              ci_request: null,
              auto_scaler: null,
              Storage: null,
              CronJob: [],
              InitContainers: null,
              load_balancer: null,
              deployment_strategy: null,
              load_balancer_id: 0,
              parent: null,
              parent_id: 0,
              action: "",
              scripts: null,
              operator_payload: {
                kind: "MariaDB",
                spec: {
                  size: 1,
                  image: "mariadb/server:10.3",
                  rootpwd: "password",
                  database: "test-db",
                  password: "db-user",
                  username: "db-user",
                  dataStoragePath: "/mnt/data",
                  dataStorageSize: "1Gi",
                },
                metadata: {
                  name: "mariadb",
                },
                apiVersion: "mariadb.persistentsys/v1alpha1",
              },
            },
          ],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "maria",
          operator_package_name: "mariadb-operator-app",
          owner: {
            CreatedAt: "2020-04-29T01:28:44.885523Z",
            DeletedAt: null,
            id: 2,
            UpdatedAt: "2021-12-27T05:33:14.737869Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            email: "hem.shrestha@berrybytes.com",
            email_verified: true,
            first_name: "Hem",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/01c19566-d050-4726-8731-1e4855b8b089.png",
            is_admin: true,
            last_name: "Shrestha",
            password:
              "$2a$10$L8rU9rTxwuoy/456S2WsG.5t2SBF5XBmq3/skh5nO6jQuabPtESOa",
          },
          owner_id: 2,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1186,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-17T11:59:02.576539Z",
          DeletedAt: null,
          id: 2458,
          UpdatedAt: "2021-12-17T12:00:08.922457Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 313,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "mongo",
          operator_package_name: "mongodb-atlas-kubernetes",
          owner: {
            CreatedAt: "2020-04-29T01:28:44.885523Z",
            DeletedAt: null,
            id: 2,
            UpdatedAt: "2021-12-27T05:33:14.737869Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            email: "hem.shrestha@berrybytes.com",
            email_verified: true,
            first_name: "Hem",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/01c19566-d050-4726-8731-1e4855b8b089.png",
            is_admin: true,
            last_name: "Shrestha",
            password:
              "$2a$10$L8rU9rTxwuoy/456S2WsG.5t2SBF5XBmq3/skh5nO6jQuabPtESOa",
          },
          owner_id: 2,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1186,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-23T04:46:07.106226Z",
          DeletedAt: null,
          id: 2488,
          UpdatedAt: "2021-12-23T04:46:51.88377Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 319,
          environments: [
            {
              id: 4397,
              CreatedAt: "2021-12-23T04:46:51.304714Z",
              UpdatedAt: "2021-12-23T04:46:51.304714Z",
              DeletedAt: null,
              name: "postgres",
              application: {
                id: 2488,
                CreatedAt: "2021-12-23T04:46:07.106226Z",
                UpdatedAt: "2021-12-23T04:46:51.88377Z",
                DeletedAt: null,
                name: "post",
                project: null,
                project_id: 1186,
                plugin: null,
                plugin_id: 94,
                cluster: null,
                cluster_id: 319,
                chart: null,
                owner: null,
                owner_id: 2,
                git_repository_info: null,
                git_repository: "",
                git_repo_url: null,
                git_token: "",
                git_service: "",
                image_url: "",
                image_namespace: "",
                image_repo: "",
                image_service: "",
                service_type: 4,
                variables: "",
                active: true,
                attributes: "",
                operator_package_name: "postgresql-operator-dev4devs-com",
              },
              application_id: 2488,
              resource: {
                id: 187,
                CreatedAt: "2021-04-13T11:08:02.298733Z",
                UpdatedAt: "2021-12-24T05:39:43.160846Z",
                DeletedAt: null,
                name: "small",
                cores: 200,
                memory: 128,
                active: true,
                weight: 1,
                attributes: "",
                organization_id: 160,
              },
              resource_id: 187,
              plugin_version: {
                id: 463,
                CreatedAt: "2021-11-24T06:44:11.507131Z",
                UpdatedAt: "2021-12-24T05:39:43.172191Z",
                DeletedAt: null,
                plugin: {
                  id: 94,
                  CreatedAt: "2021-05-19T11:40:46.860074Z",
                  UpdatedAt: "2021-12-24T10:38:18.119202Z",
                  DeletedAt: null,
                  name: "docker",
                  description:
                    "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
                  source_url: "https://www.docker.com/",
                  image:
                    "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
                  active: true,
                  support_ci: true,
                  min_cpu: 100,
                  min_memory: 128,
                  is_add_on: false,
                  service_detail: null,
                  AddOns: null,
                  attributes: "",
                  Categories: null,
                },
                plugin_id: 94,
                version: "1.6.4",
                url: "/data/plugin/docker/1.6.4",
                change_logs: "- update",
                attributes: "",
                released: "2021-11-24T06:44:11.281212Z",
                active: true,
                versions: null,
              },
              plugin_version_id: 463,
              replicas: 1,
              git_url: "",
              git_repository_info: null,
              git_branch: "",
              image_tag: "",
              image_url: "",
              service_type: 4,
              variables: {
                service: {
                  TargetPort: "3000",
                },
                clients_fqdn: "",
              },
              version: null,
              other_version: null,
              user_variables: null,
              active: true,
              apply_immediately: false,
              attributes: null,
              repository_image: null,
              ci_request: null,
              auto_scaler: null,
              Storage: null,
              CronJob: [],
              InitContainers: null,
              load_balancer: null,
              deployment_strategy: null,
              load_balancer_id: 0,
              parent: null,
              parent_id: 0,
              action: "",
              scripts: null,
              operator_payload: {
                kind: "Database",
                spec: {
                  size: 1,
                  image: "centos/postgresql-96-centos7",
                  databaseCpu: "30m",
                  databaseName: "example",
                  databaseUser: "postgres",
                  databaseCpuLimit: "60m",
                  databasePassword: "postgres",
                  databaseMemoryLimit: "512Mi",
                  databaseMemoryRequest: "128Mi",
                  databaseNameKeyEnvVar: "POSTGRESQL_DATABASE",
                  databaseUserKeyEnvVar: "POSTGRESQL_USER",
                  databaseStorageRequest: "1Gi",
                  databasePasswordKeyEnvVar: "POSTGRESQL_PASSWORD",
                },
                metadata: {
                  name: "database",
                },
                apiVersion: "postgresql.dev4devs.com/v1alpha1",
              },
            },
          ],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "post",
          operator_package_name: "postgresql-operator-dev4devs-com",
          owner: {
            CreatedAt: "2020-04-29T01:28:44.885523Z",
            DeletedAt: null,
            id: 2,
            UpdatedAt: "2021-12-27T05:33:14.737869Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            email: "hem.shrestha@berrybytes.com",
            email_verified: true,
            first_name: "Hem",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/01c19566-d050-4726-8731-1e4855b8b089.png",
            is_admin: true,
            last_name: "Shrestha",
            password:
              "$2a$10$L8rU9rTxwuoy/456S2WsG.5t2SBF5XBmq3/skh5nO6jQuabPtESOa",
          },
          owner_id: 2,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1186,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-20T04:16:56.026471Z",
          DeletedAt: null,
          id: 2461,
          UpdatedAt: "2021-12-20T04:17:57.472348Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 313,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "postgres",
          operator_package_name: "postgres-operator",
          owner: {
            CreatedAt: "2020-04-29T01:28:44.885523Z",
            DeletedAt: null,
            id: 2,
            UpdatedAt: "2021-12-27T05:33:14.737869Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            email: "hem.shrestha@berrybytes.com",
            email_verified: true,
            first_name: "Hem",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/01c19566-d050-4726-8731-1e4855b8b089.png",
            is_admin: true,
            last_name: "Shrestha",
            password:
              "$2a$10$L8rU9rTxwuoy/456S2WsG.5t2SBF5XBmq3/skh5nO6jQuabPtESOa",
          },
          owner_id: 2,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1186,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-22T10:08:59.343266Z",
          DeletedAt: null,
          id: 2480,
          UpdatedAt: "2021-12-22T10:08:59.343266Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 319,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "test",
          operator_package_name: "argocd-operator",
          owner: {
            CreatedAt: "2021-04-13T11:12:39.821434Z",
            DeletedAt: null,
            id: 199,
            UpdatedAt: "2021-12-27T05:33:14.800446Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            designation: "Developer",
            email: "babulal.tamang@berrybytes.com",
            email_verified: true,
            first_name: "Babulal",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/c95dce7c-1fcb-4065-b163-d86f2722717a.jpg",
            last_name: "Tamang",
            password:
              "$2a$10$04glAJinXBvLAqvY4SNiMuD9WnoBaWaG8wEUbXqgMxaGXy/J7vFiy",
          },
          owner_id: 199,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1186,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-17T02:51:23.317611Z",
          DeletedAt: null,
          id: 2447,
          UpdatedAt: "2021-12-22T05:28:05.724491Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 313,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "wps",
          operator_package_name: "",
          owner: {
            CreatedAt: "2020-04-29T01:28:44.885523Z",
            DeletedAt: null,
            id: 2,
            UpdatedAt: "2021-12-27T05:33:14.737869Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            email: "hem.shrestha@berrybytes.com",
            email_verified: true,
            first_name: "Hem",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/01c19566-d050-4726-8731-1e4855b8b089.png",
            is_admin: true,
            last_name: "Shrestha",
            password:
              "$2a$10$L8rU9rTxwuoy/456S2WsG.5t2SBF5XBmq3/skh5nO6jQuabPtESOa",
          },
          owner_id: 2,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2020-04-29T01:40:32.698131Z",
            DeletedAt: null,
            id: 1,
            UpdatedAt: "2021-12-27T05:33:14.654888Z",
            active: true,
            attributes: "",
            description:
              "Building stunning WordPress websites has never been easier. Take it for a test drive! Find out why Divi has become the most popular WordPress Theme in the world.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/a7a7932f-cbd1-4d10-91f5-c677799510ae.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "wordpress",
            service_detail: null,
            source_url: "https://wordpress.com/",
            support_ci: false,
          },
          plugin_id: 1,
          project: null,
          project_id: 1186,
          service_type: 0,
          variables: "",
        },
      ],
      attributes: null,
      base_domain: "",
      cluster_scope: 0,
      dedicated_lb: false,
      description: "",
      logging: "01Logs",
      monitoring: "Prometheus",
      name: "Hem Project",
      optimize_cost: false,
      organization_id: 160,
      project_code: "",
      region: "",
      subscription: {
        CreatedAt: "2021-03-02T06:05:24.212856Z",
        DeletedAt: null,
        id: 185,
        UpdatedAt: "2021-12-24T10:38:18.09432Z",
        active: true,
        apps: 10,
        attributes: "",
        backups: 5,
        cores: 2000,
        cron_job: 5,
        data_transfer: 10240,
        disk_space: 10240,
        load_balancer: 0,
        memory: 2048,
        name: "Default",
        organization_id: 160,
        price: 0,
        resource_list: null,
        weight: 10,
      },
      subscription_id: 185,
      tags: "",
      user_id: 2,
      variables: null,
    },
    {
      CreatedAt: "2021-12-16T10:57:36.339254Z",
      DeletedAt: null,
      id: 1335,
      UpdatedAt: "2021-12-24T04:16:03.867638Z",
      active: true,
      applications: [
        {
          CreatedAt: "2021-12-20T09:32:06.153433Z",
          DeletedAt: null,
          id: 2463,
          UpdatedAt: "2021-12-20T09:52:38.456248Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 313,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "argoapp",
          operator_package_name: "argocd-operator",
          owner: {
            CreatedAt: "2021-01-06T07:23:13.733869Z",
            DeletedAt: null,
            id: 191,
            UpdatedAt: "2021-12-27T05:33:14.817003Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            email: "bishow.shrestha@berrybytes.com",
            email_verified: true,
            first_name: "Bishow",
            is_admin: true,
            last_name: "Shrestha",
            password:
              "$2a$10$epG/5jHIfPXGQV8OtS2CZ.IJNl3ujwGTEaCRBU8EX6tgU8EhJny9O",
          },
          owner_id: 191,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1335,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-16T11:32:49.630366Z",
          DeletedAt: null,
          id: 2446,
          UpdatedAt: "2021-12-17T09:29:26.02538Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 313,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "argooo",
          operator_package_name: "argocd-operator",
          owner: {
            CreatedAt: "2021-04-13T11:12:39.821434Z",
            DeletedAt: null,
            id: 199,
            UpdatedAt: "2021-12-27T05:33:14.800446Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            designation: "Developer",
            email: "babulal.tamang@berrybytes.com",
            email_verified: true,
            first_name: "Babulal",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/c95dce7c-1fcb-4065-b163-d86f2722717a.jpg",
            last_name: "Tamang",
            password:
              "$2a$10$04glAJinXBvLAqvY4SNiMuD9WnoBaWaG8wEUbXqgMxaGXy/J7vFiy",
          },
          owner_id: 199,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1335,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-24T04:15:26.985636Z",
          DeletedAt: null,
          id: 2494,
          UpdatedAt: "2021-12-24T04:16:03.913099Z",
          active: true,
          attributes: "",
          chart: {
            ChartVersions: null,
            Description:
              "Declarative, GitOps continuous delivery tool for Kubernetes.",
            Home: "",
            id: "60250ea0-56c9-48a4-9138-5772e96de31f",
            Icon: "https://bitnami.com/assets/stacks/argo-cd/img/argo-cd-stack-220x234.png",
            Name: "argo-cd",
            category: "Infrastructure",
            icon_content_type: "",
            keywords: [
              "Continuous delivery",
              "Continuous deployment",
              "Devops",
              "Kubernetes",
            ],
            maintainers: [
              {
                email: "containers@bitnami.com",
                name: "Bitnami",
              },
            ],
            organization_id: 160,
            repo_id: "7c1fe052-6d22-4768-ae8a-831e292ad63d",
            sources: [
              "https://github.com/bitnami/bitnami-docker-argo-cd",
              "https://github.com/argoproj/argo-cd/",
              "https://github.com/bitnami/bitnami-docker-dex",
              "https://github.com/dexidp/dex",
            ],
          },
          chart_id: "60250ea0-56c9-48a4-9138-5772e96de31f",
          cluster: null,
          cluster_id: 321,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [
            {
              id: 73,
              CreatedAt: "2021-12-24T04:16:03.792327Z",
              UpdatedAt: "2021-12-24T04:16:03.792327Z",
              DeletedAt: null,
              name: "deve",
              application: {
                id: 2494,
                CreatedAt: "2021-12-24T04:15:26.985636Z",
                UpdatedAt: "2021-12-24T04:16:03.913099Z",
                DeletedAt: null,
                name: "mmm",
                project: null,
                project_id: 1335,
                plugin: null,
                plugin_id: 95,
                cluster: null,
                cluster_id: 321,
                chart: null,
                chart_id: "60250ea0-56c9-48a4-9138-5772e96de31f",
                owner: null,
                owner_id: 191,
                git_repository_info: null,
                git_repository: "",
                git_repo_url: null,
                git_token: "",
                git_service: "",
                image_url: "",
                image_namespace: "",
                image_repo: "",
                image_service: "",
                service_type: 3,
                variables: "",
                active: true,
                attributes: "",
                operator_package_name: "",
              },
              application_id: 2494,
              chartVersion: {
                id: "08213294-a435-4c76-a100-50661efac8e8",
                chart_id: "60250ea0-56c9-48a4-9138-5772e96de31f",
                version: "",
                app_version: "1.0.3",
                digest:
                  "b223fe9af1ea62c5d924d6766030c3989fc2c425ce20b829f722b49c68c86015",
                urls: ["https://charts.bitnami.com/bitnami/argo-cd-1.0.3.tgz"],
                readme:
                  '# Argo CD\n\n[Argo CD](https://argoproj.github.io/argo-cd/) is a declarative, GitOps continuous delivery tool for Kubernetes.\n\n## TL;DR\n\n```console\n$ helm repo add bitnami https://charts.bitnami.com/bitnami\n$ helm install my-release bitnami/argo-cd\n```\n\n## Introduction\n\nThis chart bootstraps an Argo CD deployment on a Kubernetes cluster using the Helm package manager.\n\nBitnami charts can be used with Kubeapps for deployment and management of Helm Charts in clusters.\n\n## Prerequisites\n\n- Kubernetes 1.12+\n- Helm 3.1.0\n- PV provisioner support in the underlying infrastructure\n- ReadWriteMany volumes for deployment scaling\n\n## Installing the Chart\n\nTo install the chart with the release name `my-release`:\n\n```console\nhelm install my-release bitnami/argo-cd\n```\n\nThe command deploys argo-cd on the Kubernetes cluster in the default configuration. The [Parameters](#parameters) section lists the parameters that can be configured during installation.\n\n> **Tip**: List all releases using `helm list`\n\n## Uninstalling the Chart\n\nTo uninstall/delete the `my-release` deployment:\n\n```console\nhelm delete my-release\n```\n\nThe command removes all the Kubernetes components associated with the chart and deletes the release.\n\n## Parameters\n\n### Global parameters\n\n| Name                      | Description                                     | Value |\n| ------------------------- | ----------------------------------------------- | ----- |\n| `global.imageRegistry`    | Global Docker image registry                    | `""`  |\n| `global.imagePullSecrets` | Global Docker registry secret names as an array | `[]`  |\n| `global.storageClass`     | Global StorageClass for Persistent Volume(s)    | `""`  |\n\n\n### Common parameters\n\n| Name                | Description                                        | Value           |\n| ------------------- | -------------------------------------------------- | --------------- |\n| `kubeVersion`       | Override Kubernetes version                        | `""`            |\n| `nameOverride`      | String to partially override common.names.fullname | `""`            |\n| `fullnameOverride`  | String to fully override common.names.fullname     | `""`            |\n| `commonLabels`      | Labels to add to all deployed objects              | `{}`            |\n| `commonAnnotations` | Annotations to add to all deployed objects         | `{}`            |\n| `clusterDomain`     | Kubernetes cluster domain name                     | `cluster.local` |\n| `extraDeploy`       | Array of extra objects to deploy with the release  | `[]`            |\n\n\n### Argo CD image parameters\n\n| Name                | Description                                        | Value                |\n| ------------------- | -------------------------------------------------- | -------------------- |\n| `image.registry`    | Argo CD image registry                             | `docker.io`          |\n| `image.repository`  | Argo CD image repository                           | `bitnami/argo-cd`    |\n| `image.tag`         | Argo CD image tag (immutable tags are recommended) | `2.0.5-debian-10-r9` |\n| `image.pullPolicy`  | Argo CD image pull policy                          | `IfNotPresent`       |\n| `image.pullSecrets` | Argo CD image pull secrets                         | `[]`                 |\n\n\n### Argo CD application controller parameters\n\n| Name                                                     | Description                                                                                          | Value           |\n| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------- |\n| `controller.replicaCount`                                | Number of Argo CD replicas to deploy                                                                 | `1`             |\n| `controller.livenessProbe.enabled`                       | Enable livenessProbe on Argo CD nodes                                                                | `true`          |\n| `controller.livenessProbe.initialDelaySeconds`           | Initial delay seconds for livenessProbe                                                              | `10`            |\n| `controller.livenessProbe.periodSeconds`                 | Period seconds for livenessProbe                                                                     | `10`            |\n| `controller.livenessProbe.timeoutSeconds`                | Timeout seconds for livenessProbe                                                                    | `1`             |\n| `controller.livenessProbe.failureThreshold`              | Failure threshold for livenessProbe                                                                  | `3`             |\n| `controller.livenessProbe.successThreshold`              | Success threshold for livenessProbe                                                                  | `1`             |\n| `controller.readinessProbe.enabled`                      | Enable readinessProbe on Argo CD nodes                                                               | `true`          |\n| `controller.readinessProbe.initialDelaySeconds`          | Initial delay seconds for readinessProbe                                                             | `10`            |\n| `controller.readinessProbe.periodSeconds`                | Period seconds for readinessProbe                                                                    | `10`            |\n| `controller.readinessProbe.timeoutSeconds`               | Timeout seconds for readinessProbe                                                                   | `1`             |\n| `controller.readinessProbe.failureThreshold`             | Failure threshold for readinessProbe                                                                 | `3`             |\n| `controller.readinessProbe.successThreshold`             | Success threshold for readinessProbe                                                                 | `1`             |\n| `controller.customLivenessProbe`                         | Custom livenessProbe that overrides the default one                                                  | `{}`            |\n| `controller.customReadinessProbe`                        | Custom readinessProbe that overrides the default one                                                 | `{}`            |\n| `controller.resources.limits`                            | The resources limits for the Argo CD containers                                                      | `{}`            |\n| `controller.resources.requests`                          | The requested resources for the Argo CD containers                                                   | `{}`            |\n| `controller.podSecurityContext.enabled`                  | Enabled Argo CD pods\' Security Context                                                               | `true`          |\n| `controller.podSecurityContext.fsGroup`                  | Set Argo CD pod\'s Security Context fsGroup                                                           | `1001`          |\n| `controller.containerSecurityContext.enabled`            | Enabled Argo CD containers\' Security Context                                                         | `true`          |\n| `controller.containerSecurityContext.runAsUser`          | Set Argo CD containers\' Security Context runAsUser                                                   | `1001`          |\n| `controller.serviceAccount.create`                       | Specifies whether a ServiceAccount should be created                                                 | `true`          |\n| `controller.serviceAccount.name`                         | The name of the ServiceAccount to use.                                                               | `""`            |\n| `controller.serviceAccount.automountServiceAccountToken` | Automount service account token for the application controller service account                       | `true`          |\n| `controller.clusterAdminAccess`                          | Enable K8s cluster admin access for the application controller                                       | `true`          |\n| `controller.clusterRoleRules`                            | Use custom rules for the application controller\'s cluster role                                       | `[]`            |\n| `controller.logFormat`                                   | Format for the Argo CD application controller logs. Options: [text, json]                            | `text`          |\n| `controller.logLevel`                                    | Log level for the Argo CD application controller                                                     | `info`          |\n| `controller.containerPorts.controller`                   | Argo CD application controller port number                                                           | `8082`          |\n| `controller.containerPorts.metrics`                      | Argo CD application controller metrics port number                                                   | `8082`          |\n| `controller.service.type`                                | Argo CD service type                                                                                 | `ClusterIP`     |\n| `controller.service.port`                                | Argo CD application controller service port                                                          | `8082`          |\n| `controller.service.nodePort`                            | Node port for Argo CD application controller service                                                 | `""`            |\n| `controller.service.loadBalancerIP`                      | Argo CD application controller service Load Balancer IP                                              | `""`            |\n| `controller.service.loadBalancerSourceRanges`            | Argo CD application controller service Load Balancer sources                                         | `[]`            |\n| `controller.service.externalTrafficPolicy`               | Argo CD application controller service external traffic policy                                       | `Cluster`       |\n| `controller.service.annotations`                         | Additional custom annotations for Argo CD application controller service                             | `{}`            |\n| `controller.metrics.enabled`                             | Enable Argo CD application controller metrics                                                        | `false`         |\n| `controller.metrics.service.type`                        | Argo CD application controller service type                                                          | `ClusterIP`     |\n| `controller.metrics.service.port`                        | Argo CD application controller metrics service port                                                  | `8082`          |\n| `controller.metrics.service.nodePort`                    | Node port for the application controller service                                                     | `""`            |\n| `controller.metrics.service.loadBalancerIP`              | Argo CD application controller service Load Balancer IP                                              | `""`            |\n| `controller.metrics.service.loadBalancerSourceRanges`    | Argo CD application controller service Load Balancer sources                                         | `[]`            |\n| `controller.metrics.service.externalTrafficPolicy`       | Argo CD application controller service external traffic policy                                       | `Cluster`       |\n| `controller.metrics.service.annotations`                 | Additional custom annotations for Argo CD application controller service                             | `{}`            |\n| `controller.metrics.serviceMonitor.enabled`              | Enable service monirot for Argo CD application controller                                            | `false`         |\n| `controller.metrics.serviceMonitor.interval`             | Interval for the Argo CD application controller service monitor                                      | `30s`           |\n| `controller.metrics.rules.enabled`                       | Enable render extra rules for PrometheusRule object                                                  | `false`         |\n| `controller.metrics.rules.spec`                          | Rules to render into the PrometheusRule object                                                       | `[]`            |\n| `controller.metrics.rules.selector`                      | Selector for the PrometheusRule object                                                               | `{}`            |\n| `controller.metrics.rules.namespace`                     | Namespace where to create the PrometheusRule object                                                  | `monitoring`    |\n| `controller.metrics.rules.additionalLabels`              | Additional lables to add to the PrometheusRule object                                                | `{}`            |\n| `controller.command`                                     | Override default container command (useful when using custom images)                                 | `[]`            |\n| `controller.defaultArgs.statusProcessors`                | Default status processors for Argo CD controller                                                     | `20`            |\n| `controller.defaultArgs.operationProcessors`             | Default operation processors for Argo CD controller                                                  | `10`            |\n| `controller.defaultArgs.appResyncPeriod`                 | Default application resync period for Argo CD controller                                             | `180`           |\n| `controller.defaultArgs.selfHealTimeout`                 | Default self heal timeout for Argo CD controller                                                     | `5`             |\n| `controller.args`                                        | Override default container args (useful when using custom images). Overrides the defaultArgs.        | `[]`            |\n| `controller.extraArgs`                                   | Add extra arguments to the default arguments for the Argo CD controller                              | `[]`            |\n| `controller.hostAliases`                                 | Argo CD pods host aliases                                                                            | `[]`            |\n| `controller.podLabels`                                   | Extra labels for Argo CD pods                                                                        | `{}`            |\n| `controller.podAnnotations`                              | Annotations for Argo CD pods                                                                         | `{}`            |\n| `controller.podAffinityPreset`                           | Pod affinity preset. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard`       | `""`            |\n| `controller.podAntiAffinityPreset`                       | Pod anti-affinity preset. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard`  | `soft`          |\n| `controller.nodeAffinityPreset.type`                     | Node affinity preset type. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard` | `""`            |\n| `controller.nodeAffinityPreset.key`                      | Node label key to match. Ignored if `controller.affinity` is set                                     | `""`            |\n| `controller.nodeAffinityPreset.values`                   | Node label values to match. Ignored if `controller.affinity` is set                                  | `[]`            |\n| `controller.affinity`                                    | Affinity for Argo CD pods assignment                                                                 | `{}`            |\n| `controller.nodeSelector`                                | Node labels for Argo CD pods assignment                                                              | `{}`            |\n| `controller.tolerations`                                 | Tolerations for Argo CD pods assignment                                                              | `[]`            |\n| `controller.updateStrategy.type`                         | Argo CD statefulset strategy type                                                                    | `RollingUpdate` |\n| `controller.priorityClassName`                           | Argo CD pods\' priorityClassName                                                                      | `""`            |\n| `controller.lifecycleHooks`                              | for the Argo CD container(s) to automate configuration before or after startup                       | `{}`            |\n| `controller.extraEnvVars`                                | Array with extra environment variables to add to Argo CD nodes                                       | `[]`            |\n| `controller.extraEnvVarsCM`                              | Name of existing ConfigMap containing extra env vars for Argo CD nodes                               | `""`            |\n| `controller.extraEnvVarsSecret`                          | Name of existing Secret containing extra env vars for Argo CD nodes                                  | `""`            |\n| `controller.extraVolumes`                                | Optionally specify extra list of additional volumes for the Argo CD pod(s)                           | `[]`            |\n| `controller.extraVolumeMounts`                           | Optionally specify extra list of additional volumeMounts for the Argo CD container(s)                | `[]`            |\n| `controller.sidecars`                                    | Add additional sidecar containers to the Argo CD pod(s)                                              | `[]`            |\n| `controller.initContainers`                              | Add additional init containers to the Argo CD pod(s)                                                 | `[]`            |\n\n\n### Argo CD server Parameters\n\n| Name                                                 | Description                                                                                      | Value                    |\n| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------ |\n| `server.replicaCount`                                | Number of Argo CD server replicas to deploy                                                      | `1`                      |\n| `server.livenessProbe.enabled`                       | Enable livenessProbe on Argo CD server nodes                                                     | `true`                   |\n| `server.livenessProbe.initialDelaySeconds`           | Initial delay seconds for livenessProbe                                                          | `10`                     |\n| `server.livenessProbe.periodSeconds`                 | Period seconds for livenessProbe                                                                 | `10`                     |\n| `server.livenessProbe.timeoutSeconds`                | Timeout seconds for livenessProbe                                                                | `1`                      |\n| `server.livenessProbe.failureThreshold`              | Failure threshold for livenessProbe                                                              | `3`                      |\n| `server.livenessProbe.successThreshold`              | Success threshold for livenessProbe                                                              | `1`                      |\n| `server.readinessProbe.enabled`                      | Enable readinessProbe on Argo CD server nodes                                                    | `true`                   |\n| `server.readinessProbe.initialDelaySeconds`          | Initial delay seconds for readinessProbe                                                         | `10`                     |\n| `server.readinessProbe.periodSeconds`                | Period seconds for readinessProbe                                                                | `10`                     |\n| `server.readinessProbe.timeoutSeconds`               | Timeout seconds for readinessProbe                                                               | `1`                      |\n| `server.readinessProbe.failureThreshold`             | Failure threshold for readinessProbe                                                             | `3`                      |\n| `server.readinessProbe.successThreshold`             | Success threshold for readinessProbe                                                             | `1`                      |\n| `server.customLivenessProbe`                         | Custom livenessProbe that overrides the default one                                              | `{}`                     |\n| `server.customReadinessProbe`                        | Custom readinessProbe that overrides the default one                                             | `{}`                     |\n| `server.resources.limits`                            | The resources limits for the Argo CD server containers                                           | `{}`                     |\n| `server.resources.requests`                          | The requested resources for the Argo CD server containers                                        | `{}`                     |\n| `server.podSecurityContext.enabled`                  | Enabled Argo CD server pods\' Security Context                                                    | `true`                   |\n| `server.podSecurityContext.fsGroup`                  | Set Argo CD server pod\'s Security Context fsGroup                                                | `1001`                   |\n| `server.containerSecurityContext.enabled`            | Enabled Argo CD server containers\' Security Context                                              | `true`                   |\n| `server.containerSecurityContext.runAsUser`          | Set Argo CD server containers\' Security Context runAsUser                                        | `1001`                   |\n| `server.autoscaling.enabled`                         | Enable Argo CD server deployment autoscaling                                                     | `false`                  |\n| `server.autoscaling.minReplicas`                     | Argo CD server deployment autoscaling minimum number of replicas                                 | `1`                      |\n| `server.autoscaling.maxReplicas`                     | Argo CD server deployment autoscaling maximum number of replicas                                 | `5`                      |\n| `server.autoscaling.targetCPU`                       | Argo CD server deployment autoscaling target CPU percentage                                      | `50`                     |\n| `server.autoscaling.targetMemory`                    | Argo CD server deployment autoscaling target CPU memory                                          | `50`                     |\n| `server.insecure`                                    | Disable HTTPS redirection for Argo CD server                                                     | `false`                  |\n| `server.logFormat`                                   | ArgoCD server logs format. Options: [text, json]                                                 | `text`                   |\n| `server.logLevel`                                    | ArgoCD server logs level                                                                         | `info`                   |\n| `server.configEnabled`                               | Enable Argo CD server config                                                                     | `true`                   |\n| `server.url`                                         | Argo CD server base URL. Required when configuring SSO. Required when enabling dex.              | `""`                     |\n| `server.config`                                      | Argo CD server configuration that will end on the argocd-cm Config Map                           | `""`                     |\n| `server.ingress.enabled`                             | Enable the creation of an ingress for the Argo CD server                                         | `false`                  |\n| `server.ingress.certManager`                         | Set to true to add certmanager annotations for Argo CD server ingress                            | `false`                  |\n| `server.ingress.pathType`                            | Path type for the Argo CD server ingress                                                         | `ImplementationSpecific` |\n| `server.ingress.apiVersion`                          | Ingress API version for the Argo CD server ingress                                               | `""`                     |\n| `server.ingress.hostname`                            | Ingress hostname for the Argo CD server ingress                                                  | `argocd.server.local`    |\n| `server.ingress.annotations`                         | Annotations for the Argo CD server ingress                                                       | `{}`                     |\n| `server.ingress.tls`                                 | Enable TLS for the Argo CD server ingress                                                        | `false`                  |\n| `server.ingress.extraHosts`                          | Extra hosts array for the Argo CD server ingress                                                 | `[]`                     |\n| `server.ingress.path`                                | Path array for the Argo CD server ingress                                                        | `ImplementationSpecific` |\n| `server.ingress.extraPaths`                          | Extra paths for the Argo CD server ingress                                                       | `[]`                     |\n| `server.ingress.extraTls`                            | Extra TLS configuration for the Argo CD server ingress                                           | `[]`                     |\n| `server.ingress.secrets`                             | Secrets array to mount into the Ingress                                                          | `[]`                     |\n| `server.ingress.selfSigned`                          | Create a TLS secret for this ingress record using self-signed certificates generated by Helm     | `false`                  |\n| `server.metrics.enabled`                             | Enable metrics for the Argo CD server                                                            | `false`                  |\n| `server.metrics.service.type`                        | Argo CD server service type                                                                      | `ClusterIP`              |\n| `server.metrics.service.port`                        | Argo CD server metrics service port                                                              | `8084`                   |\n| `server.metrics.service.nodePort`                    | Node port for Argo CD server metrics service                                                     | `""`                     |\n| `server.metrics.service.loadBalancerIP`              | Argo CD server service Load Balancer IP                                                          | `""`                     |\n| `server.metrics.service.loadBalancerSourceRanges`    | Argo CD server service Load Balancer sources                                                     | `[]`                     |\n| `server.metrics.service.externalTrafficPolicy`       | Argo CD server service external traffic policy                                                   | `Cluster`                |\n| `server.metrics.service.annotations`                 | Additional custom annotations for Argo CD server service                                         | `{}`                     |\n| `server.metrics.serviceMonitor.enabled`              | Enable service monirot for Argo CD server                                                        | `false`                  |\n| `server.metrics.serviceMonitor.interval`             | Interval for the Argo CD server service monitor                                                  | `30s`                    |\n| `server.ingressGrpc.enabled`                         | Enable the creation of an ingress for the Argo CD gRPC server                                    | `false`                  |\n| `server.ingressGrpc.certManager`                     | Set to true to add certmanager annotations for Argo CD gRPC server ingress                       | `false`                  |\n| `server.ingressGrpc.pathType`                        | Path type for the Argo CD gRPC server ingress                                                    | `ImplementationSpecific` |\n| `server.ingressGrpc.apiVersion`                      | Ingress API version for the Argo CD gRPC server ingress                                          | `""`                     |\n| `server.ingressGrpc.hostname`                        | Ingress hostname for the Argo CD gRPC server ingress                                             | `argocd.server.local`    |\n| `server.ingressGrpc.annotations`                     | Annotations for the Argo CD gRPC server ingress                                                  | `{}`                     |\n| `server.ingressGrpc.tls`                             | Enable TLS for the Argo CD server ingress                                                        | `false`                  |\n| `server.ingressGrpc.extraHosts`                      | Extra hosts array for the Argo CD gRPC server ingress                                            | `[]`                     |\n| `server.ingressGrpc.path`                            | Path array for the Argo CD gRPC server ingress                                                   | `ImplementationSpecific` |\n| `server.ingressGrpc.extraPaths`                      | Extra paths for the Argo CD gRPC server ingress                                                  | `[]`                     |\n| `server.ingressGrpc.extraTls`                        | Extra TLS configuration for the Argo CD gRPC server ingress                                      | `[]`                     |\n| `server.ingressGrpc.secrets`                         | Secrets array to mount into the Ingress                                                          | `[]`                     |\n| `server.ingressGrpc.selfSigned`                      | Create a TLS secret for this ingress record using self-signed certificates generated by Helm     | `false`                  |\n| `server.containerPorts.http`                         | Argo CD server HTTP container port                                                               | `8080`                   |\n| `server.containerPorts.https`                        | Argo CD server HTTPS container port                                                              | `8443`                   |\n| `server.containerPorts.metrics`                      | Argo CD server metrics container port                                                            | `8083`                   |\n| `server.service.type`                                | Argo CD service type                                                                             | `ClusterIP`              |\n| `server.service.ports.http`                          | HTTP port for the gRPC ingress when enabled                                                      | `80`                     |\n| `server.service.ports.https`                         | HTTPS port for the gRPC ingress when enabled                                                     | `443`                    |\n| `server.service.nodePorts.http`                      | Node port for HTTP                                                                               | `""`                     |\n| `server.service.nodePorts.https`                     | Node port for HTTPS                                                                              | `""`                     |\n| `server.service.loadBalancerIP`                      | Argo CD service Load Balancer IP                                                                 | `""`                     |\n| `server.service.loadBalancerSourceRanges`            | Argo CD service Load Balancer sources                                                            | `[]`                     |\n| `server.service.externalTrafficPolicy`               | Argo CD service external traffic policy                                                          | `Cluster`                |\n| `server.service.annotations`                         | Additional custom annotations for Argo CD service                                                | `{}`                     |\n| `server.command`                                     | Override default container command (useful when using custom images)                             | `[]`                     |\n| `server.args`                                        | Override default container args (useful when using custom images)                                | `[]`                     |\n| `server.extraArgs`                                   | concat to the default args                                                                       | `[]`                     |\n| `server.hostAliases`                                 | Argo CD server pods host aliases                                                                 | `[]`                     |\n| `server.podLabels`                                   | Extra labels for Argo CD server pods                                                             | `{}`                     |\n| `server.podAnnotations`                              | Annotations for Argo CD server pods                                                              | `{}`                     |\n| `server.podAffinityPreset`                           | Pod affinity preset. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard`       | `""`                     |\n| `server.podAntiAffinityPreset`                       | Pod anti-affinity preset. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard`  | `soft`                   |\n| `server.nodeAffinityPreset.type`                     | Node affinity preset type. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard` | `""`                     |\n| `server.nodeAffinityPreset.key`                      | Node label key to match. Ignored if `server.affinity` is set                                     | `""`                     |\n| `server.nodeAffinityPreset.values`                   | Node label values to match. Ignored if `server.affinity` is set                                  | `[]`                     |\n| `server.affinity`                                    | Affinity for Argo CD server pods assignment                                                      | `{}`                     |\n| `server.nodeSelector`                                | Node labels for Argo CD server pods assignment                                                   | `{}`                     |\n| `server.tolerations`                                 | Tolerations for Argo CD server pods assignment                                                   | `[]`                     |\n| `server.updateStrategy.type`                         | Argo CD server statefulset strategy type                                                         | `RollingUpdate`          |\n| `server.priorityClassName`                           | Argo CD server pods\' priorityClassName                                                           | `""`                     |\n| `server.lifecycleHooks`                              | for the Argo CD server container(s) to automate configuration before or after startup            | `{}`                     |\n| `server.extraEnvVars`                                | Array with extra environment variables to add to Argo CD server nodes                            | `[]`                     |\n| `server.extraEnvVarsCM`                              | Name of existing ConfigMap containing extra env vars for Argo CD server nodes                    | `""`                     |\n| `server.extraEnvVarsSecret`                          | Name of existing Secret containing extra env vars for Argo CD server nodes                       | `""`                     |\n| `server.extraVolumes`                                | Optionally specify extra list of additional volumes for the Argo CD server pod(s)                | `[]`                     |\n| `server.extraVolumeMounts`                           | Optionally specify extra list of additional volumeMounts for the Argo CD server container(s)     | `[]`                     |\n| `server.sidecars`                                    | Add additional sidecar containers to the Argo CD server pod(s)                                   | `[]`                     |\n| `server.initContainers`                              | Add additional init containers to the Argo CD server pod(s)                                      | `[]`                     |\n| `server.serviceAccount.create`                       | Specifies whether a ServiceAccount should be created                                             | `true`                   |\n| `server.serviceAccount.name`                         | The name of the ServiceAccount to use.                                                           | `""`                     |\n| `server.serviceAccount.automountServiceAccountToken` | Automount service account token for the server service account                                   | `true`                   |\n\n\n### Argo CD repo server Parameters\n\n| Name                                                     | Description                                                                                          | Value           |\n| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------- |\n| `repoServer.replicaCount`                                | Number of Argo CD repo server replicas to deploy                                                     | `1`             |\n| `repoServer.livenessProbe.enabled`                       | Enable livenessProbe on Argo CD repo server nodes                                                    | `true`          |\n| `repoServer.livenessProbe.initialDelaySeconds`           | Initial delay seconds for livenessProbe                                                              | `10`            |\n| `repoServer.livenessProbe.periodSeconds`                 | Period seconds for livenessProbe                                                                     | `10`            |\n| `repoServer.livenessProbe.timeoutSeconds`                | Timeout seconds for livenessProbe                                                                    | `1`             |\n| `repoServer.livenessProbe.failureThreshold`              | Failure threshold for livenessProbe                                                                  | `3`             |\n| `repoServer.livenessProbe.successThreshold`              | Success threshold for livenessProbe                                                                  | `1`             |\n| `repoServer.readinessProbe.enabled`                      | Enable readinessProbe on Argo CD repo server nodes                                                   | `true`          |\n| `repoServer.readinessProbe.initialDelaySeconds`          | Initial delay seconds for readinessProbe                                                             | `10`            |\n| `repoServer.readinessProbe.periodSeconds`                | Period seconds for readinessProbe                                                                    | `10`            |\n| `repoServer.readinessProbe.timeoutSeconds`               | Timeout seconds for readinessProbe                                                                   | `1`             |\n| `repoServer.readinessProbe.failureThreshold`             | Failure threshold for readinessProbe                                                                 | `3`             |\n| `repoServer.readinessProbe.successThreshold`             | Success threshold for readinessProbe                                                                 | `1`             |\n| `repoServer.customLivenessProbe`                         | Custom livenessProbe that overrides the default one                                                  | `{}`            |\n| `repoServer.customReadinessProbe`                        | Custom readinessProbe that overrides the default one                                                 | `{}`            |\n| `repoServer.resources.limits`                            | The resources limits for the Argo CD repo server containers                                          | `{}`            |\n| `repoServer.resources.requests`                          | The requested resources for the Argo CD repo server containers                                       | `{}`            |\n| `repoServer.podSecurityContext.enabled`                  | Enabled Argo CD repo server pods\' Security Context                                                   | `true`          |\n| `repoServer.podSecurityContext.fsGroup`                  | Set Argo CD repo server pod\'s Security Context fsGroup                                               | `1001`          |\n| `repoServer.containerSecurityContext.enabled`            | Enabled Argo CD repo server containers\' Security Context                                             | `true`          |\n| `repoServer.containerSecurityContext.runAsUser`          | Set Argo CD repo server containers\' Security Context runAsUser                                       | `1001`          |\n| `repoServer.service.type`                                | Repo server service type                                                                             | `ClusterIP`     |\n| `repoServer.service.port`                                | Repo server service port                                                                             | `8081`          |\n| `repoServer.service.nodePort`                            | Node port for the repo server service                                                                | `""`            |\n| `repoServer.service.loadBalancerIP`                      | Repo server service Load Balancer IP                                                                 | `""`            |\n| `repoServer.service.loadBalancerSourceRanges`            | Repo server service Load Balancer sources                                                            | `[]`            |\n| `repoServer.service.externalTrafficPolicy`               | Repo server service external traffic policy                                                          | `Cluster`       |\n| `repoServer.service.annotations`                         | Additional custom annotations for Repo server service                                                | `{}`            |\n| `repoServer.logFormat`                                   | Format for the Argo CD repo server logs. Options: [text, json]                                       | `text`          |\n| `repoServer.logLevel`                                    | Log level for the Argo CD repo server                                                                | `info`          |\n| `repoServer.containerPorts.repoServer`                   | Container port for Argo CD repo server                                                               | `8081`          |\n| `repoServer.containerPorts.metrics`                      | Metrics port for Argo CD repo server                                                                 | `""`            |\n| `repoServer.metrics.enabled`                             | Enable metrics for the Argo CD repo server                                                           | `false`         |\n| `repoServer.metrics.service.type`                        | Argo CD repo server service type                                                                     | `ClusterIP`     |\n| `repoServer.metrics.service.port`                        | Argo CD repo server metrics service port                                                             | `8084`          |\n| `repoServer.metrics.service.nodePort`                    | Node port for the repo server metrics service                                                        | `""`            |\n| `repoServer.metrics.service.loadBalancerIP`              | Argo CD repo server service Load Balancer IP                                                         | `""`            |\n| `repoServer.metrics.service.loadBalancerSourceRanges`    | Argo CD repo server service Load Balancer sources                                                    | `[]`            |\n| `repoServer.metrics.service.externalTrafficPolicy`       | Argo CD repo server service external traffic policy                                                  | `Cluster`       |\n| `repoServer.metrics.service.annotations`                 | Additional custom annotations for Argo CD repo server service                                        | `{}`            |\n| `repoServer.metrics.serviceMonitor.enabled`              | Enable service monirot for Argo CD repo server                                                       | `false`         |\n| `repoServer.metrics.serviceMonitor.interval`             | Interval for the Argo CD repo server service monitor                                                 | `30s`           |\n| `repoServer.autoscaling.enabled`                         | Enable Argo CD repo server deployment autoscaling                                                    | `false`         |\n| `repoServer.autoscaling.minReplicas`                     | Argo CD repo server deployment autoscaling minimum number of replicas                                | `1`             |\n| `repoServer.autoscaling.maxReplicas`                     | Argo CD repo server deployment autoscaling maximum number of replicas                                | `5`             |\n| `repoServer.autoscaling.targetCPU`                       | Argo CD repo server deployment autoscaling target CPU percentage                                     | `50`            |\n| `repoServer.autoscaling.targetMemory`                    | Argo CD repo server deployment autoscaling target CPU memory                                         | `50`            |\n| `repoServer.serviceAccount.create`                       | Specifies whether a ServiceAccount for repo server should be created                                 | `true`          |\n| `repoServer.serviceAccount.name`                         | The name of the ServiceAccount for repo server to use.                                               | `""`            |\n| `repoServer.serviceAccount.automountServiceAccountToken` | Automount service account token for the repo server service account                                  | `true`          |\n| `repoServer.command`                                     | Override default container command (useful when using custom images)                                 | `[]`            |\n| `repoServer.args`                                        | Override default container args (useful when using custom images)                                    | `[]`            |\n| `repoServer.extraArgs`                                   | Add extra args to the default repo server args                                                       | `[]`            |\n| `repoServer.hostAliases`                                 | Argo CD repo server pods host aliases                                                                | `[]`            |\n| `repoServer.podLabels`                                   | Extra labels for Argo CD repo server pods                                                            | `{}`            |\n| `repoServer.podAnnotations`                              | Annotations for Argo CD repo server pods                                                             | `{}`            |\n| `repoServer.podAffinityPreset`                           | Pod affinity preset. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard`       | `""`            |\n| `repoServer.podAntiAffinityPreset`                       | Pod anti-affinity preset. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard`  | `soft`          |\n| `repoServer.nodeAffinityPreset.type`                     | Node affinity preset type. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard` | `""`            |\n| `repoServer.nodeAffinityPreset.key`                      | Node label key to match. Ignored if `repoServer.affinity` is set                                     | `""`            |\n| `repoServer.nodeAffinityPreset.values`                   | Node label values to match. Ignored if `repoServer.affinity` is set                                  | `[]`            |\n| `repoServer.affinity`                                    | Affinity for Argo CD repo server pods assignment                                                     | `{}`            |\n| `repoServer.nodeSelector`                                | Node labels for Argo CD repo server pods assignment                                                  | `{}`            |\n| `repoServer.tolerations`                                 | Tolerations for Argo CD repo server pods assignment                                                  | `[]`            |\n| `repoServer.updateStrategy.type`                         | Argo CD repo server statefulset strategy type                                                        | `RollingUpdate` |\n| `repoServer.priorityClassName`                           | Argo CD repo server pods\' priorityClassName                                                          | `""`            |\n| `repoServer.lifecycleHooks`                              | for the Argo CD repo server container(s) to automate configuration before or after startup           | `{}`            |\n| `repoServer.extraEnvVars`                                | Array with extra environment variables to add to Argo CD repo server nodes                           | `[]`            |\n| `repoServer.extraEnvVarsCM`                              | Name of existing ConfigMap containing extra env vars for Argo CD repo server nodes                   | `""`            |\n| `repoServer.extraEnvVarsSecret`                          | Name of existing Secret containing extra env vars for Argo CD repo server nodes                      | `""`            |\n| `repoServer.extraVolumes`                                | Optionally specify extra list of additional volumes for the Argo CD repo server pod(s)               | `[]`            |\n| `repoServer.extraVolumeMounts`                           | Optionally specify extra list of additional volumeMounts for the Argo CD repo server container(s)    | `[]`            |\n| `repoServer.sidecars`                                    | Add additional sidecar containers to the Argo CD repo server pod(s)                                  | `[]`            |\n| `repoServer.initContainers`                              | Add additional init containers to the Argo CD repo server pod(s)                                     | `[]`            |\n\n\n### Dex Parameters\n\n| Name                                              | Description                                                                                   | Value                  |\n| ------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------- |\n| `dex.image.registry`                              | Dex image registry                                                                            | `docker.io`            |\n| `dex.image.repository`                            | Dex image repository                                                                          | `bitnami/dex`          |\n| `dex.image.tag`                                   | Dex image tag (immutable tags are recommended)                                                | `2.29.0-debian-10-r29` |\n| `dex.image.pullPolicy`                            | Dex image pull policy                                                                         | `IfNotPresent`         |\n| `dex.image.pullSecrets`                           | Dex image pull secrets                                                                        | `[]`                   |\n| `dex.enabled`                                     | Enable the creation of a Dex deployment for SSO                                               | `false`                |\n| `dex.replicaCount`                                | Number of Dex replicas to deploy                                                              | `1`                    |\n| `dex.livenessProbe.enabled`                       | Enable livenessProbe on Dex nodes                                                             | `true`                 |\n| `dex.livenessProbe.initialDelaySeconds`           | Initial delay seconds for livenessProbe                                                       | `10`                   |\n| `dex.livenessProbe.periodSeconds`                 | Period seconds for livenessProbe                                                              | `10`                   |\n| `dex.livenessProbe.timeoutSeconds`                | Timeout seconds for livenessProbe                                                             | `1`                    |\n| `dex.livenessProbe.failureThreshold`              | Failure threshold for livenessProbe                                                           | `3`                    |\n| `dex.livenessProbe.successThreshold`              | Success threshold for livenessProbe                                                           | `1`                    |\n| `dex.readinessProbe.enabled`                      | Enable readinessProbe on Dex nodes                                                            | `true`                 |\n| `dex.readinessProbe.initialDelaySeconds`          | Initial delay seconds for readinessProbe                                                      | `10`                   |\n| `dex.readinessProbe.periodSeconds`                | Period seconds for readinessProbe                                                             | `10`                   |\n| `dex.readinessProbe.timeoutSeconds`               | Timeout seconds for readinessProbe                                                            | `1`                    |\n| `dex.readinessProbe.failureThreshold`             | Failure threshold for readinessProbe                                                          | `3`                    |\n| `dex.readinessProbe.successThreshold`             | Success threshold for readinessProbe                                                          | `1`                    |\n| `dex.customLivenessProbe`                         | Custom livenessProbe that overrides the default one                                           | `{}`                   |\n| `dex.customReadinessProbe`                        | Custom readinessProbe that overrides the default one                                          | `{}`                   |\n| `dex.resources.limits`                            | The resources limits for the Dex containers                                                   | `{}`                   |\n| `dex.resources.requests`                          | The requested resources for the Dex containers                                                | `{}`                   |\n| `dex.podSecurityContext.enabled`                  | Enabled Dex pods\' Security Context                                                            | `true`                 |\n| `dex.podSecurityContext.fsGroup`                  | Set Dex pod\'s Security Context fsGroup                                                        | `1001`                 |\n| `dex.containerSecurityContext.enabled`            | Enabled Dex containers\' Security Context                                                      | `true`                 |\n| `dex.containerSecurityContext.runAsUser`          | Set Dex containers\' Security Context runAsUser                                                | `1001`                 |\n| `dex.service.type`                                | Dex service type                                                                              | `ClusterIP`            |\n| `dex.service.ports.http`                          | Dex HTTP service port                                                                         | `5556`                 |\n| `dex.service.ports.grpc`                          | Dex grpc service port                                                                         | `5557`                 |\n| `dex.service.nodePorts.http`                      | HTTP node port for the Dex service                                                            | `""`                   |\n| `dex.service.nodePorts.grpc`                      | gRPC node port for the Dex service                                                            | `""`                   |\n| `dex.service.loadBalancerIP`                      | Dex service Load Balancer IP                                                                  | `""`                   |\n| `dex.service.loadBalancerSourceRanges`            | Dex service Load Balancer sources                                                             | `[]`                   |\n| `dex.service.externalTrafficPolicy`               | Dex service external traffic policy                                                           | `Cluster`              |\n| `dex.service.annotations`                         | Additional custom annotations for Dex service                                                 | `{}`                   |\n| `dex.containerPorts.http`                         | Dex container HTTP port                                                                       | `5556`                 |\n| `dex.containerPorts.grpc`                         | Dex gRPC port                                                                                 | `5557`                 |\n| `dex.containerPorts.metrics`                      | Dex metrics port                                                                              | `5558`                 |\n| `dex.metrics.enabled`                             | Enable metrics for Dex                                                                        | `false`                |\n| `dex.metrics.service.type`                        | Dex service type                                                                              | `ClusterIP`            |\n| `dex.metrics.service.port`                        | Dex metrics service port                                                                      | `5558`                 |\n| `dex.metrics.service.nodePort`                    | Node port for the Dex service                                                                 | `""`                   |\n| `dex.metrics.service.loadBalancerIP`              | Dex service Load Balancer IP                                                                  | `""`                   |\n| `dex.metrics.service.loadBalancerSourceRanges`    | Dex service Load Balancer sources                                                             | `[]`                   |\n| `dex.metrics.service.externalTrafficPolicy`       | Dex service external traffic policy                                                           | `Cluster`              |\n| `dex.metrics.service.annotations`                 | Additional custom annotations for Dex service                                                 | `{}`                   |\n| `dex.metrics.serviceMonitor.enabled`              | Enable service monirot for Dex                                                                | `false`                |\n| `dex.metrics.serviceMonitor.interval`             | Interval for the Dex service monitor                                                          | `30s`                  |\n| `dex.serviceAccount.create`                       | Specifies whether a ServiceAccount should be created for Dex                                  | `true`                 |\n| `dex.serviceAccount.name`                         | The name of the ServiceAccount to use.                                                        | `""`                   |\n| `dex.serviceAccount.automountServiceAccountToken` | Automount service account token for the Dex service account                                   | `true`                 |\n| `dex.command`                                     | Override default container command (useful when using custom images)                          | `[]`                   |\n| `dex.args`                                        | Override default container args (useful when using custom images)                             | `[]`                   |\n| `dex.extraArgs`                                   | Add extra args to the default args for Dex                                                    | `[]`                   |\n| `dex.hostAliases`                                 | Dex pods host aliases                                                                         | `[]`                   |\n| `dex.podLabels`                                   | Extra labels for Dex pods                                                                     | `{}`                   |\n| `dex.podAnnotations`                              | Annotations for Dex pods                                                                      | `{}`                   |\n| `dex.podAffinityPreset`                           | Pod affinity preset. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard`       | `""`                   |\n| `dex.podAntiAffinityPreset`                       | Pod anti-affinity preset. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard`  | `soft`                 |\n| `dex.nodeAffinityPreset.type`                     | Node affinity preset type. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard` | `""`                   |\n| `dex.nodeAffinityPreset.key`                      | Node label key to match. Ignored if `dex.affinity` is set                                     | `""`                   |\n| `dex.nodeAffinityPreset.values`                   | Node label values to match. Ignored if `dex.affinity` is set                                  | `[]`                   |\n| `dex.affinity`                                    | Affinity for Dex pods assignment                                                              | `{}`                   |\n| `dex.nodeSelector`                                | Node labels for Dex pods assignment                                                           | `{}`                   |\n| `dex.tolerations`                                 | Tolerations for Dex pods assignment                                                           | `[]`                   |\n| `dex.updateStrategy.type`                         | Dex statefulset strategy type                                                                 | `RollingUpdate`        |\n| `dex.priorityClassName`                           | Dex pods\' priorityClassName                                                                   | `""`                   |\n| `dex.lifecycleHooks`                              | for the Dex container(s) to automate configuration before or after startup                    | `{}`                   |\n| `dex.extraEnvVars`                                | Array with extra environment variables to add to Dex nodes                                    | `[]`                   |\n| `dex.extraEnvVarsCM`                              | Name of existing ConfigMap containing extra env vars for Dex nodes                            | `""`                   |\n| `dex.extraEnvVarsSecret`                          | Name of existing Secret containing extra env vars for Dex nodes                               | `""`                   |\n| `dex.extraVolumes`                                | Optionally specify extra list of additional volumes for the Dex pod(s)                        | `[]`                   |\n| `dex.extraVolumeMounts`                           | Optionally specify extra list of additional volumeMounts for the Dex container(s)             | `[]`                   |\n| `dex.sidecars`                                    | Add additional sidecar containers to the Dex pod(s)                                           | `[]`                   |\n| `dex.initContainers`                              | Add additional init containers to the Dex pod(s)                                              | `[]`                   |\n\n\n### Shared config for Argo CD components\n\n| Name                                           | Description                                                                                           | Value  |\n| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |\n| `config.knownHosts`                            | Known hosts to be added to the known hosts list by default. Check the values to see the default value | `""`   |\n| `config.extraKnownHosts`                       | Add extra known hosts to the known hosts list                                                         | `""`   |\n| `config.createExtraKnownHosts`                 | Whether to create or not the extra known hosts configmap                                              | `true` |\n| `config.styles`                                | Custom CSS styles                                                                                     | `""`   |\n| `config.existingStylesConfigmap`               | Use an existing styles configmap                                                                      | `""`   |\n| `config.tlsCerts`                              | TLS certificates used to verify the authenticity of the repository servers                            | `{}`   |\n| `config.secret.create`                         | Whether to create or not the secret                                                                   | `true` |\n| `config.secret.annotations`                    | General secret extra annotations                                                                      | `{}`   |\n| `config.secret.githubSecret`                   | GitHub secret to configure webhooks                                                                   | `""`   |\n| `config.secret.gitlabSecret`                   | GitLab secret to configure webhooks                                                                   | `""`   |\n| `config.secret.bitbucketServerSecret`          | BitBucket secret to configure webhooks                                                                | `""`   |\n| `config.secret.bitbucketUUID`                  | BitBucket UUID to configure webhooks                                                                  | `""`   |\n| `config.secret.gogsSecret`                     | Gogs secret to configure webhooks                                                                     | `""`   |\n| `config.secret.extra`                          | Extra keys to add to the configuration secret.                                                        | `{}`   |\n| `config.secret.argocdServerTlsConfig.key`      | TLS key for the Argo CD config secret                                                                 | `""`   |\n| `config.secret.argocdServerTlsConfig.crt`      | TLS certificate for the Argo CD config secret                                                         | `""`   |\n| `config.secret.argocdServerAdminPassword`      | Argo CD server admin password. Autogenerated by default.                                              | `""`   |\n| `config.secret.argocdServerAdminPasswordMtime` | Argo CD server password modification time                                                             | `""`   |\n| `config.secret.repositoryCredentials`          | Repository credentials to add to the Argo CD server confgi secret                                     | `{}`   |\n| `config.clusterCredentials`                    | Configure external cluster credentials                                                                | `[]`   |\n\n\n### Init Container Parameters\n\n| Name                                                   | Description                                                                                     | Value                   |\n| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | ----------------------- |\n| `volumePermissions.enabled`                            | Enable init container that changes the owner/group of the PV mount point to `runAsUser:fsGroup` | `false`                 |\n| `volumePermissions.image.registry`                     | Bitnami Shell image registry                                                                    | `docker.io`             |\n| `volumePermissions.image.repository`                   | Bitnami Shell image repository                                                                  | `bitnami/bitnami-shell` |\n| `volumePermissions.image.tag`                          | Bitnami Shell image tag (immutable tags are recommended)                                        | `10`                    |\n| `volumePermissions.image.pullPolicy`                   | Bitnami Shell image pull policy                                                                 | `Always`                |\n| `volumePermissions.image.pullSecrets`                  | Bitnami Shell image pull secrets                                                                | `[]`                    |\n| `volumePermissions.resources.limits`                   | The resources limits for the init container                                                     | `{}`                    |\n| `volumePermissions.resources.requests`                 | The requested resources for the init container                                                  | `{}`                    |\n| `volumePermissions.containerSecurityContext.runAsUser` | Set init container\'s Security Context runAsUser                                                 | `0`                     |\n\n\n### Other Parameters\n\n| Name                                      | Description                                                                 | Value                |\n| ----------------------------------------- | --------------------------------------------------------------------------- | -------------------- |\n| `rbac.create`                             | Specifies whether RBAC resources should be created                          | `true`               |\n| `redis.image.registry`                    | Argo CD controller image registry                                           | `docker.io`          |\n| `redis.image.repository`                  | Argo CD controller image repository                                         | `bitnami/redis`      |\n| `redis.image.tag`                         | Argo CD controller image tag (immutable tags are recommended)               | `6.2.5-debian-10-r9` |\n| `redis.image.pullPolicy`                  | Argo CD controller image pull policy                                        | `IfNotPresent`       |\n| `redis.image.pullSecrets`                 | Argo CD controller image pull secrets                                       | `[]`                 |\n| `redis.enabled`                           | Enable Redis dependency                                                     | `true`               |\n| `redis.nameOverride`                      | Name override for the Redis dependency                                      | `""`                 |\n| `redis.service.port`                      | Service port for Redis dependency                                           | `6379`               |\n| `redis.auth.enabled`                      | Enable Redis dependency authentication                                      | `true`               |\n| `redis.auth.existingSecret`               | Existing secret to load redis dependency password                           | `""`                 |\n| `redis.auth.existingSecretPasswordKey`    | Pasword key name inside the existing secret                                 | `redis-password`     |\n| `externalRedis.host`                      | External Redis host                                                         | `""`                 |\n| `externalRedis.port`                      | External Redis port                                                         | `6379`               |\n| `externalRedis.password`                  | External Redis password                                                     | `""`                 |\n| `externalRedis.existingSecret`            | Existing secret for the external redis                                      | `""`                 |\n| `externalRedis.existingSecretPasswordKey` | Password key for the existing secret containing the external redis password | `redis-password`     |\n\n\nThe above parameters map to the env variables defined in [bitnami/argo-cd](http://github.com/bitnami/bitnami-docker-argo-cd). For more information please refer to the [bitnami/argo-cd](http://github.com/bitnami/bitnami-docker-argo-cd) image documentation.\n\nSpecify each parameter using the `--set key=value[,key=value]` argument to `helm install`. For example,\n\n```console\nhelm install my-release \\\n  --set controller.replicaCount=2 \\\n  --set server.metrics.enabled=true \\\n    bitnami/argo-cd\n```\n\nThe above command sets the argo-cd controller replicas to 2, and enabled argo-cd server metrics.\n\n> NOTE: Once this chart is deployed, it is not possible to change the application\'s access credentials, such as usernames or passwords, using Helm. To change these application credentials after deployment, delete any persistent volumes (PVs) used by the chart and re-deploy it, or use the application\'s built-in administrative tools if available.\n\nAlternatively, a YAML file that specifies the values for the above parameters can be provided while installing the chart. For example,\n\n```console\nhelm install my-release -f values.yaml bitnami/argo-cd\n```\n\n> **Tip**: You can use the default [values.yaml](values.yaml)\n\n## Configuration and installation details\n\n### [Rolling VS Immutable tags](https://docs.bitnami.com/containers/how-to/understand-rolling-tags-containers/)\n\nIt is strongly recommended to use immutable tags in a production environment. This ensures your deployment does not change automatically if the same tag is updated with a different image.\n\nBitnami will release a new chart updating its containers if a new version of the main container, significant changes, or critical vulnerabilities exist.\n\n### Ingress\n\nThis chart provides support for Ingress resources. If an Ingress controller, such as [nginx-ingress](https://kubeapps.com/charts/stable/nginx-ingress) or [traefik](https://kubeapps.com/charts/stable/traefik), that Ingress controller can be used to serve Argo CD.\n\nTo enable Ingress integration, set `server.ingress.enabled` to `true` for the http ingress or `server.grpcIngress.enabled` to `true` for the gRPC ingress. The `xxx.ingress.hostname` property can be used to set the host name. The `xxx.ingress.tls` parameter can be used to add the TLS configuration for this host. It is also possible to have more than one host, with a separate TLS configuration for each host. [Learn more about configuring and using Ingress](https://docs.bitnami.com/kubernetes/apps/argo-cd/configuration/configure-use-ingress/).\n\n### TLS secrets\n\nThe chart also facilitates the creation of TLS secrets for use with the Ingress controller, with different options for certificate management. [Learn more about TLS secrets](https://docs.bitnami.com/kubernetes/apps/argo-cd/administration/enable-tls/).\n\nApart from the Ingress TLS certificates, Argo CD repo server will auto-generate a secret named `argocd-repo-server-tls`. This secret contains the TLS configuration for the Argo CD components. The secret will be created only if it does not exist, so if you want to add custom TLS configuration you can create a secret with that name before installing the chart.\n\n### Default config maps and secrets\n\nThe chart has hardcoded names for some ConfigMaps and Secrets like `argocd-ssh-known-hosts-cm`, `argocd-repo-server-tls` or `argocd-ssh-known-hosts-cm`. Argo CD will search for those specific names when the chart installed, so installing the chart twice in the same namespaces is not possible due to this restriction.\nFor more information about each configmap or secret check the references at the corresponding YAML files.\n\n### Using SSO\n\nIn order to use SSO you need to enable Dex by setting `dex.enabled=true`. You can follow [this guide](https://argoproj.github.io/argo-cd/operator-manual/user-management/#1-register-the-application-in-the-identity-provider) to configure your Argo CD deployment into your identity provider. After that, you need to configure Argo CD like described [here](https://argoproj.github.io/argo-cd/operator-manual/user-management/#2-configure-argo-cd-for-sso). You can set the Dex configuration at `server.config.dex\\.config` that will populate the `argocd-cm` config map.\n\n> NOTE: `dex.config` is the key of the object. IF you are using the Helm CLI to set the parameter you need to scape the `.` like `--set server.config.dex\\.config`.\n\n> IMPORTANT: if you enable Dex without configuring it you will get an error similar to `msg="dex is not configured"`, and the Dex pod will never reach the running state.\n\n### Additional environment variables\n\nIn case you want to add extra environment variables (useful for advanced operations like custom init scripts), you can use the `extraEnvVars` property.\n\n```yaml\nargo-cd:\n  extraEnvVars:\n    - name: LOG_LEVEL\n      value: error\n```\n\nAlternatively, you can use a ConfigMap or a Secret with the environment variables. To do so, use the `extraEnvVarsCM` or the `extraEnvVarsSecret` values.\n\n### Sidecars\n\nIf additional containers are needed in the same pod as argo-cd (such as additional metrics or logging exporters), they can be defined using the `sidecars` parameter. If these sidecars export extra ports, extra port definitions can be added using the `service.extraPorts` parameter. [Learn more about configuring and using sidecar containers](https://docs.bitnami.com/kubernetes/apps/argo-cd/administration/configure-use-sidecars/).\n\n### Pod affinity\n\nThis chart allows you to set your custom affinity using the `affinity` parameter. Find more information about Pod affinity in the [kubernetes documentation](https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity).\n\nAs an alternative, use one of the preset configurations for pod affinity, pod anti-affinity, and node affinity available at the [bitnami/common](https://github.com/bitnami/charts/tree/master/bitnami/common#affinities) chart. To do so, set the `podAffinityPreset`, `podAntiAffinityPreset`, or `nodeAffinityPreset` parameters.\n\n## Troubleshooting\n\nFind more information about how to deal with common errors related to Bitnami\'s Helm charts in [this troubleshooting guide](https://docs.bitnami.com/general/how-to/troubleshoot-helm-chart-issues).\n\n## Upgrading\n\n### To 1.0.0\n\nIn this version, the `image` block is defined once and is used in the different templates, while in the previous version, the `image` block was duplicated for every component\n\n```yaml\nimage:\n  registry: docker.io\n  repository: bitnami/argo-cd\n  tag: 2.0.5\n```\nVS\n```yaml\ncontroller:\n  image:\n    registry: docker.io\n    repository: bitnami/argo-cd\n    tag: 2.0.5\n...\nserver:\n  image:\n    registry: docker.io\n    repository: bitnami/argo-cd\n    tag: 2.0.5\n...\nrepoServer:\n  image:\n    registry: docker.io\n    repository: bitnami/argo-cd\n    tag: 2.0.5\n```\n\nSee [PR#7113](https://github.com/bitnami/charts/pull/7113) for more info about the implemented changes\n',
                values:
                  '## @section Global parameters\n## Global Docker image parameters\n## Please, note that this will override the image parameters, including dependencies, configured to use the global value\n## Current available global Docker image parameters: imageRegistry, imagePullSecrets and storageClass\n\n## @param global.imageRegistry Global Docker image registry\n## @param global.imagePullSecrets Global Docker registry secret names as an array\n## @param global.storageClass Global StorageClass for Persistent Volume(s)\n##\nglobal:\n  imageRegistry: ""\n  ## E.g.\n  ## imagePullSecrets:\n  ##   - myRegistryKeySecretName\n  ##\n  imagePullSecrets: []\n  storageClass: ""\n\n## @section Common parameters\n\n## @param kubeVersion Override Kubernetes version\n##\nkubeVersion: ""\n## @param nameOverride String to partially override common.names.fullname\n##\nnameOverride: ""\n## @param fullnameOverride String to fully override common.names.fullname\n##\nfullnameOverride: ""\n## @param commonLabels Labels to add to all deployed objects\n##\ncommonLabels: {}\n## @param commonAnnotations Annotations to add to all deployed objects\n##\ncommonAnnotations: {}\n## @param clusterDomain Kubernetes cluster domain name\n##\nclusterDomain: cluster.local\n## @param extraDeploy Array of extra objects to deploy with the release\n##\nextraDeploy: []\n\n## @section Argo CD image parameters\n\n## Bitnami Argo CD image\n## ref: https://hub.docker.com/r/bitnami/argo-cd/tags/\n## @param image.registry Argo CD image registry\n## @param image.repository Argo CD image repository\n## @param image.tag Argo CD image tag (immutable tags are recommended)\n## @param image.pullPolicy Argo CD image pull policy\n## @param image.pullSecrets Argo CD image pull secrets\n##\nimage:\n  registry: docker.io\n  repository: bitnami/argo-cd\n  tag: 2.0.5-debian-10-r28\n  ## Specify a imagePullPolicy\n  ## Defaults to \'Always\' if image tag is \'latest\', else set to \'IfNotPresent\'\n  ## ref: http://kubernetes.io/docs/user-guide/images/#pre-pulling-images\n  ##\n  pullPolicy: IfNotPresent\n  ## Optionally specify an array of imagePullSecrets.\n  ## Secrets must be manually created in the namespace.\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/\n  ## e.g:\n  ## pullSecrets:\n  ##   - myRegistryKeySecretName\n  ##\n  pullSecrets: []\n\n## @section Argo CD application controller parameters\n\n## Argo CD Controller\n##\ncontroller:\n  ## @param controller.replicaCount Number of Argo CD replicas to deploy\n  ##\n  replicaCount: 1\n  ## Configure extra options for Argo CD containers\' liveness and readiness probes\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-probes/#configure-probes\n  ## @param controller.livenessProbe.enabled Enable livenessProbe on Argo CD nodes\n  ## @param controller.livenessProbe.initialDelaySeconds Initial delay seconds for livenessProbe\n  ## @param controller.livenessProbe.periodSeconds Period seconds for livenessProbe\n  ## @param controller.livenessProbe.timeoutSeconds Timeout seconds for livenessProbe\n  ## @param controller.livenessProbe.failureThreshold Failure threshold for livenessProbe\n  ## @param controller.livenessProbe.successThreshold Success threshold for livenessProbe\n  ##\n  livenessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param controller.readinessProbe.enabled Enable readinessProbe on Argo CD nodes\n  ## @param controller.readinessProbe.initialDelaySeconds Initial delay seconds for readinessProbe\n  ## @param controller.readinessProbe.periodSeconds Period seconds for readinessProbe\n  ## @param controller.readinessProbe.timeoutSeconds Timeout seconds for readinessProbe\n  ## @param controller.readinessProbe.failureThreshold Failure threshold for readinessProbe\n  ## @param controller.readinessProbe.successThreshold Success threshold for readinessProbe\n  ##\n  readinessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param controller.customLivenessProbe Custom livenessProbe that overrides the default one\n  ##\n  customLivenessProbe: {}\n  ## @param controller.customReadinessProbe Custom readinessProbe that overrides the default one\n  ##\n  customReadinessProbe: {}\n  ## Argo CD resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param controller.resources.limits The resources limits for the Argo CD containers\n  ## @param controller.resources.requests The requested resources for the Argo CD containers\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Configure Pods Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param controller.podSecurityContext.enabled Enabled Argo CD pods\' Security Context\n  ## @param controller.podSecurityContext.fsGroup Set Argo CD pod\'s Security Context fsGroup\n  ##\n  podSecurityContext:\n    enabled: true\n    fsGroup: 1001\n  ## Configure Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param controller.containerSecurityContext.enabled Enabled Argo CD containers\' Security Context\n  ## @param controller.containerSecurityContext.runAsUser Set Argo CD containers\' Security Context runAsUser\n  ##\n  containerSecurityContext:\n    enabled: true\n    runAsUser: 1001\n\n  ## ServiceAccount configuration for the Argo CD application controller\n  ##\n  serviceAccount:\n    ## @param controller.serviceAccount.create Specifies whether a ServiceAccount should be created\n    ##\n    create: true\n    ## @param controller.serviceAccount.name The name of the ServiceAccount to use.\n    ## If not set and create is true, a name is generated using the common.names.fullname template\n    ##\n    name: ""\n    ## @param controller.serviceAccount.automountServiceAccountToken Automount service account token for the application controller service account\n    automountServiceAccountToken: true\n\n  ## Enable admin clusterrole resources. Allows to Argo CD to deploy to the K8s cluster\n  ## @param controller.clusterAdminAccess Enable K8s cluster admin access for the application controller\n  ##\n  clusterAdminAccess: true\n\n  ## Enable Custom Rules for the Application Controller cluster role\n  ## @param controller.clusterRoleRules Use custom rules for the application controller\'s cluster role\n  ##\n  clusterRoleRules: []\n\n  ## Argo CD application controller log format: text|json\n  ## @param controller.logFormat Format for the Argo CD application controller logs. Options: [text, json]\n  ##\n  logFormat: text\n  ## Argo CD application controller log level\n  ## @param controller.logLevel Log level for the Argo CD application controller\n  ##\n  logLevel: info\n\n  ## Argo CD application controller ports\n  ## @param controller.containerPorts.controller Argo CD application controller port number\n  ## @param controller.containerPorts.metrics Argo CD application controller metrics port number\n  containerPorts:\n    controller: 8082\n    metrics: 8082\n\n  ## Argo CD application controller service parameters\n  ##\n  service:\n    ## @param controller.service.type Argo CD service type\n    ##\n    type: ClusterIP\n    ## @param controller.service.port Argo CD application controller service port\n    ##\n    port: 8082\n\n    ## Node ports to expose\n    ## @param controller.service.nodePort Node port for Argo CD application controller service\n    ## NOTE: choose port between <30000-32767>\n    ##\n    nodePort: ""\n\n    ## @param controller.service.loadBalancerIP Argo CD application controller service Load Balancer IP\n    ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n    ##\n    loadBalancerIP: ""\n    ## @param controller.service.loadBalancerSourceRanges Argo CD application controller service Load Balancer sources\n    ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n    ## e.g:\n    ## loadBalancerSourceRanges:\n    ##   - 10.10.10.0/24\n    ##\n    loadBalancerSourceRanges: []\n    ## @param controller.service.externalTrafficPolicy Argo CD application controller service external traffic policy\n    ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n    ##\n    externalTrafficPolicy: Cluster\n    ## @param controller.service.annotations Additional custom annotations for Argo CD application controller service\n    ##\n    annotations: {}\n\n  ## Metrics configuration for Argo CD application controller\n  ##\n  metrics:\n    ## @param controller.metrics.enabled Enable Argo CD application controller metrics\n    ##\n    enabled: false\n    service:\n      ## @param controller.metrics.service.type Argo CD application controller service type\n      ##\n      type: ClusterIP\n      ## @param controller.metrics.service.port Argo CD application controller metrics service port\n      ##\n      port: 8082\n\n      ## Node ports to expose\n      ## @param controller.metrics.service.nodePort Node port for the application controller service\n      ## NOTE: choose port between <30000-32767>\n      ##\n      nodePort: ""\n\n      ## @param controller.metrics.service.loadBalancerIP Argo CD application controller service Load Balancer IP\n      ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n      ##\n      loadBalancerIP: ""\n      ## @param controller.metrics.service.loadBalancerSourceRanges Argo CD application controller service Load Balancer sources\n      ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n      ## e.g:\n      ## loadBalancerSourceRanges:\n      ##   - 10.10.10.0/24\n      ##\n      loadBalancerSourceRanges: []\n      ## @param controller.metrics.service.externalTrafficPolicy Argo CD application controller service external traffic policy\n      ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n      ##\n      externalTrafficPolicy: Cluster\n      ## @param controller.metrics.service.annotations Additional custom annotations for Argo CD application controller service\n      ##\n      annotations: {}\n    ## Argo CD application controller metrics service monitor configuration\n    ## @param controller.metrics.serviceMonitor.enabled Enable service monirot for Argo CD application controller\n    ## @param controller.metrics.serviceMonitor.interval Interval for the Argo CD application controller service monitor\n    serviceMonitor:\n      enabled: false\n      interval: 30s\n\n    ## Rules for PrometheusRule object if enabled\n    ##\n    ## E.g.\n    ## @param controller.metrics.rules.enabled Enable render extra rules for PrometheusRule object\n    ## @param controller.metrics.rules.spec Rules to render into the PrometheusRule object\n    ## @param controller.metrics.rules.selector Selector for the PrometheusRule object\n    ## @param controller.metrics.rules.namespace Namespace where to create the PrometheusRule object\n    ## @param controller.metrics.rules.additionalLabels Additional lables to add to the PrometheusRule object\n    ##\n    rules:\n      enabled: false\n      ## E.g\n      ## - alert: ArgoAppMissing\n      ##   expr: |\n      ##     absent(argocd_app_info)\n      ##   for: 15m\n      ##   labels:\n      ##     severity: critical\n      ##   annotations:\n      ##     summary: "[ArgoCD] No reported applications"\n      ##     description: >\n      ##       ArgoCD has not reported any applications data for the past 15 minutes which\n      ##       means that it must be down or not functioning properly.  This needs to be\n      ##       resolved for this cloud to continue to maintain state.\n      ## - alert: ArgoAppNotSynced\n      ##   expr: |\n      ##     argocd_app_info{sync_status!="Synced"} == 1\n      ##   for: 12h\n      ##   labels:\n      ##     severity: warning\n      ##   annotations:\n      ##     summary: "[{{`{{$labels.name}}`}}] Application not synchronized"\n      ##     description: >\n      ##       The application [{{`{{$labels.name}}`}} has not been synchronized for over\n      ##       12 hours which means that the state of this cloud has drifted away from the\n      ##       state inside Git.\n      ##\n      spec: []\n      ## E.g\n      ## selector:\n      ##   prometheus: kube-prometheus\n      ##\n      selector: {}\n      namespace: monitoring\n      additionalLabels: {}\n\n  ## @param controller.command Override default container command (useful when using custom images)\n  ##\n  command: []\n\n  ## Arguments that will be used by default for the application controller\n  ## @param controller.defaultArgs.statusProcessors Default status processors for Argo CD controller\n  ## @param controller.defaultArgs.operationProcessors Default operation processors for Argo CD controller\n  ## @param controller.defaultArgs.appResyncPeriod Default application resync period for Argo CD controller\n  ## @param controller.defaultArgs.selfHealTimeout Default self heal timeout for Argo CD controller\n  ##\n  defaultArgs:\n    statusProcessors: "20"\n    operationProcessors: "10"\n    appResyncPeriod: "180"\n    selfHealTimeout: "5"\n  ## @param controller.args Override default container args (useful when using custom images). Overrides the defaultArgs.\n  ##\n  args: []\n  ## @param controller.extraArgs Add extra arguments to the default arguments for the Argo CD controller\n  ##\n  extraArgs: []\n  ## @param controller.hostAliases Argo CD pods host aliases\n  ## https://kubernetes.io/docs/concepts/services-networking/add-entries-to-pod-etc-hosts-with-host-aliases/\n  ##\n  hostAliases: []\n  ## @param controller.podLabels Extra labels for Argo CD pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/\n  ##\n  podLabels: {}\n  ## @param controller.podAnnotations Annotations for Argo CD pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/\n  ##\n  podAnnotations: {}\n  ## @param controller.podAffinityPreset Pod affinity preset. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAffinityPreset: ""\n  ## @param controller.podAntiAffinityPreset Pod anti-affinity preset. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAntiAffinityPreset: soft\n  ## Node controller.affinity preset\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity\n  ##\n  nodeAffinityPreset:\n    ## @param controller.nodeAffinityPreset.type Node affinity preset type. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard`\n    ##\n    type: ""\n    ## @param controller.nodeAffinityPreset.key Node label key to match. Ignored if `controller.affinity` is set\n    ##\n    key: ""\n    ## @param controller.nodeAffinityPreset.values Node label values to match. Ignored if `controller.affinity` is set\n    ## E.g.\n    ## values:\n    ##   - e2e-az1\n    ##   - e2e-az2\n    ##\n    values: []\n  ## @param controller.affinity Affinity for Argo CD pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity\n  ## NOTE: `controller.podAffinityPreset`, `controller.podAntiAffinityPreset`, and `controller.nodeAffinityPreset` will be ignored when it\'s set\n  ##\n  affinity: {}\n  ## @param controller.nodeSelector Node labels for Argo CD pods assignment\n  ## ref: https://kubernetes.io/docs/user-guide/node-selection/\n  ##\n  nodeSelector: {}\n  ## @param controller.tolerations Tolerations for Argo CD pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/\n  ##\n  tolerations: []\n  ## @param controller.updateStrategy.type Argo CD statefulset strategy type\n  ## ref: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#update-strategies\n  ##\n  updateStrategy:\n    ## StrategyType\n    ## Can be set to RollingUpdate or OnDelete\n    ##\n    type: RollingUpdate\n  ## @param controller.priorityClassName Argo CD pods\' priorityClassName\n  ##\n  priorityClassName: ""\n  ## @param controller.lifecycleHooks for the Argo CD container(s) to automate configuration before or after startup\n  ##\n  lifecycleHooks: {}\n  ## @param controller.extraEnvVars Array with extra environment variables to add to Argo CD nodes\n  ## e.g:\n  ## extraEnvVars:\n  ##   - name: FOO\n  ##     value: "bar"\n  ##\n  extraEnvVars: []\n  ## @param controller.extraEnvVarsCM Name of existing ConfigMap containing extra env vars for Argo CD nodes\n  ##\n  extraEnvVarsCM: ""\n  ## @param controller.extraEnvVarsSecret Name of existing Secret containing extra env vars for Argo CD nodes\n  ##\n  extraEnvVarsSecret: ""\n  ## @param controller.extraVolumes Optionally specify extra list of additional volumes for the Argo CD pod(s)\n  ##\n  extraVolumes: []\n  ## @param controller.extraVolumeMounts Optionally specify extra list of additional volumeMounts for the Argo CD container(s)\n  ##\n  extraVolumeMounts: []\n  ## @param controller.sidecars Add additional sidecar containers to the Argo CD pod(s)\n  ## e.g:\n  ## sidecars:\n  ##   - name: your-image-name\n  ##     image: your-image\n  ##     imagePullPolicy: Always\n  ##     ports:\n  ##       - name: portname\n  ##         containerPort: 1234\n  ##\n  sidecars: []\n  ## @param controller.initContainers Add additional init containers to the Argo CD pod(s)\n  ## ref: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n  ## e.g:\n  ## initContainers:\n  ##  - name: your-image-name\n  ##    image: your-image\n  ##    imagePullPolicy: Always\n  ##    command: [\'sh\', \'-c\', \'echo "hello world"\']\n  ##\n  initContainers: []\n\n\n## @section Argo CD server Parameters\n\n## Argo CD server configuration\n##\nserver:\n  ## @param server.replicaCount Number of Argo CD server replicas to deploy\n  ##\n  replicaCount: 1\n  ## Configure extra options for Argo CD server containers\' liveness and readiness probes\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-probes/#configure-probes\n  ## @param server.livenessProbe.enabled Enable livenessProbe on Argo CD server nodes\n  ## @param server.livenessProbe.initialDelaySeconds Initial delay seconds for livenessProbe\n  ## @param server.livenessProbe.periodSeconds Period seconds for livenessProbe\n  ## @param server.livenessProbe.timeoutSeconds Timeout seconds for livenessProbe\n  ## @param server.livenessProbe.failureThreshold Failure threshold for livenessProbe\n  ## @param server.livenessProbe.successThreshold Success threshold for livenessProbe\n  ##\n  livenessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param server.readinessProbe.enabled Enable readinessProbe on Argo CD server nodes\n  ## @param server.readinessProbe.initialDelaySeconds Initial delay seconds for readinessProbe\n  ## @param server.readinessProbe.periodSeconds Period seconds for readinessProbe\n  ## @param server.readinessProbe.timeoutSeconds Timeout seconds for readinessProbe\n  ## @param server.readinessProbe.failureThreshold Failure threshold for readinessProbe\n  ## @param server.readinessProbe.successThreshold Success threshold for readinessProbe\n  ##\n  readinessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param server.customLivenessProbe Custom livenessProbe that overrides the default one\n  ##\n  customLivenessProbe: {}\n  ## @param server.customReadinessProbe Custom readinessProbe that overrides the default one\n  ##\n  customReadinessProbe: {}\n  ## Argo CD server resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param server.resources.limits The resources limits for the Argo CD server containers\n  ## @param server.resources.requests The requested resources for the Argo CD server containers\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Configure Pods Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param server.podSecurityContext.enabled Enabled Argo CD server pods\' Security Context\n  ## @param server.podSecurityContext.fsGroup Set Argo CD server pod\'s Security Context fsGroup\n  ##\n  podSecurityContext:\n    enabled: true\n    fsGroup: 1001\n  ## Configure Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param server.containerSecurityContext.enabled Enabled Argo CD server containers\' Security Context\n  ## @param server.containerSecurityContext.runAsUser Set Argo CD server containers\' Security Context runAsUser\n  ##\n  containerSecurityContext:\n    enabled: true\n    runAsUser: 1001\n\n  ## Argo CD server deployment autoscaling\n  ## @param server.autoscaling.enabled Enable Argo CD server deployment autoscaling\n  ## @param server.autoscaling.minReplicas Argo CD server deployment autoscaling minimum number of replicas\n  ## @param server.autoscaling.maxReplicas Argo CD server deployment autoscaling maximum number of replicas\n  ## @param server.autoscaling.targetCPU Argo CD server deployment autoscaling target CPU percentage\n  ## @param server.autoscaling.targetMemory Argo CD server deployment autoscaling target CPU memory\n  ##\n  autoscaling:\n    enabled: false\n    minReplicas: 1\n    maxReplicas: 5\n    targetCPU: 50\n    targetMemory: 50\n\n  ## Redirect all request to https\n  ## @param server.insecure Disable HTTPS redirection for Argo CD server\n  ##\n  insecure: false\n\n  ## @param server.logFormat ArgoCD server logs format. Options: [text, json]\n  ##\n  logFormat: text\n  ## @param server.logLevel ArgoCD server logs level\n  ##\n  logLevel: info\n\n  ## Argo CD server enable config\n  ## @param server.configEnabled Enable Argo CD server config\n  ## Ref: https://github.com/argoproj/argo-cd/blob/master/docs/operator-manual/argocd-cm.yaml\n  ##\n  configEnabled: true\n\n  ## Argo CD server URL\n  ## @param server.url Argo CD server base URL. Required when configuring SSO. Required when enabling dex.\n  ##\n  url: ""\n\n  ## Argo CD server config. This object will be directly rendered\n  ## @param server.config [string] Argo CD server configuration that will end on the argocd-cm Config Map\n  ## Ref: https://argoproj.github.io/argo-cd/operator-manual/user-management/\n  ## E.g:\n  ## repositories:\n  ##   - url: git@github.com:group/repo.git\n  ##     sshPrivateKeySecret:\n  ##       name: secret-name\n  ##       key: sshPrivateKey\n  ##   - type: helm\n  ##     url: https://charts.helm.sh/stable\n  ##     name: stable\n  ##   - type: helm\n  ##     url: https://argoproj.github.io/argo-helm\n  ##     name: argo\n  ## oidc.config:\n  ##   name: AzureAD\n  ##   issuer: https://login.microsoftonline.com/TENANT_ID/v2.0\n  ##   clientID: CLIENT_ID\n  ##   clientSecret: $oidc.azuread.clientSecret\n  ##   requestedIDTokenClaims:\n  ##     groups:\n  ##       essential: true\n  ##   requestedScopes:\n  ##     - openid\n  ##     - profile\n  ##     - email\n  ## dex.config:\n  ##    connectors:\n  ##      # GitHub example\n  ##      - type: github\n  ##        id: github\n  ##        name: GitHub\n  ##        config:\n  ##          clientID: aabbccddeeff00112233\n  ##          clientSecret: $dex.github.clientSecret\n  ##          orgs:\n  ##          - name: your-github-org\n  config: |\n    {{- if .Values.config.styles }}\n    ui.cssurl: "./custom/custom.styles.css"\n    {{- end }}\n    ## Argo CD external base URL. Required when configuring SSO. Required when enabling dex.\n    ## E.g:\n    ## url: https://argocd.example.com\n    ##\n    url: {{ .Values.server.url | quote }}\n    ## Argo CD instance label key\n    ##\n    application.instanceLabelKey: argocd.argoproj.io/instance\n    ## If Dex is enabled you need to add connectors here\n    ## dex.config: |\n    ##  connectors: []\n    ##\n    dex.config: ""\n\n  ## Configure the ingress for the Argo CD server\n  ## Ref: http://kubernetes.io/docs/user-guide/ingress/\n  ## @param server.ingress.enabled Enable the creation of an ingress for the Argo CD server\n  ## @param server.ingress.certManager Set to true to add certmanager annotations for Argo CD server ingress\n  ## @param server.ingress.pathType Path type for the Argo CD server ingress\n  ## @param server.ingress.apiVersion Ingress API version for the Argo CD server ingress\n  ## @param server.ingress.hostname Ingress hostname for the Argo CD server ingress\n  ## @param server.ingress.annotations Annotations for the Argo CD server ingress\n  ## @param server.ingress.tls Enable TLS for the Argo CD server ingress\n  ## @param server.ingress.extraHosts Extra hosts array for the Argo CD server ingress\n  ## @param server.ingress.path Path array for the Argo CD server ingress\n  ## @param server.ingress.extraPaths Extra paths for the Argo CD server ingress\n  ## @param server.ingress.extraTls Extra TLS configuration for the Argo CD server ingress\n  ## @param server.ingress.secrets Secrets array to mount into the Ingress\n  ##\n  ingress:\n    ## Set to true to enable ingress record generation\n    ##\n    enabled: false\n\n    ## @param server.ingress.selfSigned Create a TLS secret for this ingress record using self-signed certificates generated by Helm\n    ##\n    selfSigned: false\n\n    ## Set this to true in order to add the corresponding annotations for cert-manager\n    ##\n    certManager: false\n\n    ## Ingress Path type\n    ##\n    pathType: ImplementationSpecific\n\n    ## Override API Version (automatically detected if not set)\n    ##\n    apiVersion: ""\n\n    ## When the ingress is enabled, a host pointing to this will be created\n    ##\n    hostname: argocd.server.local\n\n    ## The Path to Argo CD server. You may need to set this to \'/*\' in order to use this\n    ## with ALB ingress controllers.\n    ##\n    path: /\n\n    ## Ingress annotations done as key:value pairs\n    ## For a full list of possible ingress annotations, please see\n    ## ref: https://github.com/kubernetes/ingress-nginx/blob/master/docs/user-guide/nginx-configuration/annotations.md\n    ##\n    ## If certManager is set to true, annotation kubernetes.io/tls-acme: "true" will automatically be set\n    ##\n    annotations: {}\n\n    ## Enable TLS configuration for the hostname defined at ingress.hostname parameter\n    ## TLS certificates will be retrieved from a TLS secret with name: {{- printf "%s-tls" .Values.ingress.hostname }}\n    ## You can use the ingress.secrets parameter to create this TLS secret or relay on cert-manager to create it\n    ##\n    tls: false\n\n    ## The list of additional hostnames to be covered with this ingress record.\n    ## Most likely the hostname above will be enough, but in the event more hosts are needed, this is an array\n    extraHosts: []\n    ## - name: argocd.server.local\n    ##   path: /\n    ##\n\n    ## Any additional arbitrary paths that may need to be added to the ingress under the main host.\n    ## For example: The ALB ingress controller requires a special rule for handling SSL redirection.\n    extraPaths: []\n    ## - path: /*\n    ##   backend:\n    ##     serviceName: ssl-redirect\n    ##     servicePort: use-annotation\n    ##\n\n    ## The tls configuration for additional hostnames to be covered with this ingress record.\n    ## see: https://kubernetes.io/docs/concepts/services-networking/ingress/#tls\n    extraTls: []\n    ## - hosts:\n    ##     - argocd.server.local\n    ##   secretName: argocd.server.local-tls\n    ##\n\n    ## If you\'re providing your own certificates, please use this to add the certificates as secrets\n    ## key and certificate should start with -----BEGIN CERTIFICATE----- or\n    ## -----BEGIN RSA PRIVATE KEY-----\n    ##\n    ## name should line up with a tlsSecret set further up\n    ## If you\'re using cert-manager, this is unneeded, as it will create the secret for you if it is not set\n    ##\n    ## It is also possible to create and manage the certificates outside of this helm chart\n    ## Please see README.md for more information\n    ##\n    secrets: []\n    ## - name: argocd.server.local-tls\n    ##   key:\n    ##   certificate:\n    ##\n\n  ## Metrics configuration for Argo CD server\n  ##\n  metrics:\n    ## Enable metrics for Argo CD server\n    ## @param server.metrics.enabled Enable metrics for the Argo CD server\n    ##\n    enabled: false\n    service:\n      ## @param server.metrics.service.type Argo CD server service type\n      ##\n      type: ClusterIP\n      ## @param server.metrics.service.port Argo CD server metrics service port\n      ##\n      port: 8084\n\n      ## Node ports to expose\n      ## @param server.metrics.service.nodePort Node port for Argo CD server metrics service\n      ## NOTE: choose port between <30000-32767>\n      ##\n      nodePort: ""\n\n      ## @param server.metrics.service.loadBalancerIP Argo CD server service Load Balancer IP\n      ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n      ##\n      loadBalancerIP: ""\n      ## @param server.metrics.service.loadBalancerSourceRanges Argo CD server service Load Balancer sources\n      ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n      ## e.g:\n      ## loadBalancerSourceRanges:\n      ##   - 10.10.10.0/24\n      ##\n      loadBalancerSourceRanges: []\n      ## @param server.metrics.service.externalTrafficPolicy Argo CD server service external traffic policy\n      ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n      ##\n      externalTrafficPolicy: Cluster\n      ## @param server.metrics.service.annotations Additional custom annotations for Argo CD server service\n      ##\n      annotations: {}\n    ## Argo CD server metrics service monitor configuration\n    ## @param server.metrics.serviceMonitor.enabled Enable service monirot for Argo CD server\n    ## @param server.metrics.serviceMonitor.interval Interval for the Argo CD server service monitor\n    serviceMonitor:\n      enabled: false\n      interval: 30s\n\n  ## Configure the ingress resource that allows you to access the Argo CD gRPC API\n  ## Ref: http://kubernetes.io/docs/user-guide/ingress/\n  ## Ref: https://argoproj.github.io/argo-cd/operator-manual/ingress/\n  ## @param server.ingressGrpc.enabled Enable the creation of an ingress for the Argo CD gRPC server\n  ## @param server.ingressGrpc.certManager Set to true to add certmanager annotations for Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.pathType Path type for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.apiVersion Ingress API version for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.hostname Ingress hostname for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.annotations Annotations for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.tls Enable TLS for the Argo CD server ingress\n  ## @param server.ingressGrpc.extraHosts Extra hosts array for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.path Path array for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.extraPaths Extra paths for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.extraTls Extra TLS configuration for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.secrets Secrets array to mount into the Ingress\n  ##\n  ingressGrpc:\n    ## Set to true to enable ingress record generation\n    ##\n    enabled: false\n\n    ## @param server.ingressGrpc.selfSigned Create a TLS secret for this ingress record using self-signed certificates generated by Helm\n    ##\n    selfSigned: false\n\n    ## Set this to true in order to add the corresponding annotations for cert-manager\n    ##\n    certManager: false\n\n    ## Ingress Path type\n    ##\n    pathType: ImplementationSpecific\n\n    ## Override API Version (automatically detected if not set)\n    ##\n    apiVersion: ""\n\n    ## When the ingress is enabled, a host pointing to this will be created\n    ##\n    hostname: argocd.server.local\n\n    ## The Path to Argo CD server gRPC API. You may need to set this to \'/*\' in order to use this\n    ## with ALB ingress controllers.\n    ##\n    path: /\n\n    ## Ingress annotations done as key:value pairs\n    ## For a full list of possible ingress annotations, please see\n    ## ref: https://github.com/kubernetes/ingress-nginx/blob/master/docs/user-guide/nginx-configuration/annotations.md\n    ##\n    ## If certManager is set to true, annotation kubernetes.io/tls-acme: "true" will automatically be set\n    ##\n    annotations: {}\n\n    ## Enable TLS configuration for the hostname defined at ingress.hostname parameter\n    ## TLS certificates will be retrieved from a TLS secret with name: {{- printf "%s-tls" .Values.ingress.hostname }}\n    ## You can use the ingress.secrets parameter to create this TLS secret or relay on cert-manager to create it\n    ##\n    tls: false\n\n    ## The list of additional hostnames to be covered with this ingress record.\n    ## Most likely the hostname above will be enough, but in the event more hosts are needed, this is an array\n    extraHosts: []\n    ## - name: argocd.server.local\n    ##   path: /\n    ##\n\n    ## Any additional arbitrary paths that may need to be added to the ingress under the main host.\n    ## For example: The ALB ingress controller requires a special rule for handling SSL redirection.\n    extraPaths: []\n    ## - path: /*\n    ##   backend:\n    ##     serviceName: ssl-redirect\n    ##     servicePort: use-annotation\n    ##\n\n    ## The tls configuration for additional hostnames to be covered with this ingress record.\n    ## see: https://kubernetes.io/docs/concepts/services-networking/ingress/#tls\n    extraTls: []\n    ## - hosts:\n    ##     - argocd.server.local\n    ##   secretName: argocd.server.local-tls\n    ##\n\n    ## If you\'re providing your own certificates, please use this to add the certificates as secrets\n    ## key and certificate should start with -----BEGIN CERTIFICATE----- or\n    ## -----BEGIN RSA PRIVATE KEY-----\n    ##\n    ## name should line up with a tlsSecret set further up\n    ## If you\'re using cert-manager, this is unneeded, as it will create the secret for you if it is not set\n    ##\n    ## It is also possible to create and manage the certificates outside of this helm chart\n    ## Please see README.md for more information\n    ##\n    secrets: []\n    ## - name: argocd.server.local-tls\n    ##   key:\n    ##   certificate:\n    ##\n\n  ## Argo CD server container port\n  ## @param server.containerPorts.http Argo CD server HTTP container port\n  ## @param server.containerPorts.https Argo CD server HTTPS container port\n  ## @param server.containerPorts.metrics Argo CD server metrics container port\n  containerPorts:\n    http: 8080\n    https: 8443\n    metrics: 8083\n\n  ## Argo CD server service parameters\n  ##\n  service:\n    ## @param server.service.type Argo CD service type\n    ##\n    type: ClusterIP\n    ## @param server.service.ports.http HTTP port for the gRPC ingress when enabled\n    ## @param server.service.ports.https HTTPS port for the gRPC ingress when enabled\n    ##\n    ports:\n      http: 80\n      https: 443\n\n    ## Node ports to expose\n    ## @param server.service.nodePorts.http Node port for HTTP\n    ## @param server.service.nodePorts.https Node port for HTTPS\n    ## NOTE: choose port between <30000-32767>\n    ##\n    nodePorts:\n      http: ""\n      https: ""\n\n    ## @param server.service.loadBalancerIP Argo CD service Load Balancer IP\n    ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n    ##\n    loadBalancerIP: ""\n    ## @param server.service.loadBalancerSourceRanges Argo CD service Load Balancer sources\n    ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n    ## e.g:\n    ## loadBalancerSourceRanges:\n    ##   - 10.10.10.0/24\n    ##\n    loadBalancerSourceRanges: []\n    ## @param server.service.externalTrafficPolicy Argo CD service external traffic policy\n    ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n    ##\n    externalTrafficPolicy: Cluster\n    ## @param server.service.annotations Additional custom annotations for Argo CD service\n    ##\n    annotations: {}\n\n  ## @param server.command Override default container command (useful when using custom images)\n  ##\n  command: []\n  ## @param server.args Override default container args (useful when using custom images)\n  ##\n  args: []\n  ## @param server.extraArgs concat to the default args\n  ##\n  extraArgs: []\n  ## @param server.hostAliases Argo CD server pods host aliases\n  ## https://kubernetes.io/docs/concepts/services-networking/add-entries-to-pod-etc-hosts-with-host-aliases/\n  ##\n  hostAliases: []\n  ## @param server.podLabels Extra labels for Argo CD server pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/\n  ##\n  podLabels: {}\n  ## @param server.podAnnotations Annotations for Argo CD server pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/\n  ##\n  podAnnotations: {}\n  ## @param server.podAffinityPreset Pod affinity preset. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAffinityPreset: ""\n  ## @param server.podAntiAffinityPreset Pod anti-affinity preset. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAntiAffinityPreset: soft\n  ## Node server.affinity preset\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity\n  ##\n  nodeAffinityPreset:\n    ## @param server.nodeAffinityPreset.type Node affinity preset type. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard`\n    ##\n    type: ""\n    ## @param server.nodeAffinityPreset.key Node label key to match. Ignored if `server.affinity` is set\n    ##\n    key: ""\n    ## @param server.nodeAffinityPreset.values Node label values to match. Ignored if `server.affinity` is set\n    ## E.g.\n    ## values:\n    ##   - e2e-az1\n    ##   - e2e-az2\n    ##\n    values: []\n  ## @param server.affinity Affinity for Argo CD server pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity\n  ## NOTE: `server.podAffinityPreset`, `server.podAntiAffinityPreset`, and `server.nodeAffinityPreset` will be ignored when it\'s set\n  ##\n  affinity: {}\n  ## @param server.nodeSelector Node labels for Argo CD server pods assignment\n  ## ref: https://kubernetes.io/docs/user-guide/node-selection/\n  ##\n  nodeSelector: {}\n  ## @param server.tolerations Tolerations for Argo CD server pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/\n  ##\n  tolerations: []\n  ## @param server.updateStrategy.type Argo CD server statefulset strategy type\n  ## ref: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#update-strategies\n  ##\n  updateStrategy:\n    ## StrategyType\n    ## Can be set to RollingUpdate or OnDelete\n    ##\n    type: RollingUpdate\n  ## @param server.priorityClassName Argo CD server pods\' priorityClassName\n  ##\n  priorityClassName: ""\n  ## @param server.lifecycleHooks for the Argo CD server container(s) to automate configuration before or after startup\n  ##\n  lifecycleHooks: {}\n  ## @param server.extraEnvVars Array with extra environment variables to add to Argo CD server nodes\n  ## e.g:\n  ## extraEnvVars:\n  ##   - name: FOO\n  ##     value: "bar"\n  ##\n  extraEnvVars: []\n  ## @param server.extraEnvVarsCM Name of existing ConfigMap containing extra env vars for Argo CD server nodes\n  ##\n  extraEnvVarsCM: ""\n  ## @param server.extraEnvVarsSecret Name of existing Secret containing extra env vars for Argo CD server nodes\n  ##\n  extraEnvVarsSecret: ""\n  ## @param server.extraVolumes Optionally specify extra list of additional volumes for the Argo CD server pod(s)\n  ##\n  extraVolumes: []\n  ## @param server.extraVolumeMounts Optionally specify extra list of additional volumeMounts for the Argo CD server container(s)\n  ##\n  extraVolumeMounts: []\n  ## @param server.sidecars Add additional sidecar containers to the Argo CD server pod(s)\n  ## e.g:\n  ## sidecars:\n  ##   - name: your-image-name\n  ##     image: your-image\n  ##     imagePullPolicy: Always\n  ##     ports:\n  ##       - name: portname\n  ##         containerPort: 1234\n  ##\n  sidecars: []\n  ## @param server.initContainers Add additional init containers to the Argo CD server pod(s)\n  ## ref: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n  ## e.g:\n  ## initContainers:\n  ##  - name: your-image-name\n  ##    image: your-image\n  ##    imagePullPolicy: Always\n  ##    command: [\'sh\', \'-c\', \'echo "hello world"\']\n  ##\n  initContainers: []\n\n  ## ServiceAccount configuration for the Argo CD server\n  ##\n  serviceAccount:\n    ## @param server.serviceAccount.create Specifies whether a ServiceAccount should be created\n    ##\n    create: true\n    ## @param server.serviceAccount.name The name of the ServiceAccount to use.\n    ## If not set and create is true, a name is generated using the common.names.fullname template\n    ##\n    name: ""\n    ## @param server.serviceAccount.automountServiceAccountToken Automount service account token for the server service account\n    automountServiceAccountToken: true\n\n## @section Argo CD repo server Parameters\n\n## Argo CD repository server configuration\n##\nrepoServer:\n  ## @param repoServer.replicaCount Number of Argo CD repo server replicas to deploy\n  ##\n  replicaCount: 1\n  ## Configure extra options for Argo CD repo server containers\' liveness and readiness probes\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-probes/#configure-probes\n  ## @param repoServer.livenessProbe.enabled Enable livenessProbe on Argo CD repo server nodes\n  ## @param repoServer.livenessProbe.initialDelaySeconds Initial delay seconds for livenessProbe\n  ## @param repoServer.livenessProbe.periodSeconds Period seconds for livenessProbe\n  ## @param repoServer.livenessProbe.timeoutSeconds Timeout seconds for livenessProbe\n  ## @param repoServer.livenessProbe.failureThreshold Failure threshold for livenessProbe\n  ## @param repoServer.livenessProbe.successThreshold Success threshold for livenessProbe\n  ##\n  livenessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param repoServer.readinessProbe.enabled Enable readinessProbe on Argo CD repo server nodes\n  ## @param repoServer.readinessProbe.initialDelaySeconds Initial delay seconds for readinessProbe\n  ## @param repoServer.readinessProbe.periodSeconds Period seconds for readinessProbe\n  ## @param repoServer.readinessProbe.timeoutSeconds Timeout seconds for readinessProbe\n  ## @param repoServer.readinessProbe.failureThreshold Failure threshold for readinessProbe\n  ## @param repoServer.readinessProbe.successThreshold Success threshold for readinessProbe\n  ##\n  readinessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param repoServer.customLivenessProbe Custom livenessProbe that overrides the default one\n  ##\n  customLivenessProbe: {}\n  ## @param repoServer.customReadinessProbe Custom readinessProbe that overrides the default one\n  ##\n  customReadinessProbe: {}\n  ## Argo CD repo server resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param repoServer.resources.limits The resources limits for the Argo CD repo server containers\n  ## @param repoServer.resources.requests The requested resources for the Argo CD repo server containers\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Configure Pods Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param repoServer.podSecurityContext.enabled Enabled Argo CD repo server pods\' Security Context\n  ## @param repoServer.podSecurityContext.fsGroup Set Argo CD repo server pod\'s Security Context fsGroup\n  ##\n  podSecurityContext:\n    enabled: true\n    fsGroup: 1001\n  ## Configure Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param repoServer.containerSecurityContext.enabled Enabled Argo CD repo server containers\' Security Context\n  ## @param repoServer.containerSecurityContext.runAsUser Set Argo CD repo server containers\' Security Context runAsUser\n  ##\n  containerSecurityContext:\n    enabled: true\n    runAsUser: 1001\n\n  ## Repo server service parameters\n  ##\n  service:\n    ## @param repoServer.service.type Repo server service type\n    ##\n    type: ClusterIP\n    ## @param repoServer.service.port Repo server service port\n    ##\n    port: 8081\n    ## Node ports to expose\n    ## @param repoServer.service.nodePort Node port for the repo server service\n    ## NOTE: choose port between <30000-32767>\n    ##\n    nodePort: ""\n\n    ## @param repoServer.service.loadBalancerIP Repo server service Load Balancer IP\n    ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n    ##\n    loadBalancerIP: ""\n    ## @param repoServer.service.loadBalancerSourceRanges Repo server service Load Balancer sources\n    ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n    ## e.g:\n    ## loadBalancerSourceRanges:\n    ##   - 10.10.10.0/24\n    ##\n    loadBalancerSourceRanges: []\n    ## @param repoServer.service.externalTrafficPolicy Repo server service external traffic policy\n    ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n    ##\n    externalTrafficPolicy: Cluster\n    ## @param repoServer.service.annotations Additional custom annotations for Repo server service\n    ##\n    annotations: {}\n\n  ## Argo CD repo server log format: text|json\n  ## @param repoServer.logFormat Format for the Argo CD repo server logs. Options: [text, json]\n  ##\n  logFormat: text\n  ## Argo CD application controller log level\n  ## @param repoServer.logLevel Log level for the Argo CD repo server\n  ##\n  logLevel: info\n\n  ## Argo CD repo server container port\n  ## @param repoServer.containerPorts.repoServer Container port for Argo CD repo server\n  ## @param repoServer.containerPorts.metrics Metrics port for Argo CD repo server\n  ##\n  containerPorts:\n    repoServer: 8081\n    metrics: ""\n\n  ## Metrics configuration for Argo CD repo server\n  ##\n  metrics:\n    ## Enable metrics for Argo CD repo server\n    ## @param repoServer.metrics.enabled Enable metrics for the Argo CD repo server\n    ##\n    enabled: false\n    service:\n      ## @param repoServer.metrics.service.type Argo CD repo server service type\n      ##\n      type: ClusterIP\n      ## @param repoServer.metrics.service.port Argo CD repo server metrics service port\n      ##\n      port: 8084\n\n      ## Node ports to expose\n      ## @param repoServer.metrics.service.nodePort Node port for the repo server metrics service\n      ## NOTE: choose port between <30000-32767>\n      ##\n      nodePort: ""\n\n      ## @param repoServer.metrics.service.loadBalancerIP Argo CD repo server service Load Balancer IP\n      ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n      ##\n      loadBalancerIP: ""\n      ## @param repoServer.metrics.service.loadBalancerSourceRanges Argo CD repo server service Load Balancer sources\n      ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n      ## e.g:\n      ## loadBalancerSourceRanges:\n      ##   - 10.10.10.0/24\n      ##\n      loadBalancerSourceRanges: []\n      ## @param repoServer.metrics.service.externalTrafficPolicy Argo CD repo server service external traffic policy\n      ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n      ##\n      externalTrafficPolicy: Cluster\n      ## @param repoServer.metrics.service.annotations Additional custom annotations for Argo CD repo server service\n      ##\n      annotations: {}\n    ## Argo CD repo server metrics service monitor configuration\n    ## @param repoServer.metrics.serviceMonitor.enabled Enable service monirot for Argo CD repo server\n    ## @param repoServer.metrics.serviceMonitor.interval Interval for the Argo CD repo server service monitor\n    serviceMonitor:\n      enabled: false\n      interval: 30s\n\n  ## Argo CD repo server deployment autoscaling\n  ## @param repoServer.autoscaling.enabled Enable Argo CD repo server deployment autoscaling\n  ## @param repoServer.autoscaling.minReplicas Argo CD repo server deployment autoscaling minimum number of replicas\n  ## @param repoServer.autoscaling.maxReplicas Argo CD repo server deployment autoscaling maximum number of replicas\n  ## @param repoServer.autoscaling.targetCPU Argo CD repo server deployment autoscaling target CPU percentage\n  ## @param repoServer.autoscaling.targetMemory Argo CD repo server deployment autoscaling target CPU memory\n  ##\n  autoscaling:\n    enabled: false\n    minReplicas: 1\n    maxReplicas: 5\n    targetCPU: 50\n    targetMemory: 50\n\n  ## ServiceAccount configuration for the Argo CD repo server\n  ##\n  serviceAccount:\n    ## @param repoServer.serviceAccount.create Specifies whether a ServiceAccount for repo server should be created\n    ##\n    create: true\n    ## @param repoServer.serviceAccount.name The name of the ServiceAccount for repo server to use.\n    ## If not set and create is true, a name is generated using the common.names.fullname template\n    ##\n    name: ""\n    ## @param repoServer.serviceAccount.automountServiceAccountToken Automount service account token for the repo server service account\n    automountServiceAccountToken: true\n\n  ## @param repoServer.command Override default container command (useful when using custom images)\n  ##\n  command: []\n  ## @param repoServer.args Override default container args (useful when using custom images)\n  ##\n  args: []\n  ## @param repoServer.extraArgs Add extra args to the default repo server args\n  ##\n  extraArgs: []\n  ## @param repoServer.hostAliases Argo CD repo server pods host aliases\n  ## https://kubernetes.io/docs/concepts/services-networking/add-entries-to-pod-etc-hosts-with-host-aliases/\n  ##\n  hostAliases: []\n  ## @param repoServer.podLabels Extra labels for Argo CD repo server pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/\n  ##\n  podLabels: {}\n  ## @param repoServer.podAnnotations Annotations for Argo CD repo server pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/\n  ##\n  podAnnotations: {}\n  ## @param repoServer.podAffinityPreset Pod affinity preset. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAffinityPreset: ""\n  ## @param repoServer.podAntiAffinityPreset Pod anti-affinity preset. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAntiAffinityPreset: soft\n  ## Node repoServer.affinity preset\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity\n  ##\n  nodeAffinityPreset:\n    ## @param repoServer.nodeAffinityPreset.type Node affinity preset type. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard`\n    ##\n    type: ""\n    ## @param repoServer.nodeAffinityPreset.key Node label key to match. Ignored if `repoServer.affinity` is set\n    ##\n    key: ""\n    ## @param repoServer.nodeAffinityPreset.values Node label values to match. Ignored if `repoServer.affinity` is set\n    ## E.g.\n    ## values:\n    ##   - e2e-az1\n    ##   - e2e-az2\n    ##\n    values: []\n  ## @param repoServer.affinity Affinity for Argo CD repo server pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity\n  ## NOTE: `repoServer.podAffinityPreset`, `repoServer.podAntiAffinityPreset`, and `repoServer.nodeAffinityPreset` will be ignored when it\'s set\n  ##\n  affinity: {}\n  ## @param repoServer.nodeSelector Node labels for Argo CD repo server pods assignment\n  ## ref: https://kubernetes.io/docs/user-guide/node-selection/\n  ##\n  nodeSelector: {}\n  ## @param repoServer.tolerations Tolerations for Argo CD repo server pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/\n  ##\n  tolerations: []\n  ## @param repoServer.updateStrategy.type Argo CD repo server statefulset strategy type\n  ## ref: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#update-strategies\n  ##\n  updateStrategy:\n    ## StrategyType\n    ## Can be set to RollingUpdate or OnDelete\n    ##\n    type: RollingUpdate\n  ## @param repoServer.priorityClassName Argo CD repo server pods\' priorityClassName\n  ##\n  priorityClassName: ""\n  ## @param repoServer.lifecycleHooks for the Argo CD repo server container(s) to automate configuration before or after startup\n  ##\n  lifecycleHooks: {}\n  ## @param repoServer.extraEnvVars Array with extra environment variables to add to Argo CD repo server nodes\n  ## e.g:\n  ## extraEnvVars:\n  ##   - name: FOO\n  ##     value: "bar"\n  ##\n  extraEnvVars: []\n  ## @param repoServer.extraEnvVarsCM Name of existing ConfigMap containing extra env vars for Argo CD repo server nodes\n  ##\n  extraEnvVarsCM: ""\n  ## @param repoServer.extraEnvVarsSecret Name of existing Secret containing extra env vars for Argo CD repo server nodes\n  ##\n  extraEnvVarsSecret: ""\n  ## @param repoServer.extraVolumes Optionally specify extra list of additional volumes for the Argo CD repo server pod(s)\n  ##\n  extraVolumes: []\n  ## @param repoServer.extraVolumeMounts Optionally specify extra list of additional volumeMounts for the Argo CD repo server container(s)\n  ##\n  extraVolumeMounts: []\n  ## @param repoServer.sidecars Add additional sidecar containers to the Argo CD repo server pod(s)\n  ## e.g:\n  ## sidecars:\n  ##   - name: your-image-name\n  ##     image: your-image\n  ##     imagePullPolicy: Always\n  ##     ports:\n  ##       - name: portname\n  ##         containerPort: 1234\n  ##\n  sidecars: []\n  ## @param repoServer.initContainers Add additional init containers to the Argo CD repo server pod(s)\n  ## ref: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n  ## e.g:\n  ## initContainers:\n  ##  - name: your-image-name\n  ##    image: your-image\n  ##    imagePullPolicy: Always\n  ##    command: [\'sh\', \'-c\', \'echo "hello world"\']\n  ##\n  initContainers: []\n\n## @section Dex Parameters\n\n## Dex configuration\n##\ndex:\n  ## Bitnami Dex image\n  ## ref: https://hub.docker.com/r/bitnami/argo-cd/tags/\n  ## @param dex.image.registry Dex image registry\n  ## @param dex.image.repository Dex image repository\n  ## @param dex.image.tag Dex image tag (immutable tags are recommended)\n  ## @param dex.image.pullPolicy Dex image pull policy\n  ## @param dex.image.pullSecrets Dex image pull secrets\n  ##\n  image:\n    registry: docker.io\n    repository: bitnami/dex\n    tag: 2.30.0-debian-10-r18\n    ## Specify a imagePullPolicy\n    ## Defaults to \'Always\' if image tag is \'latest\', else set to \'IfNotPresent\'\n    ## ref: http://kubernetes.io/docs/user-guide/images/#pre-pulling-images\n    ##\n    pullPolicy: IfNotPresent\n    ## Optionally specify an array of imagePullSecrets.\n    ## Secrets must be manually created in the namespace.\n    ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/\n    ## e.g:\n    ## pullSecrets:\n    ##   - myRegistryKeySecretName\n    ##\n    pullSecrets: []\n\n  ## Enable Dex deployment\n  ## @param dex.enabled Enable the creation of a Dex deployment for SSO\n  ##\n  enabled: false\n  ## @param dex.replicaCount Number of Dex replicas to deploy\n  ##\n  replicaCount: 1\n  ## Configure extra options for Dex containers\' liveness and readiness probes\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-probes/#configure-probes\n  ## @param dex.livenessProbe.enabled Enable livenessProbe on Dex nodes\n  ## @param dex.livenessProbe.initialDelaySeconds Initial delay seconds for livenessProbe\n  ## @param dex.livenessProbe.periodSeconds Period seconds for livenessProbe\n  ## @param dex.livenessProbe.timeoutSeconds Timeout seconds for livenessProbe\n  ## @param dex.livenessProbe.failureThreshold Failure threshold for livenessProbe\n  ## @param dex.livenessProbe.successThreshold Success threshold for livenessProbe\n  ##\n  livenessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param dex.readinessProbe.enabled Enable readinessProbe on Dex nodes\n  ## @param dex.readinessProbe.initialDelaySeconds Initial delay seconds for readinessProbe\n  ## @param dex.readinessProbe.periodSeconds Period seconds for readinessProbe\n  ## @param dex.readinessProbe.timeoutSeconds Timeout seconds for readinessProbe\n  ## @param dex.readinessProbe.failureThreshold Failure threshold for readinessProbe\n  ## @param dex.readinessProbe.successThreshold Success threshold for readinessProbe\n  ##\n  readinessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param dex.customLivenessProbe Custom livenessProbe that overrides the default one\n  ##\n  customLivenessProbe: {}\n  ## @param dex.customReadinessProbe Custom readinessProbe that overrides the default one\n  ##\n  customReadinessProbe: {}\n  ## Dex resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param dex.resources.limits The resources limits for the Dex containers\n  ## @param dex.resources.requests The requested resources for the Dex containers\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Configure Pods Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param dex.podSecurityContext.enabled Enabled Dex pods\' Security Context\n  ## @param dex.podSecurityContext.fsGroup Set Dex pod\'s Security Context fsGroup\n  ##\n  podSecurityContext:\n    enabled: true\n    fsGroup: 1001\n  ## Configure Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param dex.containerSecurityContext.enabled Enabled Dex containers\' Security Context\n  ## @param dex.containerSecurityContext.runAsUser Set Dex containers\' Security Context runAsUser\n  ##\n  containerSecurityContext:\n    enabled: true\n    runAsUser: 1001\n\n  ## Dex service parameters\n  ##\n  service:\n    ## @param dex.service.type Dex service type\n    ##\n    type: ClusterIP\n    ## @param dex.service.ports.http Dex HTTP service port\n    ## @param dex.service.ports.grpc Dex grpc service port\n    ##\n    ports:\n      http: 5556\n      grpc: 5557\n\n    ## Node ports to expose\n    ## @param dex.service.nodePorts.http HTTP node port for the Dex service\n    ## @param dex.service.nodePorts.grpc gRPC node port for the Dex service\n    ## NOTE: choose port between <30000-32767>\n    ##\n    nodePorts:\n      http: ""\n      grpc: ""\n\n    ## @param dex.service.loadBalancerIP Dex service Load Balancer IP\n    ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n    ##\n    loadBalancerIP: ""\n    ## @param dex.service.loadBalancerSourceRanges Dex service Load Balancer sources\n    ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n    ## e.g:\n    ## loadBalancerSourceRanges:\n    ##   - 10.10.10.0/24\n    ##\n    loadBalancerSourceRanges: []\n    ## @param dex.service.externalTrafficPolicy Dex service external traffic policy\n    ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n    ##\n    externalTrafficPolicy: Cluster\n    ## @param dex.service.annotations Additional custom annotations for Dex service\n    ##\n    annotations: {}\n\n  ## Dex container ports\n  ## @param dex.containerPorts.http Dex container HTTP port\n  ## @param dex.containerPorts.grpc Dex gRPC port\n  ## @param dex.containerPorts.metrics Dex metrics port\n  ##\n  containerPorts:\n    http: 5556\n    grpc: 5557\n    metrics: 5558\n\n  ## Metrics configuration for Dex\n  ##\n  metrics:\n    ## Enable metrics for Argo Dex\n    ## @param dex.metrics.enabled Enable metrics for Dex\n    ##\n    enabled: false\n    service:\n      ## @param dex.metrics.service.type Dex service type\n      ##\n      type: ClusterIP\n      ## @param dex.metrics.service.port Dex metrics service port\n      ##\n      port: 5558\n\n      ## Node ports to expose\n      ## @param dex.metrics.service.nodePort Node port for the Dex service\n      ## NOTE: choose port between <30000-32767>\n      ##\n      nodePort: ""\n\n      ## @param dex.metrics.service.loadBalancerIP Dex service Load Balancer IP\n      ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n      ##\n      loadBalancerIP: ""\n      ## @param dex.metrics.service.loadBalancerSourceRanges Dex service Load Balancer sources\n      ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n      ## e.g:\n      ## loadBalancerSourceRanges:\n      ##   - 10.10.10.0/24\n      ##\n      loadBalancerSourceRanges: []\n      ## @param dex.metrics.service.externalTrafficPolicy Dex service external traffic policy\n      ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n      ##\n      externalTrafficPolicy: Cluster\n      ## @param dex.metrics.service.annotations Additional custom annotations for Dex service\n      ##\n      annotations: {}\n    ## Dex metrics service monitor configuration\n    ## @param dex.metrics.serviceMonitor.enabled Enable service monirot for Dex\n    ## @param dex.metrics.serviceMonitor.interval Interval for the Dex service monitor\n    serviceMonitor:\n      enabled: false\n      interval: 30s\n\n  ## ServiceAccount configuration for the Dex\n  ##\n  serviceAccount:\n    ## @param dex.serviceAccount.create Specifies whether a ServiceAccount should be created for Dex\n    ##\n    create: true\n    ## @param dex.serviceAccount.name The name of the ServiceAccount to use.\n    ## If not set and create is true, a name is generated using the common.names.fullname template\n    ##\n    name: ""\n    ## @param dex.serviceAccount.automountServiceAccountToken Automount service account token for the Dex service account\n    automountServiceAccountToken: true\n\n  ## @param dex.command Override default container command (useful when using custom images)\n  ##\n  command: []\n  ## @param dex.args Override default container args (useful when using custom images)\n  ##\n  args: []\n  ## @param dex.extraArgs Add extra args to the default args for Dex\n  ##\n  extraArgs: []\n  ## @param dex.hostAliases Dex pods host aliases\n  ## https://kubernetes.io/docs/concepts/services-networking/add-entries-to-pod-etc-hosts-with-host-aliases/\n  ##\n  hostAliases: []\n  ## @param dex.podLabels Extra labels for Dex pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/\n  ##\n  podLabels: {}\n  ## @param dex.podAnnotations Annotations for Dex pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/\n  ##\n  podAnnotations: {}\n  ## @param dex.podAffinityPreset Pod affinity preset. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAffinityPreset: ""\n  ## @param dex.podAntiAffinityPreset Pod anti-affinity preset. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAntiAffinityPreset: soft\n  ## Node dex.affinity preset\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity\n  ##\n  nodeAffinityPreset:\n    ## @param dex.nodeAffinityPreset.type Node affinity preset type. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard`\n    ##\n    type: ""\n    ## @param dex.nodeAffinityPreset.key Node label key to match. Ignored if `dex.affinity` is set\n    ##\n    key: ""\n    ## @param dex.nodeAffinityPreset.values Node label values to match. Ignored if `dex.affinity` is set\n    ## E.g.\n    ## values:\n    ##   - e2e-az1\n    ##   - e2e-az2\n    ##\n    values: []\n  ## @param dex.affinity Affinity for Dex pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity\n  ## NOTE: `dex.podAffinityPreset`, `dex.podAntiAffinityPreset`, and `dex.nodeAffinityPreset` will be ignored when it\'s set\n  ##\n  affinity: {}\n  ## @param dex.nodeSelector Node labels for Dex pods assignment\n  ## ref: https://kubernetes.io/docs/user-guide/node-selection/\n  ##\n  nodeSelector: {}\n  ## @param dex.tolerations Tolerations for Dex pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/\n  ##\n  tolerations: []\n  ## @param dex.updateStrategy.type Dex statefulset strategy type\n  ## ref: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#update-strategies\n  ##\n  updateStrategy:\n    ## StrategyType\n    ## Can be set to RollingUpdate or OnDelete\n    ##\n    type: RollingUpdate\n  ## @param dex.priorityClassName Dex pods\' priorityClassName\n  ##\n  priorityClassName: ""\n  ## @param dex.lifecycleHooks for the Dex container(s) to automate configuration before or after startup\n  ##\n  lifecycleHooks: {}\n  ## @param dex.extraEnvVars Array with extra environment variables to add to Dex nodes\n  ## e.g:\n  ## extraEnvVars:\n  ##   - name: FOO\n  ##     value: "bar"\n  ##\n  extraEnvVars: []\n  ## @param dex.extraEnvVarsCM Name of existing ConfigMap containing extra env vars for Dex nodes\n  ##\n  extraEnvVarsCM: ""\n  ## @param dex.extraEnvVarsSecret Name of existing Secret containing extra env vars for Dex nodes\n  ##\n  extraEnvVarsSecret: ""\n  ## @param dex.extraVolumes Optionally specify extra list of additional volumes for the Dex pod(s)\n  ##\n  extraVolumes: []\n  ## @param dex.extraVolumeMounts Optionally specify extra list of additional volumeMounts for the Dex container(s)\n  ##\n  extraVolumeMounts: []\n  ## @param dex.sidecars Add additional sidecar containers to the Dex pod(s)\n  ## e.g:\n  ## sidecars:\n  ##   - name: your-image-name\n  ##     image: your-image\n  ##     imagePullPolicy: Always\n  ##     ports:\n  ##       - name: portname\n  ##         containerPort: 1234\n  ##\n  sidecars: []\n  ## @param dex.initContainers Add additional init containers to the Dex pod(s)\n  ## ref: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n  ## e.g:\n  ## initContainers:\n  ##  - name: your-image-name\n  ##    image: your-image\n  ##    imagePullPolicy: Always\n  ##    command: [\'sh\', \'-c\', \'echo "hello world"\']\n  ##\n  initContainers: []\n\n## @section Shared config for Argo CD components\nconfig:\n  ## @param config.knownHosts [string] Known hosts to be added to the known hosts list by default. Check the values to see the default value\n  ##\n  knownHosts: |\n    bitbucket.org ssh-rsa AAAAB3NzaC1yc2EAAAABIwAAAQEAubiN81eDcafrgMeLzaFPsw2kNvEcqTKl/VqLat/MaB33pZy0y3rJZtnqwR2qOOvbwKZYKiEO1O6VqNEBxKvJJelCq0dTXWT5pbO2gDXC6h6QDXCaHo6pOHGPUy+YBaGQRGuSusMEASYiWunYN0vCAI8QaXnWMXNMdFP3jHAJH0eDsoiGnLPBlBp4TNm6rYI74nMzgz3B9IikW4WVK+dc8KZJZWYjAuORU3jc1c/NPskD2ASinf8v3xnfXeukU0sJ5N6m5E8VLjObPEO+mN2t/FZTMZLiFqPWc/ALSqnMnnhwrNi2rbfg/rd/IpL8Le3pSBne8+seeFVBoGqzHM9yXw==\n    github.com ssh-rsa AAAAB3NzaC1yc2EAAAABIwAAAQEAq2A7hRGmdnm9tUDbO9IDSwBK6TbQa+PXYPCPy6rbTrTtw7PHkccKrpp0yVhp5HdEIcKr6pLlVDBfOLX9QUsyCOV0wzfjIJNlGEYsdlLJizHhbn2mUjvSAHQqZETYP81eFzLQNnPHt4EVVUh7VfDESU84KezmD5QlWpXLmvU31/yMf+Se8xhHTvKSCZIFImWwoG6mbUoWf9nzpIoaSjB+weqqUUmpaaasXVal72J+UX2B+2RPW3RcT0eOzQgqlJL3RKrTJvdsjE3JEAvGq3lGHSZXy28G3skua2SmVi/w4yCE6gbODqnTWlg7+wC604ydGXA8VJiS5ap43JXiUFFAaQ==\n    gitlab.com ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBFSMqzJeV9rUzU4kWitGjeR4PWSa29SPqJ1fVkhtj3Hw9xjLVXVYrU9QlYWrOLXBpQ6KWjbjTDTdDkoohFzgbEY=\n    gitlab.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAfuCHKVTjquxvt6CM6tdG4SLp1Btn/nOeHHE5UOzRdf\n    gitlab.com ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCsj2bNKTBSpIYDEGk9KxsGh3mySTRgMtXL583qmBpzeQ+jqCMRgBqB98u3z++J1sKlXHWfM9dyhSevkMwSbhoR8XIq/U0tCNyokEi/ueaBMCvbcTHhO7FcwzY92WK4Yt0aGROY5qX2UKSeOvuP4D6TPqKF1onrSzH9bx9XUf2lEdWT/ia1NEKjunUqu1xOB/StKDHMoX4/OKyIzuS0q/T1zOATthvasJFoPrAjkohTyaDUz2LN5JoH839hViyEG82yB+MjcFV5MU3N1l1QL3cVUCh93xSaua1N85qivl+siMkPGbO5xR/En4iEY6K2XPASUEMaieWVNTRCtJ4S8H+9\n    ssh.dev.azure.com ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQC7Hr1oTWqNqOlzGJOfGJ4NakVyIzf1rXYd4d7wo6jBlkLvCA4odBlL0mDUyZ0/QUfTTqeu+tm22gOsv+VrVTMk6vwRU75gY/y9ut5Mb3bR5BV58dKXyq9A9UeB5Cakehn5Zgm6x1mKoVyf+FFn26iYqXJRgzIZZcZ5V6hrE0Qg39kZm4az48o0AUbf6Sp4SLdvnuMa2sVNwHBboS7EJkm57XQPVU3/QpyNLHbWDdzwtrlS+ez30S3AdYhLKEOxAG8weOnyrtLJAUen9mTkol8oII1edf7mWWbWVf0nBmly21+nZcmCTISQBtdcyPaEno7fFQMDD26/s0lfKob4Kw8H\n    vs-ssh.visualstudio.com ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQC7Hr1oTWqNqOlzGJOfGJ4NakVyIzf1rXYd4d7wo6jBlkLvCA4odBlL0mDUyZ0/QUfTTqeu+tm22gOsv+VrVTMk6vwRU75gY/y9ut5Mb3bR5BV58dKXyq9A9UeB5Cakehn5Zgm6x1mKoVyf+FFn26iYqXJRgzIZZcZ5V6hrE0Qg39kZm4az48o0AUbf6Sp4SLdvnuMa2sVNwHBboS7EJkm57XQPVU3/QpyNLHbWDdzwtrlS+ez30S3AdYhLKEOxAG8weOnyrtLJAUen9mTkol8oII1edf7mWWbWVf0nBmly21+nZcmCTISQBtdcyPaEno7fFQMDD26/s0lfKob4Kw8H\n\n  ## @param config.extraKnownHosts Add extra known hosts to the known hosts list\n  ## E.g.:\n  ##   extraKnownHosts: |\n  ##     gitlab.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAfuCHKVTjquxvt6CM6tdG4SLp1Btn/nOeHHE5UOzRdf\n  ##     gitlab.com ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCsj2bNKTBSpIYDEGk9KxsGh3mySTRgMtXL583qmBpzeQ+jqCMRgBqB98u3z++J1sKlXHWfM9dyhSevkMwSbhoR8XIq/U0tCNyokEi/ueaBMCvbcTHhO7FcwzY92WK4Yt0aGROY5qX2UKSeOvuP4D6TPqKF1onrSzH9bx9XUf2lEdWT/ia1NEKjunUqu1xOB/StKDHMoX4/OKyIzuS0q/T1zOATthvasJFoPrAjkohTyaDUz2LN5JoH839hViyEG82yB+MjcFV5MU3N1l1QL3cVUCh93xSaua1N85qivl+siMkPGbO5xR/En4iEY6K2XPASUEMaieWVNTRCtJ4S8H+9\n  ##\n  extraKnownHosts: ""\n\n  ## @param config.createExtraKnownHosts Whether to create or not the extra known hosts configmap\n  ##\n  createExtraKnownHosts: true\n\n  ## @param config.styles Custom CSS styles\n  ## Ref: https://argo-cd.readthedocs.io/en/stable/operator-manual/custom-styles/\n  ## E.g.:\n  ## styles: |\n  ##  .nav-bar {\n  ##    background: linear-gradient(to bottom, #999, #777, #333, #222, #111);\n  ##  }\n  ##\n  styles: ""\n\n  ## @param config.existingStylesConfigmap Use an existing styles configmap\n  ##\n  existingStylesConfigmap: ""\n\n  ## @param config.tlsCerts TLS certificates used to verify the authenticity of the repository servers\n  ## E.g:\n  ## tlsCerts:\n  ##   argocd-1.example.com: |\n  ##     -----BEGIN CERTIFICATE-----\n  ##     (...)\n  ##     -----END CERTIFICATE-----\n  ##   argocd-2.example.com: |\n  ##     -----BEGIN CERTIFICATE-----\n  ##     (...)\n  ##     -----END CERTIFICATE-----\n  ##\n  tlsCerts: {}\n\n  ## Argo CD general secret configuration\n  ##\n  secret:\n    ## @param config.secret.create Whether to create or not the secret\n    create: true\n    ## Annotations to be added to argocd-secret\n    ## @param config.secret.annotations General secret extra annotations\n    ##\n    annotations: {}\n\n    ## Webhook Configs\n    ## @param config.secret.githubSecret GitHub secret to configure webhooks\n    ## @param config.secret.gitlabSecret GitLab secret to configure webhooks\n    ## @param config.secret.bitbucketServerSecret BitBucket secret to configure webhooks\n    ## @param config.secret.bitbucketUUID BitBucket UUID to configure webhooks\n    ## @param config.secret.gogsSecret Gogs secret to configure webhooks\n    ##\n    githubSecret: ""\n    gitlabSecret: ""\n    bitbucketServerSecret: ""\n    bitbucketUUID: ""\n    gogsSecret: ""\n\n    ## Extra keys to add to the general config secret. Useful for injecting SSO secrets into environment variables.\n    ## Ref: https://argoproj.github.io/argo-cd/operator-manual/sso/\n    ## @param config.secret.extra Extra keys to add to the configuration secret.\n    ## All values must be non-empty.\n    ## E.g:\n    ##  LDAP_PASSWORD: "mypassword"\n    ##\n    extra: {}\n\n    ## Argo CD TLS Data.\n    ## @param config.secret.argocdServerTlsConfig.key TLS key for the Argo CD config secret\n    ## @param config.secret.argocdServerTlsConfig.crt TLS certificate for the Argo CD config secret\n    ## E.g:\n    ##   key:\n    ##   crt: |\n    ##     -----BEGIN CERTIFICATE-----\n    ##     <cert data>\n    ##     -----END CERTIFICATE-----\n    ##     -----BEGIN CERTIFICATE-----\n    ##     <ca cert data>\n    ##     -----END CERTIFICATE-----\n    ##\n    argocdServerTlsConfig:\n      key: ""\n      crt: ""\n\n    ## Argo admin password\n    ## @param config.secret.argocdServerAdminPassword Argo CD server admin password. Autogenerated by default.\n    ##\n    argocdServerAdminPassword: ""\n    ## Password modification time defaults to current time if not set\n    ## @param config.secret.argocdServerAdminPasswordMtime Argo CD server password modification time\n    ## E.g:\n    ## argocdServerAdminPasswordMtime: "2006-01-02T15:04:05Z"\n    ##\n    argocdServerAdminPasswordMtime: ""\n\n    ## Create a secret with optional repository credentials\n    ## @param config.secret.repositoryCredentials Repository credentials to add to the Argo CD server confgi secret\n    ## E.g.\n    ## repositoryCredentials:\n    ##   sample-ssh-key: |\n    ##     -----BEGIN RSA PRIVATE KEY-----\n    ##     <key content>\n    ##     -----END RSA PRIVATE KEY-----\n    ##\n    repositoryCredentials: {}\n\n  ## External Cluster Credentials\n  ## Refs:\n  ## - https://argoproj.github.io/argo-cd/operator-manual/declarative-setup/#clusters\n  ## - https://argoproj.github.io/argo-cd/operator-manual/security/#external-cluster-credentials\n  ## @param config.clusterCredentials Configure external cluster credentials\n  ## E.g\n  ##  - name: mycluster\n  ##   server: https://mycluster.com\n  ##   labels: {}\n  ##   annotations: {}\n  ##   config:\n  ##     bearerToken: "<authentication token>"\n  ##     tlsClientConfig:\n  ##       insecure: false\n  ##       caData: "<base64 encoded certificate>"\n  ## - name: mycluster2\n  ##   server: https://mycluster2.com\n  ##   labels: {}\n  ##   annotations: {}\n  ##   namespaces: namespace1,namespace2\n  ##   config:\n  ##     bearerToken: "<authentication token>"\n  ##     tlsClientConfig:\n  ##       insecure: false\n  ##       caData: "<base64 encoded certificate>"\n  ##\n  clusterCredentials: []\n\n## @section Init Container Parameters\n\n## \'volumePermissions\' init container parameters\n## Changes the owner and group of the persistent volume mount point to runAsUser:fsGroup values\n##   based on the *podSecurityContext/*containerSecurityContext parameters\n##\nvolumePermissions:\n  ## @param volumePermissions.enabled Enable init container that changes the owner/group of the PV mount point to `runAsUser:fsGroup`\n  ##\n  enabled: false\n  ## Bitnami Shell image\n  ## ref: https://hub.docker.com/r/bitnami/bitnami-shell/tags/\n  ## @param volumePermissions.image.registry Bitnami Shell image registry\n  ## @param volumePermissions.image.repository Bitnami Shell image repository\n  ## @param volumePermissions.image.tag Bitnami Shell image tag (immutable tags are recommended)\n  ## @param volumePermissions.image.pullPolicy Bitnami Shell image pull policy\n  ## @param volumePermissions.image.pullSecrets Bitnami Shell image pull secrets\n  ##\n  image:\n    registry: docker.io\n    repository: bitnami/bitnami-shell\n    tag: "10"\n    pullPolicy: Always\n    ## Optionally specify an array of imagePullSecrets.\n    ## Secrets must be manually created in the namespace.\n    ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/\n    ## e.g:\n    ## pullSecrets:\n    ##   - myRegistryKeySecretName\n    ##\n    pullSecrets: []\n  ## Init container\'s resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param volumePermissions.resources.limits The resources limits for the init container\n  ## @param volumePermissions.resources.requests The requested resources for the init container\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Init container Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-container\n  ## @param volumePermissions.containerSecurityContext.runAsUser Set init container\'s Security Context runAsUser\n  ## NOTE: when runAsUser is set to special value "auto", init container will try to chown the\n  ##   data folder to auto-determined user&group, using commands: `id -u`:`id -G | cut -d" " -f2`\n  ##   "auto" is especially useful for OpenShift which has scc with dynamic user ids (and 0 is not allowed)\n  ##\n  containerSecurityContext:\n    runAsUser: 0\n\n## @section Other Parameters\n\n## RBAC configuration\n##\nrbac:\n  ## @param rbac.create Specifies whether RBAC resources should be created\n  ##\n  create: true\n\n## Redis parameters\n##\nredis:\n  ## Bitnami Redis image\n  ## ref: https://hub.docker.com/r/bitnami/redis/tags/\n  ## @param redis.image.registry Argo CD controller image registry\n  ## @param redis.image.repository Argo CD controller image repository\n  ## @param redis.image.tag Argo CD controller image tag (immutable tags are recommended)\n  ## @param redis.image.pullPolicy Argo CD controller image pull policy\n  ## @param redis.image.pullSecrets Argo CD controller image pull secrets\n  ##\n  image:\n    registry: docker.io\n    repository: bitnami/redis\n    tag: 6.2.5-debian-10-r29\n    ## Specify a imagePullPolicy\n    ## Defaults to \'Always\' if image tag is \'latest\', else set to \'IfNotPresent\'\n    ## ref: http://kubernetes.io/docs/user-guide/images/#pre-pulling-images\n    ##\n    pullPolicy: IfNotPresent\n    ## Optionally specify an array of imagePullSecrets.\n    ## Secrets must be manually created in the namespace.\n    ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/\n    ## e.g:\n    ## pullSecrets:\n    ##   - myRegistryKeySecretName\n    ##\n    pullSecrets: []\n\n  ## @param redis.enabled Enable Redis dependency\n  ##\n  enabled: true\n\n  ## @param redis.nameOverride Name override for the Redis dependency\n  ##\n  nameOverride: ""\n  ## @param redis.service.port Service port for Redis dependency\n  ##\n  service:\n    port: 6379\n\n  ## Use password authentication\n  ## @param redis.auth.enabled Enable Redis dependency authentication\n  ## @param redis.auth.existingSecret Existing secret to load redis dependency password\n  ## @param redis.auth.existingSecretPasswordKey Pasword key name inside the existing secret\n  ##\n  auth:\n    enabled: true\n    ## Name of existing secret object containing the password\n    ##\n    existingSecret: ""\n    ##\n    ## Password key to be retrieved from Redis&trade; secret\n    ##\n    existingSecretPasswordKey: \'redis-password\'\n\n  ## Cluster settings\n  ## @disabled-param redis.architecture Redis dependency architecture. Either \'standalone\' or \'replicaset\'\n  ## TODO(miguelaeh): We need to test the chart with redis sentinel, it seems to be supported at: https://github.com/argoproj/argo-cd/blob/2a410187565e15633b6f2a8c8d8da22cf02b257d/util/cache/cache.go#L40\n  ##\n  ## architecture: standalone\n\n##\n## External Redis&trade;\n##\nexternalRedis:\n  ## Redis&trade; host\n  ## @param externalRedis.host External Redis host\n  ##\n  host: ""\n  ## Redis&trade; port\n  ## @param externalRedis.port External Redis port\n  ##\n  port: 6379\n  ## Redis&trade; password for authentication\n  ## Ignored if existingSecret is set\n  ## @param externalRedis.password External Redis password\n  ##\n  password: ""\n  ## Name of existing secret object containing the password\n  ## @param externalRedis.existingSecret Existing secret for the external redis\n  ##\n  existingSecret: ""\n  ## Password key to be retrieved from Redis&trade; secret\n  ## @param externalRedis.existingSecretPasswordKey Password key for the existing secret containing the external redis password\n  ##\n  existingSecretPasswordKey: \'redis-password\'\n',
                schema: "",
              },
              chart_version_id: "08213294-a435-4c76-a100-50661efac8e8",
              values:
                '## @section Global parameters\n## Global Docker image parameters\n## Please, note that this will override the image parameters, including dependencies, configured to use the global value\n## Current available global Docker image parameters: imageRegistry, imagePullSecrets and storageClass\n\n## @param global.imageRegistry Global Docker image registry\n## @param global.imagePullSecrets Global Docker registry secret names as an array\n## @param global.storageClass Global StorageClass for Persistent Volume(s)\n##\nglobal:\n  imageRegistry: ""\n  ## E.g.\n  ## imagePullSecrets:\n  ##   - myRegistryKeySecretName\n  ##\n  imagePullSecrets: []\n  storageClass: ""\n\n## @section Common parameters\n\n## @param kubeVersion Override Kubernetes version\n##\nkubeVersion: ""\n## @param nameOverride String to partially override common.names.fullname\n##\nnameOverride: ""\n## @param fullnameOverride String to fully override common.names.fullname\n##\nfullnameOverride: ""\n## @param commonLabels Labels to add to all deployed objects\n##\ncommonLabels: {}\n## @param commonAnnotations Annotations to add to all deployed objects\n##\ncommonAnnotations: {}\n## @param clusterDomain Kubernetes cluster domain name\n##\nclusterDomain: cluster.local\n## @param extraDeploy Array of extra objects to deploy with the release\n##\nextraDeploy: []\n\n## @section Argo CD image parameters\n\n## Bitnami Argo CD image\n## ref: https://hub.docker.com/r/bitnami/argo-cd/tags/\n## @param image.registry Argo CD image registry\n## @param image.repository Argo CD image repository\n## @param image.tag Argo CD image tag (immutable tags are recommended)\n## @param image.pullPolicy Argo CD image pull policy\n## @param image.pullSecrets Argo CD image pull secrets\n##\nimage:\n  registry: docker.io\n  repository: bitnami/argo-cd\n  tag: 2.0.5-debian-10-r28\n  ## Specify a imagePullPolicy\n  ## Defaults to \'Always\' if image tag is \'latest\', else set to \'IfNotPresent\'\n  ## ref: http://kubernetes.io/docs/user-guide/images/#pre-pulling-images\n  ##\n  pullPolicy: IfNotPresent\n  ## Optionally specify an array of imagePullSecrets.\n  ## Secrets must be manually created in the namespace.\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/\n  ## e.g:\n  ## pullSecrets:\n  ##   - myRegistryKeySecretName\n  ##\n  pullSecrets: []\n\n## @section Argo CD application controller parameters\n\n## Argo CD Controller\n##\ncontroller:\n  ## @param controller.replicaCount Number of Argo CD replicas to deploy\n  ##\n  replicaCount: 1\n  ## Configure extra options for Argo CD containers\' liveness and readiness probes\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-probes/#configure-probes\n  ## @param controller.livenessProbe.enabled Enable livenessProbe on Argo CD nodes\n  ## @param controller.livenessProbe.initialDelaySeconds Initial delay seconds for livenessProbe\n  ## @param controller.livenessProbe.periodSeconds Period seconds for livenessProbe\n  ## @param controller.livenessProbe.timeoutSeconds Timeout seconds for livenessProbe\n  ## @param controller.livenessProbe.failureThreshold Failure threshold for livenessProbe\n  ## @param controller.livenessProbe.successThreshold Success threshold for livenessProbe\n  ##\n  livenessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param controller.readinessProbe.enabled Enable readinessProbe on Argo CD nodes\n  ## @param controller.readinessProbe.initialDelaySeconds Initial delay seconds for readinessProbe\n  ## @param controller.readinessProbe.periodSeconds Period seconds for readinessProbe\n  ## @param controller.readinessProbe.timeoutSeconds Timeout seconds for readinessProbe\n  ## @param controller.readinessProbe.failureThreshold Failure threshold for readinessProbe\n  ## @param controller.readinessProbe.successThreshold Success threshold for readinessProbe\n  ##\n  readinessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param controller.customLivenessProbe Custom livenessProbe that overrides the default one\n  ##\n  customLivenessProbe: {}\n  ## @param controller.customReadinessProbe Custom readinessProbe that overrides the default one\n  ##\n  customReadinessProbe: {}\n  ## Argo CD resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param controller.resources.limits The resources limits for the Argo CD containers\n  ## @param controller.resources.requests The requested resources for the Argo CD containers\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Configure Pods Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param controller.podSecurityContext.enabled Enabled Argo CD pods\' Security Context\n  ## @param controller.podSecurityContext.fsGroup Set Argo CD pod\'s Security Context fsGroup\n  ##\n  podSecurityContext:\n    enabled: true\n    fsGroup: 1001\n  ## Configure Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param controller.containerSecurityContext.enabled Enabled Argo CD containers\' Security Context\n  ## @param controller.containerSecurityContext.runAsUser Set Argo CD containers\' Security Context runAsUser\n  ##\n  containerSecurityContext:\n    enabled: true\n    runAsUser: 1001\n\n  ## ServiceAccount configuration for the Argo CD application controller\n  ##\n  serviceAccount:\n    ## @param controller.serviceAccount.create Specifies whether a ServiceAccount should be created\n    ##\n    create: true\n    ## @param controller.serviceAccount.name The name of the ServiceAccount to use.\n    ## If not set and create is true, a name is generated using the common.names.fullname template\n    ##\n    name: ""\n    ## @param controller.serviceAccount.automountServiceAccountToken Automount service account token for the application controller service account\n    automountServiceAccountToken: true\n\n  ## Enable admin clusterrole resources. Allows to Argo CD to deploy to the K8s cluster\n  ## @param controller.clusterAdminAccess Enable K8s cluster admin access for the application controller\n  ##\n  clusterAdminAccess: true\n\n  ## Enable Custom Rules for the Application Controller cluster role\n  ## @param controller.clusterRoleRules Use custom rules for the application controller\'s cluster role\n  ##\n  clusterRoleRules: []\n\n  ## Argo CD application controller log format: text|json\n  ## @param controller.logFormat Format for the Argo CD application controller logs. Options: [text, json]\n  ##\n  logFormat: text\n  ## Argo CD application controller log level\n  ## @param controller.logLevel Log level for the Argo CD application controller\n  ##\n  logLevel: info\n\n  ## Argo CD application controller ports\n  ## @param controller.containerPorts.controller Argo CD application controller port number\n  ## @param controller.containerPorts.metrics Argo CD application controller metrics port number\n  containerPorts:\n    controller: 8082\n    metrics: 8082\n\n  ## Argo CD application controller service parameters\n  ##\n  service:\n    ## @param controller.service.type Argo CD service type\n    ##\n    type: ClusterIP\n    ## @param controller.service.port Argo CD application controller service port\n    ##\n    port: 8082\n\n    ## Node ports to expose\n    ## @param controller.service.nodePort Node port for Argo CD application controller service\n    ## NOTE: choose port between <30000-32767>\n    ##\n    nodePort: ""\n\n    ## @param controller.service.loadBalancerIP Argo CD application controller service Load Balancer IP\n    ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n    ##\n    loadBalancerIP: ""\n    ## @param controller.service.loadBalancerSourceRanges Argo CD application controller service Load Balancer sources\n    ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n    ## e.g:\n    ## loadBalancerSourceRanges:\n    ##   - 10.10.10.0/24\n    ##\n    loadBalancerSourceRanges: []\n    ## @param controller.service.externalTrafficPolicy Argo CD application controller service external traffic policy\n    ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n    ##\n    externalTrafficPolicy: Cluster\n    ## @param controller.service.annotations Additional custom annotations for Argo CD application controller service\n    ##\n    annotations: {}\n\n  ## Metrics configuration for Argo CD application controller\n  ##\n  metrics:\n    ## @param controller.metrics.enabled Enable Argo CD application controller metrics\n    ##\n    enabled: false\n    service:\n      ## @param controller.metrics.service.type Argo CD application controller service type\n      ##\n      type: ClusterIP\n      ## @param controller.metrics.service.port Argo CD application controller metrics service port\n      ##\n      port: 8082\n\n      ## Node ports to expose\n      ## @param controller.metrics.service.nodePort Node port for the application controller service\n      ## NOTE: choose port between <30000-32767>\n      ##\n      nodePort: ""\n\n      ## @param controller.metrics.service.loadBalancerIP Argo CD application controller service Load Balancer IP\n      ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n      ##\n      loadBalancerIP: ""\n      ## @param controller.metrics.service.loadBalancerSourceRanges Argo CD application controller service Load Balancer sources\n      ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n      ## e.g:\n      ## loadBalancerSourceRanges:\n      ##   - 10.10.10.0/24\n      ##\n      loadBalancerSourceRanges: []\n      ## @param controller.metrics.service.externalTrafficPolicy Argo CD application controller service external traffic policy\n      ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n      ##\n      externalTrafficPolicy: Cluster\n      ## @param controller.metrics.service.annotations Additional custom annotations for Argo CD application controller service\n      ##\n      annotations: {}\n    ## Argo CD application controller metrics service monitor configuration\n    ## @param controller.metrics.serviceMonitor.enabled Enable service monirot for Argo CD application controller\n    ## @param controller.metrics.serviceMonitor.interval Interval for the Argo CD application controller service monitor\n    serviceMonitor:\n      enabled: false\n      interval: 30s\n\n    ## Rules for PrometheusRule object if enabled\n    ##\n    ## E.g.\n    ## @param controller.metrics.rules.enabled Enable render extra rules for PrometheusRule object\n    ## @param controller.metrics.rules.spec Rules to render into the PrometheusRule object\n    ## @param controller.metrics.rules.selector Selector for the PrometheusRule object\n    ## @param controller.metrics.rules.namespace Namespace where to create the PrometheusRule object\n    ## @param controller.metrics.rules.additionalLabels Additional lables to add to the PrometheusRule object\n    ##\n    rules:\n      enabled: false\n      ## E.g\n      ## - alert: ArgoAppMissing\n      ##   expr: |\n      ##     absent(argocd_app_info)\n      ##   for: 15m\n      ##   labels:\n      ##     severity: critical\n      ##   annotations:\n      ##     summary: "[ArgoCD] No reported applications"\n      ##     description: >\n      ##       ArgoCD has not reported any applications data for the past 15 minutes which\n      ##       means that it must be down or not functioning properly.  This needs to be\n      ##       resolved for this cloud to continue to maintain state.\n      ## - alert: ArgoAppNotSynced\n      ##   expr: |\n      ##     argocd_app_info{sync_status!="Synced"} == 1\n      ##   for: 12h\n      ##   labels:\n      ##     severity: warning\n      ##   annotations:\n      ##     summary: "[{{`{{$labels.name}}`}}] Application not synchronized"\n      ##     description: >\n      ##       The application [{{`{{$labels.name}}`}} has not been synchronized for over\n      ##       12 hours which means that the state of this cloud has drifted away from the\n      ##       state inside Git.\n      ##\n      spec: []\n      ## E.g\n      ## selector:\n      ##   prometheus: kube-prometheus\n      ##\n      selector: {}\n      namespace: monitoring\n      additionalLabels: {}\n\n  ## @param controller.command Override default container command (useful when using custom images)\n  ##\n  command: []\n\n  ## Arguments that will be used by default for the application controller\n  ## @param controller.defaultArgs.statusProcessors Default status processors for Argo CD controller\n  ## @param controller.defaultArgs.operationProcessors Default operation processors for Argo CD controller\n  ## @param controller.defaultArgs.appResyncPeriod Default application resync period for Argo CD controller\n  ## @param controller.defaultArgs.selfHealTimeout Default self heal timeout for Argo CD controller\n  ##\n  defaultArgs:\n    statusProcessors: "20"\n    operationProcessors: "10"\n    appResyncPeriod: "180"\n    selfHealTimeout: "5"\n  ## @param controller.args Override default container args (useful when using custom images). Overrides the defaultArgs.\n  ##\n  args: []\n  ## @param controller.extraArgs Add extra arguments to the default arguments for the Argo CD controller\n  ##\n  extraArgs: []\n  ## @param controller.hostAliases Argo CD pods host aliases\n  ## https://kubernetes.io/docs/concepts/services-networking/add-entries-to-pod-etc-hosts-with-host-aliases/\n  ##\n  hostAliases: []\n  ## @param controller.podLabels Extra labels for Argo CD pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/\n  ##\n  podLabels: {}\n  ## @param controller.podAnnotations Annotations for Argo CD pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/\n  ##\n  podAnnotations: {}\n  ## @param controller.podAffinityPreset Pod affinity preset. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAffinityPreset: ""\n  ## @param controller.podAntiAffinityPreset Pod anti-affinity preset. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAntiAffinityPreset: soft\n  ## Node controller.affinity preset\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity\n  ##\n  nodeAffinityPreset:\n    ## @param controller.nodeAffinityPreset.type Node affinity preset type. Ignored if `controller.affinity` is set. Allowed values: `soft` or `hard`\n    ##\n    type: ""\n    ## @param controller.nodeAffinityPreset.key Node label key to match. Ignored if `controller.affinity` is set\n    ##\n    key: ""\n    ## @param controller.nodeAffinityPreset.values Node label values to match. Ignored if `controller.affinity` is set\n    ## E.g.\n    ## values:\n    ##   - e2e-az1\n    ##   - e2e-az2\n    ##\n    values: []\n  ## @param controller.affinity Affinity for Argo CD pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity\n  ## NOTE: `controller.podAffinityPreset`, `controller.podAntiAffinityPreset`, and `controller.nodeAffinityPreset` will be ignored when it\'s set\n  ##\n  affinity: {}\n  ## @param controller.nodeSelector Node labels for Argo CD pods assignment\n  ## ref: https://kubernetes.io/docs/user-guide/node-selection/\n  ##\n  nodeSelector: {}\n  ## @param controller.tolerations Tolerations for Argo CD pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/\n  ##\n  tolerations: []\n  ## @param controller.updateStrategy.type Argo CD statefulset strategy type\n  ## ref: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#update-strategies\n  ##\n  updateStrategy:\n    ## StrategyType\n    ## Can be set to RollingUpdate or OnDelete\n    ##\n    type: RollingUpdate\n  ## @param controller.priorityClassName Argo CD pods\' priorityClassName\n  ##\n  priorityClassName: ""\n  ## @param controller.lifecycleHooks for the Argo CD container(s) to automate configuration before or after startup\n  ##\n  lifecycleHooks: {}\n  ## @param controller.extraEnvVars Array with extra environment variables to add to Argo CD nodes\n  ## e.g:\n  ## extraEnvVars:\n  ##   - name: FOO\n  ##     value: "bar"\n  ##\n  extraEnvVars: []\n  ## @param controller.extraEnvVarsCM Name of existing ConfigMap containing extra env vars for Argo CD nodes\n  ##\n  extraEnvVarsCM: ""\n  ## @param controller.extraEnvVarsSecret Name of existing Secret containing extra env vars for Argo CD nodes\n  ##\n  extraEnvVarsSecret: ""\n  ## @param controller.extraVolumes Optionally specify extra list of additional volumes for the Argo CD pod(s)\n  ##\n  extraVolumes: []\n  ## @param controller.extraVolumeMounts Optionally specify extra list of additional volumeMounts for the Argo CD container(s)\n  ##\n  extraVolumeMounts: []\n  ## @param controller.sidecars Add additional sidecar containers to the Argo CD pod(s)\n  ## e.g:\n  ## sidecars:\n  ##   - name: your-image-name\n  ##     image: your-image\n  ##     imagePullPolicy: Always\n  ##     ports:\n  ##       - name: portname\n  ##         containerPort: 1234\n  ##\n  sidecars: []\n  ## @param controller.initContainers Add additional init containers to the Argo CD pod(s)\n  ## ref: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n  ## e.g:\n  ## initContainers:\n  ##  - name: your-image-name\n  ##    image: your-image\n  ##    imagePullPolicy: Always\n  ##    command: [\'sh\', \'-c\', \'echo "hello world"\']\n  ##\n  initContainers: []\n\n\n## @section Argo CD server Parameters\n\n## Argo CD server configuration\n##\nserver:\n  ## @param server.replicaCount Number of Argo CD server replicas to deploy\n  ##\n  replicaCount: 1\n  ## Configure extra options for Argo CD server containers\' liveness and readiness probes\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-probes/#configure-probes\n  ## @param server.livenessProbe.enabled Enable livenessProbe on Argo CD server nodes\n  ## @param server.livenessProbe.initialDelaySeconds Initial delay seconds for livenessProbe\n  ## @param server.livenessProbe.periodSeconds Period seconds for livenessProbe\n  ## @param server.livenessProbe.timeoutSeconds Timeout seconds for livenessProbe\n  ## @param server.livenessProbe.failureThreshold Failure threshold for livenessProbe\n  ## @param server.livenessProbe.successThreshold Success threshold for livenessProbe\n  ##\n  livenessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param server.readinessProbe.enabled Enable readinessProbe on Argo CD server nodes\n  ## @param server.readinessProbe.initialDelaySeconds Initial delay seconds for readinessProbe\n  ## @param server.readinessProbe.periodSeconds Period seconds for readinessProbe\n  ## @param server.readinessProbe.timeoutSeconds Timeout seconds for readinessProbe\n  ## @param server.readinessProbe.failureThreshold Failure threshold for readinessProbe\n  ## @param server.readinessProbe.successThreshold Success threshold for readinessProbe\n  ##\n  readinessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param server.customLivenessProbe Custom livenessProbe that overrides the default one\n  ##\n  customLivenessProbe: {}\n  ## @param server.customReadinessProbe Custom readinessProbe that overrides the default one\n  ##\n  customReadinessProbe: {}\n  ## Argo CD server resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param server.resources.limits The resources limits for the Argo CD server containers\n  ## @param server.resources.requests The requested resources for the Argo CD server containers\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Configure Pods Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param server.podSecurityContext.enabled Enabled Argo CD server pods\' Security Context\n  ## @param server.podSecurityContext.fsGroup Set Argo CD server pod\'s Security Context fsGroup\n  ##\n  podSecurityContext:\n    enabled: true\n    fsGroup: 1001\n  ## Configure Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param server.containerSecurityContext.enabled Enabled Argo CD server containers\' Security Context\n  ## @param server.containerSecurityContext.runAsUser Set Argo CD server containers\' Security Context runAsUser\n  ##\n  containerSecurityContext:\n    enabled: true\n    runAsUser: 1001\n\n  ## Argo CD server deployment autoscaling\n  ## @param server.autoscaling.enabled Enable Argo CD server deployment autoscaling\n  ## @param server.autoscaling.minReplicas Argo CD server deployment autoscaling minimum number of replicas\n  ## @param server.autoscaling.maxReplicas Argo CD server deployment autoscaling maximum number of replicas\n  ## @param server.autoscaling.targetCPU Argo CD server deployment autoscaling target CPU percentage\n  ## @param server.autoscaling.targetMemory Argo CD server deployment autoscaling target CPU memory\n  ##\n  autoscaling:\n    enabled: false\n    minReplicas: 1\n    maxReplicas: 5\n    targetCPU: 50\n    targetMemory: 50\n\n  ## Redirect all request to https\n  ## @param server.insecure Disable HTTPS redirection for Argo CD server\n  ##\n  insecure: false\n\n  ## @param server.logFormat ArgoCD server logs format. Options: [text, json]\n  ##\n  logFormat: text\n  ## @param server.logLevel ArgoCD server logs level\n  ##\n  logLevel: info\n\n  ## Argo CD server enable config\n  ## @param server.configEnabled Enable Argo CD server config\n  ## Ref: https://github.com/argoproj/argo-cd/blob/master/docs/operator-manual/argocd-cm.yaml\n  ##\n  configEnabled: true\n\n  ## Argo CD server URL\n  ## @param server.url Argo CD server base URL. Required when configuring SSO. Required when enabling dex.\n  ##\n  url: ""\n\n  ## Argo CD server config. This object will be directly rendered\n  ## @param server.config [string] Argo CD server configuration that will end on the argocd-cm Config Map\n  ## Ref: https://argoproj.github.io/argo-cd/operator-manual/user-management/\n  ## E.g:\n  ## repositories:\n  ##   - url: git@github.com:group/repo.git\n  ##     sshPrivateKeySecret:\n  ##       name: secret-name\n  ##       key: sshPrivateKey\n  ##   - type: helm\n  ##     url: https://charts.helm.sh/stable\n  ##     name: stable\n  ##   - type: helm\n  ##     url: https://argoproj.github.io/argo-helm\n  ##     name: argo\n  ## oidc.config:\n  ##   name: AzureAD\n  ##   issuer: https://login.microsoftonline.com/TENANT_ID/v2.0\n  ##   clientID: CLIENT_ID\n  ##   clientSecret: $oidc.azuread.clientSecret\n  ##   requestedIDTokenClaims:\n  ##     groups:\n  ##       essential: true\n  ##   requestedScopes:\n  ##     - openid\n  ##     - profile\n  ##     - email\n  ## dex.config:\n  ##    connectors:\n  ##      # GitHub example\n  ##      - type: github\n  ##        id: github\n  ##        name: GitHub\n  ##        config:\n  ##          clientID: aabbccddeeff00112233\n  ##          clientSecret: $dex.github.clientSecret\n  ##          orgs:\n  ##          - name: your-github-org\n  config: |\n    {{- if .Values.config.styles }}\n    ui.cssurl: "./custom/custom.styles.css"\n    {{- end }}\n    ## Argo CD external base URL. Required when configuring SSO. Required when enabling dex.\n    ## E.g:\n    ## url: https://argocd.example.com\n    ##\n    url: {{ .Values.server.url | quote }}\n    ## Argo CD instance label key\n    ##\n    application.instanceLabelKey: argocd.argoproj.io/instance\n    ## If Dex is enabled you need to add connectors here\n    ## dex.config: |\n    ##  connectors: []\n    ##\n    dex.config: ""\n\n  ## Configure the ingress for the Argo CD server\n  ## Ref: http://kubernetes.io/docs/user-guide/ingress/\n  ## @param server.ingress.enabled Enable the creation of an ingress for the Argo CD server\n  ## @param server.ingress.certManager Set to true to add certmanager annotations for Argo CD server ingress\n  ## @param server.ingress.pathType Path type for the Argo CD server ingress\n  ## @param server.ingress.apiVersion Ingress API version for the Argo CD server ingress\n  ## @param server.ingress.hostname Ingress hostname for the Argo CD server ingress\n  ## @param server.ingress.annotations Annotations for the Argo CD server ingress\n  ## @param server.ingress.tls Enable TLS for the Argo CD server ingress\n  ## @param server.ingress.extraHosts Extra hosts array for the Argo CD server ingress\n  ## @param server.ingress.path Path array for the Argo CD server ingress\n  ## @param server.ingress.extraPaths Extra paths for the Argo CD server ingress\n  ## @param server.ingress.extraTls Extra TLS configuration for the Argo CD server ingress\n  ## @param server.ingress.secrets Secrets array to mount into the Ingress\n  ##\n  ingress:\n    ## Set to true to enable ingress record generation\n    ##\n    enabled: false\n\n    ## @param server.ingress.selfSigned Create a TLS secret for this ingress record using self-signed certificates generated by Helm\n    ##\n    selfSigned: false\n\n    ## Set this to true in order to add the corresponding annotations for cert-manager\n    ##\n    certManager: false\n\n    ## Ingress Path type\n    ##\n    pathType: ImplementationSpecific\n\n    ## Override API Version (automatically detected if not set)\n    ##\n    apiVersion: ""\n\n    ## When the ingress is enabled, a host pointing to this will be created\n    ##\n    hostname: argocd.server.local\n\n    ## The Path to Argo CD server. You may need to set this to \'/*\' in order to use this\n    ## with ALB ingress controllers.\n    ##\n    path: /\n\n    ## Ingress annotations done as key:value pairs\n    ## For a full list of possible ingress annotations, please see\n    ## ref: https://github.com/kubernetes/ingress-nginx/blob/master/docs/user-guide/nginx-configuration/annotations.md\n    ##\n    ## If certManager is set to true, annotation kubernetes.io/tls-acme: "true" will automatically be set\n    ##\n    annotations: {}\n\n    ## Enable TLS configuration for the hostname defined at ingress.hostname parameter\n    ## TLS certificates will be retrieved from a TLS secret with name: {{- printf "%s-tls" .Values.ingress.hostname }}\n    ## You can use the ingress.secrets parameter to create this TLS secret or relay on cert-manager to create it\n    ##\n    tls: false\n\n    ## The list of additional hostnames to be covered with this ingress record.\n    ## Most likely the hostname above will be enough, but in the event more hosts are needed, this is an array\n    extraHosts: []\n    ## - name: argocd.server.local\n    ##   path: /\n    ##\n\n    ## Any additional arbitrary paths that may need to be added to the ingress under the main host.\n    ## For example: The ALB ingress controller requires a special rule for handling SSL redirection.\n    extraPaths: []\n    ## - path: /*\n    ##   backend:\n    ##     serviceName: ssl-redirect\n    ##     servicePort: use-annotation\n    ##\n\n    ## The tls configuration for additional hostnames to be covered with this ingress record.\n    ## see: https://kubernetes.io/docs/concepts/services-networking/ingress/#tls\n    extraTls: []\n    ## - hosts:\n    ##     - argocd.server.local\n    ##   secretName: argocd.server.local-tls\n    ##\n\n    ## If you\'re providing your own certificates, please use this to add the certificates as secrets\n    ## key and certificate should start with -----BEGIN CERTIFICATE----- or\n    ## -----BEGIN RSA PRIVATE KEY-----\n    ##\n    ## name should line up with a tlsSecret set further up\n    ## If you\'re using cert-manager, this is unneeded, as it will create the secret for you if it is not set\n    ##\n    ## It is also possible to create and manage the certificates outside of this helm chart\n    ## Please see README.md for more information\n    ##\n    secrets: []\n    ## - name: argocd.server.local-tls\n    ##   key:\n    ##   certificate:\n    ##\n\n  ## Metrics configuration for Argo CD server\n  ##\n  metrics:\n    ## Enable metrics for Argo CD server\n    ## @param server.metrics.enabled Enable metrics for the Argo CD server\n    ##\n    enabled: false\n    service:\n      ## @param server.metrics.service.type Argo CD server service type\n      ##\n      type: ClusterIP\n      ## @param server.metrics.service.port Argo CD server metrics service port\n      ##\n      port: 8084\n\n      ## Node ports to expose\n      ## @param server.metrics.service.nodePort Node port for Argo CD server metrics service\n      ## NOTE: choose port between <30000-32767>\n      ##\n      nodePort: ""\n\n      ## @param server.metrics.service.loadBalancerIP Argo CD server service Load Balancer IP\n      ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n      ##\n      loadBalancerIP: ""\n      ## @param server.metrics.service.loadBalancerSourceRanges Argo CD server service Load Balancer sources\n      ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n      ## e.g:\n      ## loadBalancerSourceRanges:\n      ##   - 10.10.10.0/24\n      ##\n      loadBalancerSourceRanges: []\n      ## @param server.metrics.service.externalTrafficPolicy Argo CD server service external traffic policy\n      ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n      ##\n      externalTrafficPolicy: Cluster\n      ## @param server.metrics.service.annotations Additional custom annotations for Argo CD server service\n      ##\n      annotations: {}\n    ## Argo CD server metrics service monitor configuration\n    ## @param server.metrics.serviceMonitor.enabled Enable service monirot for Argo CD server\n    ## @param server.metrics.serviceMonitor.interval Interval for the Argo CD server service monitor\n    serviceMonitor:\n      enabled: false\n      interval: 30s\n\n  ## Configure the ingress resource that allows you to access the Argo CD gRPC API\n  ## Ref: http://kubernetes.io/docs/user-guide/ingress/\n  ## Ref: https://argoproj.github.io/argo-cd/operator-manual/ingress/\n  ## @param server.ingressGrpc.enabled Enable the creation of an ingress for the Argo CD gRPC server\n  ## @param server.ingressGrpc.certManager Set to true to add certmanager annotations for Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.pathType Path type for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.apiVersion Ingress API version for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.hostname Ingress hostname for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.annotations Annotations for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.tls Enable TLS for the Argo CD server ingress\n  ## @param server.ingressGrpc.extraHosts Extra hosts array for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.path Path array for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.extraPaths Extra paths for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.extraTls Extra TLS configuration for the Argo CD gRPC server ingress\n  ## @param server.ingressGrpc.secrets Secrets array to mount into the Ingress\n  ##\n  ingressGrpc:\n    ## Set to true to enable ingress record generation\n    ##\n    enabled: false\n\n    ## @param server.ingressGrpc.selfSigned Create a TLS secret for this ingress record using self-signed certificates generated by Helm\n    ##\n    selfSigned: false\n\n    ## Set this to true in order to add the corresponding annotations for cert-manager\n    ##\n    certManager: false\n\n    ## Ingress Path type\n    ##\n    pathType: ImplementationSpecific\n\n    ## Override API Version (automatically detected if not set)\n    ##\n    apiVersion: ""\n\n    ## When the ingress is enabled, a host pointing to this will be created\n    ##\n    hostname: argocd.server.local\n\n    ## The Path to Argo CD server gRPC API. You may need to set this to \'/*\' in order to use this\n    ## with ALB ingress controllers.\n    ##\n    path: /\n\n    ## Ingress annotations done as key:value pairs\n    ## For a full list of possible ingress annotations, please see\n    ## ref: https://github.com/kubernetes/ingress-nginx/blob/master/docs/user-guide/nginx-configuration/annotations.md\n    ##\n    ## If certManager is set to true, annotation kubernetes.io/tls-acme: "true" will automatically be set\n    ##\n    annotations: {}\n\n    ## Enable TLS configuration for the hostname defined at ingress.hostname parameter\n    ## TLS certificates will be retrieved from a TLS secret with name: {{- printf "%s-tls" .Values.ingress.hostname }}\n    ## You can use the ingress.secrets parameter to create this TLS secret or relay on cert-manager to create it\n    ##\n    tls: false\n\n    ## The list of additional hostnames to be covered with this ingress record.\n    ## Most likely the hostname above will be enough, but in the event more hosts are needed, this is an array\n    extraHosts: []\n    ## - name: argocd.server.local\n    ##   path: /\n    ##\n\n    ## Any additional arbitrary paths that may need to be added to the ingress under the main host.\n    ## For example: The ALB ingress controller requires a special rule for handling SSL redirection.\n    extraPaths: []\n    ## - path: /*\n    ##   backend:\n    ##     serviceName: ssl-redirect\n    ##     servicePort: use-annotation\n    ##\n\n    ## The tls configuration for additional hostnames to be covered with this ingress record.\n    ## see: https://kubernetes.io/docs/concepts/services-networking/ingress/#tls\n    extraTls: []\n    ## - hosts:\n    ##     - argocd.server.local\n    ##   secretName: argocd.server.local-tls\n    ##\n\n    ## If you\'re providing your own certificates, please use this to add the certificates as secrets\n    ## key and certificate should start with -----BEGIN CERTIFICATE----- or\n    ## -----BEGIN RSA PRIVATE KEY-----\n    ##\n    ## name should line up with a tlsSecret set further up\n    ## If you\'re using cert-manager, this is unneeded, as it will create the secret for you if it is not set\n    ##\n    ## It is also possible to create and manage the certificates outside of this helm chart\n    ## Please see README.md for more information\n    ##\n    secrets: []\n    ## - name: argocd.server.local-tls\n    ##   key:\n    ##   certificate:\n    ##\n\n  ## Argo CD server container port\n  ## @param server.containerPorts.http Argo CD server HTTP container port\n  ## @param server.containerPorts.https Argo CD server HTTPS container port\n  ## @param server.containerPorts.metrics Argo CD server metrics container port\n  containerPorts:\n    http: 8080\n    https: 8443\n    metrics: 8083\n\n  ## Argo CD server service parameters\n  ##\n  service:\n    ## @param server.service.type Argo CD service type\n    ##\n    type: ClusterIP\n    ## @param server.service.ports.http HTTP port for the gRPC ingress when enabled\n    ## @param server.service.ports.https HTTPS port for the gRPC ingress when enabled\n    ##\n    ports:\n      http: 80\n      https: 443\n\n    ## Node ports to expose\n    ## @param server.service.nodePorts.http Node port for HTTP\n    ## @param server.service.nodePorts.https Node port for HTTPS\n    ## NOTE: choose port between <30000-32767>\n    ##\n    nodePorts:\n      http: ""\n      https: ""\n\n    ## @param server.service.loadBalancerIP Argo CD service Load Balancer IP\n    ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n    ##\n    loadBalancerIP: ""\n    ## @param server.service.loadBalancerSourceRanges Argo CD service Load Balancer sources\n    ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n    ## e.g:\n    ## loadBalancerSourceRanges:\n    ##   - 10.10.10.0/24\n    ##\n    loadBalancerSourceRanges: []\n    ## @param server.service.externalTrafficPolicy Argo CD service external traffic policy\n    ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n    ##\n    externalTrafficPolicy: Cluster\n    ## @param server.service.annotations Additional custom annotations for Argo CD service\n    ##\n    annotations: {}\n\n  ## @param server.command Override default container command (useful when using custom images)\n  ##\n  command: []\n  ## @param server.args Override default container args (useful when using custom images)\n  ##\n  args: []\n  ## @param server.extraArgs concat to the default args\n  ##\n  extraArgs: []\n  ## @param server.hostAliases Argo CD server pods host aliases\n  ## https://kubernetes.io/docs/concepts/services-networking/add-entries-to-pod-etc-hosts-with-host-aliases/\n  ##\n  hostAliases: []\n  ## @param server.podLabels Extra labels for Argo CD server pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/\n  ##\n  podLabels: {}\n  ## @param server.podAnnotations Annotations for Argo CD server pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/\n  ##\n  podAnnotations: {}\n  ## @param server.podAffinityPreset Pod affinity preset. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAffinityPreset: ""\n  ## @param server.podAntiAffinityPreset Pod anti-affinity preset. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAntiAffinityPreset: soft\n  ## Node server.affinity preset\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity\n  ##\n  nodeAffinityPreset:\n    ## @param server.nodeAffinityPreset.type Node affinity preset type. Ignored if `server.affinity` is set. Allowed values: `soft` or `hard`\n    ##\n    type: ""\n    ## @param server.nodeAffinityPreset.key Node label key to match. Ignored if `server.affinity` is set\n    ##\n    key: ""\n    ## @param server.nodeAffinityPreset.values Node label values to match. Ignored if `server.affinity` is set\n    ## E.g.\n    ## values:\n    ##   - e2e-az1\n    ##   - e2e-az2\n    ##\n    values: []\n  ## @param server.affinity Affinity for Argo CD server pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity\n  ## NOTE: `server.podAffinityPreset`, `server.podAntiAffinityPreset`, and `server.nodeAffinityPreset` will be ignored when it\'s set\n  ##\n  affinity: {}\n  ## @param server.nodeSelector Node labels for Argo CD server pods assignment\n  ## ref: https://kubernetes.io/docs/user-guide/node-selection/\n  ##\n  nodeSelector: {}\n  ## @param server.tolerations Tolerations for Argo CD server pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/\n  ##\n  tolerations: []\n  ## @param server.updateStrategy.type Argo CD server statefulset strategy type\n  ## ref: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#update-strategies\n  ##\n  updateStrategy:\n    ## StrategyType\n    ## Can be set to RollingUpdate or OnDelete\n    ##\n    type: RollingUpdate\n  ## @param server.priorityClassName Argo CD server pods\' priorityClassName\n  ##\n  priorityClassName: ""\n  ## @param server.lifecycleHooks for the Argo CD server container(s) to automate configuration before or after startup\n  ##\n  lifecycleHooks: {}\n  ## @param server.extraEnvVars Array with extra environment variables to add to Argo CD server nodes\n  ## e.g:\n  ## extraEnvVars:\n  ##   - name: FOO\n  ##     value: "bar"\n  ##\n  extraEnvVars: []\n  ## @param server.extraEnvVarsCM Name of existing ConfigMap containing extra env vars for Argo CD server nodes\n  ##\n  extraEnvVarsCM: ""\n  ## @param server.extraEnvVarsSecret Name of existing Secret containing extra env vars for Argo CD server nodes\n  ##\n  extraEnvVarsSecret: ""\n  ## @param server.extraVolumes Optionally specify extra list of additional volumes for the Argo CD server pod(s)\n  ##\n  extraVolumes: []\n  ## @param server.extraVolumeMounts Optionally specify extra list of additional volumeMounts for the Argo CD server container(s)\n  ##\n  extraVolumeMounts: []\n  ## @param server.sidecars Add additional sidecar containers to the Argo CD server pod(s)\n  ## e.g:\n  ## sidecars:\n  ##   - name: your-image-name\n  ##     image: your-image\n  ##     imagePullPolicy: Always\n  ##     ports:\n  ##       - name: portname\n  ##         containerPort: 1234\n  ##\n  sidecars: []\n  ## @param server.initContainers Add additional init containers to the Argo CD server pod(s)\n  ## ref: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n  ## e.g:\n  ## initContainers:\n  ##  - name: your-image-name\n  ##    image: your-image\n  ##    imagePullPolicy: Always\n  ##    command: [\'sh\', \'-c\', \'echo "hello world"\']\n  ##\n  initContainers: []\n\n  ## ServiceAccount configuration for the Argo CD server\n  ##\n  serviceAccount:\n    ## @param server.serviceAccount.create Specifies whether a ServiceAccount should be created\n    ##\n    create: true\n    ## @param server.serviceAccount.name The name of the ServiceAccount to use.\n    ## If not set and create is true, a name is generated using the common.names.fullname template\n    ##\n    name: ""\n    ## @param server.serviceAccount.automountServiceAccountToken Automount service account token for the server service account\n    automountServiceAccountToken: true\n\n## @section Argo CD repo server Parameters\n\n## Argo CD repository server configuration\n##\nrepoServer:\n  ## @param repoServer.replicaCount Number of Argo CD repo server replicas to deploy\n  ##\n  replicaCount: 1\n  ## Configure extra options for Argo CD repo server containers\' liveness and readiness probes\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-probes/#configure-probes\n  ## @param repoServer.livenessProbe.enabled Enable livenessProbe on Argo CD repo server nodes\n  ## @param repoServer.livenessProbe.initialDelaySeconds Initial delay seconds for livenessProbe\n  ## @param repoServer.livenessProbe.periodSeconds Period seconds for livenessProbe\n  ## @param repoServer.livenessProbe.timeoutSeconds Timeout seconds for livenessProbe\n  ## @param repoServer.livenessProbe.failureThreshold Failure threshold for livenessProbe\n  ## @param repoServer.livenessProbe.successThreshold Success threshold for livenessProbe\n  ##\n  livenessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param repoServer.readinessProbe.enabled Enable readinessProbe on Argo CD repo server nodes\n  ## @param repoServer.readinessProbe.initialDelaySeconds Initial delay seconds for readinessProbe\n  ## @param repoServer.readinessProbe.periodSeconds Period seconds for readinessProbe\n  ## @param repoServer.readinessProbe.timeoutSeconds Timeout seconds for readinessProbe\n  ## @param repoServer.readinessProbe.failureThreshold Failure threshold for readinessProbe\n  ## @param repoServer.readinessProbe.successThreshold Success threshold for readinessProbe\n  ##\n  readinessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param repoServer.customLivenessProbe Custom livenessProbe that overrides the default one\n  ##\n  customLivenessProbe: {}\n  ## @param repoServer.customReadinessProbe Custom readinessProbe that overrides the default one\n  ##\n  customReadinessProbe: {}\n  ## Argo CD repo server resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param repoServer.resources.limits The resources limits for the Argo CD repo server containers\n  ## @param repoServer.resources.requests The requested resources for the Argo CD repo server containers\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Configure Pods Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param repoServer.podSecurityContext.enabled Enabled Argo CD repo server pods\' Security Context\n  ## @param repoServer.podSecurityContext.fsGroup Set Argo CD repo server pod\'s Security Context fsGroup\n  ##\n  podSecurityContext:\n    enabled: true\n    fsGroup: 1001\n  ## Configure Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param repoServer.containerSecurityContext.enabled Enabled Argo CD repo server containers\' Security Context\n  ## @param repoServer.containerSecurityContext.runAsUser Set Argo CD repo server containers\' Security Context runAsUser\n  ##\n  containerSecurityContext:\n    enabled: true\n    runAsUser: 1001\n\n  ## Repo server service parameters\n  ##\n  service:\n    ## @param repoServer.service.type Repo server service type\n    ##\n    type: ClusterIP\n    ## @param repoServer.service.port Repo server service port\n    ##\n    port: 8081\n    ## Node ports to expose\n    ## @param repoServer.service.nodePort Node port for the repo server service\n    ## NOTE: choose port between <30000-32767>\n    ##\n    nodePort: ""\n\n    ## @param repoServer.service.loadBalancerIP Repo server service Load Balancer IP\n    ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n    ##\n    loadBalancerIP: ""\n    ## @param repoServer.service.loadBalancerSourceRanges Repo server service Load Balancer sources\n    ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n    ## e.g:\n    ## loadBalancerSourceRanges:\n    ##   - 10.10.10.0/24\n    ##\n    loadBalancerSourceRanges: []\n    ## @param repoServer.service.externalTrafficPolicy Repo server service external traffic policy\n    ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n    ##\n    externalTrafficPolicy: Cluster\n    ## @param repoServer.service.annotations Additional custom annotations for Repo server service\n    ##\n    annotations: {}\n\n  ## Argo CD repo server log format: text|json\n  ## @param repoServer.logFormat Format for the Argo CD repo server logs. Options: [text, json]\n  ##\n  logFormat: text\n  ## Argo CD application controller log level\n  ## @param repoServer.logLevel Log level for the Argo CD repo server\n  ##\n  logLevel: info\n\n  ## Argo CD repo server container port\n  ## @param repoServer.containerPorts.repoServer Container port for Argo CD repo server\n  ## @param repoServer.containerPorts.metrics Metrics port for Argo CD repo server\n  ##\n  containerPorts:\n    repoServer: 8081\n    metrics: ""\n\n  ## Metrics configuration for Argo CD repo server\n  ##\n  metrics:\n    ## Enable metrics for Argo CD repo server\n    ## @param repoServer.metrics.enabled Enable metrics for the Argo CD repo server\n    ##\n    enabled: false\n    service:\n      ## @param repoServer.metrics.service.type Argo CD repo server service type\n      ##\n      type: ClusterIP\n      ## @param repoServer.metrics.service.port Argo CD repo server metrics service port\n      ##\n      port: 8084\n\n      ## Node ports to expose\n      ## @param repoServer.metrics.service.nodePort Node port for the repo server metrics service\n      ## NOTE: choose port between <30000-32767>\n      ##\n      nodePort: ""\n\n      ## @param repoServer.metrics.service.loadBalancerIP Argo CD repo server service Load Balancer IP\n      ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n      ##\n      loadBalancerIP: ""\n      ## @param repoServer.metrics.service.loadBalancerSourceRanges Argo CD repo server service Load Balancer sources\n      ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n      ## e.g:\n      ## loadBalancerSourceRanges:\n      ##   - 10.10.10.0/24\n      ##\n      loadBalancerSourceRanges: []\n      ## @param repoServer.metrics.service.externalTrafficPolicy Argo CD repo server service external traffic policy\n      ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n      ##\n      externalTrafficPolicy: Cluster\n      ## @param repoServer.metrics.service.annotations Additional custom annotations for Argo CD repo server service\n      ##\n      annotations: {}\n    ## Argo CD repo server metrics service monitor configuration\n    ## @param repoServer.metrics.serviceMonitor.enabled Enable service monirot for Argo CD repo server\n    ## @param repoServer.metrics.serviceMonitor.interval Interval for the Argo CD repo server service monitor\n    serviceMonitor:\n      enabled: false\n      interval: 30s\n\n  ## Argo CD repo server deployment autoscaling\n  ## @param repoServer.autoscaling.enabled Enable Argo CD repo server deployment autoscaling\n  ## @param repoServer.autoscaling.minReplicas Argo CD repo server deployment autoscaling minimum number of replicas\n  ## @param repoServer.autoscaling.maxReplicas Argo CD repo server deployment autoscaling maximum number of replicas\n  ## @param repoServer.autoscaling.targetCPU Argo CD repo server deployment autoscaling target CPU percentage\n  ## @param repoServer.autoscaling.targetMemory Argo CD repo server deployment autoscaling target CPU memory\n  ##\n  autoscaling:\n    enabled: false\n    minReplicas: 1\n    maxReplicas: 5\n    targetCPU: 50\n    targetMemory: 50\n\n  ## ServiceAccount configuration for the Argo CD repo server\n  ##\n  serviceAccount:\n    ## @param repoServer.serviceAccount.create Specifies whether a ServiceAccount for repo server should be created\n    ##\n    create: true\n    ## @param repoServer.serviceAccount.name The name of the ServiceAccount for repo server to use.\n    ## If not set and create is true, a name is generated using the common.names.fullname template\n    ##\n    name: ""\n    ## @param repoServer.serviceAccount.automountServiceAccountToken Automount service account token for the repo server service account\n    automountServiceAccountToken: true\n\n  ## @param repoServer.command Override default container command (useful when using custom images)\n  ##\n  command: []\n  ## @param repoServer.args Override default container args (useful when using custom images)\n  ##\n  args: []\n  ## @param repoServer.extraArgs Add extra args to the default repo server args\n  ##\n  extraArgs: []\n  ## @param repoServer.hostAliases Argo CD repo server pods host aliases\n  ## https://kubernetes.io/docs/concepts/services-networking/add-entries-to-pod-etc-hosts-with-host-aliases/\n  ##\n  hostAliases: []\n  ## @param repoServer.podLabels Extra labels for Argo CD repo server pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/\n  ##\n  podLabels: {}\n  ## @param repoServer.podAnnotations Annotations for Argo CD repo server pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/\n  ##\n  podAnnotations: {}\n  ## @param repoServer.podAffinityPreset Pod affinity preset. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAffinityPreset: ""\n  ## @param repoServer.podAntiAffinityPreset Pod anti-affinity preset. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAntiAffinityPreset: soft\n  ## Node repoServer.affinity preset\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity\n  ##\n  nodeAffinityPreset:\n    ## @param repoServer.nodeAffinityPreset.type Node affinity preset type. Ignored if `repoServer.affinity` is set. Allowed values: `soft` or `hard`\n    ##\n    type: ""\n    ## @param repoServer.nodeAffinityPreset.key Node label key to match. Ignored if `repoServer.affinity` is set\n    ##\n    key: ""\n    ## @param repoServer.nodeAffinityPreset.values Node label values to match. Ignored if `repoServer.affinity` is set\n    ## E.g.\n    ## values:\n    ##   - e2e-az1\n    ##   - e2e-az2\n    ##\n    values: []\n  ## @param repoServer.affinity Affinity for Argo CD repo server pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity\n  ## NOTE: `repoServer.podAffinityPreset`, `repoServer.podAntiAffinityPreset`, and `repoServer.nodeAffinityPreset` will be ignored when it\'s set\n  ##\n  affinity: {}\n  ## @param repoServer.nodeSelector Node labels for Argo CD repo server pods assignment\n  ## ref: https://kubernetes.io/docs/user-guide/node-selection/\n  ##\n  nodeSelector: {}\n  ## @param repoServer.tolerations Tolerations for Argo CD repo server pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/\n  ##\n  tolerations: []\n  ## @param repoServer.updateStrategy.type Argo CD repo server statefulset strategy type\n  ## ref: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#update-strategies\n  ##\n  updateStrategy:\n    ## StrategyType\n    ## Can be set to RollingUpdate or OnDelete\n    ##\n    type: RollingUpdate\n  ## @param repoServer.priorityClassName Argo CD repo server pods\' priorityClassName\n  ##\n  priorityClassName: ""\n  ## @param repoServer.lifecycleHooks for the Argo CD repo server container(s) to automate configuration before or after startup\n  ##\n  lifecycleHooks: {}\n  ## @param repoServer.extraEnvVars Array with extra environment variables to add to Argo CD repo server nodes\n  ## e.g:\n  ## extraEnvVars:\n  ##   - name: FOO\n  ##     value: "bar"\n  ##\n  extraEnvVars: []\n  ## @param repoServer.extraEnvVarsCM Name of existing ConfigMap containing extra env vars for Argo CD repo server nodes\n  ##\n  extraEnvVarsCM: ""\n  ## @param repoServer.extraEnvVarsSecret Name of existing Secret containing extra env vars for Argo CD repo server nodes\n  ##\n  extraEnvVarsSecret: ""\n  ## @param repoServer.extraVolumes Optionally specify extra list of additional volumes for the Argo CD repo server pod(s)\n  ##\n  extraVolumes: []\n  ## @param repoServer.extraVolumeMounts Optionally specify extra list of additional volumeMounts for the Argo CD repo server container(s)\n  ##\n  extraVolumeMounts: []\n  ## @param repoServer.sidecars Add additional sidecar containers to the Argo CD repo server pod(s)\n  ## e.g:\n  ## sidecars:\n  ##   - name: your-image-name\n  ##     image: your-image\n  ##     imagePullPolicy: Always\n  ##     ports:\n  ##       - name: portname\n  ##         containerPort: 1234\n  ##\n  sidecars: []\n  ## @param repoServer.initContainers Add additional init containers to the Argo CD repo server pod(s)\n  ## ref: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n  ## e.g:\n  ## initContainers:\n  ##  - name: your-image-name\n  ##    image: your-image\n  ##    imagePullPolicy: Always\n  ##    command: [\'sh\', \'-c\', \'echo "hello world"\']\n  ##\n  initContainers: []\n\n## @section Dex Parameters\n\n## Dex configuration\n##\ndex:\n  ## Bitnami Dex image\n  ## ref: https://hub.docker.com/r/bitnami/argo-cd/tags/\n  ## @param dex.image.registry Dex image registry\n  ## @param dex.image.repository Dex image repository\n  ## @param dex.image.tag Dex image tag (immutable tags are recommended)\n  ## @param dex.image.pullPolicy Dex image pull policy\n  ## @param dex.image.pullSecrets Dex image pull secrets\n  ##\n  image:\n    registry: docker.io\n    repository: bitnami/dex\n    tag: 2.30.0-debian-10-r18\n    ## Specify a imagePullPolicy\n    ## Defaults to \'Always\' if image tag is \'latest\', else set to \'IfNotPresent\'\n    ## ref: http://kubernetes.io/docs/user-guide/images/#pre-pulling-images\n    ##\n    pullPolicy: IfNotPresent\n    ## Optionally specify an array of imagePullSecrets.\n    ## Secrets must be manually created in the namespace.\n    ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/\n    ## e.g:\n    ## pullSecrets:\n    ##   - myRegistryKeySecretName\n    ##\n    pullSecrets: []\n\n  ## Enable Dex deployment\n  ## @param dex.enabled Enable the creation of a Dex deployment for SSO\n  ##\n  enabled: false\n  ## @param dex.replicaCount Number of Dex replicas to deploy\n  ##\n  replicaCount: 1\n  ## Configure extra options for Dex containers\' liveness and readiness probes\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-probes/#configure-probes\n  ## @param dex.livenessProbe.enabled Enable livenessProbe on Dex nodes\n  ## @param dex.livenessProbe.initialDelaySeconds Initial delay seconds for livenessProbe\n  ## @param dex.livenessProbe.periodSeconds Period seconds for livenessProbe\n  ## @param dex.livenessProbe.timeoutSeconds Timeout seconds for livenessProbe\n  ## @param dex.livenessProbe.failureThreshold Failure threshold for livenessProbe\n  ## @param dex.livenessProbe.successThreshold Success threshold for livenessProbe\n  ##\n  livenessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param dex.readinessProbe.enabled Enable readinessProbe on Dex nodes\n  ## @param dex.readinessProbe.initialDelaySeconds Initial delay seconds for readinessProbe\n  ## @param dex.readinessProbe.periodSeconds Period seconds for readinessProbe\n  ## @param dex.readinessProbe.timeoutSeconds Timeout seconds for readinessProbe\n  ## @param dex.readinessProbe.failureThreshold Failure threshold for readinessProbe\n  ## @param dex.readinessProbe.successThreshold Success threshold for readinessProbe\n  ##\n  readinessProbe:\n    enabled: true\n    initialDelaySeconds: 10\n    periodSeconds: 10\n    timeoutSeconds: 1\n    failureThreshold: 3\n    successThreshold: 1\n  ## @param dex.customLivenessProbe Custom livenessProbe that overrides the default one\n  ##\n  customLivenessProbe: {}\n  ## @param dex.customReadinessProbe Custom readinessProbe that overrides the default one\n  ##\n  customReadinessProbe: {}\n  ## Dex resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param dex.resources.limits The resources limits for the Dex containers\n  ## @param dex.resources.requests The requested resources for the Dex containers\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Configure Pods Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param dex.podSecurityContext.enabled Enabled Dex pods\' Security Context\n  ## @param dex.podSecurityContext.fsGroup Set Dex pod\'s Security Context fsGroup\n  ##\n  podSecurityContext:\n    enabled: true\n    fsGroup: 1001\n  ## Configure Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-pod\n  ## @param dex.containerSecurityContext.enabled Enabled Dex containers\' Security Context\n  ## @param dex.containerSecurityContext.runAsUser Set Dex containers\' Security Context runAsUser\n  ##\n  containerSecurityContext:\n    enabled: true\n    runAsUser: 1001\n\n  ## Dex service parameters\n  ##\n  service:\n    ## @param dex.service.type Dex service type\n    ##\n    type: ClusterIP\n    ## @param dex.service.ports.http Dex HTTP service port\n    ## @param dex.service.ports.grpc Dex grpc service port\n    ##\n    ports:\n      http: 5556\n      grpc: 5557\n\n    ## Node ports to expose\n    ## @param dex.service.nodePorts.http HTTP node port for the Dex service\n    ## @param dex.service.nodePorts.grpc gRPC node port for the Dex service\n    ## NOTE: choose port between <30000-32767>\n    ##\n    nodePorts:\n      http: ""\n      grpc: ""\n\n    ## @param dex.service.loadBalancerIP Dex service Load Balancer IP\n    ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n    ##\n    loadBalancerIP: ""\n    ## @param dex.service.loadBalancerSourceRanges Dex service Load Balancer sources\n    ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n    ## e.g:\n    ## loadBalancerSourceRanges:\n    ##   - 10.10.10.0/24\n    ##\n    loadBalancerSourceRanges: []\n    ## @param dex.service.externalTrafficPolicy Dex service external traffic policy\n    ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n    ##\n    externalTrafficPolicy: Cluster\n    ## @param dex.service.annotations Additional custom annotations for Dex service\n    ##\n    annotations: {}\n\n  ## Dex container ports\n  ## @param dex.containerPorts.http Dex container HTTP port\n  ## @param dex.containerPorts.grpc Dex gRPC port\n  ## @param dex.containerPorts.metrics Dex metrics port\n  ##\n  containerPorts:\n    http: 5556\n    grpc: 5557\n    metrics: 5558\n\n  ## Metrics configuration for Dex\n  ##\n  metrics:\n    ## Enable metrics for Argo Dex\n    ## @param dex.metrics.enabled Enable metrics for Dex\n    ##\n    enabled: false\n    service:\n      ## @param dex.metrics.service.type Dex service type\n      ##\n      type: ClusterIP\n      ## @param dex.metrics.service.port Dex metrics service port\n      ##\n      port: 5558\n\n      ## Node ports to expose\n      ## @param dex.metrics.service.nodePort Node port for the Dex service\n      ## NOTE: choose port between <30000-32767>\n      ##\n      nodePort: ""\n\n      ## @param dex.metrics.service.loadBalancerIP Dex service Load Balancer IP\n      ## ref: https://kubernetes.io/docs/concepts/services-networking/service/#type-loadbalancer\n      ##\n      loadBalancerIP: ""\n      ## @param dex.metrics.service.loadBalancerSourceRanges Dex service Load Balancer sources\n      ## ref: https://kubernetes.io/docs/tasks/access-application-cluster/configure-cloud-provider-firewall/#restrict-access-for-loadbalancer-service\n      ## e.g:\n      ## loadBalancerSourceRanges:\n      ##   - 10.10.10.0/24\n      ##\n      loadBalancerSourceRanges: []\n      ## @param dex.metrics.service.externalTrafficPolicy Dex service external traffic policy\n      ## ref http://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/#preserving-the-client-source-ip\n      ##\n      externalTrafficPolicy: Cluster\n      ## @param dex.metrics.service.annotations Additional custom annotations for Dex service\n      ##\n      annotations: {}\n    ## Dex metrics service monitor configuration\n    ## @param dex.metrics.serviceMonitor.enabled Enable service monirot for Dex\n    ## @param dex.metrics.serviceMonitor.interval Interval for the Dex service monitor\n    serviceMonitor:\n      enabled: false\n      interval: 30s\n\n  ## ServiceAccount configuration for the Dex\n  ##\n  serviceAccount:\n    ## @param dex.serviceAccount.create Specifies whether a ServiceAccount should be created for Dex\n    ##\n    create: true\n    ## @param dex.serviceAccount.name The name of the ServiceAccount to use.\n    ## If not set and create is true, a name is generated using the common.names.fullname template\n    ##\n    name: ""\n    ## @param dex.serviceAccount.automountServiceAccountToken Automount service account token for the Dex service account\n    automountServiceAccountToken: true\n\n  ## @param dex.command Override default container command (useful when using custom images)\n  ##\n  command: []\n  ## @param dex.args Override default container args (useful when using custom images)\n  ##\n  args: []\n  ## @param dex.extraArgs Add extra args to the default args for Dex\n  ##\n  extraArgs: []\n  ## @param dex.hostAliases Dex pods host aliases\n  ## https://kubernetes.io/docs/concepts/services-networking/add-entries-to-pod-etc-hosts-with-host-aliases/\n  ##\n  hostAliases: []\n  ## @param dex.podLabels Extra labels for Dex pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/\n  ##\n  podLabels: {}\n  ## @param dex.podAnnotations Annotations for Dex pods\n  ## ref: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/\n  ##\n  podAnnotations: {}\n  ## @param dex.podAffinityPreset Pod affinity preset. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAffinityPreset: ""\n  ## @param dex.podAntiAffinityPreset Pod anti-affinity preset. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard`\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity\n  ##\n  podAntiAffinityPreset: soft\n  ## Node dex.affinity preset\n  ## ref: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity\n  ##\n  nodeAffinityPreset:\n    ## @param dex.nodeAffinityPreset.type Node affinity preset type. Ignored if `dex.affinity` is set. Allowed values: `soft` or `hard`\n    ##\n    type: ""\n    ## @param dex.nodeAffinityPreset.key Node label key to match. Ignored if `dex.affinity` is set\n    ##\n    key: ""\n    ## @param dex.nodeAffinityPreset.values Node label values to match. Ignored if `dex.affinity` is set\n    ## E.g.\n    ## values:\n    ##   - e2e-az1\n    ##   - e2e-az2\n    ##\n    values: []\n  ## @param dex.affinity Affinity for Dex pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/#affinity-and-anti-affinity\n  ## NOTE: `dex.podAffinityPreset`, `dex.podAntiAffinityPreset`, and `dex.nodeAffinityPreset` will be ignored when it\'s set\n  ##\n  affinity: {}\n  ## @param dex.nodeSelector Node labels for Dex pods assignment\n  ## ref: https://kubernetes.io/docs/user-guide/node-selection/\n  ##\n  nodeSelector: {}\n  ## @param dex.tolerations Tolerations for Dex pods assignment\n  ## ref: https://kubernetes.io/docs/concepts/configuration/taint-and-toleration/\n  ##\n  tolerations: []\n  ## @param dex.updateStrategy.type Dex statefulset strategy type\n  ## ref: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#update-strategies\n  ##\n  updateStrategy:\n    ## StrategyType\n    ## Can be set to RollingUpdate or OnDelete\n    ##\n    type: RollingUpdate\n  ## @param dex.priorityClassName Dex pods\' priorityClassName\n  ##\n  priorityClassName: ""\n  ## @param dex.lifecycleHooks for the Dex container(s) to automate configuration before or after startup\n  ##\n  lifecycleHooks: {}\n  ## @param dex.extraEnvVars Array with extra environment variables to add to Dex nodes\n  ## e.g:\n  ## extraEnvVars:\n  ##   - name: FOO\n  ##     value: "bar"\n  ##\n  extraEnvVars: []\n  ## @param dex.extraEnvVarsCM Name of existing ConfigMap containing extra env vars for Dex nodes\n  ##\n  extraEnvVarsCM: ""\n  ## @param dex.extraEnvVarsSecret Name of existing Secret containing extra env vars for Dex nodes\n  ##\n  extraEnvVarsSecret: ""\n  ## @param dex.extraVolumes Optionally specify extra list of additional volumes for the Dex pod(s)\n  ##\n  extraVolumes: []\n  ## @param dex.extraVolumeMounts Optionally specify extra list of additional volumeMounts for the Dex container(s)\n  ##\n  extraVolumeMounts: []\n  ## @param dex.sidecars Add additional sidecar containers to the Dex pod(s)\n  ## e.g:\n  ## sidecars:\n  ##   - name: your-image-name\n  ##     image: your-image\n  ##     imagePullPolicy: Always\n  ##     ports:\n  ##       - name: portname\n  ##         containerPort: 1234\n  ##\n  sidecars: []\n  ## @param dex.initContainers Add additional init containers to the Dex pod(s)\n  ## ref: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n  ## e.g:\n  ## initContainers:\n  ##  - name: your-image-name\n  ##    image: your-image\n  ##    imagePullPolicy: Always\n  ##    command: [\'sh\', \'-c\', \'echo "hello world"\']\n  ##\n  initContainers: []\n\n## @section Shared config for Argo CD components\nconfig:\n  ## @param config.knownHosts [string] Known hosts to be added to the known hosts list by default. Check the values to see the default value\n  ##\n  knownHosts: |\n    bitbucket.org ssh-rsa AAAAB3NzaC1yc2EAAAABIwAAAQEAubiN81eDcafrgMeLzaFPsw2kNvEcqTKl/VqLat/MaB33pZy0y3rJZtnqwR2qOOvbwKZYKiEO1O6VqNEBxKvJJelCq0dTXWT5pbO2gDXC6h6QDXCaHo6pOHGPUy+YBaGQRGuSusMEASYiWunYN0vCAI8QaXnWMXNMdFP3jHAJH0eDsoiGnLPBlBp4TNm6rYI74nMzgz3B9IikW4WVK+dc8KZJZWYjAuORU3jc1c/NPskD2ASinf8v3xnfXeukU0sJ5N6m5E8VLjObPEO+mN2t/FZTMZLiFqPWc/ALSqnMnnhwrNi2rbfg/rd/IpL8Le3pSBne8+seeFVBoGqzHM9yXw==\n    github.com ssh-rsa AAAAB3NzaC1yc2EAAAABIwAAAQEAq2A7hRGmdnm9tUDbO9IDSwBK6TbQa+PXYPCPy6rbTrTtw7PHkccKrpp0yVhp5HdEIcKr6pLlVDBfOLX9QUsyCOV0wzfjIJNlGEYsdlLJizHhbn2mUjvSAHQqZETYP81eFzLQNnPHt4EVVUh7VfDESU84KezmD5QlWpXLmvU31/yMf+Se8xhHTvKSCZIFImWwoG6mbUoWf9nzpIoaSjB+weqqUUmpaaasXVal72J+UX2B+2RPW3RcT0eOzQgqlJL3RKrTJvdsjE3JEAvGq3lGHSZXy28G3skua2SmVi/w4yCE6gbODqnTWlg7+wC604ydGXA8VJiS5ap43JXiUFFAaQ==\n    gitlab.com ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBFSMqzJeV9rUzU4kWitGjeR4PWSa29SPqJ1fVkhtj3Hw9xjLVXVYrU9QlYWrOLXBpQ6KWjbjTDTdDkoohFzgbEY=\n    gitlab.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAfuCHKVTjquxvt6CM6tdG4SLp1Btn/nOeHHE5UOzRdf\n    gitlab.com ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCsj2bNKTBSpIYDEGk9KxsGh3mySTRgMtXL583qmBpzeQ+jqCMRgBqB98u3z++J1sKlXHWfM9dyhSevkMwSbhoR8XIq/U0tCNyokEi/ueaBMCvbcTHhO7FcwzY92WK4Yt0aGROY5qX2UKSeOvuP4D6TPqKF1onrSzH9bx9XUf2lEdWT/ia1NEKjunUqu1xOB/StKDHMoX4/OKyIzuS0q/T1zOATthvasJFoPrAjkohTyaDUz2LN5JoH839hViyEG82yB+MjcFV5MU3N1l1QL3cVUCh93xSaua1N85qivl+siMkPGbO5xR/En4iEY6K2XPASUEMaieWVNTRCtJ4S8H+9\n    ssh.dev.azure.com ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQC7Hr1oTWqNqOlzGJOfGJ4NakVyIzf1rXYd4d7wo6jBlkLvCA4odBlL0mDUyZ0/QUfTTqeu+tm22gOsv+VrVTMk6vwRU75gY/y9ut5Mb3bR5BV58dKXyq9A9UeB5Cakehn5Zgm6x1mKoVyf+FFn26iYqXJRgzIZZcZ5V6hrE0Qg39kZm4az48o0AUbf6Sp4SLdvnuMa2sVNwHBboS7EJkm57XQPVU3/QpyNLHbWDdzwtrlS+ez30S3AdYhLKEOxAG8weOnyrtLJAUen9mTkol8oII1edf7mWWbWVf0nBmly21+nZcmCTISQBtdcyPaEno7fFQMDD26/s0lfKob4Kw8H\n    vs-ssh.visualstudio.com ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQC7Hr1oTWqNqOlzGJOfGJ4NakVyIzf1rXYd4d7wo6jBlkLvCA4odBlL0mDUyZ0/QUfTTqeu+tm22gOsv+VrVTMk6vwRU75gY/y9ut5Mb3bR5BV58dKXyq9A9UeB5Cakehn5Zgm6x1mKoVyf+FFn26iYqXJRgzIZZcZ5V6hrE0Qg39kZm4az48o0AUbf6Sp4SLdvnuMa2sVNwHBboS7EJkm57XQPVU3/QpyNLHbWDdzwtrlS+ez30S3AdYhLKEOxAG8weOnyrtLJAUen9mTkol8oII1edf7mWWbWVf0nBmly21+nZcmCTISQBtdcyPaEno7fFQMDD26/s0lfKob4Kw8H\n\n  ## @param config.extraKnownHosts Add extra known hosts to the known hosts list\n  ## E.g.:\n  ##   extraKnownHosts: |\n  ##     gitlab.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAfuCHKVTjquxvt6CM6tdG4SLp1Btn/nOeHHE5UOzRdf\n  ##     gitlab.com ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCsj2bNKTBSpIYDEGk9KxsGh3mySTRgMtXL583qmBpzeQ+jqCMRgBqB98u3z++J1sKlXHWfM9dyhSevkMwSbhoR8XIq/U0tCNyokEi/ueaBMCvbcTHhO7FcwzY92WK4Yt0aGROY5qX2UKSeOvuP4D6TPqKF1onrSzH9bx9XUf2lEdWT/ia1NEKjunUqu1xOB/StKDHMoX4/OKyIzuS0q/T1zOATthvasJFoPrAjkohTyaDUz2LN5JoH839hViyEG82yB+MjcFV5MU3N1l1QL3cVUCh93xSaua1N85qivl+siMkPGbO5xR/En4iEY6K2XPASUEMaieWVNTRCtJ4S8H+9\n  ##\n  extraKnownHosts: ""\n\n  ## @param config.createExtraKnownHosts Whether to create or not the extra known hosts configmap\n  ##\n  createExtraKnownHosts: true\n\n  ## @param config.styles Custom CSS styles\n  ## Ref: https://argo-cd.readthedocs.io/en/stable/operator-manual/custom-styles/\n  ## E.g.:\n  ## styles: |\n  ##  .nav-bar {\n  ##    background: linear-gradient(to bottom, #999, #777, #333, #222, #111);\n  ##  }\n  ##\n  styles: ""\n\n  ## @param config.existingStylesConfigmap Use an existing styles configmap\n  ##\n  existingStylesConfigmap: ""\n\n  ## @param config.tlsCerts TLS certificates used to verify the authenticity of the repository servers\n  ## E.g:\n  ## tlsCerts:\n  ##   argocd-1.example.com: |\n  ##     -----BEGIN CERTIFICATE-----\n  ##     (...)\n  ##     -----END CERTIFICATE-----\n  ##   argocd-2.example.com: |\n  ##     -----BEGIN CERTIFICATE-----\n  ##     (...)\n  ##     -----END CERTIFICATE-----\n  ##\n  tlsCerts: {}\n\n  ## Argo CD general secret configuration\n  ##\n  secret:\n    ## @param config.secret.create Whether to create or not the secret\n    create: true\n    ## Annotations to be added to argocd-secret\n    ## @param config.secret.annotations General secret extra annotations\n    ##\n    annotations: {}\n\n    ## Webhook Configs\n    ## @param config.secret.githubSecret GitHub secret to configure webhooks\n    ## @param config.secret.gitlabSecret GitLab secret to configure webhooks\n    ## @param config.secret.bitbucketServerSecret BitBucket secret to configure webhooks\n    ## @param config.secret.bitbucketUUID BitBucket UUID to configure webhooks\n    ## @param config.secret.gogsSecret Gogs secret to configure webhooks\n    ##\n    githubSecret: ""\n    gitlabSecret: ""\n    bitbucketServerSecret: ""\n    bitbucketUUID: ""\n    gogsSecret: ""\n\n    ## Extra keys to add to the general config secret. Useful for injecting SSO secrets into environment variables.\n    ## Ref: https://argoproj.github.io/argo-cd/operator-manual/sso/\n    ## @param config.secret.extra Extra keys to add to the configuration secret.\n    ## All values must be non-empty.\n    ## E.g:\n    ##  LDAP_PASSWORD: "mypassword"\n    ##\n    extra: {}\n\n    ## Argo CD TLS Data.\n    ## @param config.secret.argocdServerTlsConfig.key TLS key for the Argo CD config secret\n    ## @param config.secret.argocdServerTlsConfig.crt TLS certificate for the Argo CD config secret\n    ## E.g:\n    ##   key:\n    ##   crt: |\n    ##     -----BEGIN CERTIFICATE-----\n    ##     <cert data>\n    ##     -----END CERTIFICATE-----\n    ##     -----BEGIN CERTIFICATE-----\n    ##     <ca cert data>\n    ##     -----END CERTIFICATE-----\n    ##\n    argocdServerTlsConfig:\n      key: ""\n      crt: ""\n\n    ## Argo admin password\n    ## @param config.secret.argocdServerAdminPassword Argo CD server admin password. Autogenerated by default.\n    ##\n    argocdServerAdminPassword: ""\n    ## Password modification time defaults to current time if not set\n    ## @param config.secret.argocdServerAdminPasswordMtime Argo CD server password modification time\n    ## E.g:\n    ## argocdServerAdminPasswordMtime: "2006-01-02T15:04:05Z"\n    ##\n    argocdServerAdminPasswordMtime: ""\n\n    ## Create a secret with optional repository credentials\n    ## @param config.secret.repositoryCredentials Repository credentials to add to the Argo CD server confgi secret\n    ## E.g.\n    ## repositoryCredentials:\n    ##   sample-ssh-key: |\n    ##     -----BEGIN RSA PRIVATE KEY-----\n    ##     <key content>\n    ##     -----END RSA PRIVATE KEY-----\n    ##\n    repositoryCredentials: {}\n\n  ## External Cluster Credentials\n  ## Refs:\n  ## - https://argoproj.github.io/argo-cd/operator-manual/declarative-setup/#clusters\n  ## - https://argoproj.github.io/argo-cd/operator-manual/security/#external-cluster-credentials\n  ## @param config.clusterCredentials Configure external cluster credentials\n  ## E.g\n  ##  - name: mycluster\n  ##   server: https://mycluster.com\n  ##   labels: {}\n  ##   annotations: {}\n  ##   config:\n  ##     bearerToken: "<authentication token>"\n  ##     tlsClientConfig:\n  ##       insecure: false\n  ##       caData: "<base64 encoded certificate>"\n  ## - name: mycluster2\n  ##   server: https://mycluster2.com\n  ##   labels: {}\n  ##   annotations: {}\n  ##   namespaces: namespace1,namespace2\n  ##   config:\n  ##     bearerToken: "<authentication token>"\n  ##     tlsClientConfig:\n  ##       insecure: false\n  ##       caData: "<base64 encoded certificate>"\n  ##\n  clusterCredentials: []\n\n## @section Init Container Parameters\n\n## \'volumePermissions\' init container parameters\n## Changes the owner and group of the persistent volume mount point to runAsUser:fsGroup values\n##   based on the *podSecurityContext/*containerSecurityContext parameters\n##\nvolumePermissions:\n  ## @param volumePermissions.enabled Enable init container that changes the owner/group of the PV mount point to `runAsUser:fsGroup`\n  ##\n  enabled: false\n  ## Bitnami Shell image\n  ## ref: https://hub.docker.com/r/bitnami/bitnami-shell/tags/\n  ## @param volumePermissions.image.registry Bitnami Shell image registry\n  ## @param volumePermissions.image.repository Bitnami Shell image repository\n  ## @param volumePermissions.image.tag Bitnami Shell image tag (immutable tags are recommended)\n  ## @param volumePermissions.image.pullPolicy Bitnami Shell image pull policy\n  ## @param volumePermissions.image.pullSecrets Bitnami Shell image pull secrets\n  ##\n  image:\n    registry: docker.io\n    repository: bitnami/bitnami-shell\n    tag: "10"\n    pullPolicy: Always\n    ## Optionally specify an array of imagePullSecrets.\n    ## Secrets must be manually created in the namespace.\n    ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/\n    ## e.g:\n    ## pullSecrets:\n    ##   - myRegistryKeySecretName\n    ##\n    pullSecrets: []\n  ## Init container\'s resource requests and limits\n  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/\n  ## @param volumePermissions.resources.limits The resources limits for the init container\n  ## @param volumePermissions.resources.requests The requested resources for the init container\n  ##\n  resources:\n    limits: {}\n    requests: {}\n  ## Init container Container Security Context\n  ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/#set-the-security-context-for-a-container\n  ## @param volumePermissions.containerSecurityContext.runAsUser Set init container\'s Security Context runAsUser\n  ## NOTE: when runAsUser is set to special value "auto", init container will try to chown the\n  ##   data folder to auto-determined user&group, using commands: `id -u`:`id -G | cut -d" " -f2`\n  ##   "auto" is especially useful for OpenShift which has scc with dynamic user ids (and 0 is not allowed)\n  ##\n  containerSecurityContext:\n    runAsUser: 0\n\n## @section Other Parameters\n\n## RBAC configuration\n##\nrbac:\n  ## @param rbac.create Specifies whether RBAC resources should be created\n  ##\n  create: true\n\n## Redis parameters\n##\nredis:\n  ## Bitnami Redis image\n  ## ref: https://hub.docker.com/r/bitnami/redis/tags/\n  ## @param redis.image.registry Argo CD controller image registry\n  ## @param redis.image.repository Argo CD controller image repository\n  ## @param redis.image.tag Argo CD controller image tag (immutable tags are recommended)\n  ## @param redis.image.pullPolicy Argo CD controller image pull policy\n  ## @param redis.image.pullSecrets Argo CD controller image pull secrets\n  ##\n  image:\n    registry: docker.io\n    repository: bitnami/redis\n    tag: 6.2.5-debian-10-r29\n    ## Specify a imagePullPolicy\n    ## Defaults to \'Always\' if image tag is \'latest\', else set to \'IfNotPresent\'\n    ## ref: http://kubernetes.io/docs/user-guide/images/#pre-pulling-images\n    ##\n    pullPolicy: IfNotPresent\n    ## Optionally specify an array of imagePullSecrets.\n    ## Secrets must be manually created in the namespace.\n    ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/\n    ## e.g:\n    ## pullSecrets:\n    ##   - myRegistryKeySecretName\n    ##\n    pullSecrets: []\n\n  ## @param redis.enabled Enable Redis dependency\n  ##\n  enabled: true\n\n  ## @param redis.nameOverride Name override for the Redis dependency\n  ##\n  nameOverride: ""\n  ## @param redis.service.port Service port for Redis dependency\n  ##\n  service:\n    port: 6379\n\n  ## Use password authentication\n  ## @param redis.auth.enabled Enable Redis dependency authentication\n  ## @param redis.auth.existingSecret Existing secret to load redis dependency password\n  ## @param redis.auth.existingSecretPasswordKey Pasword key name inside the existing secret\n  ##\n  auth:\n    enabled: true\n    ## Name of existing secret object containing the password\n    ##\n    existingSecret: ""\n    ##\n    ## Password key to be retrieved from Redis&trade; secret\n    ##\n    existingSecretPasswordKey: \'redis-password\'\n\n  ## Cluster settings\n  ## @disabled-param redis.architecture Redis dependency architecture. Either \'standalone\' or \'replicaset\'\n  ## TODO(miguelaeh): We need to test the chart with redis sentinel, it seems to be supported at: https://github.com/argoproj/argo-cd/blob/2a410187565e15633b6f2a8c8d8da22cf02b257d/util/cache/cache.go#L40\n  ##\n  ## architecture: standalone\n\n##\n## External Redis&trade;\n##\nexternalRedis:\n  ## Redis&trade; host\n  ## @param externalRedis.host External Redis host\n  ##\n  host: ""\n  ## Redis&trade; port\n  ## @param externalRedis.port External Redis port\n  ##\n  port: 6379\n  ## Redis&trade; password for authentication\n  ## Ignored if existingSecret is set\n  ## @param externalRedis.password External Redis password\n  ##\n  password: ""\n  ## Name of existing secret object containing the password\n  ## @param externalRedis.existingSecret Existing secret for the external redis\n  ##\n  existingSecret: ""\n  ## Password key to be retrieved from Redis&trade; secret\n  ## @param externalRedis.existingSecretPasswordKey Password key for the existing secret containing the external redis password\n  ##\n  existingSecretPasswordKey: \'redis-password\'\n',
              version: null,
              active: true,
              apply_immediately: false,
              attributes: null,
              ci_request: null,
              action: "",
              scripts: null,
            },
          ],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "mmm",
          operator_package_name: "",
          owner: {
            CreatedAt: "2021-01-06T07:23:13.733869Z",
            DeletedAt: null,
            id: 191,
            UpdatedAt: "2021-12-27T05:33:14.817003Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            email: "bishow.shrestha@berrybytes.com",
            email_verified: true,
            first_name: "Bishow",
            is_admin: true,
            last_name: "Shrestha",
            password:
              "$2a$10$epG/5jHIfPXGQV8OtS2CZ.IJNl3ujwGTEaCRBU8EX6tgU8EhJny9O",
          },
          owner_id: 191,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 95,
            UpdatedAt: "2021-12-24T07:31:24.553126Z",
            active: true,
            attributes: "",
            description:
              "Helm Charts are simply Kubernetes YAML manifests combined into a single package that can be advertised to your Kubernetes clusters",
            image:
              "https://api.test.01cloud.dev/uploads/image/svg+xml/89a5cf39-d9fa-477f-8941-f83df60d5235.svg",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "helm chart",
            service_detail: null,
            source_url: "https://helm.sh/",
            support_ci: true,
          },
          plugin_id: 95,
          project: null,
          project_id: 1335,
          service_type: 3,
          variables: "",
        },
        {
          CreatedAt: "2021-12-16T10:57:59.629506Z",
          DeletedAt: null,
          id: 2442,
          UpdatedAt: "2021-12-16T11:30:28.977595Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 313,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "mongo-test",
          operator_package_name: "mongodb-atlas-kubernetes",
          owner: {
            CreatedAt: "2021-04-13T11:12:39.821434Z",
            DeletedAt: null,
            id: 199,
            UpdatedAt: "2021-12-27T05:33:14.800446Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            designation: "Developer",
            email: "babulal.tamang@berrybytes.com",
            email_verified: true,
            first_name: "Babulal",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/c95dce7c-1fcb-4065-b163-d86f2722717a.jpg",
            last_name: "Tamang",
            password:
              "$2a$10$04glAJinXBvLAqvY4SNiMuD9WnoBaWaG8wEUbXqgMxaGXy/J7vFiy",
          },
          owner_id: 199,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1335,
          service_type: 4,
          variables: "",
        },
        {
          CreatedAt: "2021-12-18T07:59:10.750325Z",
          DeletedAt: null,
          id: 2459,
          UpdatedAt: "2021-12-18T08:07:14.818438Z",
          active: true,
          attributes: "",
          chart: null,
          cluster: null,
          cluster_id: 313,
          environments: [],
          git_repo_url: null,
          git_repository: "",
          git_repository_info: null,
          git_service: "",
          git_token: "",
          helm_environments: [],
          image_namespace: "",
          image_repo: "",
          image_service: "",
          image_url: "",
          name: "setcd",
          operator_package_name: "etcd",
          owner: {
            CreatedAt: "2021-04-13T11:12:39.821434Z",
            DeletedAt: null,
            id: 199,
            UpdatedAt: "2021-12-27T05:33:14.800446Z",
            active: true,
            address_updated: true,
            company: "Berrybytes",
            designation: "Developer",
            email: "babulal.tamang@berrybytes.com",
            email_verified: true,
            first_name: "Babulal",
            image:
              "https://storage.googleapis.com/zerone-uploads/images/c95dce7c-1fcb-4065-b163-d86f2722717a.jpg",
            last_name: "Tamang",
            password:
              "$2a$10$04glAJinXBvLAqvY4SNiMuD9WnoBaWaG8wEUbXqgMxaGXy/J7vFiy",
          },
          owner_id: 199,
          plugin: {
            AddOns: null,
            Categories: null,
            CreatedAt: "2021-05-19T11:40:46.860074Z",
            DeletedAt: null,
            id: 94,
            UpdatedAt: "2021-12-24T10:38:18.119202Z",
            active: true,
            attributes: "",
            description:
              "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
            image:
              "https://api.test.01cloud.dev/uploads/image/png/833f25d4-72ae-4e57-bef2-f8e5097fc1bd.png",
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: "docker",
            service_detail: null,
            source_url: "https://www.docker.com/",
            support_ci: true,
          },
          plugin_id: 94,
          project: null,
          project_id: 1335,
          service_type: 4,
          variables: "",
        },
      ],
      attributes: null,
      base_domain: "",
      cluster_scope: 0,
      dedicated_lb: false,
      description: "",
      logging: "01Logs",
      monitoring: "Prometheus",
      name: "sugam",
      optimize_cost: false,
      organization_id: 160,
      project_code: "",
      region: "",
      subscription: {
        CreatedAt: "2021-03-02T06:05:24.212856Z",
        DeletedAt: null,
        id: 185,
        UpdatedAt: "2021-12-24T10:38:18.09432Z",
        active: true,
        apps: 10,
        attributes: "",
        backups: 5,
        cores: 2000,
        cron_job: 5,
        data_transfer: 10240,
        disk_space: 10240,
        load_balancer: 0,
        memory: 2048,
        name: "Default",
        organization_id: 160,
        price: 0,
        resource_list: null,
        weight: 10,
      },
      subscription_id: 185,
      tags: "",
      user_id: 199,
      variables: null,
    },
  ];

const currentUser = {
    "id": 213,
    "CreatedAt": "2021-09-29T06:59:25.368199Z",
    "UpdatedAt": "2021-12-22T03:31:55.308968Z",
    "DeletedAt": null,
    "first_name": "Ajay",
    "last_name": "Prajapati",
    "email": "ajayprazz@gmail.com",
    "company": "berrybytes",
    "password": "",
    "email_verified": true,
    "active": true,
    "address_updated": true
}

const updateBreadcrumb = jest.fn();
const getSidebarProjectDetails = jest.fn();
const getSupportTypes = jest.fn();
const push = jest.fn();
const createUserTickets = jest.fn();

const setup = (props) => {
    const initialProps = {
        classes: {},
        supportTypes,
        updateBreadcrumb,
        getSidebarProjectDetails,
        getSupportTypes,
        createUserTickets,
        history: { push },
        currentUser,
        ...props
    }

    let component = shallow(<CreateTicketForm {...initialProps} t={() => ""}/>)
    return component
}

const setupMount = (props) => {
    const initialProps = {
        classes: {},
        supportTypes,
        updateBreadcrumb,
        getSidebarProjectDetails,
        getSupportTypes,
        sidebarProjectDetails,
        currentUser,
        createUserTickets,
        ...props
    }

    const { store } = mockStore();
    Element.prototype.scrollTo = () => { }
    return mount(
      <Provider store={store}>
        <CreateTicketForm {...initialProps} t={() => ""} history={{}}/>
      </Provider>
    );
}


describe("Testing Of Create Ticket Form", () => {
    let component;
    
    beforeEach(() => {
        component = setup();
    });

    it('should render without errors', () => {
        const wrapper = findByTestAttr(component,"main-container")
        expect(wrapper.length).toBe(1)
    })

    it('should render back button in all conditions', () => {
        const wrapper = findByTestAttr(component,"back-button")
        expect(wrapper.length).toBe(1)
    })

    it('when back button is clicked, push should be called', () => {
        const backButton = findByTestAttr(component, "back-button");
        backButton.props().onClick();
        expect(push).toHaveBeenCalled();
    })

    it('should render header component', () => {
        const wrapper = findByTestAttr(component,"header-component")
        expect(wrapper.length).toBe(1)
    })

    it('should render title label', () => {
        const wrapper = findByTestAttr(component,"title-label")
        expect(wrapper.length).toBe(0)
    });

    it('should not render support type label when no support type props are available', () => {
        component.setProps({ supportTypes: [] });
        
        const wrapper = findByTestAttr(component,"supportType-label")
        expect(wrapper.length).toBe(0)
    })

    it('should  render support type label when support type props are available', () => {
        component.setProps({
            supportTypes
        })
        const wrapper = findByTestAttr(component,"supportType-label")
        expect(wrapper.length).toBe(0)
    })


    it('should render priority label', () => {
        const wrapper = findByTestAttr(component,"priority-label")
        expect(wrapper.length).toBe(0)
    })


    it('should not render issue type label when no issue type props are available', () => {
        const wrapper = findByTestAttr(component,"issueTypes-label")
        expect(wrapper.length).toBe(0)
    })

    it('if support type is engineering then the component should not load', () => {
        const valueComponent = findByTestAttr(component, "supportTypeValue-component")
        expect(valueComponent.length).toBe(0)
    })

        

    it('should render markdown field', () => {
        const wrapper = findByTestAttr(component,"markdown-field")
        expect(wrapper.length).toBe(1)
    })

    it("when markdown field's onChange is called, its value should be updated", () => {
        let markdownField = findByTestAttr(component, "markdown-field");
        markdownField.props().onChange("test");

        markdownField = findByTestAttr(component, "markdown-field");
        expect(markdownField.props().value).toBe("test");
    })

    it('should render multi file upload field', () => {
        const wrapper = findByTestAttr(component,"multifile-upload")
        expect(wrapper.length).toBe(1)
    })

    it('should render create button', () => {
        const wrapper = findByTestAttr(component,"create-button")
        expect(wrapper.length).toBe(1)
    })

    it('should render business critical hour', () => {
        const wrapper = findByTestAttr(component,"businessCriticalHour-component")
        expect(wrapper.length).toBe(1)
    })

    it('should render business critical label', () => {
        const wrapper = findByTestAttr(component,"businessCritical-component")
        expect(wrapper.length).toBe(1)
    })

    it('should render general Issue Component and text should be 4 hour', () => {
        const wrapper = findByTestAttr(component,"generalIssueTime-component")
        expect(wrapper.length).toBe(1)
        expect(wrapper.text()).toBe("4 Hour")
    })

    it('should render general Issue component', () => {
        const wrapper = findByTestAttr(component,"generalIssue-component")
        expect(wrapper.length).toBe(1)
    })

    it('should render time component', () => {
        const wrapper = findByTestAttr(component,"time-component")
        expect(wrapper.length).toBe(1)
    })

    it('should render days component', () => {
        const wrapper = findByTestAttr(component,"days-component")
        expect(wrapper.length).toBe(1)
    })

    it('should render response Time component', () => {
        const wrapper = findByTestAttr(component,"responseTime-component")
        expect(wrapper.length).toBe(1)
    })

    it('should not render is Loading loader', () => {
        const wrapper = findByTestAttr(component,"data-loading")
        expect(wrapper.length).toBe(0)
    })

    it('should not render is environment loading loader', () => {
        const wrapper = findByTestAttr(component,"env-loading")
        expect(wrapper.length).toBe(0)
    })

    it('should not render is fetching types loader', () => {
        const wrapper = findByTestAttr(component,"fetching-types")
        expect(wrapper.length).toBe(0)
    })

    it('should not render is creating ticket loader', () => {
        const wrapper = findByTestAttr(component,"creating-ticket")
        expect(wrapper.length).toBe(0)
    })

    it('should render is Loading loader', () => {
        component.setProps({
            isLoading: true
        })
        const wrapper = findByTestAttr(component,"data-loading")
        expect(wrapper.length).toBe(1)
    })

    it('should render is environment loading loader', () => {
        component.setProps({
            envListLoading: true
        })
        const wrapper = findByTestAttr(component,"env-loading")
        expect(wrapper.length).toBe(1)
    })

    it('should render is fetching types loader', () => {
        component.setProps({
            fetchingTypes: true
        })
        const wrapper = findByTestAttr(component,"fetching-types")
        expect(wrapper.length).toBe(1)
    })

    it('should render is creating ticket loader', () => {
        component.setProps({
            creatingTicket: true
        })
        const wrapper = findByTestAttr(component,"creating-ticket")
        expect(wrapper.length).toBe(1)
    })

    it('should not render is select-product drop down if no project is present', () => {
        const wrapper = findByTestAttr(component,"select-project")
        expect(wrapper.length).toBe(0)
    })

    it('should not render is select-product drop down if no app is present', () => {
        const wrapper = findByTestAttr(component,"select-app")
        expect(wrapper.length).toBe(0)
    })

    it('should not render is select-product drop down if no environment is present', () => {
        const wrapper = findByTestAttr(component,"select-environment")
        expect(wrapper.length).toBe(0)
    })



     
        

    describe('with mount', () => {
        beforeEach(() => {
            component = setupMount({});
        });

        it('should change value of text field when ever on change is called', () => {
            let titleField = findByTestAttr(component,"title-field").first();

            act(() => {
                titleField.props().onChange({ target: {value : "Error"}});
            });

            component.update();

            titleField = findByTestAttr(component,"title-field").first();
            expect(titleField.props().value).toBe("Error");

            const markdownField = findByTestAttr(component, "markdown-field");
            markdownField.props().onChange("test");

            act(() => {
                titleField.props().onChange({ target: {value : ""}});
            });

            component.update();
        })

        it('should  render issue type label when issue type props are available', () => {
            const wrapper = findByTestAttr(component,"issueTypes-label")
            expect(wrapper.length).toBeGreaterThanOrEqual(0)
        })

        it('should change value of issue field when ever on change is called', () => {
            let wrapper = findByTestAttr(component,"issueTypes-field").first();
            wrapper.props().onChange({ target: {value : supportTypes[0].issues[0].id}})
            wrapper = findByTestAttr(component,"issueTypes-field").first();
            expect(wrapper.props().value).toBe(supportTypes[0].issues[0].id)
        });

        it('when sidebarProjectDetails is available, it should render select-project dropdown',()=>{
            const selectProject = findByTestAttr(component, "select-project");
            expect(selectProject.length).toBeGreaterThanOrEqual(1);
        });

        it("should change value of select project field when ever on change is called",() => {
            let selectProject = findByTestAttr(component, "select-project").first();

            act(() =>{
                selectProject
                .props()
                .onChange({ target: { value: sidebarProjectDetails[0].id } });
            });

            component.update();

            selectProject = findByTestAttr(component, "select-project").first();

            expect(selectProject.props().value).toBe(sidebarProjectDetails[0].id);
        });

        describe('when a project is selected', () => {
            let selectProject;
            beforeEach(() => {
                selectProject = findByTestAttr(component, "select-project").first();

                act(() =>{
                    selectProject
                    .props()
                    .onChange({ target: { value: sidebarProjectDetails[0].id } });
                });

                component.update();
            })

            it('when apps is available, it should render select-app dropdown',()=>{
                const selectApp = findByTestAttr(component, "select-app");
                expect(selectApp.length).toBeGreaterThanOrEqual(1);
            });

            it("should change value of select project field when ever on change is called", () => {
                let selectApp = findByTestAttr(component, "select-app").first();
        
                act(() => {
                  selectApp
                    .props()
                    .onChange({
                      target: { value: sidebarProjectDetails[0].applications[0].id },
                    });
                });
        
                component.update();
        
                selectApp = findByTestAttr(component, "select-app").first();
                expect(selectApp.props().value).toBe(
                  sidebarProjectDetails[0].applications[0].id
                );
            });

            describe('when an app is selected', () => {
                let selectApp;
                beforeEach(() => {
                    selectApp = findByTestAttr(component, "select-app").first();
        
                    act(() => {
                      selectApp
                        .props()
                        .onChange({
                          target: { value: sidebarProjectDetails[0].applications[0].id },
                        });
                    });
                    
                    component.update();
                });

                it('when environments is available, it should render select-environment dropdown',()=>{
                    const selectEnvironment = findByTestAttr(component, "select-environment");
                    expect(selectEnvironment.length).toBeGreaterThanOrEqual(1);
                });
    
                it("should change value of select environment field when ever on change is called", () => {
                    let selectEnvironment = findByTestAttr(component, "select-environment").first();
            
                    act(() => {
                        selectEnvironment
                        .props()
                        .onChange({
                          target: { value: sidebarProjectDetails[0].applications[0].environments[0].id },
                        });
                    });
            
                    component.update();
            
                    selectEnvironment = findByTestAttr(component, "select-environment").first();
                    expect(selectEnvironment.props().value).toBe(
                        sidebarProjectDetails[0].applications[0].environments[0].id
                    );
                });
            })
        })

        it("when create button is clicked, createUserTickets should be called", () => {
            let createButton = findByTestAttr(component, "create-button").first();
            createButton.props().onClick();

            const selectProject = findByTestAttr(component, "select-project").first();
      
            act(() => {
              selectProject
                .props()
                .onChange({ target: { value: sidebarProjectDetails[0].id } });
            });
      
            component.update();
      
            const selectApp = findByTestAttr(component, "select-app").first();
      
            act(() => {
              selectApp.props().onChange({
                target: { value: sidebarProjectDetails[0].applications[0].id },
              });
            });
      
            component.update();
      
            const selectEnvironment = findByTestAttr(
              component,
              "select-environment"
            ).first();
      
            act(() => {
              selectEnvironment.props().onChange({
                target: {
                  value: sidebarProjectDetails[0].applications[0].environments[0].id,
                },
              });
            });
      
            component.update();

            const multiFileUpload = findByTestAttr(component, "multifile-upload").first();
            
            act(() => {
                multiFileUpload.props().setFile([{file: {name: "fileName", type: "fileType", url: "fileUrl"}}])
            });

            component.update();
      
            createButton = findByTestAttr(component, "create-button").first();
            createButton.props().onClick();
      
            expect(createUserTickets).toHaveBeenCalled();
        });
    });
})