import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { LoadbalancerStatusIndicator } from "../../../../../components/statusindicator/statusindicator";
import {
  findByTestAttr,
  getDateInStandardFormat,
} from "../../../../../helpers/utils";
import { LoadbalancerInfo } from "../../../../../pages/project/projectinfo/loadbalancertab/LoadbalancerInfo";

configure({ adapter: new Adapter() });

const setUp = (props = {}, state = {}) => {
  const _props = {
    lbId: 5,
    ...props,
  };
  const component = shallow(
    <LoadbalancerInfo classes={{}} t={() => ""} {..._props} />
  );
  component.setState({
    ...state,
  });
  return component;
};

let loadbalancerInfo = {
  id: 191,
  createdat: "2021-05-06T06:05:37.699754Z",
  UpdatedAt: "2021-05-06T06:05:37.699754Z",
  DeletedAt: null,
  name: "Test",
  custom_domain: "",
  cluster: {
    id: 1,
    createdat: "2020-04-29T01:40:07.473567Z",
    UpdatedAt: "2021-05-06T05:15:35.473605Z",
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
      UpdatedAt: "2021-05-05T06:45:48.120878Z",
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
    image_registry_id: 1,
    active: true,
    organization_id: 0,
    total_memory: 30720,
    provision_percentage: 0.7,
    cluster_request_id: 0,
  },
  cluster_id: 1,
  attributes: null,
  project: {
    id: 458,
    createdat: "2020-07-22T09:02:45.071635Z",
    UpdatedAt: "2021-04-26T09:50:00.793321Z",
    DeletedAt: null,
    name: "Book",
    description: "Required",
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
    subscription_id: 33,
    image:
      "https://storage.googleapis.com/zerone-uploads/images/87fddd44-581e-42b0-88b2-84a1774a5f93.jpeg",
    variables: [
      { key: "PORT", type: "normal", value: "3000" },
      { key: "new", type: "normal", value: "4000" },
    ],
    user_id: 90,
    organization_id: 0,
  },
  project_id: 458,
};

let loadbalancerStatus = {
  Namespace: "zerone-lb-191",
  service: {
    APIVersion: "",
    Annotations: null,
    ClusterName: "",
    CreationTimestamp: { Time: "0001-01-01T00:00:00Z" },
    DeletionGracePeriodSeconds: null,
    DeletionTimestamp: null,
    Finalizers: null,
    GenerateName: "",
    Generation: 0,
    Kind: "",
    Labels: null,
    ManagedFields: null,
    Name: "",
    Namespace: "",
    OwnerReferences: null,
    ResourceVersion: "",
    SelfLink: "",
    spec: {
      clusterIP: "",
      ExternalIPs: null,
      ExternalName: "",
      ExternalTrafficPolicy: "",
      HealthCheckNodePort: 0,
      IPFamily: null,
      LoadBalancerIP: "",
      LoadBalancerSourceRanges: null,
      ports: null,
      PublishNotReadyAddresses: false,
      Selector: null,
      SessionAffinity: "",
      SessionAffinityConfig: null,
      TopologyKeys: null,
      Type: "",
    },
    status: { loadBalancer: { ingress: null } },
    UID: "",
  },
  status: "",
};

