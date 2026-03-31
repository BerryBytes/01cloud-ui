import React from "react";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { AddOperatorPopup } from "../../../components/operatorcatalog/AddOperatorPopup";
import OperatorForm from "../../../components/operatorcatalog/OperatorForm";
import { findByTestAttr } from "../../../helpers/utils";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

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

const availableOperators = [
  {
    capabilityLevel: "Basic Install",
    categories: ["Cloud Provider"],
    description: "Manage your https://aiven.io resources with Kubernetes.",
    displayName: "Aiven Operator",
    imgUrl:
      "data:image/jpeg;base64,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",
    keywords: ["aiven"],
    name: "aiven-operator.v0.1.1",
    packageName: "aiven-operator",
    provider: "aiven",
  },
  {
    capabilityLevel: "Seamless Upgrades",
    categories: ["Application Runtime"],
    description: "Run Akka Cluster applications on Kubernetes.",
    displayName: "Akka Cluster Operator",
    imgUrl:
      "data:image/jpeg;base64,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",
    keywords: ["Akka", "Akka Cluster", "Lightbend"],
    name: "akka-cluster-operator.v1.0.0",
    packageName: "akka-cluster-operator",
    provider: "Lightbend, Inc.",
  },
  {
    capabilityLevel: "Basic Install",
    categories: ["Integration & Delivery"],
    description:
      "The Alvearie Imaging Ingestion provides a collection of components for extending enterprise medical imaging informatics systems to Kubernetes.",
    displayName: "Alvearie Imaging Ingestion Operator",
    imgUrl:
      "data:image/jpeg;base64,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",
    keywords: [
      "dicom",
      "medical imaging",
      "fhir",
      "dimse-c",
      "dimse",
      "imaging study",
    ],
    name: "imaging-ingestion-operator.v0.0.2",
    packageName: "alvearie-imaging-ingestion",
    provider: "Alvearie",
  },
  {
    capabilityLevel: "Basic Install",
    categories: ["Security"],
    description:
      "Anchore Engine - container image scanning service for policy-based security, best-practice and compliance enforcement.",
    displayName: "Anchore Engine Operator",
    imgUrl:
      "data:image/jpeg;base64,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",
    keywords: [
      "analysis",
      "docker",
      "anchore",
      "anchore-engine",
      "image",
      "security",
      "vulnerability",
      "scanner",
    ],
    name: "anchore-engine-operator.v0.1.3",
    packageName: "anchore-engine",
    provider: "Anchore Inc.",
  },
  {
    capabilityLevel: "Seamless Upgrades",
    categories: ["Developer Tools", "Integration & Delivery", "Cloud Provider"],
    description:
      "API Operator provides a fully automated experience for cloud-native API management of microservices.",
    displayName: "API Operator for Kubernetes",
    imgUrl:
      "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCABQAFADASIAAhEBAxEB/8QAHAABAAICAwEAAAAAAAAAAAAAAAUGBAcCAwgB/8QAMhAAAQMEAAQCCQMFAAAAAAAAAQIDBAAFBhESITFBBxMUFSIjMlFhcaFCgZEzgpLB8f/EABoBAQACAwEAAAAAAAAAAAAAAAACBAMFBgH/xAArEQABAgMHAgcBAQAAAAAAAAABABECAzEEEhMhQVGBYXEFIjKCkdHS8MH/2gAMAwEAAhEDEQA/APVNKUoiUpSiJSlKIlKUoiUpSiJSo7IkzVWWX6reLM1LZW0oJCtkc9aIPXWv3r5jdzTeLJDnJ1t1sFY+ShyUP5BrFijEwtWf+7f6suCcPFFHb+75/CkqVWm8kQvN3LLtPlhgaPcuj2in/E/g1n5XdfU1glzB/VSjhaHzWeSfyfxUBapZgijByhd+KqZss0RwSyM4mbmilqVRoMnIbjMVambg3GdgstmZLUyla1urHFwpTyAA6ftU1bpVytcS5OZM/FMKGgvCeNICmwkqUVp/Twgdf+1CVaxNIAhLb6OKir9KM+qnOshlAkxh6tm7Gho3VndtFP0rzhcPE3Ns2lF3DXo+N2BS+CLJfjCRLl89cXAraUpPYa39T24MeIniBg8lyRk78fKbOwspmhEVMWXHSDpSkhOkqCepB+XUDmBt9nEzCv5052ei9FgtBl4tzy143aq9JUrDst0h3q0xLlbH0yIUtpLzLqeikqGwfp9jzFZlW1TSqNbZjeLXa/wZHsww2q5xh09k/Gkf3a1V5qr5rjfr522LSBtp4JeO9bZPNQ/A/mqVtgmXRMkh4oac5H74V6wxy7xlTi0EVeMx9cquKtMpjDGb7w7u6JPrVZ1zIPVP24dHX3qVnSW8myWyxI544EdpNye+RJHu0n+en1q5raQtktKQktqTwlOuWumqreD44bAzODnNx18hCt790nkj8bP71WNiigjhlwegte9v617K0LdDHBHNj9Ye77vzp3XbecedeuJulmmqg3MpCVkp4m3gOgWn/daz8dr7dHvCHLrXLi+jXdmOy4osKKkOsF9tK1J7gaJBB7brYLi77Y7rOU3EfvFukuea3wvDzGCeqNK/T8tVwh2J++zLlNyeG23HmRFQBAK+L3CviCyO532qcJaaMIEEnzBizb7fFdVCKF5JxYhEAPKXF59t2HWmi1faUW62xmX4M5mQlmOBEbaZcSASkBCtqSBpIPF9wKzJEeLNit3O4PKSw4kMPpQlK1uPJGlclEDRRpZJ7n61XJ2AZrgzioVotxyrHWyfRXGn0NS47fZtaVcl66Ap/HwjjEwnPM0V6BItRxSyu+zJlyn0OSXEHkpDbafhJHLatcu/Y6U+FWnEMu6Lu75d6u/RbkeLWbCEy8b2zZ9qM3VSfglLzaJ4UWl7D7faLlZ2HZhSxOkuMyX0B9XClpQSUD9Q2o9T2ArdeFZHEy3F7ffLehxuPLQVeW6NLbUlRStCvqlSVA/aqvkV1j4HYLRiWGQkSb8+yI1qgE7ShKRovvHs2n4lHqo8hzJIsXh/jSMQw+2WNEhclUVBLr6+rrq1Fbi9dgVqUQOwOq61cirDSlKIlKUoiUpSiJ1rrfDnkOCPwB7hPBxglPFrlvXbddlKItQ2Xw+zi1Xm63hvLbK/dbkvielP2ZS1pQPhZQfOHC2Nckj7ndbLxyPdY1qbav8AOjTp4UorfjxywgjfIBBUrWh9ak6URKUpREpSlESlKURKUpREpSlEX//Z",
    keywords: [
      "API",
      "ManagedAPI",
      "APIManagement",
      "Cloud-native",
      "Security",
      "Ratelimiting",
      "Analytics",
    ],
    name: "api-operator.v2.0.0",
    packageName: "api-operator",
    provider: "WSO2",
  },
];

