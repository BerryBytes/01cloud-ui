import React from "react";
import { ResourcePaper } from "../../../components/resourceenvironment/ResourcePaper";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import HPA from "../../../components/hpa/HPA";
import Loadbalancer from "../../../components/loadbalancer/Loadbalancer";

configure({ adapter: new Adapter() });

const handleResourceUpdate = jest.fn();
const handleButton = jest.fn();

const setup = (props, state) => {
  const testProps = {
    classes: {},
    handleResourceUpdate,
    updating: false,
    handleButton,
    ...props,
  };
  let component = shallow(<ResourcePaper t={() => ""} {...testProps} />);
  let testState = {
    branchError: false,
    branchErrorText: null,
    isEnvironmentFieldError: false,
    isSubmitButtonDisabled: false,
    EnvironmentFieldErrorMessage: "",
    availableRam: 10,
    availableCore: 8,
    selectedResource: {
      cores: 1,
      memory: 1,
    },
    max_replica_limit: 7,
    systemDetail: {
      enable_loadbalancer: false,
      load_balancer_id: null,
      replicas: 1,
      environment: "development",
      gitBranch: "test",
      resource: {
        id: 3,
        createdat: "2020-04-30T05:11:42.082868Z",
        UpdatedAt: "2021-04-28T09:52:01.643806Z",
        DeletedAt: null,
        name: "512MB",
        cores: 500,
        memory: 512,
        active: true,
        weight: 13,
        attributes: "",
        organization_id: 0,
      },
      support_pv: false,
      storage: { path: "/data", storageClass: "default", size: 1 },
      auto_scaler:{
        enabled: false,
        horizontal_pod_autoscaler: {
          metrics: [
            { name: "memory", average_utilization: 50 },
            { name: "cpu", average_utilization: 50 },
          ],
          max_replicas: 1,
          min_replicas: 1,
          scale_up_rule: null,
          scale_down_rule: null,
        },
      }
    },
    storageSizeList: [],
    storageTypeList: [],
    error: false,
    lbError: false,
    ...state,
  };
  component.setState(testState);
  return component;
};

