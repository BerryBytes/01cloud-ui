import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { NodeGroup } from "../../../../../pages/cluster/createcluster/nodegroup/NodeGroup";
import CloseIcon from "@material-ui/icons/Close";
import { AppConstants } from "../../../../../constants/appconstants";
import BackdropLoader from "../../../../../components/loader/BackdropLoader";

configure({ adapter: new Adapter() });

const stopPropagation = jest.fn();
const getAttribute = jest.fn();
const handleBack = jest.fn();
const setDisableContinue = jest.fn();
const createCluster = jest.fn();
const updateCluster = jest.fn();
const socketConnection = jest.fn();
const handleChange = jest.fn();

const gcpProviderConfig = {
  properties: {
    cluster_name: {
      description: "Allowed only lowercase characters, numbers and hyphen",
      title: "Kubernetes ClusterName",
      type: "string",
      validation: "^[a-z0-9-]*$",
    },
    cluster_version: {
      description: "Kubernetes version to choose",
      items: [
        "1.21.5-gke.1302",
        "1.21.3-gke.2003",
        "1.20.11-gke.1801",
        "1.20.10-gke.2100",
      ],
      title: "Kubernetes version",
      type: "string",
    },
    filestore: {
      properties: {
        filestore_capacity: {
          description:
            "Size of the filestore instance in TeraBytes with Minimum 1TB and  maximum 63.9TB for HDD and miminum of  2.5TB and  maximum of 63.9TB for SSD",
          title: "Size in TB",
          type: "string",
        },
        filestore_instance_name: {
          description: "Allowed only lowercase characters, numbers and hyphen",
          title: "Filestore Instance Name",
          type: "string",
          validation: "^[a-z0-9-]*$",
        },
        filestore_tier: {
          description: "Googlecloud Filestore Tier type i.e Package type",
          items: ["BASIC_HDD", "BASIC_SSD"],
          title: "Filestore Tier",
          type: "string",
        },
        filestore_zone: {
          description:
            "Zone to provision a filestore instance, same as k8s cluster zone",
          disabled: true,
          title: "Zone",
          type: "string",
          value_from: "zone",
        },
      },
      type: "object",
    },
    network_policy: {
      default: true,
      title: "NetworkPolicy enable or disable",
      type: "boolean",
    },
    node_group: {
      properties: {
        disk_size_g: {
          description:
            "Disk Size for the Node Group in GB with minimum of 10GB",
          title: "Node Disk Size",
          type: "string",
        },
        disk_type_g: {
          description: "Disk Type for the nodes in the Node Group",
          items: ["pd-standard", "pd-ssd"],
          title: "Node Disk Type",
          type: "string",
        },
        initial_node_count_g: {
          description:
            "Number of nodes in  the  node group during the time of cluster creation",
          title: "Initial Node Count",
          type: "string",
        },
        instance_type_g: {
          description: "Instance or Machine type for the Node Group",
          items: [
            "e2-standard-2",
            "e2-standard-4",
            "e2-standard-8",
            "e2-standard-16",
            "e2-standard-32",
            "e2-highmem-2",
            "e2-highmem-4",
            "e2-highmem-8",
            "e2-highmem-16",
            "e2-highcpu-2",
            "e2-highcpu-4",
            "e2-highcpu-8",
            "e2-highcpu-16",
            "e2-highcpu-32",
            "n1-highcpu-16",
            "n1-highcpu-2",
            "n1-highcpu-32",
            "n1-highcpu-4",
            "n1-highcpu-64",
            "n1-highcpu-8",
            "n1-highcpu-96",
            "n1-highmem-16",
            "n1-highmem-2",
            "n1-highmem-32",
            "n1-highmem-4",
            "n1-highmem-64",
            "n1-highmem-8",
            "n1-highmem-96",
            "n1-standard-1",
            "n1-standard-16",
            "n1-standard-2",
            "n1-standard-32",
            "n1-standard-4",
            "n1-standard-64",
            "n1-standard-8",
            "n1-standard-96",
          ],
          title: "Instance Type",
          type: "string",
        },
        max_node_count_g: {
          description: "Max number of nodes in the node group",
          title: "Max Node Count",
          type: "string",
        },
        min_node_count_g: {
          description: "Min number of nodes in the node group",
          title: "Min Node Count",
          type: "string",
        },
        "node-autoscaling_g": {
          default: true,
          title: "Autoscaling Enable or disable",
          type: "boolean",
        },
        node_group_name_: {
          description: "Allowed only lowercase characters, numbers and hyphen",
          title: "Name of Node Group",
          type: "string",
          validation: "^[a-z0-9-]*$",
        },
        preemptible_g: {
          default: false,
          title: "Enable preemptible vm's or not",
          type: "boolean",
        },
      },
      properties_name_append: "number",
      repeat: true,
      repeat_count: "node_group_count",
      type: "object",
    },
    node_group_count: {
      default: "1",
      description: "No of Node groups to create i.e group of nodes",
      title: "Node Group",
      type: "string",
    },
    project_id: {
      description: "Google Cloud Project Id",
      title: "Project ID",
      type: "string",
    },
    "pvc-writemany": {
      default: false,
      description: "Default is WriteOnce",
      linked_to: "filestore",
      title: "WriteMany or WriteOnce",
      type: "boolean",
    },
    region: {
      description: "Region where GKE Cluster is provisioned",
      items: [
        "asia-east1",
        "asia-east2",
        "asia-northeast1",
        "asia-northeast2",
        "asia-northeast3",
        "asia-south1",
        "asia-southeast1",
        "asia-southeast2",
        "australia-southeast1",
        "europe-north1",
        "europe-west1",
        "europe-west2",
        "europe-west3",
        "europe-west4",
        "europe-west6",
        "northamerica-northeast1",
        "southamerica-east1",
        "us-central1",
        "us-east1",
        "us-east4",
        "us-west1",
        "us-west2",
        "us-west3",
        "us-west4",
      ],
      multiselect: false,
      title: "Region",
      type: "list",
    },
    regional_cluster: {
      default: false,
      description:
        "By default zonal cluster if choose regional will provision cluster in multiple zones",
      title: "Regional or Zonal cluster",
      type: "boolean",
    },
    remove_default_node_pool: {
      default: true,
      description: "By Default gke will create a default node groups",
      title: "Remove Default Node Group",
      type: "boolean",
    },
    subnet_cidr_range: {
      description: "Subnet CIDR Range of the VPC",
      items: [
        "10.0.0.0/20",
        "10.1.0.0/20",
        "10.2.0.0/20",
        "172.16.0.0/20",
        "172.17.0.0/20",
        "172.18.0.0/20",
        "192.168.0.0/24",
        "192.168.1.0/24",
        "192.168.2.0/24",
      ],
      title: "Subnet CIDR",
      type: "string",
    },
    vpc_name: {
      description: "Allowed only lowercase characters, numbers and hyphen",
      title: "VPC Name",
      type: "string",
      validation: "^[a-z0-9-]*$",
    },
    zone: {
      description: "Zone where GKE  Cluster is provisioned",
      items: [
        "us-east1-b",
        "us-east1-c",
        "us-east1-d",
        "us-east4-c",
        "us-east4-b",
        "us-east4-a",
        "us-central1-c",
        "us-central1-a",
        "us-central1-f",
        "us-central1-b",
        "us-west1-b",
        "us-west1-c",
        "us-west1-a",
        "europe-west4-a",
        "europe-west4-b",
        "europe-west4-c",
        "europe-west1-b",
        "europe-west1-d",
        "europe-west1-c",
        "europe-west3-c",
        "europe-west3-a",
        "europe-west3-b",
        "europe-west2-c",
        "europe-west2-b",
        "europe-west2-a",
        "asia-east1-b",
        "asia-east1-a",
        "asia-east1-c",
        "asia-southeast1-b",
        "asia-southeast1-a",
        "asia-southeast1-c",
        "asia-northeast1-b",
        "asia-northeast1-c",
        "asia-northeast1-a",
        "asia-south1-c",
        "asia-south1-b",
        "asia-south1-a",
        "australia-southeast1-b",
        "australia-southeast1-c",
        "australia-southeast1-a",
        "southamerica-east1-b",
        "southamerica-east1-c",
        "southamerica-east1-a",
        "asia-east2-a",
        "asia-east2-b",
        "asia-east2-c",
        "asia-northeast2-a",
        "asia-northeast2-b",
        "asia-northeast2-c",
        "asia-northeast3-a",
        "asia-northeast3-b",
        "asia-northeast3-c",
        "asia-southeast2-a",
        "asia-southeast2-b",
        "asia-southeast2-c",
        "europe-north1-a",
        "europe-north1-b",
        "europe-north1-c",
        "europe-west6-a",
        "europe-west6-b",
        "europe-west6-c",
        "northamerica-northeast1-a",
        "northamerica-northeast1-b",
        "northamerica-northeast1-c",
        "us-west2-a",
        "us-west2-b",
        "us-west2-c",
        "us-west3-a",
        "us-west3-b",
        "us-west3-c",
        "us-west4-a",
        "us-west4-b",
        "us-west4-c",
      ],
      title: "Zone",
      type: "string",
    },
  },
};

