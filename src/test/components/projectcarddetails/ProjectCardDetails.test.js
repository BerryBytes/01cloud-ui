import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import paths from "../../../constants/paths";
import { findByTestAttr } from "../../../helpers/utils";
import RepoName from "../../../components/reponame/RepoName";
import { ProjectCardDetails } from "../../../components/projectcarddetails/ProjectCardDetails";

configure({ adapter: new Adapter() });

const appData = {
    createdat: "2021-09-07T11:22:21.850786Z",
    id: 2103,
    active: true,
    attributes: "",
    chart: null,
    cluster: {
        createdat: "2021-05-11T04:26:22.530775Z",
        id: 256,
        active: true,
        cloud_storage: {
            credentials: "./uploads/json/305ebff1-f0d0-44b2-9c34-f9cba9dd8218.json",
            project_id: "zerone-devops-labs",
            provider: "gcp",
        },
        cluster_request_id: 0,
        dns_id: 94,
        image_registry_id: 145,
        labels: "",
        name: "ovh",
        nodes: 0,
        organization_id: 0,
        project_name: "",
        provider: "ovh",
        provision_percentage: 0.7,
        pv_capacity: 100,
        region: "default",
        total_memory: 30720,
        weight: 10,
        zone: "obh-default",
    },
    cluster_id: 256,
    env: [
        {
            createdat: "2021-09-07T11:22:43.924627Z",
            CronJob: [],
            DeletedAt: null,
            id: 3996,
            InitContainers: null,
            Storage: null,
            UpdatedAt: "2021-09-07T11:22:43.924627Z",
            action: "",
            active: true,
            application: null,
            application_id: 2103,
            apply_immediately: false,
            attributes: null,
            ci_request: null,
            deployment_strategy: { rollingUpdate: { maxSurge: 1 } },
            git_branch: "",
            git_repository_info: null,
            git_url: "",
            auto_scaler: {
                enabled: false,
                horizontal_pod_autoscaler: {
                    max_replicas: 1,
                    metrics: [
                        { average_utilization: 50, name: "memory" },
                        { average_utilization: 50, name: "cpu" },
                    ],
                    min_replicas: 1,
                    scale_down_rule: null,
                    scale_up_rule: null,
                },
            },
            image_tag: "latest",
            image_url: "docker.io/hemhub/node-chat",
            load_balancer: null,
            load_balancer_id: 0,
            name: "development",
            other_version: null,
            parent: null,
            parent_id: 0,
            plugin_version: null,
            plugin_version_id: 449,
            replicas: 1,
            repository_image: null,
            resource: null,
            resource_id: 2,
            scripts: { build: "", run: "" },
            service_type: 2,
            status: "Running",
            user_variables: [],
            variables: { clients_fqdn: "", service: { TargetPort: "3000" } },
            version: null,
        },
    ],
    git_repo_url: null,
    git_repository: "",
    git_service: "",
    image_namespace: "hemhub",
    image_repo: "node-chat",
    image_service: "dockerhub",
    image_url: "docker.io/hemhub/node-chat",
    name: "node-chat",
    owner: {
        createdat: "2020-05-22T06:17:41.391137Z",
        id: 90,
        active: true,
        address_updated: true,
        company: "Berrybytes",
        designation: "Jr Software Developer",
        email: "sanjeev.roka@nepallink.net",
        email_verified: true,
        first_name: "Sanjeev",
        image:
            "https://storage.googleapis.com/zerone-uploads/images/b2de7cf8-6dee-41da-b976-f9ac969e9075.jpg",
        is_admin: true,
        last_name: "Roka",
    },
    owner_id: 90,
    plugin: {
        createdat: "2021-05-19T11:40:46.860074Z",
        id: 94,
        active: true,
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
    project_id: 458,
    service_type: 2,
    variables: "",
};

const navigateToCreateEnv = jest.fn()
const history = {
    push: jest.fn()
}

const setup = (props = {}) => {
    const initialProps = {
      classes: {},
      appData,
      navigateToCreateEnv,
      history,
      ...props,
    };

    return shallow(<ProjectCardDetails {...initialProps} t={() => ""} />);
};

describe("OAuth Component", () => {
    let component;
    beforeEach(() => {
        component = setup({});
    });

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "appCardContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render appdetails-link", () => {
        const wrapper = findByTestAttr(component, "appdetails-link");
        expect(wrapper.length).toBe(1);
    });

    it("should render appPluginImg", () => {
        const wrapper = findByTestAttr(component, "appPluginImg");
        expect(wrapper.length).toBe(1);
    });

    it("should render appdetails-link with correct prop to", () => {
        const wrapper = findByTestAttr(component, "appdetails-link");
        expect(JSON.stringify(wrapper.props().to)).toBe(JSON.stringify({
            pathname: paths.APPDETAILS.replace(":appId", appData.id),
            state: { appData }
        }));
    });

    it("should render appName", () => {
        const wrapper = findByTestAttr(component, "appName");
        expect(wrapper.length).toBe(1);
    });

    it("should render appName with correct text", () => {
        const wrapper = findByTestAttr(component, "appName");
        expect(wrapper.text()).toBe(appData.name);
    });

    it("should render appCreateByName if appData has owner object", () => {
        const wrapper = findByTestAttr(component, "appCreateByName");
        expect(wrapper.length).toBe(0);
    });

    it("shouldn't render appCreateByName if appData has owner null", () => {
        component = setup({
            appData: {
                ...appData,
                owner: null
            }
        })
        const wrapper = findByTestAttr(component, "appCreateByName");
        expect(wrapper.length).toBe(0);
    });

    it("should render clustername label", () => {
        const wrapper = findByTestAttr(component, "clustername-label");
        expect(wrapper.length).toBe(1);
    });

    it("should render createdat date label", () => {
        const wrapper = findByTestAttr(component, "createdat-date");
        expect(wrapper.length).toBe(1);
    });

    it("should render Reponame component ", () => {
        const wrapper = component.find(RepoName)
        expect(wrapper.length).toBe(1);
    });

    it("should render Reponame component with source 2", () => {
        const wrapper = component.find(RepoName)
        expect(wrapper.props().source).toBe(2);
    });

    it("should render appEnvContainer", () => {
        const wrapper = findByTestAttr(component, "appEnvContainer")
        expect(wrapper.length).toBe(1);
    });

    it("should render appEnvHeader", () => {
        const wrapper = findByTestAttr(component, "appEnvHeader")
        expect(wrapper.length).toBe(1);
    });

    it("should render appEnvHeader", () => {
        const wrapper = findByTestAttr(component, "appEnvHeader")
        expect(wrapper.length).toBe(1);
    });

    it("should render envs-card as env length", () => {
        const wrapper = findByTestAttr(component, "envs-card")
        expect(wrapper.length).toBe(appData.env.length);
    });

    describe("if user authorised to update", () => {
        beforeEach(() => {
          component = setup({ projectRole: { name: "Admin" } });
        });
    
        it("should render addenv button if appdata>cluster>active is true", () => {
          const wrapper = findByTestAttr(component, "addenv-button");
          expect(wrapper.length).toBe(1);
        });
    
        it("addenv button click if appdata>cluster>active is true", () => {
          const wrapper = findByTestAttr(component, "addenv-button");
          wrapper.props().onClick(1);
          expect(history.push).toHaveBeenCalled();
        });
    
        it("shouldn't render addenv button if appdata>cluster>active is false", () => {
          component.setProps({
            appData: {
              ...appData,
              cluster: {
                ...appData.cluster,
                active: false,
              },
            },
          });
          const wrapper = findByTestAttr(component, "addenv-button");
          expect(wrapper.length).toBe(0);
        });
    });
    
    it("shouldn't render addenv button if user not authorised to update", () => {
        component.setProps({ projectRole: { name: "Read" } });
    
        const wrapper = findByTestAttr(component, "addenv-button");
        expect(wrapper).toHaveLength(0);
    });
});