const appDetails = {
  id: 510,
  createdat: "2020-07-22T09:03:22.946636Z",
  UpdatedAt: "2021-04-16T08:47:19.01655Z",
  DeletedAt: null,
  name: "my press",
  project: {
    id: 458,
    createdat: "2020-07-22T09:02:45.071635Z",
    UpdatedAt: "2021-04-26T09:50:00.793321Z",
    DeletedAt: null,
    name: "Book",
    description: "DEscripton",
    project_code: "",
    tags: null,
    cluster_scope: 0,
    region: "",
    logging: null,
    monitoring: null,
    base_domain: "",
    dedicated_lb: true,
    optimize_cost: false,
    active: true,
    attributes: null,
    subscription: {
      id: 33,
      createdat: "2020-08-22T07:22:52.45931Z",
      UpdatedAt: "2021-05-10T09:35:52.044859Z",
      DeletedAt: null,
      name: "Advanced Plan",
      apps: 20,
      disk_space: 51200,
      memory: 5120,
      cores: 5000,
      data_transfer: 51200,
      price: 20,
      weight: 10,
      attributes: "",
      active: true,
      cron_job: 10,
      backups: 15,
      resource_list: { pods: "100", secrets: "100", services: "100" },
      organization_id: 0,
      load_balancer: 5,
    },
    subscription_id: 33,
    image:
      "https://storage.googleapis.com/zerone-uploads/images/87fddd44-581e-42b0-88b2-84a1774a5f93.jpeg",
    variables: [
      { key: "PORT", type: "normal", value: "3000" },
      { key: "new", type: "normal", value: "4000" },
    ],
    user: {
      id: 90,
      createdat: "2020-05-22T06:17:41.391137Z",
      UpdatedAt: "2021-05-11T06:39:01.680262Z",
      DeletedAt: null,
      first_name: "Sanjeev",
      last_name: "Roka",
      email: "sanjeev.roka@nepallink.net",
      image:
        "https://storage.googleapis.com/zerone-uploads/images/b2de7cf8-6dee-41da-b976-f9ac969e9075.jpg",
      company: "Berrybytes",
      designation: "Jr Software Developer",
      password: "$2a$10$jmJbL1nBc2oEzaw6rHus.euxTXJszen1cKGbiXcN1CaeDIduEftaG",
      email_verified: true,
      active: true,
      is_admin: true,
    },
    user_id: 90,
    organization_id: 0,
  },
  project_id: 458,
  plugin: {
    id: 27,
    createdat: "2020-06-04T11:44:36.216817Z",
    UpdatedAt: "2021-05-10T10:25:04.544579Z",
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
    id: 1,
    createdat: "2020-04-29T01:40:07.473567Z",
    UpdatedAt: "2021-05-06T07:13:11.576931Z",
    DeletedAt: null,
    name: "Mumbai",
    context: "gke-01cloud-dev-context",
    configPath: "/data/config/berrybytes/gke.config",
    token: "-",
    region: "Asia Pacific South",
    provider: "GCP",
    project_name: "",
    zone: "Mumbai",
    dns: {
      id: 1,
      createdat: "0001-01-01T00:00:00Z",
      UpdatedAt: "2021-05-06T07:13:11.57194Z",
      DeletedAt: null,
      name: "01 GCP",
      provider: "gcp",
      project_id: "zerone-devops-labs",
      credentials: "/data/terraform/gcp/zerone-devops-lab.json",
      access_key: "",
      secret_key: "",
      region: "Mumbai",
      zone_id: "test-01cloud-dev",
      tls: "zerone-tls-cert",
      base_domain: "test.01cloud.dev.",
      active: true,
      organization_id: 0,
    },
    dns_id: 1,
    labels: "",
    nodes: 20,
    pv_capacity: 100,
    weight: 10,
    attributes: "",
    ArgoServerUrl: "argo-gke.test.01cloud.dev:443",
    PrometheusServerUrl:
      "http://prometheus-operated.monitoring.svc.cluster.local:9090",
    cloud_storage: null,
    image_registry: {
      id: 1,
      createdat: "2021-02-03T06:15:34.673832Z",
      UpdatedAt: "2021-05-06T07:13:11.574441Z",
      DeletedAt: null,
      name: "GCR repository",
      service: "gcr.io",
      provider: "",
      project_name: "zerone-devops-labs",
      user_name: "_json_key",
      password:
        '{\r\n  "type": "service_account",\r\n  "project_id": "zerone-devops-labs",\r\n  "private_key_id": "de1b818c7ad139a6754b448559c52ef1b6f1fbe1",\r\n  "private_key": "-----BEGIN PRIVATE KEY-----\\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQCxH1aqmoIJyYhW\\nQLDGKKKzuFUispZSNpE0989uibSLsOnm0tNP7zLisn26IB4jZpuu7mQ4+hwey/9J\\nYylEdBqVRlC3n9eGeDm4bmetY54atILNmyrNfDW7KprmFnoexqJE4bowKd7xijCc\\nLwhdfTAeHgZgI3La3J9rXOAjJ27bs6tsa6jUzzrE9EfkElegBWw/GL358U57+WVq\\nQLArFOt7nGrorvGfBsTfgxxKYkJQYpTy/10qN2IW6lcog5a0zY4YY+0oRx+xwgYy\\n8zxzBoSx3LOtvt1FCozaJHb8noD2d3LmU195MNFtYLaCDJ0sY6imdVCZKg4UB0Kj\\nk23G64G7AgMBAAECggEAAaa8JR0Jp1O0rLEvtLk+QxSt3oPxuNR/aBIDYhFwmHjO\\nxXMjuzQMsmZdm7We8k+Llgbs8kcKqhLWz3VYNiYq9UdRi1S3Kq7GQvzshIZQPAmA\\nyq/upznIOnV8OjbtbooFi0TbeoV5aaETMPGTT2PSZgV7o7vQ3099QP/9qvY8J1oy\\neE0G0KaljpQ1JuXPgERznIEKcRygzNq2c2IiaHfIOqJBuwhNFt+v/dg2MUmTZHZf\\n9rh9rhrEwDzLbEzqC32WlvUcLg/89kjUVMd/aZ6wubtUw++i2hp7OhU8AQCVlRFB\\ng33YdJtP6B2nj5WoA88+EK8eh/qnlY+d7sMg2CPLwQKBgQDvz/6b/N9it0e04MkV\\ngQTR5ug0tZ2GJkmzwRlIb/h7wuq6nmDJvcyXHOvQY8GZDNbk0pmyYhkM33m7+ySH\\n4i2QVZIbZ+vPhEUCH+nMwvrDRp7cONtq+ZxG4pVSWESO9prnTM4fKXOaJBS+PkTZ\\nZQjEGfKetW6mJGidbjLjzK7BWwKBgQC9FAw3S81mafMTmOEu0KwEyQrZpevpO36L\\nfiwZ912BkESZizwWoMwKwuzBAfVuK8LQxHLoH3+ZFvMNhTeHUiZzr6wNmBBN9/IS\\n5x13mWCqMqei+LNaGkUTCItV+6w9kA9rBk5i5dVNUC8x/Ar4YC1Gn0mfabrAQGZL\\nYwVdc+TPIQKBgCHReRxSSsZHBmuxj2ni6eUX5QMZ4X77g0VAI+qdL7N0R1nN3+RT\\nSbi9sVuP1ctZjixyro4DW3j/QtGJlxs6gCZsitAmlZCMHJcyHOxtSqOjH9/6fKbX\\nUHyGk3wrSm/Gww1/PUoTtGO2Vt6FNXxazSOqbRaIi3QOilo5IiARy0slAoGAbB+b\\nwL9LTSaHR4ykMOZJiE8DMmVMm8pW2iQjyhGH2kCKyhcyHGqFZB4Fz3V0STUjKck9\\nQHpKuFvET9X/ZBXZQUyTIg70O/Hu71pUooEGIy3maS65OWxOVc0MCPZrj6Ti/DvV\\n9X4i1RxmcLoF9/Tfz0PlkRCgJ7JsDO4qMj/E96ECgYAqiPBDV0zPpqdfu+pRiTBu\\nl5dFrEuaU97okV8gYeHXeyNZ0pJAJ32lGuRLFoipFgJ4wzU2Rujw/rCz47WELS42\\n2lTu7kzS/33oWUJcMZoCkI8CyM+zbEj+kpbOqgBlgRWYtQ2HgHZoc5d2gWm6q9ph\\nExjUJ4D5xAA3pSRLQewm4g==\\n-----END PRIVATE KEY-----\\n",\r\n  "client_email": "gcr-01cloud@zerone-devops-labs.iam.gserviceaccount.com",\r\n  "client_id": "108651212909836929672",\r\n  "auth_uri": "https://accounts.google.com/o/oauth2/auth",\r\n  "token_uri": "https://oauth2.googleapis.com/token",\r\n  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",\r\n  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/gcr-01cloud%40zerone-devops-labs.iam.gserviceaccount.com"\r\n}',
      credentials: null,
      active: false,
      organization_id: 0,
    },
    image_registry_id: 1,
    active: true,
    organization_id: 0,
    total_memory: 30720,
    provision_percentage: 0.7,
    cluster_request_id: 0,
  },
  cluster_id: 1,
  owner: null,
  owner_id: 90,
  git_repository_info: null,
  git_repository: "271209914",
  git_repo_url: null,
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
};

