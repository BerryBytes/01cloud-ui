import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { Permissions } from "../../../../../pages/cluster/createcluster/provider/ProviderPermissions";
import { AppConstants } from "../../../../../constants/appconstants";
import { MockData } from "../../../../../constants/mockData";

configure({ adapter: new Adapter() });

const validationData = {
  has_permission: ["Read", "Write"],
  no_permission: ["Modify", "Delete", "Disable"],
};

const awsProviderPermissions = MockData.providerPermissions.aws;

const getProviderPermissions = jest.fn();

const setup = (props = {}) => {
  const initialProps = {
    validationData: null,
  };

  let comp = shallow(<Permissions {...initialProps} {...props} />);
  return comp;
};

const setupMount = (props = {}) => {
  const initialProps = {
    validationData: null,
    getProviderPermissions,
  };

  return mount(<Permissions {...initialProps} {...props} />);
};

describe("Cluster Provider Permissions Component", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should not render the main container if validationData isn't available", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(0);
  });

  describe("if provider permissions is available", () => {
    beforeEach(() => {
      component = setup({ providerPermissions: awsProviderPermissions });
    });

    it("should render total permissions count if validation data not available", () => {
      const totalPermssionsCount = findByTestAttr(
        component,
        "total-provider-permissions"
      );

      expect(totalPermssionsCount).toHaveLength(1);
    });

    it("should render permissions", () => {
      const permissionItems = findByTestAttr(component, "perm-text");

      expect(permissionItems).toHaveLength(awsProviderPermissions.length);
    });
  });

  describe("Cluster Provider Permissions Component with Validation data", () => {
    beforeEach(() => {
      component = setup({
        validationData,
        providerPermissions: awsProviderPermissions,
      });
    });

    it("should render the main container if validationData props is defined", () => {
      const wrapper = findByTestAttr(component, "main-container");
      expect(wrapper.length).toBe(1);
    });

    it("should render the check icon without fail", () => {
      const wrapper = findByTestAttr(component, "check-icon");
      expect(wrapper.length).toBe(1);
    });

    it("should render the cross icon without fail", () => {
      const wrapper = findByTestAttr(component, "cross-icon");
      expect(wrapper.length).toBe(1);
    });

    it("should show correct number of total permissions", () => {
      const wrapper = findByTestAttr(component, "total-permissions");
      expect(wrapper.text()).toBe(" Cluster.ProviderPermissions.total : 5: ");
    });

    it("should render correct number of available permissions", () => {
      const wrapper = findByTestAttr(component, "available-permissions");
      expect(wrapper.text()).toBe("2");
    });

    it("should render correct number of unavailable permissions", () => {
      const wrapper = findByTestAttr(component, "unavailable-permissions");
      expect(wrapper.text()).toBe("3");
    });

    it("should render correct number of unavilable permissions label", () => {
      const wrapper = findByTestAttr(component, "no-perm-text");
      expect(wrapper.length).toBe(3);
    });

    it("should render correct unavilable permission's label", () => {
      const wrapper = findByTestAttr(component, "no-perm-text").at(0);
      expect(wrapper.props().primary).toBe("Modify");
    });

    it("should render correct number of avilable permissions label", () => {
      const wrapper = findByTestAttr(component, "has-perm-text");
      expect(wrapper.length).toBe(2);
    });

    it("should render correct avilable permission's label", () => {
      const wrapper = findByTestAttr(component, "has-perm-text").at(0);
      expect(wrapper.props().primary).toBe("Read");
    });

    it("'Learn more' link should not render if no provider", () => {
      const learnMoreLink = findByTestAttr(component, "learn-more-link");
      expect(learnMoreLink).toHaveLength(0);
    });
  });

  describe("Cluster Provider Permissions Component with GCP provider data", () => {
    beforeEach(() => {
      component = setupMount({
        validationData,
        provider: AppConstants.ClusterProvider.GCP,
      });
    });

    it("on mount, getProviderPermissions should be called", () => {
      expect(getProviderPermissions).toHaveBeenCalledWith(
        AppConstants.ClusterProvider.GCP
      );
    });

    it("link based on provider should be rendered as 'Learn more' link", () => {
      let learnMoreLink = findByTestAttr(component, "learn-more-link").first();
      expect(learnMoreLink.props().href).toBe(
        "https://cloud.google.com/iam/docs/understanding-roles/"
      );
    });
  });

  describe("Cluster Provider Permissions Component with EKS provider data", () => {
    beforeEach(() => {
      component = setupMount({
        validationData,
        provider: AppConstants.ClusterProvider.EKS,
      });
    });

    it("on mount, getProviderPermissions should be called", () => {
      expect(getProviderPermissions).toHaveBeenCalledWith(
        AppConstants.ClusterProvider.EKS
      );
    });

    it("link based on provider should be rendered as 'Learn more' link", () => {
      let learnMoreLink = findByTestAttr(component, "learn-more-link").first();
      expect(learnMoreLink.props().href).toBe(
        "https://aws.amazon.com/iam/features/manage-permissions/"
      );
    });
  });
});