const handleClose = jest.fn();
const clearOperatorDetails = jest.fn();
const fetchOperatorDetails = jest.fn();
const fetchAvailableOperators = jest.fn();

const setup = (props) => {
  const initialProps = {
    open: false,
    handleClose,
    cluster,
    availableOperators,
    clearOperatorDetails,
    fetchOperatorDetails,
    fetchingAvailableOperators: false,
    operatorDetails: null,
    ...props,
  };

  return shallow(<AddOperatorPopup {...initialProps} />);
};

const setupMount = (props) => {
  const initialProps = {
    open: false,
    handleClose,
    cluster,
    availableOperators,
    clearOperatorDetails,
    fetchOperatorDetails,
    fetchingAvailableOperators: false,
    operatorDetails: null,
    fetchAvailableOperators,
    ...props,
  };

  return mount(<AddOperatorPopup {...initialProps} />);
};

describe("Add Operator Popup test", () => {
  let component;

  beforeEach(() => {
    component = setup({});
  });

  it("it should render add operator dialogue with correct props", () => {
    const addOperatorDialogue = findByTestAttr(
      component,
      "add-operator-dialogue"
    );
    expect(addOperatorDialogue).toHaveLength(1);
    expect(addOperatorDialogue.props().open).toBeFalsy();
  });

  it("it should render dialogue title", () => {
    const dialogueTitle = findByTestAttr(component, "dialogue-title");
    expect(dialogueTitle).toHaveLength(1);
    expect(dialogueTitle.text()).toBe(
      "Operators.AddOperatorPopup.installOperator"
    );
  });

  it("when close popup button is clicked, handleClose should be called", () => {
    const closePopupButton = findByTestAttr(component, "close-popup");
    expect(closePopupButton).toHaveLength(1);

    closePopupButton.props().onClick();
    expect(handleClose).toHaveBeenCalled();
  });

  it("it should render available operators list", () => {
    const availableOperatorsList = findByTestAttr(
      component,
      "available-operators-list"
    );
    expect(availableOperatorsList).toHaveLength(1);
  });

  describe("mode is 1", () => {
    it("className prop of available-operators-list should be empty, and it should not render operator form", () => {
      const availableOperatorsList = findByTestAttr(
        component,
        "available-operators-list"
      );
      expect(availableOperatorsList.props().className).toBe("");

      const operatorForm = component.find(OperatorForm);
      expect(operatorForm).toHaveLength(0);
    });

    it("when fetchingAvailableOperators is true, it should render avaiable-operators-skeleton", () => {
      let availableOperatorsSkeleton = findByTestAttr(
        component,
        "available-operators-skeleton"
      );
      expect(availableOperatorsSkeleton).toHaveLength(0);

      component.setProps({ fetchingAvailableOperators: true });

      availableOperatorsSkeleton = findByTestAttr(
        component,
        "available-operators-skeleton"
      );
      expect(availableOperatorsSkeleton).toHaveLength(1);
    });

    it("when fetchingAvailableOperators is false, it should render operator-card", () => {
      const unfilteredList = findByTestAttr(component, "unfiltered-list");
      expect(unfilteredList).toHaveLength(1);

      const autoSizerCompChildren = shallow(
        unfilteredList.props().children({})
      );

      const listRow = shallow(autoSizerCompChildren.props().rowRenderer({}));

      const operatorCard = findByTestAttr(listRow, "operator-card");
      expect(operatorCard).toHaveLength(1);
    });

    it("it should render search field", () => {
      const searchField = findByTestAttr(component, "search-field");
      expect(searchField).toHaveLength(1);
    });

    it("when text is changed in search field, its search prop should change", () => {
      const searchText = "aiv";

      let searchField = findByTestAttr(component, "search-field");
      searchField.props().handleSearchChange(searchText);

      searchField = findByTestAttr(component, "search-field");
      expect(searchField.props().search).toBe(searchText);
    });

    it("when search is reset, it should render operator cards", () => {
      const searchField = findByTestAttr(component, "search-field");
      searchField.props().handleSearch("");

      const unfilteredList = findByTestAttr(component, "unfiltered-list");
      expect(unfilteredList).toHaveLength(1);

      const autoSizerCompChildren = shallow(
        unfilteredList.props().children({})
      );

      const listRow = shallow(autoSizerCompChildren.props().rowRenderer({}));

      let operatorCard = findByTestAttr(listRow, "operator-card");
      expect(operatorCard).toHaveLength(1);
    });

    it("when handleCardExpand is called with second param false, it should call clearOperatorDetails and fetchOperatorDetails", () => {
      const packageName = "aiven-operator";
      const unfilteredList = findByTestAttr(component, "unfiltered-list");
      expect(unfilteredList).toHaveLength(1);

      const autoSizerCompChildren = shallow(
        unfilteredList.props().children({})
      );

      const listRow = shallow(autoSizerCompChildren.props().rowRenderer({}));

      let operatorCard = findByTestAttr(listRow, "operator-card");
      operatorCard.props().handleCardExpand(packageName, false);

      expect(clearOperatorDetails).toHaveBeenCalled();
      expect(fetchOperatorDetails).toHaveBeenCalled();
    });

    it("when handleCardExpand is called and activePackageName and packageName is same, activePackageName should be set to null", () => {
      const packageName = "aiven-operator";
      const unfilteredList = findByTestAttr(component, "unfiltered-list");
      expect(unfilteredList).toHaveLength(1);

      const autoSizerCompChildren = shallow(
        unfilteredList.props().children({})
      );

      const listRow = shallow(autoSizerCompChildren.props().rowRenderer({}));

      let operatorCard = findByTestAttr(listRow, "operator-card");
      operatorCard.props().handleCardExpand(packageName, false);

      operatorCard = findByTestAttr(listRow, "operator-card");
      operatorCard.props().handleCardExpand(packageName, false);

      operatorCard = findByTestAttr(listRow, "operator-card");
      expect(operatorCard.props().activePackageName).toBeNull();
    });

    it("when handleOperatorDeploy is called, it should change mode to 2", () => {
      const unfilteredList = findByTestAttr(component, "unfiltered-list");

      const autoSizerCompChildren = shallow(
        unfilteredList.props().children({})
      );

      const listRow = shallow(autoSizerCompChildren.props().rowRenderer({}));

      const operatorCard = findByTestAttr(listRow, "operator-card");

      operatorCard.props().handleOperatorDeploy(availableOperators[0]);

      const deployBackButton = findByTestAttr(component, "deploy-back");
      expect(deployBackButton).toHaveLength(1);

      const availableOperatorsList = findByTestAttr(
        component,
        "available-operators-list"
      );
      expect(availableOperatorsList.props().className).toBe("d-none");

      const operatorForm = component.find(OperatorForm);
      expect(operatorForm).toHaveLength(1);
      expect(operatorForm.props().operator).toBe(availableOperators[0]);
      expect(operatorForm.props().clusterId).toBe(cluster.id);
    });

    it("when deploy back button is clicked, it should change mode to 1", () => {
      const unfilteredList = findByTestAttr(component, "unfiltered-list");

      const autoSizerCompChildren = shallow(
        unfilteredList.props().children({})
      );

      const listRow = shallow(autoSizerCompChildren.props().rowRenderer({}));

      const operatorCard = findByTestAttr(listRow, "operator-card");

      operatorCard.props().handleOperatorDeploy(availableOperators[0]);

      const deployBackButton = findByTestAttr(component, "deploy-back");
      deployBackButton.props().onClick();

      const operatorForm = component.find(OperatorForm);
      expect(operatorForm).toHaveLength(0);
    });
  });

  describe("test useEffect", () => {
    beforeEach(() => {
      component = setupMount();
    });

    it("when open prop is false, it should not call fetchAvailableOperators", () => {
      expect(fetchAvailableOperators).not.toHaveBeenCalled();
    });

    it("when open prop is true and avaiable operators is null, it should call fetchAvailableOperators", () => {
      component = setupMount({ availableOperators: null, open: true });
      expect(fetchAvailableOperators).toHaveBeenCalled();
    });

    it("when operatorDetails prop is passed, selectedOperator should be updated", () => {
      component.setProps({ operatorDetails: availableOperators[0] });
    });

    it("when search is done on operator lists, it should render filtered operator cards", () => {
      component = mount(
        <AddOperatorPopup
          open={false}
          fetchAvailableOperators={fetchAvailableOperators}
          availableOperators={availableOperators}
        />
      );

      const searchField = findByTestAttr(component, "search-field");

      act(() => {
        searchField.props().handleSearch("aiv");
      });

      component.update();

      const filteredList = findByTestAttr(component, "filtered-list");
      expect(filteredList).toHaveLength(1);

      const autoSizerCompChildren = shallow(filteredList.props().children({}));

      const listRow = shallow(autoSizerCompChildren.props().rowRenderer({}));

      let filteredOperatorCard = findByTestAttr(listRow, "operator-card");
      expect(filteredOperatorCard).toHaveLength(1);

      const noSearchResult = findByTestAttr(component, "no-search-result");
      expect(noSearchResult).toHaveLength(0);
    });

    it("when filtered operators is empty after search, it should show no operator message", () => {
      const searchField = findByTestAttr(component, "search-field");

      act(() => {
        searchField.props().handleSearch("abcdefg");
      });

      component.update();

      const filteredOperatorCards = findByTestAttr(
        component,
        "filtered-operator-card"
      );
      expect(filteredOperatorCards).toHaveLength(0);

      const noSearchResult = findByTestAttr(component, "no-search-result");
      expect(noSearchResult).toHaveLength(1);
      expect(noSearchResult.text()).toBe(
        "Operators.AddOperatorPopup.noOperator"
      );
    });
  });
});
