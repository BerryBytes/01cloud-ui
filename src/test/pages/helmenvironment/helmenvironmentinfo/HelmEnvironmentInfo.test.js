import React from "react";
import { Tabs } from '@material-ui/core';
import { configure, shallow , mount} from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { HelmEnvironmentInfo } from "../../../../pages/helmenvironment/helmenvironmentinfo/HelmEnvironmentInfo";
import {TabPanel} from "../../../../components/tabpanel/TabPanel"
import { findByTestAttr } from "../../../../helpers/utils";
import WebsocketConnection from "../../../../containers/WebsocketConnection";
import NoContentImage from "../../../../components/nocontentimagecontainer/NoContentImage";
import AdjustIcon from '@material-ui/icons/Adjust';
import { DateHandler } from "../../../../components/dateHandler/DateHandler";
import HelmOverviewTab from "../../../../pages/helmenvironment/helmenvironmentinfo/HelmOverviewTab";
import PodsOverview from "../../../../pages/pods/PodsOverview"
import BackupTab from "../../../../pages/backup/BackupTab";
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from "@testing-library/react";
Tabs
configure({ adapter: new Adapter() });

jest.useFakeTimers();
jest.spyOn(global, 'setTimeout');

const helmEnvironmentDetails = {
    id: 58,
    createdat: "2021-09-29T08:04:51.453704Z",
    UpdatedAt: "2021-09-29T08:04:51.453704Z",
    DeletedAt: null,
    name: "test",
    application: {
        id: 2161,
        createdat: "2021-09-23T04:54:57.542651Z",
        UpdatedAt: "2021-09-29T08:04:51.539963Z",
        DeletedAt: null,
        name: "wor",
        project: {
            id: 1217,
            createdat: "2021-08-19T07:34:22.166661Z",
            UpdatedAt: "2021-09-29T08:04:51.500568Z",
            DeletedAt: null,
            name: "sanNew",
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
                id: 47,
                createdat: "2020-09-18T01:40:03.725863Z",
                UpdatedAt: "2021-09-29T08:04:51.494391Z",
                DeletedAt: null,
                name: "Test Plan",
                apps: 10,
                disk_space: 5000,
                memory: 5000,
                cores: 5000,
                data_transfer: 10000,
                price: 0,
                weight: 10,
                attributes: "",
                active: true,
                cron_job: 1,
                backups: 5,
                resource_list: {
                    gpu: "0",
                    pods: "20",
                    secrets: "20",
                    services: "10",
                    configmaps: "10",
                    loadbalancers: "1",
                    persistentvolumeclaims: "4",
                    replicationcontrollers: "40",
                },
                organization_id: 6,
                load_balancer: 0,
            },
            subscription_id: 47,
            variables: null,
            user: {
                id: 90,
                createdat: "2020-05-22T06:17:41.391137Z",
                UpdatedAt: "2021-09-29T08:04:51.496727Z",
                DeletedAt: null,
                first_name: "Sanjeev",
                last_name: "Roka",
                email: "sanjeev.roka@nepallink.net",
                image:
                    "https://storage.googleapis.com/zerone-uploads/images/b2de7cf8-6dee-41da-b976-f9ac969e9075.jpg",
                company: "Berrybytes",
                designation: "Jr Software Developer",
                password:
                    "$2a$10$jmJbL1nBc2oEzaw6rHus.euxTXJszen1cKGbiXcN1CaeDIduEftaG",
                email_verified: true,
                active: true,
                is_admin: true,
                address_updated: true,
            },
            user_id: 90,
            organization: {
                id: 6,
                createdat: "2020-09-08T06:57:29.977343Z",
                UpdatedAt: "2021-09-29T08:04:51.519455Z",
                DeletedAt: null,
                name: "Berrybytes",
                description: "My Organization",
                domain: "berrybytes.com",
                image:
                    "https://api.test.01cloud.dev/uploads/image/jpeg/43af2c8c-bc5e-4908-bb31-0bf8ac0a5583.jpg",
                user: null,
                user_id: 2,
                organization_plan_id: 3,
                Plugins: null,
                members: null,
            },
            organization_id: 6,
        },
        project_id: 1217,
        plugin: {
            id: 95,
            createdat: "2021-05-19T11:40:46.860074Z",
            UpdatedAt: "2021-09-29T08:04:51.505694Z",
            DeletedAt: null,
            name: "helm chart",
            description:
                "Helm Charts are simply Kubernetes YAML manifests combined into a single package that can be advertised to your Kubernetes clusters",
            source_url: "https://helm.sh/",
            image:
                "https://api.test.01cloud.dev/uploads/image/svg+xml/89a5cf39-d9fa-477f-8941-f83df60d5235.svg",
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
        plugin_id: 95,
        cluster: {
            id: 280,
            createdat: "2021-09-07T14:54:06.750665Z",
            UpdatedAt: "2021-09-29T08:04:51.522471Z",
            DeletedAt: null,
            name: "gke41r",
            context: "",
            configPath: "/data/config/berrybytes-6/gke41r-474/kubeconfig",
            token: "",
            region: "asia-east1",
            provider: "gcp",
            project_name: "zerone-devops-qa",
            zone: "asia-east1",
            dns: {
                id: 106,
                createdat: "2021-09-09T04:56:31.473852Z",
                UpdatedAt: "2021-09-29T08:04:51.509995Z",
                DeletedAt: null,
                name: "gke41r",
                provider: "gcp",
                project_id: "zerone-devops-test",
                credentials: "./uploads/json/d03e122f-8d49-4675-9ed2-46959b28651a.json",
                access_key: "",
                secret_key: "",
                region: "",
                zone_id: "cloud01",
                tls: "zerone-tls-cert",
                base_domain: "cloud01.cf.",
                active: true,
                organization_id: 6,
            },
            dns_id: 106,
            labels: "",
            nodes: 0,
            pv_capacity: 20,
            weight: 10,
            attributes: "",
            ArgoServerUrl: "zerone-argo.rijalroshan.com.np:443",
            PrometheusServerUrl: "https://zerone-monitoring.zerone-280.cloud01.cf",
            cloud_storage: null,
            image_registry: {
                id: 64,
                createdat: "2021-03-29T10:44:39.799823Z",
                UpdatedAt: "2021-09-29T08:04:51.516853Z",
                DeletedAt: null,
                name: "meroregistry",
                service: "hub.hemshrestha.com.np",
                provider: "",
                project_name: "zerone-devops-labs",
                user_name: "",
                password: "",
                credentials: {
                    credentials: {
                        project_name: "zerone-devops-labs",
                        docker_password: "hem",
                        docker_username: "hem",
                        docker_registry_server: "hub.hemshrestha.com.np",
                    },
                },
                active: true,
                organization_id: 6,
            },
            image_registry_id: 64,
            active: true,
            organization: {
                id: 6,
                createdat: "2020-09-08T06:57:29.977343Z",
                UpdatedAt: "2021-09-29T08:04:51.519455Z",
                DeletedAt: null,
                name: "Berrybytes",
                description: "My Organization",
                domain: "berrybytes.com",
                image:
                    "https://api.test.01cloud.dev/uploads/image/jpeg/43af2c8c-bc5e-4908-bb31-0bf8ac0a5583.jpg",
                user: null,
                user_id: 2,
                organization_plan_id: 3,
                Plugins: null,
                members: null,
            },
            organization_id: 6,
            total_memory: 30720,
            provision_percentage: 0.7,
            cluster_request: null,
            cluster_request_id: 0,
        },
        cluster_id: 280,
        chart: {
            ID: "e3c4b4b9-e8d8-4ce9-b8b4-a2c50c8e0fb4",
            Name: "wordpress",
            repo_id: "2886633c-3a5e-4ece-8284-a2f286db97d0",
            organization_id: 6,
            Description: "Web publishing platform for building blogs and websites.",
            Home: "",
            keywords: [
                "application",
                "blog",
                "cms",
                "http",
                "php",
                "web",
                "wordpress",
            ],
            maintainers: [{ name: "Bitnami", email: "containers@bitnami.com" }],
            sources: [
                "https://github.com/bitnami/bitnami-docker-wordpress",
                "https://wordpress.org/",
            ],
            Icon: "https://bitnami.com/assets/stacks/wordpress/img/wordpress-stack-220x234.png",
            icon_content_type: "",
            category: "CMS",
            ChartVersions: null,
        },
        chart_id: "e3c4b4b9-e8d8-4ce9-b8b4-a2c50c8e0fb4",
        owner: null,
        owner_id: 90,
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
    },
    application_id: 2161,
    chartVersion: {
        ID: "42bd1903-7f3b-42ee-b4e1-8670660eaa70",
        chart_id: "e3c4b4b9-e8d8-4ce9-b8b4-a2c50c8e0fb4",
        version: "",
        app_version: "12.0.4",
        digest: "500e2dc0e60c6786e586c40d9ac56db4478f9fce34cbc8ecd4de9f4743f35b4c",
        urls: ["https://charts.bitnami.com/bitnami/wordpress-12.0.4.tgz"],
        readme: "readme",
        values: "values",
        schema: "schema",
    },
    chart_version_id: "42bd1903-7f3b-42ee-b4e1-8670660eaa70",
    values: "values",
    version: 1.1,
    other_version: [1.2,1.3,1.4],
    active: true,
    apply_immediately: false,
    attributes: null,
    ci_request: null,
    action: "",
    scripts: null,
};