const gitBranches = ["1", "2", "3"];

const availableResources = { cpu: 3600, disk: 51200, memory: 3584 };

const buttonName = "Apply";
const defaultBranch = "test";
const defaultreplicas = 1;
const envRole = { id: 0, name: "Owner" };
let horizontal_pod_autoscaler = {
  metrics: [
    { name: "memory", average_utilization: 50 },
    { name: "cpu", average_utilization: 50 },
  ],
  max_replicas: 1,
  min_replicas: 1,
  scale_up_rule: null,
  scale_down_rule: null,
};
const loadSource = 1;
const pvcDetails = null;
const resources = [
  {
    id: 1,
    createdat: "2020-04-29T01:42:08.75165Z",
    UpdatedAt: "2021-05-05T10:41:40.902796Z",
    DeletedAt: null,
    name: "128MB",
    cores: 100,
    memory: 128,
    active: true,
    weight: 20,
    attributes: "",
    organization_id: 0,
  },
  {
    id: 2,
    createdat: "2020-04-29T01:42:35.86379Z",
    UpdatedAt: "2021-05-06T07:13:11.58083Z",
    DeletedAt: null,
    name: "256MB",
    cores: 200,
    memory: 256,
    active: true,
    weight: 15,
    attributes: "",
    organization_id: 0,
  },
  {
    id: 3,
    createdat: "2020-04-30T05:11:42.082868Z",
    UpdatedAt: "2021-04-28T09:52:01.643806Z",
    DeletedAt: null,
    name: "512MB",
    cores: 500,
    memory: 512,
    active: true,
    weight: 13,
    attributes: "",
    organization_id: 0,
  },
  {
    id: 4,
    createdat: "2020-04-30T08:14:25.775479Z",
    UpdatedAt: "2021-04-22T08:25:09.809406Z",
    DeletedAt: null,
    name: "1 GB",
    cores: 1000,
    memory: 1024,
    active: true,
    weight: 10,
    attributes: "",
    organization_id: 0,
  },
];

