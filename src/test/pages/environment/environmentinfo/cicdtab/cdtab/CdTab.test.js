import React from "react";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { CdTab } from "../../../../../../pages/environment/environmentinfo/cicdtab/cdtab/CdTab";
import BackdropLoader from "../../../../../../components/loader/BackdropLoader";
import NoContentImage from "../../../../../../components/nocontentimagecontainer/NoContentImage";
import { findByTestAttr } from "../../../../../../helpers/utils";

configure({ adapter: new Adapter() });

const environmentDetails = {
  id: 4246,
  createdat: "2021-11-23T12:01:51.197618Z",
  UpdatedAt: "2021-11-23T12:01:51.197618Z",
  DeletedAt: null,
  name: "development",
  application: {
    id: 2328,
    createdat: "2021-11-23T12:00:46.670948Z",
    UpdatedAt: "2021-11-23T12:01:52.539143Z",
    DeletedAt: null,
    name: "movie",
    project: {
      id: 1294,
      createdat: "2021-11-23T07:51:04.075227Z",
      UpdatedAt: "2021-11-23T12:01:52.519019Z",
      DeletedAt: null,
      name: "test",
      description: "",
      project_code: "",
      tags: "",
      cluster_scope: 0,
      region: "",
      logging: "01Logs",
      monitoring: "Prometheus",
      base_domain: "",
      dedicated_lb: false,
      optimize_cost: false,
      active: true,
      attributes: null,
      subscription: {
        id: 1,
        createdat: "2020-04-29T01:37:25.030451Z",
        UpdatedAt: "2021-11-23T12:01:52.51349Z",
        DeletedAt: null,
        name: "Starter Package",
        apps: 2,
        disk_space: 10240,
        memory: 1024,
        cores: 1000,
        data_transfer: 102400,
        price: 10,
        weight: 20,
        attributes: "",
        active: true,
        cron_job: 10,
        backups: 5,
        resource_list: {
          pods: "50",
          secrets: "50",
          services: "50",
        },
        organization_id: 0,
        load_balancer: 0,
      },
      subscription_id: 1,
      variables: null,
      user: {
        id: 213,
        createdat: "2021-09-29T06:59:25.368199Z",
        UpdatedAt: "2021-11-23T12:01:52.516593Z",
        DeletedAt: null,
        first_name: "Ajay",
        last_name: "Prajapati",
        email: "ajayprazz@gmail.com",
        company: "berrybytes",
        password:
          "$2a$10$0TGDYy9MuoBJXjE6d5kD1uMZInIKftsYGZszurJfDmiqje3YEaKuG",
        email_verified: true,
        active: true,
        address_updated: true,
      },
      user_id: 213,
      organization_id: 0,
    },
    project_id: 1294,
    plugin: {
      id: 27,
      createdat: "2020-06-04T11:44:36.216817Z",
      UpdatedAt: "2021-11-23T12:01:52.544905Z",
      DeletedAt: null,
      name: "node",
      description:
        "Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on the Chrome V8 engine and executes JavaScript code outside a web browser.",
      source_url: "https://nodejs.org",
      image:
        "https://api.test.01cloud.dev/uploads/image/png/c35d10e8-e488-459e-a9ad-435fff28522e.png",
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
    plugin_id: 27,
    cluster: {
      id: 256,
      createdat: "2021-05-11T04:26:22.530775Z",
      UpdatedAt: "2021-11-23T12:01:52.535577Z",
      DeletedAt: null,
      name: "ovh",
      context: "",
      configPath:
        "/data/config/berrybytes/d30336d9-330f-46f4-b64d-da5c377ff3a4",
      token: "",
      region: "default",
      provider: "ovh",
      project_name: "",
      zone: "obh-default",
      dns: {
        id: 94,
        createdat: "2021-05-11T05:27:04.850238Z",
        UpdatedAt: "2021-11-23T12:01:52.52836Z",
        DeletedAt: null,
        name: "mumbai-dns",
        provider: "gcp",
        project_id: "zerone-devops-labs",
        credentials: "./uploads/json/9e679aaf-9734-441a-a100-e30c8c9ce5f9.json",
        access_key: "",
        secret_key: "",
        region: "us-central1",
        zone_id: "test-01cloud-dev",
        tls: "zerone-tls-cert",
        base_domain: "test.01cloud.dev.",
        active: true,
        organization_id: 0,
      },
      dns_id: 94,
      labels: "",
      nodes: 0,
      pv_capacity: 100,
      weight: 10,
      attributes: "",
      ArgoServerUrl: "zerone-argo.test.01cloud.dev:443",
      PrometheusServerUrl: "https://zerone-monitoring.test.01cloud.dev",
      cloud_storage: {
        provider: "gcp",
        project_id: "zerone-devops-labs",
        credentials: "./uploads/json/305ebff1-f0d0-44b2-9c34-f9cba9dd8218.json",
      },
      image_registry: {
        id: 145,
        createdat: "2021-05-13T11:49:15.008601Z",
        UpdatedAt: "2021-11-23T12:01:52.531645Z",
        DeletedAt: null,
        name: "gcr",
        service: "gcr.io",
        provider: "gcp",
        project_name: "zerone-devops-labs",
        user_name: "_json_key",
        password:
          '{\r\n  "type": "service_account",\r\n  "project_id": "zerone-devops-labs",\r\n  "private_key_id": "de1b818c7ad139a6754b448559c52ef1b6f1fbe1",\r\n  "private_key": "-----BEGIN PRIVATE KEY-----\\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQCxH1aqmoIJyYhW\\nQLDGKKKzuFUispZSNpE0989uibSLsOnm0tNP7zLisn26IB4jZpuu7mQ4+hwey/9J\\nYylEdBqVRlC3n9eGeDm4bmetY54atILNmyrNfDW7KprmFnoexqJE4bowKd7xijCc\\nLwhdfTAeHgZgI3La3J9rXOAjJ27bs6tsa6jUzzrE9EfkElegBWw/GL358U57+WVq\\nQLArFOt7nGrorvGfBsTfgxxKYkJQYpTy/10qN2IW6lcog5a0zY4YY+0oRx+xwgYy\\n8zxzBoSx3LOtvt1FCozaJHb8noD2d3LmU195MNFtYLaCDJ0sY6imdVCZKg4UB0Kj\\nk23G64G7AgMBAAECggEAAaa8JR0Jp1O0rLEvtLk+QxSt3oPxuNR/aBIDYhFwmHjO\\nxXMjuzQMsmZdm7We8k+Llgbs8kcKqhLWz3VYNiYq9UdRi1S3Kq7GQvzshIZQPAmA\\nyq/upznIOnV8OjbtbooFi0TbeoV5aaETMPGTT2PSZgV7o7vQ3099QP/9qvY8J1oy\\neE0G0KaljpQ1JuXPgERznIEKcRygzNq2c2IiaHfIOqJBuwhNFt+v/dg2MUmTZHZf\\n9rh9rhrEwDzLbEzqC32WlvUcLg/89kjUVMd/aZ6wubtUw++i2hp7OhU8AQCVlRFB\\ng33YdJtP6B2nj5WoA88+EK8eh/qnlY+d7sMg2CPLwQKBgQDvz/6b/N9it0e04MkV\\ngQTR5ug0tZ2GJkmzwRlIb/h7wuq6nmDJvcyXHOvQY8GZDNbk0pmyYhkM33m7+ySH\\n4i2QVZIbZ+vPhEUCH+nMwvrDRp7cONtq+ZxG4pVSWESO9prnTM4fKXOaJBS+PkTZ\\nZQjEGfKetW6mJGidbjLjzK7BWwKBgQC9FAw3S81mafMTmOEu0KwEyQrZpevpO36L\\nfiwZ912BkESZizwWoMwKwuzBAfVuK8LQxHLoH3+ZFvMNhTeHUiZzr6wNmBBN9/IS\\n5x13mWCqMqei+LNaGkUTCItV+6w9kA9rBk5i5dVNUC8x/Ar4YC1Gn0mfabrAQGZL\\nYwVdc+TPIQKBgCHReRxSSsZHBmuxj2ni6eUX5QMZ4X77g0VAI+qdL7N0R1nN3+RT\\nSbi9sVuP1ctZjixyro4DW3j/QtGJlxs6gCZsitAmlZCMHJcyHOxtSqOjH9/6fKbX\\nUHyGk3wrSm/Gww1/PUoTtGO2Vt6FNXxazSOqbRaIi3QOilo5IiARy0slAoGAbB+b\\nwL9LTSaHR4ykMOZJiE8DMmVMm8pW2iQjyhGH2kCKyhcyHGqFZB4Fz3V0STUjKck9\\nQHpKuFvET9X/ZBXZQUyTIg70O/Hu71pUooEGIy3maS65OWxOVc0MCPZrj6Ti/DvV\\n9X4i1RxmcLoF9/Tfz0PlkRCgJ7JsDO4qMj/E96ECgYAqiPBDV0zPpqdfu+pRiTBu\\nl5dFrEuaU97okV8gYeHXeyNZ0pJAJ32lGuRLFoipFgJ4wzU2Rujw/rCz47WELS42\\n2lTu7kzS/33oWUJcMZoCkI8CyM+zbEj+kpbOqgBlgRWYtQ2HgHZoc5d2gWm6q9ph\\nExjUJ4D5xAA3pSRLQewm4g==\\n-----END PRIVATE KEY-----\\n",\r\n  "client_email": "gcr-01cloud@zerone-devops-labs.iam.gserviceaccount.com",\r\n  "client_id": "108651212909836929672",\r\n  "auth_uri": "https://accounts.google.com/o/oauth2/auth",\r\n  "token_uri": "https://oauth2.googleapis.com/token",\r\n  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",\r\n  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/gcr-01cloud%40zerone-devops-labs.iam.gserviceaccount.com"\r\n}\r\n',
        credentials: {
          gcp: {
            google_app_cred:
              "./uploads/json/b952ce74-3a97-48d1-bf09-2f188e491024.json",
          },
        },
        active: true,
        organization_id: 0,
      },
      image_registry_id: 145,
      active: true,
      organization_id: 0,
      total_memory: 30720,
      provision_percentage: 0.7,
      cluster_request: null,
      cluster_request_id: 0,
    },
    cluster_id: 256,
    chart: null,
    owner: null,
    owner_id: 213,
    git_repository_info: null,
    git_repository: "271427714",
    git_repo_url: "git://github.com/ajayprazz/movie-review-api.git",
    git_token: "",
    git_service: "github",
    image_url: "",
    image_namespace: "",
    image_repo: "",
    image_service: "",
    service_type: 1,
    variables: "",
    active: true,
    attributes: "",
  },
  application_id: 2328,
  resource: {
    id: 1,
    createdat: "2020-04-29T01:42:08.75165Z",
    UpdatedAt: "2021-11-23T12:01:52.54199Z",
    DeletedAt: null,
    name: "128MB",
    cores: 100,
    memory: 128,
    active: true,
    weight: 20,
    attributes: "",
    organization_id: 0,
  },
  resource_id: 1,
  plugin_version: {
    id: 445,
    createdat: "2021-06-30T11:47:09.118942Z",
    UpdatedAt: "2021-11-23T12:01:52.553155Z",
    DeletedAt: null,
    plugin: {
      id: 27,
      createdat: "2020-06-04T11:44:36.216817Z",
      UpdatedAt: "2021-11-23T12:01:52.544905Z",
      DeletedAt: null,
      name: "node",
      description:
        "Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on the Chrome V8 engine and executes JavaScript code outside a web browser.",
      source_url: "https://nodejs.org",
      image:
        "https://api.test.01cloud.dev/uploads/image/png/c35d10e8-e488-459e-a9ad-435fff28522e.png",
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
    plugin_id: 27,
    version: "1.6.28",
    url: "/data/plugin/node/1.6.28",
    change_logs: "- update",
    attributes: "",
    released: "2021-06-30T11:47:08.97862Z",
    active: true,
    versions: null,
  },
  plugin_version_id: 445,
  replicas: 1,
  git_url: "https://github.com/ajayprazz/movie-review-api.git",
  git_repository_info: null,
  git_branch: "master",
  image_tag: "",
  image_url: "",
  service_type: 1,
  variables: {
    service: {
      TargetPort: "3000",
    },
    clients_fqdn: "",
  },
  version: {
    tag: "10-prod",
    info: [
      {
        icon: "https://usefulangle.com/img/thumb/nodejs.png",
        name: "node",
        version: "v10.21.0",
      },
    ],
    name: "10.21.0",
    repo: "zeronecloud/node",
    released: "April 24, 2018",
  },
  other_version: [],
  user_variables: [],
  active: false,
  apply_immediately: false,
  attributes: null,
  repository_image: null,
  ci_request: null,
  auto_scaler: {
    enabled: false,	
    horizontal_pod_autoscaler: {
      metrics: [
        {
          name: "memory",
          average_utilization: 50,
        },
        {
          name: "cpu",
          average_utilization: 50,
        },
      ],
      max_replicas: 1,
      min_replicas: 1,
      scale_up_rule: null,
      scale_down_rule: null,
    }
  },
  Storage: [],
  CronJob: [],
  InitContainers: [],
  load_balancer: null,
  deployment_strategy: {
    rollingUpdate: {
      maxSurge: 1,
    },
  },
  load_balancer_id: 0,
  parent: null,
  parent_id: 0,
  action: "",
  scripts: {
    run: "",
    build: "",
  },
};

const fetchCDList = jest.fn();
const clearCDlist = jest.fn();

const setup = props => {
  const initialProps = {
    cdList: null,
    fetchingCdList: false,
    environmentDetails,
    ...props,
  };

  return shallow(<CdTab {...initialProps} />);
};

describe("CdTab Test", () => {
  let component;
  beforeEach(() => {
    component = setup({});
  });

  it("render cd-container", () => {
    const cdContainer = findByTestAttr(component, "cd-container");
    expect(cdContainer).toHaveLength(1);
  });

  it("when fetcingCdList is true, it should render BackdropLoader", () => {
    let backdropLoader = component.find(BackdropLoader);
    expect(backdropLoader).toHaveLength(0);

    component.setProps({ fetchingCdList: true });

    backdropLoader = component.find(BackdropLoader);
    expect(backdropLoader).toHaveLength(1);
  });

  it("when cdList's deployments is empty, it should render NoContentImage", () => {
    let noContentImage = component.find(NoContentImage);
    expect(noContentImage).toHaveLength(1);

    component.setProps({ cdList: { deployments: [] } });

    noContentImage = component.find(NoContentImage);
    expect(noContentImage).toHaveLength(1);
  });

  describe("when cdList's deployments is not empty", () => {
    beforeEach(() => {
      component.setProps({ cdList: { deployments: [{}] } });
    });

    it("it should not render NoContentImage", () => {
      const noContentImage = component.find(NoContentImage);
      expect(noContentImage).toHaveLength(0);
    });
  });

  describe("useEffect test", () => {
    beforeEach(() => {
      const initialProps = {
        fetchCDList,
        clearCDlist,
        environmentDetails,
      };

      component = mount(<CdTab {...initialProps} />);
    });

    it("when environmentDetails is available, fetchCDList should be called", () => {
      expect(fetchCDList).toHaveBeenCalled();
    });

    it("on component unmount, ckearCDList should be called", () => {
      component.unmount();
      expect(clearCDlist).toHaveBeenCalled();
    });
  });
});
