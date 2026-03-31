import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { ClusterOperator } from "../../../pages/cluster/ClusterOperator";
import { Collapse } from "@material-ui/core";
import AddOperatorPopup from "../../../components/operatorcatalog/AddOperatorPopup";
import OperatorInfoPopup from "../../../components/operatorcatalog/OperatorInfoPopup";
import InstalledOperatorItem from "../../../components/operatorcatalog/InstalledOperatorItem";
import { Provider } from "react-redux";
import mockStore from "../../../redux/createStore";
import { act } from "react-dom/test-utils";
import { AppConstants } from "../../../constants/appconstants";

configure({ adapter: new Adapter() });

const cluster = {
  id: 443,
  CreatedAt: "2021-04-28T04:39:53.72083Z",
  UpdatedAt: "2021-04-28T04:39:53.72083Z",
  DeletedAt: null,
  cluster_name: "one",
  cluster_version: "1.17",
  region: "us-east-2",
  zone: null,
  provider: "aws",
  project_id: "",
  credentials: "",
  access_key: "AKIAUXPRR6NNMBVNMRHO",
  secret_key: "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",
  vpc_name: "two",
  subnet_cidr_range: "",
  network_cidr: "10.0.0.0/8",
  network_policy: false,
  pvc_write_many: false,
  active: true,
  status: "destroyed",
  type: "",
  tls: "",
  nfs_detail: null,
  regional_cluster: false,
  remove_default_node_pool: false,
  node_group_count: 1,
  node_group_detail: [
    {
      disk_size: "10",
      disk_type: "",
      preemptible: false,
      instance_type: "t3.medium",
      max_node_count: 2,
      min_node_count: 2,
      node_group_name: "three",
      node_autoscaling: false,
      node_group_labels: [],
      initial_node_count: 2,
    },
  ],
  organization: {
    id: 160,
    CreatedAt: "2021-03-02T06:05:24.206921Z",
    UpdatedAt: "2021-09-23T12:01:29.799439Z",
    DeletedAt: null,
    name: "BB",
    description: "",
    domain: "",
    image:
      "https://api.test.01cloud.dev/uploads/image/png/12ce8903-c20f-4d9f-b354-a914465743d4.png",
    user: null,
    user_id: 197,
    organization_plan_id: 3,
    Plugins: null,
    members: null,
  },
  organization_id: 160,
  cluster: {
    id: 248,
    CreatedAt: "2021-04-28T04:39:53.732326Z",
    UpdatedAt: "2021-04-28T04:39:53.732326Z",
    DeletedAt: null,
    name: "one",
    context: "",
    configPath: "/data/config/bb-160/kubeconfig",
    token: "",
    region: "us-east-2",
    provider: "aws",
    project_name: "",
    zone: "us-east-2",
    dns_id: 0,
    labels: "",
    nodes: 0,
    pv_capacity: 20,
    weight: 10,
    attributes: "",
    ArgoServerUrl: "",
    PrometheusServerUrl: "",
    cloud_storage: null,
    image_registry_id: 0,
    active: false,
    organization_id: 160,
    total_memory: 30720,
    provision_percentage: 0.7,
    cluster_request: null,
    cluster_request_id: 0,
  },
  cluster_id: 248,
};