const envRole = {
    name: "Admin",
};

const projectRole = {
	"id": 0,
	"name": "Org Admin"
}

const tabs = [
    {
        name: "#overview",
        render: true,
        dataTest: "overview-tab",
        component: HelmOverviewTab
    },
    {
        name: "#insight",
        render: true,
        dataTest: "insight-tab",
        component: PodsOverview
    },
    {
        name: "#backup",
        render: true,
        dataTest: "backup-tab",
        component: BackupTab,
    },
]

const helmEnvironmentState = {
    state: "Running",
    ready: true,
};

const helmEnvironmentInsights = {};

const fetchHelmEnvInsight = jest.fn();
const fetchHelmEnvironmentState = jest.fn();
const fetchHelmEnvDetails = jest.fn();
const fetchRolesAction = jest.fn();
const deleteHelmEnvironment = jest.fn();
const updateBreadcrumb = jest.fn();
const clearHelmEnvironmentdetails = jest.fn();
const fetchHelmEnvironmentStateInitiate = jest.fn();
const initiateFetchPackageStatus = jest.fn();
const history= {push:jest.fn()}
const fetchPluginVersions = jest.fn()
const fetchPluginDetailsById = jest.fn()
const stopHelmEnvironment = jest.fn()
const startHelmEnvironment = jest.fn() 
const fetchProjectRole = jest.fn() 
const switchOrg = jest.fn() 
let location= {hash:"", pathname:"http://localhost:3000/environment/4813#backup"}

