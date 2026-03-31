import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { AppConstants } from "../../../../../constants/appconstants";
import { MockData } from "../../../../../constants/mockData";

import { Cluster } from "../../../../../pages/cluster/createcluster/cluster/Cluster";

configure({ adapter: new Adapter() });

const clusterDetails = {
  cluster_version: "1.0",
  region: "asia-east",
  pvc_write_many: true,
  remove_default_node_pool: true,
  nfs_detail: {
    filestore_instance_name: "",
    filestore_tier: "Select",
    filestore_zone: "Select",
    filestore_capacity: "",
  },
};

const completeData = {
  provider: AppConstants.ClusterProvider.GCP,
  region: "us",
};

const handleBack = jest.fn();
const handleChange = jest.fn();

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    activeStep: 0,
    isEditMode: false,
    providerConfig: { properties: MockData.gcpProperties },
    handleBack,
    handleChange,
  };
  const initialStates = { currentStep: 0 };
  let comp = shallow(<Cluster {...initialProps} {...props} />);
  comp.setState({ ...state, ...initialStates });
  return comp;
};

describe("Cluster Component", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("on props update if cluster details is updated, it should be updated in state", () => {
    component.setProps({ isEditMode: true });

    component.setProps({ clusterDetails });

    expect(component.state().cluster_version).toBe(
      clusterDetails.cluster_version
    );
    expect(component.state().pvc_write_many).toBe(
      clusterDetails.pvc_write_many
    );
    expect(component.state().remove_default_node_pool).toBe(
      clusterDetails.remove_default_node_pool
    );
    expect(component.state().nfs_detail).toBe(clusterDetails.nfs_detail);
  });

  it("should render the Cluster name input field", () => {
    const wrapper = findByTestAttr(component, "cluster-name-input");
    expect(wrapper.length).toBe(1);
  });

  it("on cluster name field update, state should be updated", () => {
    const nameInput = findByTestAttr(component, "cluster-name-input");

    nameInput.props().onChange({
      target: { value: "test" },
      currentTarget: {
        getAttribute: () => MockData.gcpProperties.cluster_name.validation,
      },
    });

    expect(component.state().cluster_name).toBe("test");
    expect(component.state().isClusterNameError).toBeFalsy();

    nameInput.props().onChange({
      target: { value: "@test" },
      currentTarget: {
        getAttribute: () => MockData.gcpProperties.cluster_name.validation,
      },
    });

    expect(component.state().cluster_name).toBe("@test");
    expect(component.state().isClusterNameError).toBeTruthy();
  });

  it("should render the Cluster version input selection field", () => {
    const wrapper = findByTestAttr(component, "cluster-version-select");
    expect(wrapper.length).toBe(1);
  });

  it("on cluster version input selection field update, it should be updated in state", () => {
    const versionSelect = findByTestAttr(component, "cluster-version-select");

    versionSelect.props().onChange({
      target: { value: "1.1.1" },
    });

    expect(component.state().cluster_version).toBe("1.1.1");
  });

  it("should render correct number of cluster versions to select", () => {
    component.setProps({
      providerConfig: {
        properties: {
          cluster_version: {
            items: ["1.20.6-gke.1000", "1.19.10-gke.1600", "1.19.9-gke.1900"],
          },
        },
      },
    });
    const wrapper = findByTestAttr(component, "cluster-version-item");
    expect(wrapper.length).toBe(3);
  });

  it("should render the VPC name input field", () => {
    const wrapper = findByTestAttr(component, "vpc-name-input");
    expect(wrapper.length).toBe(1);
  });

  it("on vpc name field update, state should be updated", () => {
    const nameInput = findByTestAttr(component, "vpc-name-input");

    nameInput.props().onChange({
      target: { value: "test" },
      currentTarget: {
        getAttribute: () => MockData.gcpProperties.vpc_name.validation,
      },
    });

    expect(component.state().vpc_name).toBe("test");
    expect(component.state().isVPCNameError).toBeFalsy();

    nameInput.props().onChange({
      target: { value: "@test" },
      currentTarget: {
        getAttribute: () => MockData.gcpProperties.vpc_name.validation,
      },
    });

    expect(component.state().vpc_name).toBe("@test");
    expect(component.state().isVPCNameError).toBeTruthy();
  });

  it("should render switch component for 'PVC Write many' option", () => {
    const wrapper = findByTestAttr(component, "pvc-switch");
    const pvc_switch = shallow(wrapper.props().control);
    expect(pvc_switch.length).toBe(1);
  });





  describe("GCP as provider", () => {
    beforeEach(() => {
      component.setProps({
        completeData,
        providerConfig: { properties: MockData.gcpProperties },
      });

      component.setState({ pvc_write_many: true });
    });

    it("should render the Zone selection input for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-zone-select");
      expect(wrapper.length).toBe(1);
    });

    it("should render correct number of zones to select", () => {
      const wrapper = findByTestAttr(component, "gcp-zone-item");
      expect(wrapper.length).toBe(
        MockData.gcpProperties.zone.items.filter(zn =>
          zn.startsWith(completeData && completeData.region)
        ).length
      );
    });

    it("on selecting zone for GCP, zone state should be updated", () => {
      const gcpZoneSelect = findByTestAttr(component, "gcp-zone-select");

      gcpZoneSelect.props().onChange({ target: { value: "test" } });

      expect(component.state().zone).toBe("test");
    });

    it("should render the correct zone input selector helper text for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-zone-helper");
      expect(wrapper.text()).toBe("Zone where GKE  Cluster is provisioned");
    });

    it("should render the project id input for gcp", () => {
      const wrapper = findByTestAttr(component, "gcp-projectId-input");
      expect(wrapper.length).toBe(1);
    });

    it("should render the Subnet CIDR range selection input for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-cidr-select");
      expect(wrapper.length).toBe(1);
    });

    it("on selecting subnet cidr range for GCP, subnet_cidr_range state should be updated", () => {
      const gcpCidrSelect = findByTestAttr(component, "gcp-cidr-select");

      gcpCidrSelect.props().onChange({
        target: { value: MockData.gcpProperties.subnet_cidr_range.items[0] },
      });

      expect(component.state().subnet_cidr_range).toBe(
        MockData.gcpProperties.subnet_cidr_range.items[0]
      );
    });

    it("should render correct number of subnet CIDR range to select", () => {
      const wrapper = findByTestAttr(component, "gcp-cidr-item");
      expect(wrapper.length).toBe(
        MockData.gcpProperties.subnet_cidr_range.items.length
      );
    });

    it("should render the correct subnet CIDR input selector helper text for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-cidr-helper");
      expect(wrapper.text()).toBe("Subnet CIDR Range of the VPC");
    });

    it("should render switch component for 'Remove default node poll' option for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-remove-node-switch");
      const node_switch = shallow(wrapper.props().control);
      expect(node_switch.length).toBe(1);
    });

    it("on remove default node switch change, remove_default_node_pool state should be updated", () => {
      const wrapper = findByTestAttr(component, "gcp-remove-node-switch");
      const node_switch = shallow(wrapper.props().control);

      node_switch.props().onChange({ target: { checked: true } });

      expect(component.state().remove_default_node_pool).toBeTruthy();
    });

    it("should render filestore data input card when 'PVC write many' is checked for GCP", () => {
      const pvc_switch = shallow(
        findByTestAttr(component, "pvc-switch").props().control
      );
      pvc_switch.simulate("change", { target: { checked: true } });
      const wrapper = findByTestAttr(component, "gcp-filestore-card");
      expect(wrapper.length).toBe(1);
    });

    it("should render the file store instance name input for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-filestore-name-input");
      expect(wrapper.length).toBe(1);
    });

    it("on filestore name field update, state should be updated", () => {
      const nameInput = findByTestAttr(component, "gcp-filestore-name-input");

      nameInput.props().onChange({
        target: { name: "filestore_instance_name", value: "test" },
        currentTarget: {
          getAttribute: () =>
            MockData.gcpProperties.filestore.properties.filestore_instance_name
              .validation,
        },
      });

      expect(component.state().nfs_detail.filestore_instance_name).toBe("test");
      expect(component.state().isFSInstanceNameError).toBeFalsy();

      nameInput.props().onChange({
        target: { name: "filestore_instance_name", value: "@test" },
        currentTarget: {
          getAttribute: () =>
            MockData.gcpProperties.filestore.properties.filestore_instance_name
              .validation,
        },
      });

      expect(component.state().nfs_detail.filestore_instance_name).toBe(
        "@test"
      );
      expect(component.state().isFSInstanceNameError).toBeTruthy();
    });

    it("should render the file store tier selection input for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-filestore-tier-select");
      expect(wrapper.length).toBe(1);
    });

    it("on filestore tier select update, state should be updated", () => {
      const tierSelect = findByTestAttr(component, "gcp-filestore-tier-select");

      tierSelect.props().onChange({
        target: {
          name: "filestore_tier",
          value:
            MockData.gcpProperties.filestore.properties.filestore_tier.items[0],
        },
      });

      expect(component.state().nfs_detail.filestore_tier).toBe(
        MockData.gcpProperties.filestore.properties.filestore_tier.items[0]
      );
    });

    it("should render correct number of filestore tier items to select", () => {
      const wrapper = findByTestAttr(component, "gcp-filestore-tier-item");
      expect(wrapper.length).toBe(2);
    });

    it("should render the file store zone selection input for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-filestore-zone-select");
      expect(wrapper.length).toBe(1);
    });

    it("on filestore zone select update, state should be updated", () => {
      const zoneSelect = findByTestAttr(component, "gcp-filestore-zone-select");

      zoneSelect.props().onChange({
        target: {
          name: "filestore_zone",
          value: MockData.gcpProperties.zone.items[0],
        },
      });

      expect(component.state().nfs_detail.filestore_zone).toBe(
        MockData.gcpProperties.zone.items[0]
      );
    });

    it("should render the file store capacity input field for GCP", () => {
      const wrapper = findByTestAttr(component, "gcp-filestore-capacity-input");
      expect(wrapper.length).toBe(1);
    });

    it("on filestore capacity field update, state should be updated", () => {
      const capacityInput = findByTestAttr(
        component,
        "gcp-filestore-capacity-input"
      );

      capacityInput.props().onChange({
        target: { name: "filestore_capacity", value: 1 },
      });

      expect(component.state().nfs_detail.filestore_capacity).toBe(1);
    });

    it("on clicking continue button, handleChange should be called", () => {
      const nameInput = findByTestAttr(component, "cluster-name-input");

      nameInput.props().onChange({
        target: { value: "test" },
        currentTarget: {
          getAttribute: () => MockData.gcpProperties.cluster_name.validation,
        },
      });

      const versionSelect = findByTestAttr(component, "cluster-version-select");

      versionSelect.props().onChange({
        target: { value: "1.1.1" },
      });

      const vpcNameInput = findByTestAttr(component, "vpc-name-input");

      vpcNameInput.props().onChange({
        target: { value: "test" },
        currentTarget: {
          getAttribute: () => MockData.gcpProperties.vpc_name.validation,
        },
      });

      const zoneSelect = findByTestAttr(component, "gcp-filestore-zone-select");

      zoneSelect.props().onChange({
        target: {
          name: "filestore_zone",
          value: MockData.gcpProperties.zone.items[0],
        },
      });

      const gcpZoneSelect = findByTestAttr(component, "gcp-zone-select");

      gcpZoneSelect.props().onChange({ target: { value: "test" } });

      const gcpCidrSelect = findByTestAttr(component, "gcp-cidr-select");

      gcpCidrSelect.props().onChange({
        target: { value: MockData.gcpProperties.subnet_cidr_range.items[0] },
      });

      const pvc_switch = shallow(
        findByTestAttr(component, "pvc-switch").props().control
      );
      pvc_switch.simulate("change", { target: { checked: true } });

      const filestoreNameInput = findByTestAttr(
        component,
        "gcp-filestore-name-input"
      );

      filestoreNameInput.props().onChange({
        target: { name: "filestore_instance_name", value: "test" },
        currentTarget: {
          getAttribute: () =>
            MockData.gcpProperties.filestore.properties.filestore_instance_name
              .validation,
        },
      });

      const tierSelect = findByTestAttr(component, "gcp-filestore-tier-select");

      tierSelect.props().onChange({
        target: {
          name: "filestore_tier",
          value:
            MockData.gcpProperties.filestore.properties.filestore_tier.items[0],
        },
      });

      const capacityInput = findByTestAttr(
        component,
        "gcp-filestore-capacity-input"
      );

      capacityInput.props().onChange({
        target: { name: "filestore_capacity", value: 1 },
      });

      const continueButton = findByTestAttr(component, "continue-btn");

      expect(continueButton.props().disabled).toBeFalsy();

      continueButton.props().onClick();

      expect(handleChange).toHaveBeenCalled();
    });
  });

  describe("EKS as provider", () => {
    beforeEach(() => {
      component.setProps({
        completeData: {
          provider: AppConstants.ClusterProvider.EKS,
        },
        providerConfig: { properties: MockData.awsProperties },
      });
    });

    it("should render the region input for EKS", () => {
      const wrapper = findByTestAttr(component, "eks-region-input");
      expect(wrapper.length).toBe(1);
    });

    it("should render the VPC CIDR range selection input for GCP", () => {
      const wrapper = findByTestAttr(component, "eks-cidr-select");
      expect(wrapper.length).toBe(1);
    });

    it("should render correct number of VPC CIDR range items to select", () => {
      const wrapper = findByTestAttr(component, "eks-cidr-item");
      expect(wrapper.length).toBe(
        MockData.awsProperties.network_cidr.items.length
      );
    });

    it("on eks cidr select update, state should be updated", () => {
      const eksCidrSelect = findByTestAttr(component, "eks-cidr-select");

      eksCidrSelect.props().onChange({
        target: {
          name: "network_cidr",
          value: MockData.awsProperties.network_cidr.items[0],
        },
      });

      expect(component.state().network_cidr).toBe(
        MockData.awsProperties.network_cidr.items[0]
      );
    });

    it("on clicking continue button, handleChange should be called", () => {
      const nameInput = findByTestAttr(component, "cluster-name-input");

      nameInput.props().onChange({
        target: { value: "test" },
        currentTarget: {
          getAttribute: () => MockData.gcpProperties.cluster_name.validation,
        },
      });

      const versionSelect = findByTestAttr(component, "cluster-version-select");

      versionSelect.props().onChange({
        target: { value: "1.1.1" },
      });

      const vpcNameInput = findByTestAttr(component, "vpc-name-input");

      vpcNameInput.props().onChange({
        target: { value: "test" },
        currentTarget: {
          getAttribute: () => MockData.gcpProperties.vpc_name.validation,
        },
      });

      const eksCidrSelect = findByTestAttr(component, "eks-cidr-select");

      eksCidrSelect.props().onChange({
        target: {
          name: "network_cidr",
          value: MockData.awsProperties.network_cidr.items[0],
        },
      });

      const continueButton = findByTestAttr(component, "continue-btn");

      expect(continueButton.props().disabled).toBeFalsy();

      continueButton.props().onClick();

      expect(handleChange).toHaveBeenCalled();
    });
  });

  it("should show info when in edit mode", () => {
    component.setProps({
      isEditMode: true,
    });
    const wrapper = findByTestAttr(component, "edit-mode-info");
    expect(wrapper.length).toBe(1);
  });

  it("when in edit mode, on clicking continue button, handleChange should be called", () => {
    component.setProps({
      isEditMode: true,
      completeData: {
        provider: AppConstants.ClusterProvider.GCP,
      },
      providerConfig: { properties: MockData.gcpProperties },
    });

    const continueButton = findByTestAttr(component, "continue-btn");

    continueButton.props().onClick();

    expect(handleChange).toHaveBeenCalled();
  });

  it("should render 'Back' button when not in edit mode", () => {
    component.setProps({
      isEditMode: false,
    });
    const wrapper = findByTestAttr(component, "back-btn");
    expect(wrapper.length).toBe(1);
  });

  it("on clicking 'Back' button, handleBack should be called", () => {
    component.setProps({
      isEditMode: false,
    });
    const backButton = findByTestAttr(component, "back-btn");

    backButton.props().onClick();

    expect(handleBack).toHaveBeenCalled();
  });

  it("should render 'Continue' button", () => {
    const wrapper = findByTestAttr(component, "continue-btn");
    expect(wrapper.length).toBe(1);
  });
});