const operatorCatalogs = [
  {
    ID: 26,
    CreatedAt: "2021-12-15T09:42:51.173014Z",
    UpdatedAt: "2021-12-15T09:42:51.173014Z",
    DeletedAt: null,
    package_name: "camel-k",
    csv_value: "1.7.0",
    cluster_request_id: 507,
    install_plan_approval: "Automatic",
    channel: "stable-1.7",
    installation_mode: "default",
    operator_details: {
      operator: {
        name: "camel-k-operator.v1.7.0",
        links: [
          {
            url: "https://github.com/apache/camel-k",
            name: "Camel K source code repository",
          },
        ],
        imgUrl:
          "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTMwLjIxIDEzMC4wMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImEiIHgxPSIzMzMuNDgiIHgyPSI0NzciIHkxPSI3MDIuNiIgeTI9IjU2My43MyIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSg5NC4wMzggMjc2LjA2KSBzY2FsZSguOTkyMDYpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iI0Y2OTkyMyIgb2Zmc2V0PSIwIi8+PHN0b3Agc3RvcC1jb2xvcj0iI0Y3OUEyMyIgb2Zmc2V0PSIuMTEiLz48c3RvcCBzdG9wLWNvbG9yPSIjRTk3ODI2IiBvZmZzZXQ9Ii45NDUiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjMzMy40OCIgeDI9IjQ3NyIgeTE9IjcwMi42IiB5Mj0iNTYzLjczIiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKDk0LjAzOCAyNzYuMDYpIHNjYWxlKC45OTIwNikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjRjY5OTIzIiBvZmZzZXQ9IjAiLz48c3RvcCBzdG9wLWNvbG9yPSIjRjc5QTIzIiBvZmZzZXQ9Ii4wOCIvPjxzdG9wIHN0b3AtY29sb3I9IiNFOTc4MjYiIG9mZnNldD0iLjQxOSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJjIiB4MT0iNjMzLjU1IiB4Mj0iNTY2LjQ3IiB5MT0iODE0LjYiIHkyPSI5MDkuMTIiIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTg1LjQyMSA1Ni4yMzYpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iI2Y2ZTQyMyIgb2Zmc2V0PSIwIi8+PHN0b3Agc3RvcC1jb2xvcj0iI0Y3OUEyMyIgb2Zmc2V0PSIuNDEyIi8+PHN0b3Agc3RvcC1jb2xvcj0iI0U5NzgyNiIgb2Zmc2V0PSIuNzMzIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQzNy44OSAtODM1LjI5KSI+PGNpcmNsZSBjeD0iNTAzLjEiIGN5PSI5MDAuMjkiIHI9IjYyLjUyIiBmaWxsPSJ1cmwoI2EpIiBzdHJva2U9InVybCgjYikiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iNC45NiIvPjxwYXRoIGQ9Ik00ODcuODkgODczLjY0YTg5LjUzIDg5LjUzIDAgMCAwLTIuNjg4LjAzMWMtMS4wNDMuMDMxLTIuNDQ1LjM2Mi00LjA2Mi45MDYgMjcuMzA5IDIwLjczNyAzNy4xMjcgNTguMTQ2IDIwLjI1IDkwLjY1Ni41NzMuMDE1IDEuMTQyLjA2MyAxLjcxOS4wNjMgMzAuODQ0IDAgNTYuNjItMjEuNDkzIDYzLjI4LTUwLjMxMi0xOS41NzItMjIuOTQzLTQ2LjExNy00MS4yOTQtNzguNS00MS4zNDR6IiBmaWxsPSJ1cmwoI2MpIiBvcGFjaXR5PSIuNzUiLz48cGF0aCBkPSJNNDgxLjE0IDg3NC41OGMtOS4wNjggMy4wNTItMjYuMzY4IDEzLjgwMi00MyAyOC4xNTYgMS4yNjMgMzQuMTk1IDI4Ljk2MSA2MS42MDcgNjMuMjUgNjIuNSAxNi44NzctMzIuNTEgNy4wNi02OS45MTktMjAuMjUtOTAuNjU2eiIgZmlsbD0iIzI4MTcwYiIgb3BhY2l0eT0iLjc1Ii8+PHBhdGggZD0iTTUwNC44ODkgODYyLjU0NmMtLjQ3Mi0uMDMyLS45MzIuMDI4LTEuMzc1LjI1LTUuNiAyLjgwMSAwIDE0IDAgMTQtMTYuODA3IDE0LjAwOS0xMy4yMzYgMzcuOTM4LTMyLjg0NCAzNy45MzgtMTAuNjg5IDAtMjEuMzIyLTEyLjI5My0zMi41MzEtMTkuODEyLS4xNDQgMS43NzMtLjI1IDMuNTY0LS4yNSA1LjM3NSAwIDI0LjUxNSAxMy41MSA0NS44NjMgMzMuNDY5IDU3LjA2MyA1LjU4My0uNzAzIDExLjE1OC0yLjExNCAxNS4zNDQtNC45MDYgMjEuOTkyLTE0LjY2MiAyNy40NTItNDIuNTU3IDM2LjQzOC01Ni4wMzEgNS41OTYtOC40MDcgMzEuODI0LTcuNjc3IDMzLjU5NC0xMS4yMiAyLjgwNC01LjYwMS01LjYwMi0xNC04LjQwNi0xNGgtMjIuNDA2Yy0xLjU2NiAwLTQuMDI1LTIuNzgtNS41OTQtMi43OGgtOC40MDZzLTMuNzI1LTUuNjUtNy4wMzEtNS44NzV6IiBmaWxsPSIjZmZmIi8+PC9nPjwvc3ZnPg==",
        channel: "stable-1.7",
        version: "1.7.0",
        channels: [
          {
            name: "stable",
            versions: [
              {
                name: "camel-k-operator.v1.7.0",
                version: "1.7.0",
              },
              {
                name: "camel-k-operator.v1.6.1",
                version: "1.6.1",
              },
              {
                name: "camel-k-operator.v1.6.0",
                version: "1.6.0",
              },
              {
                name: "camel-k-operator.v1.5.1",
                version: "1.5.1",
              },
              {
                name: "camel-k-operator.v1.5.0",
                version: "1.5.0",
              },
              {
                name: "camel-k-operator.v1.4.1",
                version: "1.4.1",
              },
              {
                name: "camel-k-operator.v1.4.0",
                version: "1.4.0",
              },
              {
                name: "camel-k-operator.v1.3.2",
                version: "1.3.2",
              },
              {
                name: "camel-k-operator.v1.3.1",
                version: "1.3.1",
              },
              {
                name: "camel-k-operator.v1.3.0",
                version: "1.3.0",
              },
              {
                name: "camel-k-operator.v1.2.1",
                version: "1.2.1",
              },
              {
                name: "camel-k-operator.v1.2.0",
                version: "1.2.0",
              },
              {
                name: "camel-k-operator.v1.1.1",
                version: "1.1.1",
              },
              {
                name: "camel-k-operator.v1.1.0",
                version: "1.1.0",
              },
              {
                name: "camel-k-operator.v1.0.1",
                version: "1.0.1",
              },
              {
                name: "camel-k-operator.v1.0.0",
                version: "1.0.0",
              },
              {
                name: "camel-k-operator.v1.0.0-rc2",
                version: "1.0.0-rc2",
              },
              {
                name: "camel-k-operator.v1.0.0-rc1",
                version: "1.0.0-rc1",
              },
              {
                name: "camel-k-operator.v1.0.0-m4",
                version: "1.0.0-m4",
              },
              {
                name: "camel-k-operator.v1.0.0-m3",
                version: "1.0.0-m3",
              },
              {
                name: "camel-k-operator.v1.0.0-m2",
                version: "1.0.0-m2",
              },
              {
                name: "camel-k-operator.v1.0.0-m1",
                version: "1.0.0-m1",
              },
              {
                name: "camel-k-operator.v0.3.4",
                version: "0.3.4",
              },
              {
                name: "camel-k-operator.v0.3.3",
                version: "0.3.3",
              },
            ],
            currentCSV: "camel-k-operator.v1.7.0",
          },
          {
            name: "stable-1.3",
            versions: [
              {
                name: "camel-k-operator.v1.3.2",
                version: "1.3.2",
              },
              {
                name: "camel-k-operator.v1.3.1",
                version: "1.3.1",
              },
              {
                name: "camel-k-operator.v1.3.0",
                version: "1.3.0",
              },
              {
                name: "camel-k-operator.v1.2.1",
                version: "1.2.1",
              },
              {
                name: "camel-k-operator.v1.2.0",
                version: "1.2.0",
              },
              {
                name: "camel-k-operator.v1.1.1",
                version: "1.1.1",
              },
              {
                name: "camel-k-operator.v1.1.0",
                version: "1.1.0",
              },
              {
                name: "camel-k-operator.v1.0.1",
                version: "1.0.1",
              },
              {
                name: "camel-k-operator.v1.0.0",
                version: "1.0.0",
              },
              {
                name: "camel-k-operator.v1.0.0-rc2",
                version: "1.0.0-rc2",
              },
              {
                name: "camel-k-operator.v1.0.0-rc1",
                version: "1.0.0-rc1",
              },
              {
                name: "camel-k-operator.v1.0.0-m4",
                version: "1.0.0-m4",
              },
              {
                name: "camel-k-operator.v1.0.0-m3",
                version: "1.0.0-m3",
              },
              {
                name: "camel-k-operator.v1.0.0-m2",
                version: "1.0.0-m2",
              },
              {
                name: "camel-k-operator.v1.0.0-m1",
                version: "1.0.0-m1",
              },
              {
                name: "camel-k-operator.v0.3.4",
                version: "0.3.4",
              },
              {
                name: "camel-k-operator.v0.3.3",
                version: "0.3.3",
              },
            ],
            currentCSV: "camel-k-operator.v1.3.2",
          },
          {
            name: "stable-1.4",
            versions: [
              {
                name: "camel-k-operator.v1.4.1",
                version: "1.4.1",
              },
              {
                name: "camel-k-operator.v1.4.0",
                version: "1.4.0",
              },
              {
                name: "camel-k-operator.v1.3.2",
                version: "1.3.2",
              },
              {
                name: "camel-k-operator.v1.3.1",
                version: "1.3.1",
              },
              {
                name: "camel-k-operator.v1.3.0",
                version: "1.3.0",
              },
              {
                name: "camel-k-operator.v1.2.1",
                version: "1.2.1",
              },
              {
                name: "camel-k-operator.v1.2.0",
                version: "1.2.0",
              },
              {
                name: "camel-k-operator.v1.1.1",
                version: "1.1.1",
              },
              {
                name: "camel-k-operator.v1.1.0",
                version: "1.1.0",
              },
              {
                name: "camel-k-operator.v1.0.1",
                version: "1.0.1",
              },
              {
                name: "camel-k-operator.v1.0.0",
                version: "1.0.0",
              },
              {
                name: "camel-k-operator.v1.0.0-rc2",
                version: "1.0.0-rc2",
              },
              {
                name: "camel-k-operator.v1.0.0-rc1",
                version: "1.0.0-rc1",
              },
              {
                name: "camel-k-operator.v1.0.0-m4",
                version: "1.0.0-m4",
              },
              {
                name: "camel-k-operator.v1.0.0-m3",
                version: "1.0.0-m3",
              },
              {
                name: "camel-k-operator.v1.0.0-m2",
                version: "1.0.0-m2",
              },
              {
                name: "camel-k-operator.v1.0.0-m1",
                version: "1.0.0-m1",
              },
              {
                name: "camel-k-operator.v0.3.4",
                version: "0.3.4",
              },
              {
                name: "camel-k-operator.v0.3.3",
                version: "0.3.3",
              },
            ],
            currentCSV: "camel-k-operator.v1.4.1",
          },
          {
            name: "stable-1.5",
            versions: [
              {
                name: "camel-k-operator.v1.5.1",
                version: "1.5.1",
              },
              {
                name: "camel-k-operator.v1.5.0",
                version: "1.5.0",
              },
              {
                name: "camel-k-operator.v1.4.1",
                version: "1.4.1",
              },
              {
                name: "camel-k-operator.v1.4.0",
                version: "1.4.0",
              },
              {
                name: "camel-k-operator.v1.3.2",
                version: "1.3.2",
              },
              {
                name: "camel-k-operator.v1.3.1",
                version: "1.3.1",
              },
              {
                name: "camel-k-operator.v1.3.0",
                version: "1.3.0",
              },
              {
                name: "camel-k-operator.v1.2.1",
                version: "1.2.1",
              },
              {
                name: "camel-k-operator.v1.2.0",
                version: "1.2.0",
              },
              {
                name: "camel-k-operator.v1.1.1",
                version: "1.1.1",
              },
              {
                name: "camel-k-operator.v1.1.0",
                version: "1.1.0",
              },
              {
                name: "camel-k-operator.v1.0.1",
                version: "1.0.1",
              },
              {
                name: "camel-k-operator.v1.0.0",
                version: "1.0.0",
              },
              {
                name: "camel-k-operator.v1.0.0-rc2",
                version: "1.0.0-rc2",
              },
              {
                name: "camel-k-operator.v1.0.0-rc1",
                version: "1.0.0-rc1",
              },
              {
                name: "camel-k-operator.v1.0.0-m4",
                version: "1.0.0-m4",
              },
              {
                name: "camel-k-operator.v1.0.0-m3",
                version: "1.0.0-m3",
              },
              {
                name: "camel-k-operator.v1.0.0-m2",
                version: "1.0.0-m2",
              },
              {
                name: "camel-k-operator.v1.0.0-m1",
                version: "1.0.0-m1",
              },
              {
                name: "camel-k-operator.v0.3.4",
                version: "0.3.4",
              },
              {
                name: "camel-k-operator.v0.3.3",
                version: "0.3.3",
              },
            ],
            currentCSV: "camel-k-operator.v1.5.1",
          },
          {
            name: "stable-1.6",
            versions: [
              {
                name: "camel-k-operator.v1.6.1",
                version: "1.6.1",
              },
              {
                name: "camel-k-operator.v1.6.0",
                version: "1.6.0",
              },
              {
                name: "camel-k-operator.v1.5.1",
                version: "1.5.1",
              },
              {
                name: "camel-k-operator.v1.5.0",
                version: "1.5.0",
              },
              {
                name: "camel-k-operator.v1.4.1",
                version: "1.4.1",
              },
              {
                name: "camel-k-operator.v1.4.0",
                version: "1.4.0",
              },
              {
                name: "camel-k-operator.v1.3.2",
                version: "1.3.2",
              },
              {
                name: "camel-k-operator.v1.3.1",
                version: "1.3.1",
              },
              {
                name: "camel-k-operator.v1.3.0",
                version: "1.3.0",
              },
              {
                name: "camel-k-operator.v1.2.1",
                version: "1.2.1",
              },
              {
                name: "camel-k-operator.v1.2.0",
                version: "1.2.0",
              },
              {
                name: "camel-k-operator.v1.1.1",
                version: "1.1.1",
              },
              {
                name: "camel-k-operator.v1.1.0",
                version: "1.1.0",
              },
              {
                name: "camel-k-operator.v1.0.1",
                version: "1.0.1",
              },
              {
                name: "camel-k-operator.v1.0.0",
                version: "1.0.0",
              },
              {
                name: "camel-k-operator.v1.0.0-rc2",
                version: "1.0.0-rc2",
              },
              {
                name: "camel-k-operator.v1.0.0-rc1",
                version: "1.0.0-rc1",
              },
              {
                name: "camel-k-operator.v1.0.0-m4",
                version: "1.0.0-m4",
              },
              {
                name: "camel-k-operator.v1.0.0-m3",
                version: "1.0.0-m3",
              },
              {
                name: "camel-k-operator.v1.0.0-m2",
                version: "1.0.0-m2",
              },
              {
                name: "camel-k-operator.v1.0.0-m1",
                version: "1.0.0-m1",
              },
              {
                name: "camel-k-operator.v0.3.4",
                version: "0.3.4",
              },
              {
                name: "camel-k-operator.v0.3.3",
                version: "0.3.3",
              },
            ],
            currentCSV: "camel-k-operator.v1.6.1",
          },
          {
            name: "stable-1.7",
            versions: [
              {
                name: "camel-k-operator.v1.7.0",
                version: "1.7.0",
              },
              {
                name: "camel-k-operator.v1.6.1",
                version: "1.6.1",
              },
              {
                name: "camel-k-operator.v1.6.0",
                version: "1.6.0",
              },
              {
                name: "camel-k-operator.v1.5.1",
                version: "1.5.1",
              },
              {
                name: "camel-k-operator.v1.5.0",
                version: "1.5.0",
              },
              {
                name: "camel-k-operator.v1.4.1",
                version: "1.4.1",
              },
              {
                name: "camel-k-operator.v1.4.0",
                version: "1.4.0",
              },
              {
                name: "camel-k-operator.v1.3.2",
                version: "1.3.2",
              },
              {
                name: "camel-k-operator.v1.3.1",
                version: "1.3.1",
              },
              {
                name: "camel-k-operator.v1.3.0",
                version: "1.3.0",
              },
              {
                name: "camel-k-operator.v1.2.1",
                version: "1.2.1",
              },
              {
                name: "camel-k-operator.v1.2.0",
                version: "1.2.0",
              },
              {
                name: "camel-k-operator.v1.1.1",
                version: "1.1.1",
              },
              {
                name: "camel-k-operator.v1.1.0",
                version: "1.1.0",
              },
              {
                name: "camel-k-operator.v1.0.1",
                version: "1.0.1",
              },
              {
                name: "camel-k-operator.v1.0.0",
                version: "1.0.0",
              },
              {
                name: "camel-k-operator.v1.0.0-rc2",
                version: "1.0.0-rc2",
              },
              {
                name: "camel-k-operator.v1.0.0-rc1",
                version: "1.0.0-rc1",
              },
              {
                name: "camel-k-operator.v1.0.0-m4",
                version: "1.0.0-m4",
              },
              {
                name: "camel-k-operator.v1.0.0-m3",
                version: "1.0.0-m3",
              },
              {
                name: "camel-k-operator.v1.0.0-m2",
                version: "1.0.0-m2",
              },
              {
                name: "camel-k-operator.v1.0.0-m1",
                version: "1.0.0-m1",
              },
              {
                name: "camel-k-operator.v0.3.4",
                version: "0.3.4",
              },
              {
                name: "camel-k-operator.v0.3.3",
                version: "0.3.3",
              },
            ],
            currentCSV: "camel-k-operator.v1.7.0",
          },
        ],
        keywords: [
          "apache",
          "kamel",
          "kubernetes",
          "serverless",
          "microservices",
        ],
        provider: "The Apache Software Foundation",
        replaces: "camel-k-operator.v1.6.1",
        thumbUrl:
          "data:image/jpeg;base64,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",
        createdAt: "2021-11-16T10:54:12Z",
        categories: ["Integration & Delivery"],
        repository: "https://github.com/apache/camel-k",
        description:
          "Apache Camel K is a lightweight integration platform, born on Kubernetes, with serverless superpowers.",
        displayName: "Camel K Operator",
        maintainers: [
          {
            name: "The Apache Software Foundation",
            email: "users@camel.apache.org",
          },
        ],
        packageName: "camel-k",
        containerImage: "docker.io/apache/camel-k:1.7.0",
        globalOperator: true,
        capabilityLevel: "Full Lifecycle",
        longDescription:
          'Apache Camel K\n==============\n\nApache Camel K is a lightweight integration platform, born on Kubernetes, with serverless superpowers.\n\n## Installation\n\nTo start using Camel K, install the operator and then create the following `IntegrationPlatform`:\n```\napiVersion: camel.apache.org/v1\nkind: IntegrationPlatform\nmetadata:\n  name: camel-k\n  labels:\n    app: "camel-k"\n```\n\nAn `IntegrationPlatform` resource is automatically created by default on OpenShift, so you can skip this step.\nAlso, You can edit the `IntegrationPlatform`, to configure Camel K.\nThe configuration from the `IntegrationPlatform` will apply to the Camel integrations created in the same namespace/project.\n\n## Running an Integration\n\nAfter the initial setup, you can run a Camel integration on the cluster by creating an example `Integration`, e.g.:\n```\napiVersion: camel.apache.org/v1\nkind: Integration\nmetadata:\n  name: example\nspec:\n  sources:\n  - name: Example.java\n    content: |\n      import org.apache.camel.builder.RouteBuilder;\n\n      public class Example extends RouteBuilder {\n          @Override\n          public void configure() throws Exception {\n              from("timer:tick")\n                  .setBody(constant("Hello World!"))\n              .to("log:info?skipBodyLineSeparator=false");\n          }\n      }\n```\n',
        versionForCompare: "100001.100007.100000",
        customResourceDefinitions: [
          {
            kind: "Build",
            name: "builds.camel.apache.org",
            description: "Build is the Schema for the builds API",
            displayName: "Build",
            yamlExample: {
              kind: "Build",
              spec: {},
              metadata: {
                name: "example",
                labels: {
                  app: "camel-k",
                },
              },
              apiVersion: "camel.apache.org/v1",
            },
          },
          {
            kind: "CamelCatalog",
            name: "camelcatalogs.camel.apache.org",
            description: "CamelCatalog is the Schema for the camelcatalogs API",
            displayName: "Camel Catalog",
            yamlExample: {
              kind: "CamelCatalog",
              spec: {},
              metadata: {
                name: "example",
                labels: {
                  app: "camel-k",
                },
              },
              apiVersion: "camel.apache.org/v1",
            },
          },
          {
            kind: "IntegrationKit",
            name: "integrationkits.camel.apache.org",
            description:
              "IntegrationKit is the Schema for the integrationkits API",
            displayName: "Integration Kit",
            yamlExample: {
              kind: "IntegrationKit",
              spec: {},
              metadata: {
                name: "example",
                labels: {
                  app: "camel-k",
                },
              },
              apiVersion: "camel.apache.org/v1",
            },
          },
          {
            kind: "IntegrationPlatform",
            name: "integrationplatforms.camel.apache.org",
            description:
              "IntegrationPlatform is the Schema for the integrationplatforms API",
            displayName: "Integration Platform",
            yamlExample: {
              kind: "IntegrationPlatform",
              spec: null,
              metadata: {
                name: "camel-k",
                labels: {
                  app: "camel-k",
                },
              },
              apiVersion: "camel.apache.org/v1",
            },
          },
          {
            kind: "Integration",
            name: "integrations.camel.apache.org",
            description: "Integration is the Schema for the integrations API",
            displayName: "Integration",
            yamlExample: {
              kind: "Integration",
              spec: {
                flows: [
                  {
                    from: {
                      uri: "timer:yaml",
                      steps: [
                        {
                          "set-body": {
                            constant: "Hello from Camel K",
                          },
                        },
                        {
                          to: "log:info",
                        },
                      ],
                      parameters: {
                        period: "1000",
                      },
                    },
                  },
                ],
              },
              metadata: {
                name: "example",
                labels: {
                  app: "camel-k",
                },
              },
              apiVersion: "camel.apache.org/v1",
            },
          },
          {
            kind: "KameletBinding",
            name: "kameletbindings.camel.apache.org",
            description:
              "KameletBinding is the Schema for the kamelets binding API",
            displayName: "Kamelet Binding",
            yamlExample: {
              kind: "KameletBinding",
              spec: {
                sink: {
                  ref: {
                    kind: "InMemoryChannel",
                    name: "example",
                    apiVersion: "messaging.knative.dev/v1",
                  },
                },
                source: {
                  ref: {
                    kind: "Kamelet",
                    name: "example",
                    apiVersion: "camel.apache.org/v1alpha1",
                  },
                  properties: {
                    message: "Hello world",
                  },
                },
              },
              metadata: {
                name: "example",
                labels: {
                  app: "camel-k",
                },
              },
              apiVersion: "camel.apache.org/v1alpha1",
            },
          },
          {
            kind: "Kamelet",
            name: "kamelets.camel.apache.org",
            description: "Kamelet is the Schema for the kamelets API",
            displayName: "Kamelet",
            yamlExample: {
              kind: "Kamelet",
              spec: {
                flow: {
                  from: {
                    uri: "timer:tick",
                    steps: [
                      {
                        "set-body": {
                          constant: "#property:message",
                        },
                      },
                      {
                        to: "kamelet:sink",
                      },
                    ],
                    parameters: {
                      period: "#property:period",
                    },
                  },
                },
                definition: {
                  title: "Example Timer",
                  required: ["message"],
                  properties: {
                    period: {
                      type: "integer",
                      title: "Period",
                      default: 1000,
                      description: "The time interval between two events",
                    },
                    message: {
                      type: "string",
                      title: "Message",
                      description: "The message to generate",
                    },
                  },
                  description: "Produces periodic events with a custom payload",
                },
              },
              metadata: {
                name: "example",
                labels: {
                  app: "camel-k",
                },
              },
              apiVersion: "camel.apache.org/v1alpha1",
            },
          },
        ],
      },
    },
    organization_id: 160,
  },
  {
    ID: 25,
    CreatedAt: "2021-12-15T08:33:11.631264Z",
    UpdatedAt: "2021-12-15T08:33:11.631264Z",
    DeletedAt: null,
    package_name: "cluster-manager",
    csv_value: "0.5.0",
    cluster_request_id: 507,
    install_plan_approval: "Automatic",
    channel: "stable",
    installation_mode: "default",
    operator_details: {
      operator: {
        name: "cluster-manager.v0.5.0",
        links: [
          {
            url: "https://github.com/open-cluster-management-io/registration-operator",
            name: "Registration Operator",
          },
        ],
        imgUrl:
          "data:image/png;base64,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",
        channel: "stable",
        version: "0.5.0",
        channels: [
          {
            name: "stable",
            versions: [
              {
                name: "cluster-manager.v0.5.0",
                version: "0.5.0",
              },
              {
                name: "cluster-manager.v0.4.0",
                version: "0.4.0",
              },
              {
                name: "cluster-manager.v0.3.0",
                version: "0.3.0",
              },
              {
                name: "cluster-manager.v0.2.0",
                version: "0.2.0",
              },
              {
                name: "cluster-manager.v0.1.0",
                version: "0.1.0",
              },
            ],
            currentCSV: "cluster-manager.v0.5.0",
          },
        ],
        keywords: ["open-cluster-management", "ClusterManager"],
        provider: "Red Hat, Inc.",
        replaces: "cluster-manager.v0.4.0",
        thumbUrl:
          "data:image/jpeg;base64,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",
        createdAt: "2021-10-20T20:00:31Z",
        categories: ["Integration & Delivery", "OpenShift Optional"],
        repository:
          "https://github.com/open-cluster-management-io/registration-operator",
        description:
          "Manages the installation and upgrade of the ClusterManager.",
        displayName: "Cluster Manager",
        maintainers: [
          {
            name: "Zhiwei Yin",
            email: "zyin@redhat.com",
          },
          {
            name: "David Eads",
            email: "deads@redhat.com",
          },
          {
            name: "Jian Qiu",
            email: "jqiu@redhat.com",
          },
        ],
        packageName: "cluster-manager",
        containerImage:
          "quay.io/open-cluster-management/registration-operator:v0.5.0",
        globalOperator: true,
        capabilityLevel: "Basic Install",
        longDescription:
          "The Cluster Manager provides the multicluster hub, which can manage Kubernetes-based clusters across data centers, public clouds, and private clouds. This operator supports the installation and upgrade of ClusterManager.\n\n## How to Install\nInstall ClusterManager operator by following instructions in top right button `Install`. After installing the operator, create an instance of the ClusterManager resource to install the ClusterManager.\n\nThe pods of ClusterManager are created in the `open-cluster-management-hub` namespace:\n\n```\n$ kubectl get pods -n open-cluster-management-hub\nNAME                                                       READY   STATUS    RESTARTS   AGE\ncluster-manager-placement-controller-d76cffb7c-fvzjh       1/1     Running   0          22h\ncluster-manager-placement-controller-d76cffb7c-qnpjl       1/1     Running   0          22h\ncluster-manager-placement-controller-d76cffb7c-tt4h6       1/1     Running   0          22h\ncluster-manager-registration-controller-66b7c65849-btmpp   1/1     Running   0          22h\ncluster-manager-registration-controller-66b7c65849-gt6fv   1/1     Running   0          22h\ncluster-manager-registration-controller-66b7c65849-pl46k   1/1     Running   0          22h\ncluster-manager-registration-webhook-5f5499fccf-crr69      1/1     Running   0          22h\ncluster-manager-registration-webhook-5f5499fccf-s2dkb      1/1     Running   0          22h\ncluster-manager-registration-webhook-5f5499fccf-s7lp5      1/1     Running   0          22h\ncluster-manager-work-webhook-b68fc9b84-ddz2d               1/1     Running   0          22h\ncluster-manager-work-webhook-b68fc9b84-kd92j               1/1     Running   0          22h\ncluster-manager-work-webhook-b68fc9b84-vdbkl               1/1     Running   0          22h\n```\n\nThere is a ManagedCluster created in the Hub cluster when the managed cluster is registered to the Hub cluster.\n\n```\n$ kubectl get managedclusters.cluster.open-cluster-management.io\nNAME                   HUB ACCEPTED   MANAGED CLUSTER URLS     JOINED   AVAILABLE   AGE\ncluster-dev            true                                    True     True        7h20m\ncluster-test           false          https://127.0.0.1:8443                        7h25m\n```\n",
        versionForCompare: "100000.100005.100000",
        customResourceDefinitions: [
          {
            kind: "ClusterManager",
            name: "clustermanagers.operator.open-cluster-management.io",
            description:
              "ClusterManager defines the configurations of controllers running hub that govern registration and work distribution for attached Klusterlets",
            displayName: "ClusterManager",
            yamlExample: {
              kind: "ClusterManager",
              spec: {
                workImagePullSpec:
                  "quay.io/open-cluster-management/work:v0.5.0",
                placementImagePullSpec:
                  "quay.io/open-cluster-management/placement:v0.2.0",
                registrationImagePullSpec:
                  "quay.io/open-cluster-management/registration:v0.5.0",
              },
              metadata: {
                name: "cluster-manager",
              },
              apiVersion: "operator.open-cluster-management.io/v1",
            },
          },
        ],
      },
    },
    organization_id: 160,
  },
];