jest.useFakeTimers();
jest.spyOn(global, 'setTimeout');

const setup = (props = {}) => {
    const newProps = {
        envRole,
        helmEnvironmentDetails,
        helmEnvironmentState,
        helmEnvironmentInsights,
        fetchHelmEnvDetails,
        fetchRolesAction,
        fetchHelmEnvInsight,
        updateBreadcrumb,
        fetchHelmEnvironmentStateInitiate,
        clearHelmEnvironmentdetails,
        fetchHelmEnvironmentState,
        deleteHelmEnvironment,
        initiateFetchPackageStatus,
        history,
        fetchPluginVersions,
        fetchPluginDetailsById,
        stopHelmEnvironment,
        startHelmEnvironment,
        projectRole,
        fetchProjectRole,
        switchOrg,
        ...props,
    };
    let component = shallow(
        <HelmEnvironmentInfo classes={{}} t={() => ""} {...newProps} />
    );
    return component;
};

const setupMount= (props) =>{
    const initialProps={
        changeEnvTabValue: jest.fn(),
        fetchRolesAction: jest.fn(),
        fetchHelmEnvDetails: jest.fn(),
        setCurrentEnvironment: jest.fn(),
        fetchHelmEnvironmentStateInitiate: jest.fn(),
        clearHelmEnvironmentdetails: jest.fn(),
        fetchEnvRole: jest.fn(),
        envRole:{name:"admin"},
        helmEnvironmentState : {
            state: "Running",
            ready: true,
        },
        match:{params:{eId:"#test"}},
        helmEnvironmentDetails,
        updateBreadcrumb: jest.fn(),
        setCurrentProject: jest.fn(),
        reCreationTriggered: jest.fn(),
        history,
        location,
        projectRole,
        fetchProjectRole,
        switchOrg,
        ...props
    }
    const { store } = createStore()
    return mount(
      <Provider store={store}>
          <HelmEnvironmentInfo classes={{}} t={() => ""} {...initialProps} />
      </Provider>,{
          attachTo: document.getElementById("container")
      }
    );
}