const service_type = 1;

describe("Resource Paper component", () => {
  let component
  beforeEach(() => {
    component = setup({
      appDetails,
      availableResources,
      defaultBranch,
      defaultreplicas,
      envRole,
      horizontal_pod_autoscaler,
      loadSource,
      pvcDetails,
      resources,
      buttonName,
      service_type,
      gitBranches,
      handleResourceUpdate,
      load_balancer_id: 2,
    });

  })

  it("should render the main component without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the alert component ", () => {
    const wrapper = findByTestAttr(component, "alert-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render resource skeleton if resources is null", () => {
    component.setProps({
      resources: null,
      pvcDetails: {
        path: "",
        size: 1024,
        storageClass: "class"
      },
      availableResources: {
        test: "val"
      }
    });
    const wrapper = findByTestAttr(component, "resource-skeleton");
    expect(wrapper.length).toBeGreaterThanOrEqual(1);
  });

  it("shouldn't render resource skeleton if resources isn't null", () => {
    component.setProps({
      resources,
    });
    const wrapper = findByTestAttr(component, "resource-skeleton");
    expect(wrapper.length).toBe(0);
  });

  it("should render no resource containr if length of resources is 0", () => {
    component.setProps({
      resources: [],
    });
    const wrapper = findByTestAttr(component, "no-resource");
    expect(wrapper.length).toBe(1);
  });

  it("should render resource cards if resources isn't null", () => {
    component.setProps({
      resources,
    });
    const wrapper = findByTestAttr(component, "resource-cards");
    expect(wrapper.length).toBe(resources.length);
  });

  it("should call handleResourceUpdate on resource card base buton click", () => {
    component.setProps({
      resources,
    });
    const wrapper = findByTestAttr(component, "resource-button").first();
    wrapper.props().onClick();
    expect(handleResourceUpdate).toHaveBeenCalled();
  });

  describe("Load Source 1", () => {
    beforeEach(() => {
      component.setProps({
        ...component.props(),
        loadSource: 1,
      });
    });

    it("should render environment-field", () => {
      const wrapper = findByTestAttr(component, "environment-field");
      expect(wrapper.length).toBe(1);
    });

    it("environment-field onBlur Event", () => {
      component.setState({
        ...component.state(),
        systemDetail: {
          environment: []
        }
      })
      const wrapper = findByTestAttr(component, "environment-field");
      wrapper.props().onBlur()
      expect(component.state().isEnvironmentFieldError).toBe(true);
    });

    it("environment-field onChange event", () => {
      component.setState({
        ...component.state(),
        systemDetail: {
          environment: []
        }
      })
      const wrapper = findByTestAttr(component, "environment-field");
      wrapper.props().onChange({
        target: {
          value: "test"
        }
      })
      expect(component.state().systemDetail?.environment).toBe("test");
    });

    it("should render environment-field with correct value", () => {
      const wrapper = findByTestAttr(component, "environment-field");
      expect(wrapper.props().value).toBe(
        component.state()?.systemDetail?.environment
      );
    });

    it("should call handleEnvironmentChange environment-field change vent", () => {
      const handleEnvironmentChange = jest.fn();
      component.instance().handleEnvironmentChange = handleEnvironmentChange;
      const wrapper = findByTestAttr(component, "environment-field");
      wrapper.props().onChange({ target: { value: "test" } });
      expect(handleEnvironmentChange).toHaveBeenCalled();
    });

    it("should call handleResourceUpdate environment-field change vent", () => {
      const wrapper = findByTestAttr(component, "environment-field");
      wrapper.props().onChange({ target: { value: "test" } });
      expect(handleResourceUpdate).toHaveBeenCalled();
    });

    it("branch-field change event", () => {
      const wrapper = findByTestAttr(component, "branch-field");
      wrapper.props().onChange({ target: { value: "test" } }, "test")
    });

    it("should render branch-field with service type > 0", () => {
      const wrapper = findByTestAttr(component, "branch-field");
      expect(wrapper.length).toBe(1);
      expect(wrapper.props().value).toBe(
        component.state()?.systemDetail?.gitBranch
      );
    });

    it("should render branch-field with service type > 0 with correct value", () => {
      const wrapper = findByTestAttr(component, "branch-field");
      expect(wrapper.props().value).toBe(
        component.state()?.systemDetail?.gitBranch
      );
    });

    it("should call handleBranchSelect onChange of branch-field", () => {
      const handleBranchSelect = jest.fn();
      component.instance().handleBranchSelect = handleBranchSelect;
      const wrapper = findByTestAttr(component, "branch-field");
      wrapper.props().onChange();
      expect(handleBranchSelect).toHaveBeenCalled();
    });

    it("should call handleResourceUpdate onChange of branch-field", () => {
      const wrapper = findByTestAttr(component, "branch-field");
      wrapper.props().onChange();
      expect(handleResourceUpdate).toHaveBeenCalled();
    });

    it("should render storage switch without className noCursor for any role", () => {
      const wrapper = findByTestAttr(component, "storage-switch");
      expect(wrapper.props().className).toEqual(
        expect.not.stringMatching("noCursor")
      );
    });

    it("should render lb switch without className noCursor for any role", () => {
      const wrapper = findByTestAttr(component, "lb-switch");
      expect(wrapper.props().className).toEqual(
        expect.not.stringMatching("noCursor")
      );
    });

    it("should render storage switch button without className avoid-clicks for any role", () => {
      const wrapper = findByTestAttr(component, "storage-switch");
      expect(wrapper.props().className).toEqual(
        expect.not.stringMatching("avoid-clicks")
      );
    });

    it("should render lb switch button without className avoid-clicks for any role", () => {
      const wrapper = findByTestAttr(component, "lb-switch");
      expect(wrapper.props().className).toEqual(
        expect.not.stringMatching("avoid-clicks")
      );
    });

    it("should submit button anytime", () => {
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.length).toBe(1);
    });

    it("should render back button when creating", () => {
      component.setProps({
        loadSource: 1
      })
      const wrapper = findByTestAttr(component, "back-button");
      expect(wrapper.length).toBe(1);
    });

    it("back button click event should call goBack", () => {
      const goBack = jest.fn()
      component.setProps({
        loadSource: 1,
        goBack
      })
      const wrapper = findByTestAttr(component, "back-button");
      wrapper.props().onClick(3)
      expect(goBack).toHaveBeenCalled();
    });

    it("should not back button besides creating", () => {
      component.setProps({
        loadSource: 2
      })
      const wrapper = findByTestAttr(component, "back-button");
      expect(wrapper.length).toBe(0);
    });
  });

  describe("Load Source 2", () => {
    beforeEach(() => {
      component.setProps({
        loadSource: 2,
      });
      component.setState({
        ...component.state(),
        systemDetail: {
          ...component.state().systemDetail,
          enable_loadbalancer: true
        }
      })
    });

    it("should render storage switch with className noCursor for Read role", () => {
      component.setProps({
        envRole: {
          name: "Read",
        },
      });
      const wrapper = findByTestAttr(component, "storage-switch");
      expect(wrapper.props().className).toEqual(
        expect.stringMatching("noCursor")
      );
    });

    it("should render storage switch without className noCursor for Owner role", () => {
      component.setProps({
        envRole: {
          name: "Owner",
        },
      });
      const wrapper = findByTestAttr(component, "storage-switch");
      expect(wrapper.props().className).toEqual(
        expect.not.stringMatching("noCursor")
      );
    });
    it("should render lb switch with className noCursor for Read role", () => {
      component.setProps({
        envRole: {
          name: "Read",
        },
      });
      const wrapper = findByTestAttr(component, "lb-switch");
      expect(wrapper.props().className).toEqual(
        expect.stringMatching("noCursor")
      );
    });

    it("should render lb switch without className noCursor for Owner role", () => {
      component.setProps({
        envRole: {
          name: "Owner",
        },
      });
      const wrapper = findByTestAttr(component, "lb-switch");
      expect(wrapper.props().className).toEqual(
        expect.not.stringMatching("noCursor")
      );
    });
    it("should render storage switch button with className avoid-clicks for Read role", () => {
      component.setProps({
        envRole: {
          name: "Read",
        },
      });
      const wrapper = findByTestAttr(component, "storage-switch-button");
      expect(wrapper.props().className).toEqual(
        expect.stringMatching("avoid-clicks")
      );
    });

    it("should render storage switch without className avoid-clicks for Owner role", () => {
      component.setProps({
        envRole: {
          name: "Owner",
        },
      });
      const wrapper = findByTestAttr(component, "storage-switch-button");
      expect(wrapper.props().className).toEqual(
        expect.not.stringMatching("avoid-clicks")
      );
    });
    it("should render lb switch button with className avoid-clicks for Read role", () => {
      component.setProps({
        envRole: {
          name: "Read",
        },
      });
      const wrapper = findByTestAttr(component, "lb-switch-button");
      expect(wrapper.props().className).toEqual(
        expect.stringMatching("avoid-clicks")
      );
    });

    it("should render lb switch without className avoid-clicks for Owner role", () => {
      component.setProps({
        envRole: {
          name: "Owner",
        },
      });
      const wrapper = findByTestAttr(component, "lb-switch-button");
      expect(wrapper.props().className).toEqual(
        expect.not.stringMatching("avoid-clicks")
      );
    });

    it("should submit button if authorized", () => {
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.length).toBe(1);
    });

    it("should submit button if not authorized", () => {
      component.setProps({
        envRole: "Read",
      });
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.length).toBe(0);
    });
  });

  it("should render storage switch", () => {
    const wrapper = findByTestAttr(component, "storage-switch");
    expect(wrapper.length).toBe(1);
  });

  it("should render storage switch with correct value", () => {
    const wrapper = findByTestAttr(component, "storage-switch-button");
    const switchButton = shallow(wrapper.props().control);
    expect(switchButton.props().checked).toBe(
      component.state().systemDetail.auto_scaler?.enabled
    );
  });

  it("storage switch switch change event", () => {
    const wrapper = findByTestAttr(component, "storage-switch-button");
    const switchButton = shallow(wrapper.props().control);
    switchButton.props().onChange({ target: { checked: false } })
    expect(component.state().systemDetail.auto_scaler.enabled).toBe(false);
  });

  it("should call handleHPASupport on switch change", () => {
    const handleHpaSupport = jest.fn();
    component.instance().handleHpaSupport = handleHpaSupport;
    const wrapper = findByTestAttr(component, "storage-switch-button");
    const switchButton = shallow(wrapper.props().control);
    switchButton.props().onChange({ target: { value: true } });
    expect(handleHpaSupport).toHaveBeenCalled();
  });

  it("should call handleReourceUpdate on switch change", () => {
    const wrapper = findByTestAttr(component, "storage-switch-button");
    const switchButton = shallow(wrapper.props().control);
    switchButton.props().onChange({ target: { value: true } });
    expect(handleResourceUpdate).toHaveBeenCalled();
  });

  it("shouldn't render lb switch with dedicatd lb disabled", () => {
    component.setProps({
      appDetails: {
        ...appDetails,
        project: {
          ...appDetails.project,
          dedicated_lb: false,
        },
      },
    });
    const wrapper = findByTestAttr(component, "lb-switch-button");
    expect(wrapper.length).toBe(0);
  });

  describe("dedicated_lb enabled", () => {
    beforeEach(() => {
      component.setProps({
        appDetails: {
          ...appDetails,
          project: {
            ...appDetails.project,
            dedicated_lb: true,
          },
        },
      });
    });

    it("should render lb switch with correct value", () => {
      const wrapper = findByTestAttr(component, "lb-switch-button");
      const switchButton = shallow(wrapper.props().control);
      expect(switchButton.props().checked).toBe(
        component.state().systemDetail?.enable_loadbalancer
      );
    });

    it("should render lb switch with correct value", () => {
      const wrapper = findByTestAttr(component, "lb-switch-button");
      const switchButton = shallow(wrapper.props().control);
      switchButton.props().onChange({
        target: {
          checked: true
        }
      })
      expect(component.state().systemDetail?.enable_loadbalancer).toBe(true);
    });

    it("should call handleLBSupport on switch change", () => {
      const handleLBSupport = jest.fn();
      component.instance().handleLBSupport = handleLBSupport;
      const wrapper = findByTestAttr(component, "lb-switch-button");
      const switchButton = shallow(wrapper.props().control);
      switchButton.props().onChange({ target: { value: true } });
      expect(handleLBSupport).toHaveBeenCalled();
    });

    it("should call handleReourceUpdate on switch change", () => {
      const wrapper = findByTestAttr(component, "lb-switch-button");
      const switchButton = shallow(wrapper.props().control);
      switchButton.props().onChange({ target: { value: true } });
      expect(handleResourceUpdate).toHaveBeenCalled();
    });
  });

  it("shouldn't render HPA component with hpa disabled", () => {
    component.setState({
      systemDetail: {
        ...component.state().systemDetail,
        auto_scaler:{
          ...component.state().systemDetail.auto_scaler,
          enabled: false,
        }
      },
    });
    const wrapper = component.find(HPA);
    expect(wrapper.length).toBe(0);
  });

  it("should render HPA component with hpa enabled", () => {
    component.setState({
      systemDetail: {
        ...component.state().systemDetail,
        auto_scaler:{
          ...component.state().systemDetail.auto_scaler,
          enabled: true,
        }
      },
    });
    const wrapper = component.find(HPA);
    expect(wrapper.length).toBe(1);
  });

  it("HPA component with setHPA call", () => {
    component.setState({
      systemDetail: {
        ...component.state().systemDetail,
        auto_scaler:{
          ...component.state().systemDetail.auto_scaler,
          enabled: true,
        }
      },
    });
    const wrapper = component.find(HPA);
    horizontal_pod_autoscaler = { test: "test" }
    wrapper.props().setHPA(horizontal_pod_autoscaler, {})
    expect(component.props().systemDetail?.auto_scaler?.enabled).toBe(component.state().enabled);
  });

  it("shouldn't render Loadbalancer component with hpa disabled", () => {
    component.setState({
      systemDetail: {
        ...component.state().systemDetail,
        enable_loadbalancer: false,
      },
    });
    const wrapper = component.find(Loadbalancer);
    expect(wrapper.length).toBe(0);
  });

  it("should render Loadbalancer component with hpa enabled", () => {
    component.setState({
      systemDetail: {
        ...component.state().systemDetail,
        enable_loadbalancer: true,
      },
    });
    const wrapper = component.find(Loadbalancer);
    expect(wrapper.length).toBe(1);
  });

  it("Loadbalancer component serLoadBalancer event", () => {
    component.setState({
      systemDetail: {
        ...component.state().systemDetail,
        enable_loadbalancer: true,
      },
    });
    const wrapper = component.find(Loadbalancer);
    const err = { err: "err" }
    wrapper.props().setLoadbalancer({}, err)
    expect(JSON.stringify(component.state().lbError)).toBe(JSON.stringify(err));
  });

  describe("Submit button", () => {
    beforeEach(() => {
      component.setProps({
        ...component.props(),
        loadSource: 1,
      });
    });

    it("should call handleButton on onClick event", () => {
      const wrapper = findByTestAttr(component, "submit-button");
      wrapper.props().onClick();
      expect(handleButton).toHaveBeenCalled();
    });

    it("should call handleSubmit on onClick event", () => {
      const handleSubmit = jest.fn();
      component.instance().handleSubmit = handleSubmit;
      const wrapper = findByTestAttr(component, "submit-button");
      wrapper.props().onClick();
      expect(handleSubmit).toHaveBeenCalled();
    });

    it("should pass disabled true if error true", () => {
      component.setState({
        ...component.state(),
        error: true,
      });
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.props().disabled).toBe(true);
    });

    it("should pass disabled true if resource id 0", () => {
      component.setState({
        systemDetail: {
          ...component.state().systemDetail,
          resource: { id: 0 },
        },
      });
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.props().disabled).toBe(true);
    });

    it("should pass disabled true if lbError", () => {
      component.setState({
        ...component.state(),
        lbError: true,
      });
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.props().disabled).toBe(true);
    });
  });
});