const setup = props => {
  const initialProps = {
    cluster,
    operatorCatalogs: operatorCatalogs,
    fetchingOperators: true,
    ...props,
  };

  return shallow(<ClusterOperator {...initialProps} />);
};

const setupWithProvider = props => {
  const initialProps = {
    cluster,
    operatorCatalogs,
    fetchingOperators: false,
    clusterPackageStatus: { olm: { namespace: "olm", status: "installed" } },
    operatorStatus: {
      ["camel-k.v1.7.0"]: "Succeeded",
    },
    ...props,
  };

  const { store } = mockStore();

  return mount(
    <Provider store={store}>
      <ClusterOperator {...initialProps} />
    </Provider>
  );
};

describe("Cluster Operator test", () => {
  let component;

  beforeEach(() => {
    component = setup({});
  });

  it("it should render operator card component", () => {
    const operatorCard = findByTestAttr(component, "operator-card-container");
    expect(operatorCard.length).toBe(1);
  });

  it("it should render operator card header", () => {
    const operatorCardHeader = findByTestAttr(
      component,
      "operator-card-header"
    );
    expect(operatorCardHeader.length).toBe(1);
  });

  it("if operator card is not expanded, install operator button should not be rendered and Collapse's in prop should be false", () => {
    const cardHeader = findByTestAttr(
      component,
      "operator-card-header"
    ).first();

    const cardTitle = shallow(cardHeader.props().title);

    const installOperatorButton = findByTestAttr(
      cardTitle,
      "install-operator-button"
    );
    expect(installOperatorButton.length).toBe(0);

    const operatorCollapse = component.find(Collapse);
    expect(operatorCollapse.props().in).toBeFalsy();
  });

  it("when fetchingOperator prop is true, loading skeleton should be rendered", () => {
    const loaderSkeleton = findByTestAttr(component, "loader-skeleton");
    expect(loaderSkeleton).toHaveLength(1);
  });

  describe("test useEffect", () => {
    const fetchInstalledOperators = jest.fn();
    const clearInstalledOperators = jest.fn();
    const initiateFetchOperatorStatus = jest.fn();

    beforeEach(() => {
      component = setupWithProvider({
        fetchInstalledOperators,
        clearInstalledOperators,
        initiateFetchOperatorStatus,
      });
    });

    it("check if useEffect is run", () => {
      expect(fetchInstalledOperators).toHaveBeenCalled();
      expect(initiateFetchOperatorStatus).toHaveBeenCalled();

      component.unmount();

      expect(clearInstalledOperators).toHaveBeenCalled();
    });

    it("initially open prop of add operator popup should be false", () => {
      const addOperatorPopup = component.find(AddOperatorPopup);
      expect(addOperatorPopup.props().open).toBeFalsy();
    });

    it("when olm package is installed and operator card expanded, install operator button should be rendered", () => {
      const expandOperatorButton = findByTestAttr(
        component,
        "expand-operator-card-button"
      ).first();

      act(() => {
        expandOperatorButton.props().onClick();
      });

      component.update();

      expect(component.find(Collapse).props().in).toBeTruthy();

      const installOperatorButton = findByTestAttr(
        component,
        "install-operator-button"
      );

      expect(installOperatorButton.length).toBeGreaterThan(1);
    });

    it("when install operator button is clicked, AddOperatorPopup's open prop should be true", () => {
      const expandOperatorButton = findByTestAttr(
        component,
        "expand-operator-card-button"
      ).first();

      act(() => {
        expandOperatorButton.props().onClick();
      });

      component.update();

      const installOperatorButton = findByTestAttr(
        component,
        "install-operator-button"
      ).first();

      act(() => {
        installOperatorButton.props().onClick();
      });

      component.update();

      let addOperatorPopup = component.find(AddOperatorPopup);

      expect(addOperatorPopup.props().open).toBeTruthy();

      act(() => {
        addOperatorPopup.props().handleClose();
      });

      component.update();

      addOperatorPopup = component.find(AddOperatorPopup);

      expect(addOperatorPopup.props().open).toBeFalsy();
    });

    it("when olm package is installed and operator catalog available, operators list should be rendered", () => {
      const operatorsList = findByTestAttr(
        component,
        "installed-operators-list"
      );
      expect(operatorsList.length).toBeGreaterThan(1);
    });

    it("when olm package is installed and operator catalog is not available, operators list should not be rendered", () => {
      component = setupWithProvider({
        operatorCatalogs: [],
        fetchInstalledOperators,
        clearInstalledOperators,
        initiateFetchOperatorStatus,
      });

      const operatorsList = findByTestAttr(
        component,
        "installed-operators-list"
      );
      expect(operatorsList).toHaveLength(0);

      const noInstalledOperatorsMessage = findByTestAttr(
        component,
        "no-installed-operators-message"
      );
      expect(noInstalledOperatorsMessage.length).toBeGreaterThanOrEqual(1);
    });

    it("when package status is not available, fetching olm status message should be rendered", () => {
      component = setupWithProvider({
        clusterPackageStatus: null,
        fetchInstalledOperators,
        clearInstalledOperators,
        initiateFetchOperatorStatus,
      });

      const operatorsList = findByTestAttr(
        component,
        "installed-operators-list"
      );
      expect(operatorsList).toHaveLength(0);

      const fetchingOlmStatusMessage = findByTestAttr(
        component,
        "fetching-olm-status-message"
      );
      expect(fetchingOlmStatusMessage.length).toBeGreaterThanOrEqual(1);
    });

    it("when olm package is not installed, olm not installed message should rendered", () => {
      component = setupWithProvider({
        clusterPackageStatus: {
          olm: { namespace: "olm", status: AppConstants.PackageStatus.NotInstalled },
        },
        fetchInstalledOperators,
        clearInstalledOperators,
        initiateFetchOperatorStatus,
      });

      const operatorsList = findByTestAttr(
        component,
        "installed-operators-list"
      );
      expect(operatorsList).toHaveLength(0);

      const olmNotInstalledMessage = findByTestAttr(
        component,
        "olm-not-installed-message"
      );
      expect(olmNotInstalledMessage.length).toBeGreaterThanOrEqual(1);
    });

    it("when any installed operator is clicked, OperatorInfoPopup's open prop should be true", () => {
      const installedOperator = component.find(InstalledOperatorItem).first();

      act(() => {
        installedOperator.props().handleOperatorView({...operatorCatalogs[0]});
      });

      component.update();

      let operatorInfoPopup = component.find(OperatorInfoPopup);
      expect(operatorInfoPopup.props().open).toBeTruthy();

      act(() => {
        operatorInfoPopup.props().handleClose();
      });

      component.update();

      operatorInfoPopup = component.find(OperatorInfoPopup);
      expect(operatorInfoPopup).toHaveLength(0);
    });
  });
});
