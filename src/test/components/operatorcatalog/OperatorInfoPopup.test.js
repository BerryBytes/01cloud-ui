import { configure, shallow } from "enzyme";
import React from "react";
import Adapter from "enzyme-adapter-react-16";
import { OperatorInfoPopup } from "../../../components/operatorcatalog/OperatorInfoPopup";
import { findByTestAttr, getDateInStandardFormat } from "../../../helpers/utils";
import { AppConstants } from "../../../constants/appconstants";

configure({ adapter: new Adapter() });

const operator = {
  ID: 12,
  CreatedAt: "2021-11-30T06:53:12.217683Z",
  UpdatedAt: "2021-11-30T06:53:12.217683Z",
  DeletedAt: null,
  package_name: "apicast-community-operator",
  csv_value: "0.4.0",
  cluster_request_id: 505,
  install_plan_approval: "Automatic",
  channel: "stable",
  installation_mode: "default",
  operator_details: {
    operator: {
      name: "apicast-community-operator.v0.4.0",
      links: [
        {
          url: "https://github.com/3scale/apicast-operator",
          name: "GitHub",
        },
        {
          url: "https://github.com/3scale/apicast-operator/tree/v3.10",
          name: "Documentation",
        },
      ],
      imgUrl:
        "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTAwcHgiIGhlaWdodD0iNTBweCIgdmlld0JveD0iMCAwIDEwMCA1MCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNTQuMSAoNzY0OTApIC0gaHR0cHM6Ly9za2V0Y2hhcHAuY29tIC0tPgogICAgPHRpdGxlPkdyb3VwIDI8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iUGFnZS0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0iR3JvdXAtMiI+CiAgICAgICAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGUiIGZpbGw9IiNGRkZGRkYiIHg9IjAiIHk9IjAiIHdpZHRoPSIxMDAiIGhlaWdodD0iNTAiPjwvcmVjdD4KICAgICAgICAgICAgPGcgaWQ9Ikdyb3VwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxOS45NDY4MDksIDAuMDAwMDAwKSIgZmlsbD0iI0ZGNzMxNCIgZmlsbC1ydWxlPSJub256ZXJvIj4KICAgICAgICAgICAgICAgIDxnIGlkPSJsb2dvLW1hcmsiPgogICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0wLDkuMDUyNjMxNjEgQzAsNCA0LjIyMzY5MTg1LDAgOS4zMTM3ODE4MywwIEMxNC41MTIxNzE1LDAgMTguNjI3NTYzOCw0LjEwNTI2MzA2IDE4LjYyNzU2MzgsOS4wNTI2MzE2MSBDMTguNjI3NTYzOCwxNC4xMDUyNjMxIDE0LjQwMzg3MiwxOC4xMDUyNjMxIDkuMzEzNzgxODMsMTguMTA1MjYzMSBDNC4yMjM2OTE4NSwxOC4xMDUyNjMxIDAsMTQuMTA1MjYzMSAwLDkuMDUyNjMxNjEgTTQ4LjYyNjYwNTQsMTEuODk0NzM2OSBDNDguNjI2NjA1NCw4Ljg0MjEwNTMyIDUxLjIyNTgwMDEsNi4zMTU3ODkzNSA1NC4zNjY0OTQyLDYuMzE1Nzg5MzUgQzU3LjUwNzE4OCw2LjMxNTc4OTM1IDYwLjEwNjM4Myw4Ljg0MjEwNTMyIDYwLjEwNjM4MywxMS44OTQ3MzY5IEM2MC4xMDYzODMsMTQuOTQ3MzY4NCA1Ny41MDcxODgsMTcuNDczNjg0NCA1NC4zNjY0OTQyLDE3LjQ3MzY4NDQgQzUxLjExNzUwMDQsMTcuNDczNjg0NCA0OC42MjY2MDU0LDE1LjA1MjYzMTYgNDguNjI2NjA1NCwxMS44OTQ3MzY5IE0zMi45MjMxMzYsMzguMTA1MjYzMSBDMzIuOTIzMTM2LDMxLjU3ODk0NzMgMzguNDQ2NDI1MiwyNi4yMTA1MjYzIDQ1LjE2MTAxMiwyNi4yMTA1MjYzIEM1MS44NzU1OTg5LDI2LjIxMDUyNjMgNTcuMzk4ODg4MiwzMS41Nzg5NDczIDU3LjM5ODg4ODIsMzguMTA1MjYzMSBDNTcuMzk4ODg4Miw0NC42MzE1NzkgNTEuODc1NTk4OSw1MCA0NS4xNjEwMTIsNTAgQzM4LjQ0NjQyNTIsNTAgMzIuOTIzMTM2LDQ0LjczNjg0MTkgMzIuOTIzMTM2LDM4LjEwNTI2MzEiIGlkPSJTaGFwZSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=",
      channel: "stable",
      version: "0.4.0",
      channels: [
        {
          name: "alpha",
          versions: [
            {
              name: "apicast-community-operator.v0.4.0",
              version: "0.4.0",
            },
            {
              name: "apicast-community-operator.v0.3.1",
              version: "0.3.1",
            },
            {
              name: "apicast-community-operator.v0.3.0",
              version: "0.3.0",
            },
            {
              name: "apicast-community-operator.v0.2.2",
              version: "0.2.2",
            },
            {
              name: "apicast-community-operator.v0.2.1",
              version: "0.2.1",
            },
            {
              name: "apicast-community-operator.v0.1.1",
              version: "0.1.1",
            },
            {
              name: "apicast-community-operator.v0.1.0",
              version: "0.1.0",
            },
          ],
          currentCSV: "apicast-community-operator.v0.4.0",
        },
        {
          name: "stable",
          versions: [
            {
              name: "apicast-community-operator.v0.4.0",
              version: "0.4.0",
            },
            {
              name: "apicast-community-operator.v0.3.1",
              version: "0.3.1",
            },
            {
              name: "apicast-community-operator.v0.3.0",
              version: "0.3.0",
            },
            {
              name: "apicast-community-operator.v0.2.2",
              version: "0.2.2",
            },
            {
              name: "apicast-community-operator.v0.2.1",
              version: "0.2.1",
            },
            {
              name: "apicast-community-operator.v0.1.1",
              version: "0.1.1",
            },
            {
              name: "apicast-community-operator.v0.1.0",
              version: "0.1.0",
            },
          ],
          currentCSV: "apicast-community-operator.v0.4.0",
        },
      ],
      keywords: [
        "3scale",
        "API",
        "api",
        "APIcast",
        "apicast",
        "gateway",
        "api-gateway",
        "openresty",
      ],
      provider: "Red Hat",
      replaces: "apicast-community-operator.v0.3.1",
      thumbUrl:
        "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCABQAKADASIAAhEBAxEB/8QAHAABAQACAwEBAAAAAAAAAAAAAAcFBgIDBAgB/8QAMBAAAgIBAgQEBQIHAAAAAAAAAAECAwQFEQYSIVEHMUFxEzJhgbEUIiMkQlKRwdH/xAAbAQEBAQEBAAMAAAAAAAAAAAAABgUDAQIEB//EACoRAAICAgAEBgICAwAAAAAAAAABAgMFEQQSIVEGEzFBcYEUYSLBkfDx/9oADAMBAAIRAxEAPwD6pAAAAABqfG3FsNCgsfGirc6a3SflBd3/AMJRqWrZup2uzNtVk32il+DlxBlzztczb7W3J2OH2i9jHkBkchZxVjW/4r0R+i4zG1cJUnr+T9WZbRuIdR0e1Sw7Y8vrBxT5l23LBwpxBRxBgfFrXJfDpbXv8rISbV4a5c8biiuEW+S6DhKPd9Nmd8RkLKbo1N7i+mu3wfXzONqvplbFanHrvv8AJZwAXBBAAAAA43WQpqnZbJRrgnKUn5JBvQS30RyBMNb8Rsh5U69KpjGmD2Vs+rl9j2cL8fyy8yvE1WqNbsfLG6L6bvuvQyo5nhJWeUpffsa8sJxkavNcfrfX/BQwE91uvIGqZAAAAAAAAABCuM9Ls0riDIrlFqq2Tsrl6S36v8mDL7xBoeHrmG6MyHVdYWLziyc5/hxqddrWDfRdX6OyXK/wReQw11djlTHmi+3qi5xubosqUL5csl39H+zSDdfCzTLMnWp50o/y9EXHfvJ+R6tK8N8udqeq5Fdda6uNL5ub6ddikaZp+NpmHDGw61XVBdEvX3O2LxFvmq65aS9vds45fNU+S6aHzN9N+yR6gAVxGAAAAwvGcbZ8Magqd+b4Ut9vVbdTNH5KKlFxkk4vo0/U52w8yEod1o6U2eXZGfZ7Pm6Pyr2OUIznZCNO/wAWT2ht57+hUda8OcfIyZ36fkyoU3u6mt0n7ns4Z4ExdKyoZWVa8q+HWCcdlB/7IuGC4p2cjWl32XU8/wAIq+eL2+2jbMBSjg46n86rin77HeAW6Wlogm9vYAB6eAAAAAAAAAAAAAAAAAxHEPEGDoVCnmWfxJfLXHrKX27HwsshVFzm9JHSuqdslCtbbMuCT5/iPqFs3+jx66ILybfM3/lHVieIurVTTyKqsiPbpH8IyXnuEUtbfzo2F4e4xx3pfG/9RXQa5wzxbga4lXF/By0utU+m/t3NjNSm6u+PPW9oyLqLKJuFq0wADqcgAAAAAAAAAAAAAAAAADyavnQ03TcjLt6xqg5bd32IJquoX6rn25eVNznN9N/6V6JFV8VrJQ4V/Y2ua+EX7dSPkh4h4iTtVPslv7LTw3w8Y0yv929fSAAJ0pTnTbZj3Quom67YPeMl6MuXB2srW9FqyJbK+P7bF9e/3IUUjwesly6nX1ceaD9uht4HiJV8Sq/aRheIeHjZwrtfrH/hSQAWxBgAAAAAAAAAAAAAAAAAGD41016rw9k0QXNZFfEgu8knsiFbOLcZdJRezXZn0iT3jXgeWXfPO0dRVsutlL6J/VfUns3jp36vqW2vVfopcDk4cPui56T6p/smAPTlYGZiTccrFupkv747HXRjZGRJRx6LbZPyUI7skXCSfK11LJTi1zJ9Dqb2W7K94W6XPB0SeTbFxnlyUuV+aS3SNd4S4EyMi6vK1mDpoi+ZUv5pe/YqlcI1wjCCUYxWyS9EU+Dxs65/kWrXZf2SmeyldkPxqXvu/wCj9ABUEmAAAf/Z",
      createdAt: "2019-10-27T22:40:00Z",
      categories: ["Integration & Delivery"],
      repository: "https://github.com/3scale/apicast-operator",
      description:
        "APIcast is an API gateway built on top of NGINX. It is part of the 3scale API Management Platform",
      displayName: "APIcast",
      maintainers: [
        {
          name: "Apicast",
          email: "eastizle+apicastoperator@redhat.com",
        },
        {
          name: "Apicast",
          email: "msoriano+apicastoperator@redhat.com",
        },
      ],
      packageName: "apicast-community-operator",
      containerImage: "quay.io/3scale/apicast-operator:v0.4.0",
      globalOperator: false,
      capabilityLevel: "Full Lifecycle",
      longDescription:
        "The APIcast Operator creates and maintains the 3scale API Gateway in several deployment configurations.\n\nAPIcast is an API gateway built on top of [NGINX](https://www.nginx.com/). It is part of the 3scale API Management Platform.\n\n### Supported Features\n* **Installer** A way to install an APIcast gateway instance on Kubernetes\n* **Upgrade** Upgrade from previously installed APIcast gateway instance\n* **Reconcilliation** Tunable CRD parameters after the APIcast gateway is installed\n\n### Upgrading your installation\nThe APIcast Operator understands how to run and upgrade between a set of APIcast versions.\nSee [the upgrade guide](https://github.com/3scale/apicast-operator/blob/v3.10/doc/operator-user-guide.md#upgrading-APIcast) for more information.\n\n\n### Documentation\nDocumentation can be found on our [website](https://github.com/3scale/apicast-operator/tree/v3.10).\n\n### Getting help\nIf you encounter any issues while using operator, you can create an issue on our [website](https://github.com/3scale/apicast-operator) for bugs, enhancements, or other requests.\n\n### Contributing\nYou can contribute by:\n\n* Raising any issues you find using APIcast Operator\n* Fixing issues by opening [Pull Requests](https://github.com/3scale/apicast-operator/pulls)\n* Improving [documentation](https://github.com/3scale/apicast-operator)\n* Talking about APIcast Operator\n\nAll bugs, tasks or enhancements are tracked as [GitHub issues](https://github.com/3scale/apicast-operator/issues).\n\n### License\nAPIcast Operator is licensed under the [Apache 2.0 license](https://github.com/3scale/apicast-operator/blob/master/LICENSE)\n",
      versionForCompare: "100000.100004.100000",
      customResourceDefinitions: [
        {
          kind: "APIcast",
          name: "apicasts.apps.3scale.net",
          description: "APIcast is the Schema for the apicasts API",
          displayName: "APIcast",
          yamlExample: {
            kind: "APIcast",
            spec: {
              adminPortalCredentialsRef: {
                name: "mysecretname",
              },
            },
            metadata: {
              name: "example-apicast",
            },
            apiVersion: "apps.3scale.net/v1alpha1",
          },
        },
      ],
    },
  },
  organization_id: 160,
};

