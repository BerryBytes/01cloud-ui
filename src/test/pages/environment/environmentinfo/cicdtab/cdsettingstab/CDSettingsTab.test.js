import AccountTreeOutlined from "@material-ui/icons/AccountTreeOutlined";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import DeploymentStrategy from "../../../../../../components/cddeployment/DeploymentStrategy";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { CDSettingsTab } from "../../../../../../pages/environment/environmentinfo/cicdtab/cdsettingstab/CDSettingsTab";
import ConfirmActionPopup from '../../../../../../components/confirmactionpopup/ConfirmActionPopup';
import { Popover } from "@material-ui/core";

configure({ adapter: new Adapter() });

const updateEnvironment = jest.fn();
const environmentDetails = {
    id: 3779,
    createdat: "2021-07-01T12:07:53.227637Z",
    UpdatedAt: "2021-07-01T12:07:53.227637Z",
    DeletedAt: null,
    name: "dev",
    application: {
        id: 1896,
        createdat: "2021-07-01T12:07:37.704293Z",
        UpdatedAt: "2021-07-13T12:00:10.105734Z",
        DeletedAt: null,
        name: "book",
        project: {
            id: 458,
            createdat: "2020-07-22T09:02:45.071635Z",
            UpdatedAt: "2021-07-19T06:15:01.738257Z",
            DeletedAt: null,
            name: "Book",
            description: "DEscripton",
            project_code: "",
            tags: "",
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
                createdat: "2020-04-29T01:38:05.162866Z",
                UpdatedAt: "2021-07-21T09:45:18.643026Z",
                DeletedAt: null,
                name: "Professional Package",
                apps: 10,
                disk_space: 102400,
                memory: 5120,
                cores: 5000,
                data_transfer: 1024000,
                price: 50,
                weight: 10,
                attributes: "",
                active: true,
                cron_job: 10,
                backups: 15,
                resource_list: { pods: "50", secrets: "50", services: "50" },
                organization_id: 0,
                load_balancer: 3,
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
                UpdatedAt: "2021-07-19T06:15:01.736523Z",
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
            },
            user_id: 90,
            organization_id: 0,
        },
        project_id: 458,
        plugin: {
            id: 27,
            createdat: "2020-06-04T11:44:36.216817Z",
            UpdatedAt: "2021-07-15T11:34:32.856683Z",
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
            UpdatedAt: "2021-07-21T03:53:23.022008Z",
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
                UpdatedAt: "2021-07-15T18:01:38.071908Z",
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
                UpdatedAt: "2021-07-15T18:01:38.073784Z",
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
            cluster_request_id: 0,
        },
        cluster_id: 256,
        chart: null,
        owner: null,
        owner_id: 90,
        git_repository_info: null,
        git_repository: "271209914",
        git_repo_url: "git://github.com/Basanta-Kc/purano-kitab.git",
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
    application_id: 1896,
    resource: {
        id: 2,
        createdat: "2020-04-29T01:42:35.86379Z",
        UpdatedAt: "2021-07-06T06:05:43.071857Z",
        DeletedAt: null,
        name: "256MB",
        cores: 200,
        memory: 256,
        active: true,
        weight: 15,
        attributes: "",
        organization_id: 0,
    },
    resource_id: 2,
    plugin_version: {
        id: 445,
        createdat: "2021-06-30T11:47:09.118942Z",
        UpdatedAt: "2021-07-14T05:12:13.568042Z",
        DeletedAt: null,
        plugin: {
            id: 27,
            createdat: "2020-06-04T11:44:36.216817Z",
            UpdatedAt: "2021-07-15T11:34:32.856683Z",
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
    git_url: "https://github.com/Basanta-Kc/purano-kitab.git",
    git_repository_info: null,
    git_branch: "test",
    image_tag: "",
    image_url: "",
    service_type: 1,
    variables: { service: { TargetPort: "3000" }, clients_fqdn: "" },
    version: {
        tag: "14-prod",
        info: [
            {
                icon: "https://usefulangle.com/img/thumb/nodejs.png",
                name: "node",
                version: "v14.7.0",
            },
        ],
        name: "v14.7.0",
        repo: "zeronecloud/node",
        released: "April 21, 2020",
    },
    other_version: [],
    user_variables: [],
    active: true,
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
    deployment_strategy: { rollingUpdate: { maxSurge: 1 } },
    load_balancer_id: 0,
    parent: null,
    parent_id: 0,
    action: "",
    scripts: { run: "", build: "" },
};

const setup = (props = {}) => {
    const initialProps = { classes: {} };
    const _props = {
        updateEnvironment,
        cicdSettingsError: 200,
        envRole: {
            name: "Admin"
        }
    };
    let comp = shallow(
        <CDSettingsTab {...initialProps} t={() => ""} {...props} {..._props} />
    );
    return comp;
};

describe("CDsettingsTab Tab Component", () => {
    let component
    beforeEach(() => {
        component = setup({
            environmentDetails
        });
    })

    it("should render the main container without error", () => {
        component.setProps({
            cdSettings: {
                val: "test",
                events: "tag, push"
            }
        })
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(0);
    });

    it("should render the branch info", () => {
        const wrapper = findByTestAttr(component, "branch-info");
        expect(wrapper.length).toBe(1);
    });

    it("should render the AccounttreeOutlined icon", () => {
        const wrapper = component.find(AccountTreeOutlined)
        expect(wrapper.length).toBe(0);
    });

    it("should render DeploymentStarategy component", () => {
        const wrapper = component.find(DeploymentStrategy)
        expect(wrapper.length).toBe(1);
    });

    it("DeploymentStarategy component handleChange event", () => {
        const wrapper = component.find(DeploymentStrategy)
        wrapper.props().handleChange("val", "type", "err")
        expect(component.state().deploymentErrors).toBe("err");
    });



    it("should render cd error message if cdSettingError ", () => {
        component.setProps({
            cdSettingsError: 401
        })
        const wrapper = findByTestAttr(component, "cd-error-message")
        expect(wrapper.length).toBe(1);
    });

    it("should render cd error message if cdSettingError with correct message ", () => {
        component.setProps({
            cdSettingsError: 401
        })
        const wrapper = findByTestAttr(component, "cd-error-message")
        expect(wrapper.text()).toBe("");
    });

    it("should render Save button if authorized ", () => {
        component.setProps({
            cdSettingsError: 200,
            envRole: {
                name: "Admin"
            }
        })
        const wrapper = findByTestAttr(component, "save-button")
        expect(wrapper.length).toBe(0);
    });

    it("shouldn't render Save button if not authorized ", () => {
        component.setProps({
            cdSettingsError: 200,
            envRole: {
                name: "Read"
            }
        })
        const wrapper = findByTestAttr(component, "save-button")
        expect(wrapper.length).toBe(0);
    });


    it("should render Popover component", () => {
        const wrapper = component.find(Popover)
        expect(wrapper.length).toBe(1)
    })

    it("Popover component onCLose event", () => {
        const wrapper = component.find(Popover)
        wrapper.props().onClose()
        expect(component.state().anchorEl).toBe(null)
    })

    it("should render ConfirmActionPopup", () => {
        const wrapper = component.find(ConfirmActionPopup)
        expect(wrapper.length).toBe(1)
    })

    it("ConfirmActionPopup handleAgree Event", () => {
        const wrapper = component.find(ConfirmActionPopup)
        wrapper.props().handleAgree()
        expect(updateEnvironment).toHaveBeenCalled()
    })

    it("ConfirmActionPopup handleDisAgree Event", () => {
        const wrapper = component.find(ConfirmActionPopup)
        wrapper.props().handleDisAgree()
        expect(component.state().isConfirmSettingsSaveOpen).toBe(false)
    })
});