describe("HelmInsights component", () => {
    let component;
    beforeEach(() => {
        component = setup({});
    });

    it("should render main container", () => {
        const wrapper = findByTestAttr(component, "environmentInfoContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render WebSocketConnection component ", () => {
        const wrapper = component.find(WebsocketConnection)
        expect(wrapper.length).toBe(1);
    });

    it("should render WebSocketConnection component with helm as true", () => {
        const wrapper = component.find(WebsocketConnection)
        expect(wrapper.props().helm).toBe(true);
    });

    it("should render NoCOntentImage if isDataNotFoud true.", () => {
        component.setProps({
            isDataNotFound: true
        })
        const wrapper = component.find(NoContentImage)
        expect(wrapper.length).toBe(1);
    });

    it("shouldn't render NoCOntentImage if isDataNotFoud false.", () => {
        component.setProps({
            isDataNotFound: false
        })
        const wrapper = component.find(NoContentImage)
        expect(wrapper.length).toBe(0);
    });

    it("should call handleAgreeHandler in ConfirmDeletePopup when isConfirmPopupOpen is true ", () =>{
        const wrapper = findByTestAttr(component, "environmentMenu")
        const menu = findByTestAttr(wrapper, "deleteOption")
        menu.props().onClick()
        const confirmPopup = findByTestAttr(component, "confirm-popup")
        confirmPopup.props().handleAgree()
    })

    it("should call handleDisAgreeHandler in ConfirmDeletePopup when isConfirmPopupOpen is true ", () =>{
        const wrapper = findByTestAttr(component, "environmentMenu")
        const menu = findByTestAttr(wrapper, "deleteOption")
        menu.props().onClick()
        const confirmPopup = findByTestAttr(component, "confirm-popup")
        confirmPopup.props().handleDisAgree()
    })

    it("should call stopEnvAgreeHandler in ConfirmDeletePopup when stopEnvPopupOpen is true ", () =>{
        component.setProps({
            helmEnvironmentState: {
                state: "Running"
            },
        })
        const wrapper = findByTestAttr(component, "environmentMenu")
        const menu = findByTestAttr(wrapper, "stopOption")
        menu.props().onClick()
        const confirmPopup = findByTestAttr(component,  "delete-popup")
        confirmPopup.props().handleAgree()
        
    })
    it("should call stopEnvDisagreeHandler in ConfirmDeletePopup when stopEnvPopupOpen is true ", () =>{
        component.setProps({
            helmEnvironmentState: {
                state: "Running"
            },
        })
        const wrapper = findByTestAttr(component, "environmentMenu")
        const menu = findByTestAttr(wrapper, "stopOption")
        menu.props().onClick()
        const confirmPopup = findByTestAttr(component,  "delete-popup")
        confirmPopup.props().handleDisAgree()
        
    })

    it("should call startEnvAgreeHandler in ConfirmActionPopup when startEnvPopupOpen is true", () =>{
        component.setProps({
            helmEnvironmentState: {
                state: "Stopped"
        },
    })
    const wrapper = findByTestAttr(component, "environmentMenu")
    const menu = findByTestAttr(wrapper, "startOption")
    menu.props().onClick()
    const actionPopup= findByTestAttr(component, "action-popup")
    actionPopup.props().handleAgree()
    })

    it("should call startEnvDisagreeHandler in ConfirmActionPopup when startEnvPopupOpen is true", () =>{
        component.setProps({
            helmEnvironmentState: {
                state: "Stopped"
        },
    })
    const wrapper = findByTestAttr(component, "environmentMenu")
    const menu = findByTestAttr(wrapper, "startOption")
    menu.props().onClick()
    const actionPopup= findByTestAttr(component, "action-popup")
    actionPopup.props().handleDisAgree()
    })

    it("should call changeHash when tabs value is changed in url", () =>{
        const wrapper= findByTestAttr(component, "helm-overview")
        wrapper.props().changeHash()
    })

    describe("isDataNotFound false", () => {
        beforeEach(() => {
            component.setProps({
                isDataNotFound: false
            })
        })

        it("should render dataFoundContainer", () => {
            const wrapper = findByTestAttr(component, "dataFoundContainer")
            expect(wrapper.length).toBe(1)
        })

        it("should render environmentPluginImage", () => {
            const wrapper = findByTestAttr(component, "environmentPluginImage")
            expect(wrapper.length).toBe(1)
        })

        it("should render environmentName", () => {
            const wrapper = findByTestAttr(component, "environmentName")
            expect(wrapper.length).toBe(1)
        })

        it("should render environmentState", () => {
            const wrapper = findByTestAttr(component, "environmentState")
            expect(wrapper.length).toBe(1)
        })

        it("should render AdjustIcon if State", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Pending"
                }
            })
            const wrapper = component.find(AdjustIcon)
            expect(wrapper.length).toBe(1)
        })

        it("should render envStatusText if State", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Pending"
                }
            })
            const wrapper = findByTestAttr(component, "envStatusText")
            expect(wrapper.length).toBe(1)
        })

        it("should render environmentActionsButton", () => {
            const wrapper = findByTestAttr(component, "environmentActionsButton")
            expect(wrapper.length).toBe(1)
        })

        it("should call handleMenuClick on environmentActionsButton button click ", () => {
            const actionButton = findByTestAttr(component, "environmentActionsButton")
            actionButton.props().onClick({currentTarget:"event"})
        })

        it("should render environmentMenu", () => {
            const wrapper = findByTestAttr(component, "environmentMenu")
            expect(wrapper.length).toBe(1)
        })

        it("should render deleteOption inside Menu", () => {
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "deleteOption")
            expect(menu.length).toBe(1)
        })

        it("should call handleDeleteEnv inside Menu", () => {
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "deleteOption")
            menu.props().onClick()
        })

        it("should render recreatedOption inside Menu is state not stopped and service_type is nor CR", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Running"
                },
                helmEnvironmentDetails: {
                    service_type: 1
                }
            })
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "recreateOption")
            expect(menu.length).toBe(1)
        })

        it("should call handleRecreateEnv  inside Menu if state is not stopped and service_type is not CR", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Running"
                },
                helmEnvironmentDetails: {
                    service_type: 1
                }
            })
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "recreateOption")
            menu.props().onClick()
        })

        it("shouldn't render startOption inside Menu is state not stopped", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Running"
                },
            })
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "startOption")
            expect(menu.length).toBe(0)
        })

        it("should render startOption inside Menu is state stopped", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Stopped"
                },
            })
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "startOption")
            expect(menu.length).toBe(1)
        })

        it("should call startEnvCall if helmEnvironmentState is stopped", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Stopped"
                },
            })
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "startOption")
            menu.props().onClick()
        })

        it("should call stopEnvCall if helmEnvironmentState is other then stopped", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Running"
                },
            })
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "stopOption")
            menu.props().onClick()
        })

        it("should render redeployOption inside Menu is state not stopped", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Running"
                },
            })
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "redeployOption")
            expect(menu.length).toBe(1)
        })

        it("should call redeployEnv if helmEnvironmentState is other then stopped", () => {
            component.setProps({
                helmEnvironmentState: {
                    state: "Running"
                },
            })
            const wrapper = findByTestAttr(component, "environmentMenu")
            const menu = findByTestAttr(wrapper, "redeployOption")
            menu.props().onClick()
        })

        it("should render BackdropLoader if helm environment is being deleted" , () =>{
           component.setProps({deletingHelmEnv:true})
           const loader= findByTestAttr(component, "delete-env")
           expect(loader).toHaveLength(1)
           expect(loader.props().message).toBe("Environment.EnvironmentInfo.deletingMessage")

        })

        it("should render BackdropLoader if helm environment recreation is triggered" , () =>{
            component.setProps({reCreationTriggered:true})
            const loader= findByTestAttr(component, "creation-message")
            expect(loader).toHaveLength(1)
        })

        it("should render BackdropLoader if helm environment  is being stopped" , () =>{
            component.setProps({stoppingEnv:true})
            const loader= findByTestAttr(component, "stop-env")
            expect(loader).toHaveLength(1)
        })

        it("should render BackdropLoader if helm environment  is being started" , () =>{
            component.setProps({startingEnv:true})
            const loader= findByTestAttr(component, "start-env")
            expect(loader).toHaveLength(1)
        })

        it("should render BackdropLoader if helm environment  is being rolled back" , () =>{
            component.setProps({rollingBack:true})
            const loader= findByTestAttr(component, "roll-back")
            expect(loader).toHaveLength(1)
        })

        it("should render BackdropLoader if helm environment  is being fetched" , () =>{
            component.setProps({fetchingHelmEnv:true})
            const loader= findByTestAttr(component, "fetch-helmEnv")
            expect(loader).toHaveLength(1)
        })

        it("should render BackdropLoader if helm environment State  is being fetched" , () =>{
            component.setProps({fetchingHelmEnvState:true})
            const loader= findByTestAttr(component, "fetch-helmEnvState")
            expect(loader).toHaveLength(1)
        })

        it("should call updateInnerTab on tabs change",() =>{
            const tab= findByTestAttr(component, "helm-backup")
            tab.props().updateInnerTab()
        })

        it("should render chart app version", () => {
            const wrapper = findByTestAttr(component, "chart-app-version")
            expect(wrapper.length).toBe(1)
        })

        it("should render region label", () => {
            const wrapper = findByTestAttr(component, "region-label")
            expect(wrapper.length).toBe(1)
        })

        it("should render zone container", () => {
            const wrapper = findByTestAttr(component, "zone-container")
            expect(wrapper.length).toBe(1)
        })

        it("should render DateHandler", () => {
            const wrapper = component.find(DateHandler)
            expect(wrapper.length).toBe(1)
        })

        it("should render Tabs component", () => {
            const wrapper = component.find(Tabs)
            expect(wrapper.length).toBe(1)
        })

        tabs.map((t) => {
            it(`should render ${t.name} tab`, () => {
                const _tabs = component.find(Tabs)
                const tab = findByTestAttr(_tabs, `${t.dataTest}`)
                expect(tab.length).toBe(1)
            })

            it(`should render correct component for ${t.name} tab`, () => {
                const wrapper = component.find(TabPanel).find(`[name='${t.name}']`)
                const comp = wrapper.find(t.component)
                expect(comp.length).toBe(1)
            })
        })
    })

    describe("mount event", () =>{
        beforeEach(()=> {
            const div = document.createElement("div");
            div.setAttribute("id", "container");
            document.body.appendChild(div);
            component= setupMount()

        })
        afterEach(() => {
            const div = document.getElementById("container");
         
            if (div) {
              document.body.removeChild(div);
            }
          });        

        it("should call function getTabIndexbyName inside setTimeout and set location with hash value", () =>{
            component= setupMount({location: { hash:"#settings_domain" }})
            jest.runAllTimers();
        })

        it("should call handlechange on tabs change",() =>{
            act(() =>{
                const tab= findByTestAttr(component, "tab-change").first()
                tab.props().onChange({}, "1")
            })
        })
    })
});
