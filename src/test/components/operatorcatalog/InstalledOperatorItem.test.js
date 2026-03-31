import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import InstalledOperatorItem from "../../../components/operatorcatalog/InstalledOperatorItem";
import { findByTestAttr } from "../../../helpers/utils";
import { AppConstants } from "../../../constants/appconstants";

configure({ adapter: new Adapter() });

const operator = {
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
};

const handleOperatorView = jest.fn();

const setup = props => {
  const initialProps = {
    operator,
    handleOperatorView,
    ...props,
  };

  return shallow(<InstalledOperatorItem {...initialProps} />);
};

describe("InstalledOperatorItem test", () => {
  let component;

  beforeEach(() => {
    component = setup({});
  });

  it("it should render installed operator container", () => {
    const installedOperatorContainer = findByTestAttr(
      component,
      "installed-operator-container"
    );
    expect(installedOperatorContainer).toHaveLength(1);
  });

  it("when operator status is Succeeded, installed-operator-status className should be present status bar", () => {
    component.setProps({
      operatorStatus: AppConstants.OperatorStatus.Succeeded,
    });

    const statusBar = findByTestAttr(component, "operator-status-bar");
    expect(statusBar.props().className).toContain("installed-operator-status");
  });

  it("when operator status is Failed, failed-operator-status className should be present status bar", () => {
    component.setProps({
      operatorStatus: AppConstants.OperatorStatus.Failed,
    });

    const statusBar = findByTestAttr(component, "operator-status-bar");
    expect(statusBar.props().className).toContain("failed-operator-status");
  });

  it("when installed operator item is clicked, handleOperatorView should be called", () => {
    const installedOperatorContainer = findByTestAttr(
      component,
      "installed-operator-container"
    );
    installedOperatorContainer.props().onClick();

    expect(handleOperatorView).toHaveBeenCalled();
  });
});