const node_group_detail = {
  node_group_name: "node-group-0",
  instance_type: "Select",
  disk_type: "Select",
  min_node_count: 1,
  disk_size: "",
  max_node_count: 1,
  initial_node_count: 1,
  node_autoscaling: false,
  preemptible: false,
  node_group_labels: [],
  isNGNameError: false,
  isDiskSizeError: false,
  isMinNodeError: false,
  isMaxNodeError: false,
  isInitNodeError: false,
};

const setup = (props = {}, state = {}) => {
  const initialProps = {
    providerConfig: gcpProviderConfig,
    handleBack,
    setDisableContinue,
    createCluster,
    updateCluster,
    socketConnection,
    handleChange,
    classes: {},
  };
  let comp = shallow(<NodeGroup {...initialProps} t={() => ""} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("Create Cluster-NodeGroup  Component", () => {
  let component;

  beforeEach(() => {
    component = setup({ activeStep: 2 }, { currentStep: 2 });
  });

  it("should not render the main container if activeStep prop is not equal to currentStep state", () => {
    component = setup({ activeStep: 1 }, { currentStep: 2 });
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render the main container if activeStep prop is equal to currentStep state", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render 1 node group item by default", () => {
    const wrapper = findByTestAttr(component, "node-group-item");
    expect(wrapper.length).toBe(1);
  });

  it("should render 'ADD NODE GROUP' button", () => {
    const wrapper = findByTestAttr(component, "add-node-group-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should add a new node group item when clicking the button", () => {
    const btn = findByTestAttr(component, "add-node-group-btn");
    btn.simulate("click");
    const wrapper = findByTestAttr(component, "node-group-item");
    expect(wrapper.length).toBe(2);
  });

  it("should render the node group name input field", () => {
    const wrapper = findByTestAttr(component, "ng-name-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render input to select disk type if provider is GCP", () => {
    component.setProps({
      completeData: {
        provider: "gcp",
      },
    });
    const wrapper = findByTestAttr(component, "disk-type-select");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct number of disk types to select for GCP", () => {
    component.setProps({
      completeData: {
        provider: "gcp",
      },
      providerConfig: {
        properties: {
          node_group: {
            properties: {
              disk_type_g: {
                items: ["us-east", "us-east2", "eu-north"],
              },
            },
          },
        },
      },
    });
    const wrapper = findByTestAttr(component, "disk-type-item");
    expect(wrapper.length).toBe(3);
  });

  it("should render the disk size select field", () => {
    const wrapper = findByTestAttr(component, "disk-size-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render input to select instance type", () => {
    const wrapper = findByTestAttr(component, "instance-type-select");
    expect(wrapper.length).toBe(1);
  });


  it("should render the minimum node count select field", () => {
    const wrapper = findByTestAttr(component, "min-node-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render the maximum node count select field", () => {
    const wrapper = findByTestAttr(component, "max-node-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render the initial node count select field", () => {
    const wrapper = findByTestAttr(component, "init-node-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render the switch button to enable/disable cost optimization", () => {
    const form = findByTestAttr(component, "cost-optimize-switch");
    const costSwitch = shallow(form.props().control);
    expect(costSwitch.length).toBe(1);
  });

  it("should render the 'Add Label' button", () => {
    const addLabelCard = shallow(
      findByTestAttr(component, "add-label-cardheader").props().title
    );
    const btn = findByTestAttr(addLabelCard, "add-label-btn");
    expect(btn.length).toBe(1);
  });

  it("should not render any label rows by default", () => {
    const wrapper = findByTestAttr(component, "label-row");
    expect(wrapper.length).toBe(0);
  });

  it("should add the label row once 'Add Label' button is clicked", () => {
    const addLabelCard = shallow(
      findByTestAttr(component, "add-label-cardheader").props().title
    );
    const btn = findByTestAttr(addLabelCard, "add-label-btn");
    btn.simulate("click");
    const wrapper = findByTestAttr(component, "label-row");
    expect(wrapper.length).toBe(1);
  });

  describe("When 'Add Label' button is clicked", () => {
    beforeEach(() => {
      const addLabelCard = shallow(
        findByTestAttr(component, "add-label-cardheader").props().title
      );
      const btn = findByTestAttr(addLabelCard, "add-label-btn");
      btn.simulate("click");
    });

    it("should render the input field to enter label key", () => {
      const labelKeyInput = findByTestAttr(component, "label-key-input");
      expect(labelKeyInput.length).toBe(1);

      labelKeyInput.props().onChange({ target: { value: "testKey" } });
      expect(
        component.state().node_group_detail[0].node_group_labels[0].key
      ).toBe("testKey");
    });

    it("should render the input field to enter label value", () => {
      const labelValueInput = findByTestAttr(component, "label-value-input");
      expect(labelValueInput.length).toBe(1);

      labelValueInput.props().onChange({ target: { value: "testValue" } });
      expect(
        component.state().node_group_detail[0].node_group_labels[0].value
      ).toBe("testValue");
    });

    it("it should render remove label button", () => {
      component.setState({
        node_group_detail: [
          {
            ...node_group_detail,
            node_group_labels: [{ key: "testKey", value: "testValue" }],
          },
        ],
      });

      const removeLabelButton = findByTestAttr(
        component,
        "remove-label-button"
      );
      expect(removeLabelButton).toHaveLength(1);

      removeLabelButton.props().onClick();

      expect(
        component.state().node_group_detail[0].node_group_labels
      ).toHaveLength(0);
    });
  });

  it("should render the 'BACK' button", () => {
    const wrapper = findByTestAttr(component, "back-btn");
    expect(wrapper.length).toBe(1);
  });

  it("on back button click, handleBack should be called", () => {
    const backButton = findByTestAttr(component, "back-btn");
    backButton.props().onClick();

    expect(handleBack).toHaveBeenCalled();
  });

  it("should render the 'CONTINUE' button", () => {
    const wrapper = findByTestAttr(component, "continue-btn");
    expect(wrapper.length).toBe(1);
  });

  it("On node group item's onClick, its selected prop should be true", () => {
    let nodeGroupItem = findByTestAttr(component, "node-group-item").first();
    nodeGroupItem.props().onClick();
    nodeGroupItem = findByTestAttr(component, "node-group-item").first();
    expect(nodeGroupItem.props().selected).toBeTruthy();
  });

  it("On remove node group,node group count in state should be updated", () => {
    component.setState({
      node_group_count: 2,
      node_group_detail: [
        { ...node_group_detail, node_group_name: "node-group-0" },
        { ...node_group_detail, node_group_name: "node-group-1" },
      ],
    });

    let nodeGroupItem = findByTestAttr(component, "node-group-item").last();
    const closeIcon = nodeGroupItem.find(CloseIcon);
    closeIcon.props().onClick({ stopPropagation });

    expect(component.state().node_group_count).toBe(1);
  });

  it("on node group name input onChange, its value should be updated", () => {
    let ngNameInput = findByTestAttr(component, "ng-name-input");

    ngNameInput.props().onChange({
      target: { name: "node_group_name", value: "node-group-0" },
      currentTarget: { getAttribute },
    });

    ngNameInput = findByTestAttr(component, "ng-name-input");
    expect(ngNameInput.props().value).toBe("node-group-0");
  });

  it("on disk type select onChange, its value should be updated", () => {
    component.setProps({
      completeData: { provider: AppConstants.ClusterProvider.GCP },
    });

    let diskTypeSelect = findByTestAttr(component, "disk-type-select");
    diskTypeSelect
      .props()
      .onChange({ target: { name: "disk_type", value: "pd-standard" } });

    diskTypeSelect = findByTestAttr(component, "disk-type-select");

    expect(diskTypeSelect.props().value).toBe("pd-standard");
  });

  it("on disk size input onChange, its value should be updated", () => {
    let diskSizeInput = findByTestAttr(component, "disk-size-input");
    diskSizeInput.props().updateValueChange(10, 0, "disk_size");

    expect(component.state().node_group_detail[0].disk_size).toBe(10);

    diskSizeInput.props().updateValueChange("test", 0, "disk_size");
    expect(component.state().node_group_detail[0].isDiskSizeError).toBeTruthy();
  });

  it("on instance type input onChange, its value should be updated", () => {
    let instanceTypeInput = findByTestAttr(component, "instance-type-select");
    instanceTypeInput.props().onChange({}, "test");

    instanceTypeInput = findByTestAttr(component, "instance-type-select");
    expect(instanceTypeInput.props().value).toBe("test");

    const instanceTypeTextField = shallow(
      instanceTypeInput.props().renderInput()
    );
    expect(instanceTypeTextField).toHaveLength(1);
  });

  it("on minimum node count updateValueChange, its value should be updated", () => {
    let minNodeInput = findByTestAttr(component, "min-node-input");
    minNodeInput.props().updateValueChange(10, 0, "min_node_count");

    expect(component.state().node_group_detail[0].min_node_count).toBe(10);

    minNodeInput.props().updateValueChange(-1, 0, "min_node_count");
    expect(component.state().node_group_detail[0].isMinNodeError).toBeTruthy();
  });

  it("on maximum node count updateValueChange, its value should be updated", () => {
    let maxNodeInput = findByTestAttr(component, "max-node-input");
    maxNodeInput.props().updateValueChange(1, 0, "max_node_count");

    expect(component.state().node_group_detail[0].max_node_count).toBe(1);

    component.setState({
      node_group_detail: [{ ...node_group_detail, initial_node_count: 5 }],
    });

    maxNodeInput = findByTestAttr(component, "max-node-input");
    maxNodeInput.props().updateValueChange(1, 0, "max_node_count");

    expect(component.state().node_group_detail[0].initial_node_count).toBe(1);

    maxNodeInput.props().updateValueChange(-1, 0, "max_node_count");
    expect(component.state().node_group_detail[0].isMaxNodeError).toBeTruthy();
  });

  it("on intitial node count updateValueChange, its value should be updated", () => {
    let initNodeInput = findByTestAttr(component, "init-node-input");
    initNodeInput.props().updateValueChange(10, 0, "initial_node_count");
    expect(component.state().node_group_detail[0].isInitNodeError).toBeTruthy();

    initNodeInput.props().updateValueChange(1, 0, "initial_node_count");
    expect(component.state().node_group_detail[0].initial_node_count).toBe(1);

    initNodeInput.props().updateValueChange(-1, 0, "initial_node_count");
    expect(component.state().node_group_detail[0].isInitNodeError).toBeTruthy();
  });

  it("on cost optimization field onChange, its value should be updated", () => {
    const costOptimize = findByTestAttr(component, "cost-optimize-switch");
    const costOptimizeSwitch = shallow(costOptimize.props().control);

    costOptimizeSwitch
      .props()
      .onChange({ target: { name: "preemptible", checked: true } });

    expect(component.state().node_group_detail[0].preemptible).toBeTruthy();
  });

  it("on conitue button, createCluster should be called", () => {
    component.setState({
      node_group_detail: [
        {
          ...node_group_detail,
          node_group_labels: [{ key: "testKey", value: "testValue" }],
        },
      ],
    });

    let continueButton = findByTestAttr(component, "continue-btn");
    continueButton.props().onClick({ stopPropagation });

    expect(createCluster).toHaveBeenCalled();

    component.setState({
      node_group_detail: [
        {
          node_group_name: "node-group-0",
          instance_type: "",
          disk_type: "",
          min_node_count: 0,
          disk_size: "",
          max_node_count: 0,
          initial_node_count: 0,
          node_autoscaling: false,
          preemptible: false,
          node_group_labels: [],
          isNGNameError: false,
          isDiskSizeError: false,
          isMinNodeError: false,
          isMaxNodeError: false,
          isInitNodeError: false,
        },
      ],
    });

    continueButton = findByTestAttr(component, "continue-btn");
    continueButton.props().onClick({ stopPropagation });

    expect(createCluster).toHaveBeenCalled();
  });

  it("when isEditMode is true, on continue button click, updateCluster should be called", () => {
    component.setProps({ isEditMode: true });

    const continueButton = findByTestAttr(component, "continue-btn");
    continueButton.props().onClick({ stopPropagation });

    expect(updateCluster).toHaveBeenCalled();
  });

  it("when newClusterData is available, on continue button click, updateCluster should be called", () => {
    component.setProps({ newClusterData: { id: 1 } });

    const continueButton = findByTestAttr(component, "continue-btn");
    continueButton.props().onClick({ stopPropagation });

    expect(updateCluster).toHaveBeenCalled();
  });

  it("when clusterCreationSuccess is true on props, socketConnection and handleChange should be called", () => {
    component.setProps({
      clusterCreationSuccess: true,
      newClusterData: { id: 1 },
    });

    expect(socketConnection).toHaveBeenCalled();
    expect(handleChange).toHaveBeenCalled();
  });

  it("on edit mode, when clusterDetails is provided in props, component state should be updated", () => {
    component.setProps({ isEditMode: true });

    component.setProps({
      clusterDetails: { node_group_count: 1, node_group_detail },
    });

    expect(component.state().node_group_count).toBe(1);
    expect(component.state().node_group_detail).toEqual(node_group_detail);
  });

  it("when isCreatingCluster prop is true, backdroploader should be rendered", () => {
    component.setProps({ isCreatingCluster: true });

    const backdropLoader = component.find(BackdropLoader);
    expect(backdropLoader).toHaveLength(1);
  });
});