describe("LoadbalancerTab", () => {
  const getLoadbalancer = jest.fn();
  const fetchLBStatus = jest.fn();
  const clearLBInfo = jest.fn();
  let component
  beforeEach(() => {
    component = setUp({
      getLoadbalancer,
      fetchLBStatus,
      clearLBInfo,
      loadbalancerInfo,
      loadbalancerStatus,
    });
  })

  it("should render main container", () => {
    component = setUp({
      lbId: 0,
      getLoadbalancer,
      fetchLBStatus,
      clearLBInfo,
      loadbalancerInfo,
      loadbalancerStatus,
    })
    component.setProps({
      lbId: 5
    })
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
    component.unmount()
  });

  it("should render refresh icon button", () => {
    const wrapper = findByTestAttr(component, "refresh-icon-button");
    expect(wrapper.length).toBe(1);
  });

  it("simulate refresh icon button click", () => {
    const wrapper = findByTestAttr(component, "refresh-icon-button");
    wrapper.props().onClick();
    expect(getLoadbalancer).toHaveBeenCalled();
    expect(fetchLBStatus).toHaveBeenCalled();
  });

  it("should render left card content", () => {
    const wrapper = findByTestAttr(component, "left-card-info");
    expect(wrapper.length).toBe(1);
  });

  it("should render lb name", () => {
    const wrapper = findByTestAttr(component, "lb-name");
    expect(wrapper.length).toBe(1);
    expect(wrapper.props().rowValue).toBe(loadbalancerInfo.name);
  });

  it("should render lb zone", () => {
    const wrapper = findByTestAttr(component, "lb-zone");
    expect(wrapper.length).toBe(1);
    expect(wrapper.props().rowValue).toBe(loadbalancerInfo.cluster.zone);
  });

  it("should render lb status", () => {
    const wrapper = findByTestAttr(component, "lb-status");
    expect(wrapper.length).toBe(1);
  });

  it("should render LoadbalancerStatusIndicator component as value for lb status", () => {
    const wrapper = findByTestAttr(component, "lb-status");
    const lbStatus = mount(wrapper.props().rowValue).find(
      LoadbalancerStatusIndicator
    );
    expect(lbStatus.length).toBe(1);
    expect(lbStatus.props().status).toBe(loadbalancerStatus.status);
  });

  it("should render lb created", () => {
    const wrapper = findByTestAttr(component, "lb-created");
    expect(wrapper.props().rowValue).toBe(
      getDateInStandardFormat(loadbalancerInfo.createdat)
    );
  });

  it("shouldn't redner service info if loadbalancerStatus has no Service and Status", () => {
    const wrapper = findByTestAttr(component, "service-info");
    expect(wrapper.length).toBe(0);
  });

  describe("Valid Service and lb status", () => {

    beforeEach(() => {
      loadbalancerStatus = {
        Namespace: "zerone-lb-191",
        service: {
          APIVersion: "",
          Annotations: {
            "app.01cloud.io/dns-zone": "CLIENT_DNS_ZONE",
            "app.01cloud.io/project_name": "CLIENT_PROJECT_NAME",
            "app.01cloud.io/zone": "CLIENT_ZONE",
            ingress_class: "zerone-lb-191",
            "service.beta.kubernetes.io/aws-load-balancer-backend-protocol":
              "tcp",
          },
          ClusterName: "",
          CreationTimestamp: { Time: "2021-05-06T06:07:36Z" },
          DeletionGracePeriodSeconds: null,
          DeletionTimestamp: null,
          Finalizers: ["service.kubernetes.io/load-balancer-cleanup"],
          GenerateName: "",
          Generation: 0,
          Kind: "",
          Labels: {
            "app.01cloud.io/provider": "CLIENT_PROVIDER",
            ingress_class: "zerone-lb-191",
          },
          ManagedFields: null,
          Name: "envoy",
          Namespace: "zerone-lb-191",
          OwnerReferences: null,
          ResourceVersion: "192239436",
          SelfLink: "/api/v1/namespaces/zerone-lb-191/services/envoy",
          spec: {
            clusterIP: "10.93.9.61",
            ExternalIPs: null,
            ExternalName: "",
            ExternalTrafficPolicy: "Local",
            HealthCheckNodePort: 31145,
            IPFamily: null,
            LoadBalancerIP: "",
            LoadBalancerSourceRanges: null,
            ports: [
              {
                AppProtocol: null,
                Name: "http",
                NodePort: 31635,
                Port: 80,
                Protocol: "TCP",
                TargetPort: { IntVal: 80, StrVal: "", Type: 0 },
              },
              {
                AppProtocol: null,
                Name: "https",
                NodePort: 32437,
                Port: 443,
                Protocol: "TCP",
                TargetPort: { IntVal: 443, StrVal: "", Type: 0 },
              },
            ],
            PublishNotReadyAddresses: false,
            Selector: { app: "envoy" },
            SessionAffinity: "None",
            SessionAffinityConfig: null,
            TopologyKeys: null,
            Type: "LoadBalancer",
          },
          status: {
            loadBalancer: { ingress: [{ Hostname: "", ip: "35.200.172.27" }] },
          },
          UID: "2c6ff90a-5aa0-4ed8-90e1-f96a2dc65317",
        },
        status: "Running",
      };
      component = setUp({
        loadbalancerInfo,
        loadbalancerStatus,
        getLoadbalancer,
        fetchLBStatus,
        clearLBInfo,
      });
    });

    it("should render lb port", () => {
      const wrapper = findByTestAttr(component, "lb-port");
      expect(wrapper.length).toBe(loadbalancerStatus.service.spec.ports.length);
    });

    it("should render lb cluster ip", () => {
      const wrapper = findByTestAttr(component, "lb-cluster-ip");
      expect(wrapper.props().rowValue).toBe(
        loadbalancerStatus.service.spec.clusterIP
      );
    });

    it("should render lb ingress ip", () => {
      const wrapper = findByTestAttr(component, "lb-ingress-ip");
      expect(wrapper.props().rowValue).toBe(
        loadbalancerStatus.service.status.loadBalancer.ingress[0].ip
      );
    });
  });
});