const operatorDetails = operator.operator_details.operator;

const cluster = {
  ID: 443,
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
    ID: 160,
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
    ID: 248,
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

const handleClose = jest.fn();
const uninstallOperator = jest.fn();
const reDeployOperator = jest.fn();

const setup = props => {
  const initialProps = {
    operator,
    cluster,
    handleClose,
    uninstallOperator,
    reDeployOperator,
    ...props,
  };

  return shallow(<OperatorInfoPopup {...initialProps} />);
};

describe("OperatorInfoPopup", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("if operatorDetails is available, it should render operator info dialogue", () => {
    const operatorInfoDialogue = findByTestAttr(
      component,
      "operator-info-dialogue"
    );
    expect(operatorInfoDialogue).toHaveLength(1);
  });

  it("it should call handleClose when close popup button is clicked", () => {
    const closePopupButton = findByTestAttr(component, "close-popup-button");
    closePopupButton.props().onClick();
    expect(handleClose).toHaveBeenCalled();
  });

  it("it should render confirm action popup with correct props", () => {
    const uninstallConfirm = findByTestAttr(component, "uninstall-confirm");
    expect(uninstallConfirm).toHaveLength(1);
    expect(uninstallConfirm.props().open).toBeFalsy();

    const redeployConfirm = findByTestAttr(component, "redeploy-confirm");
    expect(redeployConfirm).toHaveLength(1);
    expect(redeployConfirm.props().open).toBeFalsy();
  });

  it("it should render operator details", () => {
    const operatorDetailsDiv = findByTestAttr(component, "operator-details");
    expect(operatorDetailsDiv).toHaveLength(1);

    const operatorHeading = findByTestAttr(
      operatorDetailsDiv,
      "operator-heading"
    );
    expect(operatorHeading.text()).toBe(operatorDetails.displayName);

    const operatorVersion = findByTestAttr(
      operatorDetailsDiv,
      "operator-version"
    );
    expect(operatorVersion.text()).toBe(operatorDetails.version);

    if (operatorDetails.repository) {
      const operatorRepository = findByTestAttr(
        operatorDetailsDiv,
        "operator-repository"
      );
      expect(operatorRepository.text()).toBe(operatorDetails.repository);
      expect(operatorRepository.props().href).toBe(operatorDetails.repository);
    }

    if (operatorDetails.provider) {
      const operatorProvider = findByTestAttr(
        operatorDetailsDiv,
        "operator-provider"
      );
      expect(operatorProvider.text()).toBe(operatorDetails.provider);
    }

    if (operatorDetails.containerImage) {
      const operatorContainerImage = findByTestAttr(
        operatorDetailsDiv,
        "operator-containerImage"
      );
      expect(operatorContainerImage.first().text()).toBe(
        operatorDetails.containerImage
      );
    }

    if (operatorDetails.createdAt) {
      const operatorCreatedAt = findByTestAttr(
        operatorDetailsDiv,
        "operator-createdAt"
      );
      expect(operatorCreatedAt.text()).toBe(
        getDateInStandardFormat(operatorDetails.createdAt)
      );
    }
  });

  describe("when operator status is installed", () => {
    beforeEach(() => {
      component.setProps({
        operatorStatus: AppConstants.OperatorStatus.Succeeded,
      });
    });

    it("it should render uninstall button", () => {
      const uninstallButton = findByTestAttr(component, "uninstall-button");
      expect(uninstallButton).toHaveLength(1);
    });

    it("when uninstall button is clicked, open prop of confirm action popup should be true", () => {
      const uninstallButton = findByTestAttr(component, "uninstall-button");
      uninstallButton.props().onClick();

      const uninstallConfirm = findByTestAttr(component, "uninstall-confirm");
      expect(uninstallConfirm.props().open).toBeTruthy();
    });

    describe("when uninstall button is clicked", () => {
      beforeEach(() => {
        const uninstallButton = findByTestAttr(component, "uninstall-button");
        uninstallButton.props().onClick();
      });

      it("on agree on confirm action, it should call handle uninstallOperator and close confirm action", () => {
        let uninstallConfirm = findByTestAttr(component, "uninstall-confirm");

        uninstallConfirm.props().handleAgree();

        expect(uninstallOperator).toHaveBeenCalled();

        uninstallConfirm = findByTestAttr(component, "uninstall-confirm");
        expect(uninstallConfirm.props().open).toBeFalsy();
      });

      it("on disagree on confirm action, it should close confirm action", () => {
        let uninstallConfirm = findByTestAttr(component, "uninstall-confirm");

        uninstallConfirm.props().handleDisAgree();

        uninstallConfirm = findByTestAttr(component, "uninstall-confirm");
        expect(uninstallConfirm.props().open).toBeFalsy();
      });
    });
  });

  describe("when operator status is failed", () => {
    beforeEach(() => {
      component.setProps({
        operatorStatus: AppConstants.OperatorStatus.Failed,
      });
    });

    it("it should render redeploy button", () => {
      const redeployButton = findByTestAttr(component, "redeploy-button");
      expect(redeployButton).toHaveLength(1);
    });

    describe("when uninstall button is clicked", () => {
      beforeEach(() => {
        const redeployButton = findByTestAttr(component, "redeploy-button");
        redeployButton.props().onClick();
      });

      it("on agree on confirm action, it should call handle reDeployOperator and close confirm action", () => {
        let redeployConfirm = findByTestAttr(component, "redeploy-confirm");

        redeployConfirm.props().handleAgree();

        expect(reDeployOperator).toHaveBeenCalled();

        redeployConfirm = findByTestAttr(component, "redeploy-confirm");
        expect(redeployConfirm.props().open).toBeFalsy();
      });

      it("on disagree on confirm action, it should close confirm action", () => {
        let redeployConfirm = findByTestAttr(component, "redeploy-confirm");

        redeployConfirm.props().handleDisAgree();

        redeployConfirm = findByTestAttr(component, "redeploy-confirm");
        expect(redeployConfirm.props().open).toBeFalsy();
      });
    });
  });

  it("when operator status is neither Succeeded nor Failed, it should not render both uninstall button and redeploy button", () => {
    component.setProps({
      operatorStatus: AppConstants.OperatorStatus.Installing,
    });

    const uninstallButton = findByTestAttr(component, "uninstall-button");
    expect(uninstallButton).toHaveLength(0);

    const redeployButton = findByTestAttr(component, "redeploy-button");
    expect(redeployButton).toHaveLength(0);
  });
});
