import React from "react";
import { shallow, mount } from "enzyme";
import { ClusterAdditionalSettings } from "../../../pages/cluster/ClusterAdditionalSettings";
import BackdropLoader from "../../../components/loader/BackdropLoader";
import { findByTestAttr } from "../../../helpers/utils";
import "jest-canvas-mock";
import { act } from "react-dom/test-utils";

const updateClusterLabelsAndCluster = jest.fn();

const setup = (props = {}) => {
  const initialProps = {
    clusterLabels: "",
    clusterColor: "",
    clusterRequestId: 1,
    updateClusterLabelsAndCluster,
    ...props,
  };

  return shallow(<ClusterAdditionalSettings {...initialProps} />);
};

const setupMount = (props = {}) => {
  const initialProps = {
    clusterLabels: "",
    clusterColor: "",
    clusterRequestId: 1,
    updateClusterLabelsAndCluster,
    ...props,
  };

  return mount(<ClusterAdditionalSettings {...initialProps} />);
};

describe("ClusterAdditionalSettings test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render additional settings container", () => {
    const additionalSettingsContainer = findByTestAttr(
      component,
      "additionalSettings-container"
    );

    expect(additionalSettingsContainer).toHaveLength(1);
  });






  describe("when expanded", () => {
    beforeEach(() => {
      const headerAvatar = shallow(
        findByTestAttr(component, "additionalSettings-header").props().action
      );

      const expandButton = findByTestAttr(headerAvatar, "expand-button");

      expandButton.props().onClick();
    });





















  });

  it("when updatingClusterLabelsAndColor is true, backdrop loader should be rendered", () => {
    component.setProps({ updatingClusterLabelsAndColor: true });

    const backdropLoader = component.find(BackdropLoader);
    expect(backdropLoader).toHaveLength(1);
  });

  describe("when not in edit mode", () => {
    it("should render cluster labels if available", () => {
      component = setup({ clusterLabels: "hello,world" });

      const clusterLabels = findByTestAttr(component, "cluster-labels");
      expect(clusterLabels).toHaveLength(1);

      const clusterLabelItems = findByTestAttr(component, "cluster-label");
      expect(clusterLabelItems).toHaveLength(2);
    });

    it("should render no cluster labels message if cluster labels is not available", () => {
      const noClusterLabels = findByTestAttr(component, "no-cluster-labels");
      expect(noClusterLabels).toHaveLength(1);
    });

    it("should render cluster color if available", () => {
      component = setup({ clusterColor: "#000000" });

      const clusterColorContainer = findByTestAttr(
        component,
        "cluster-color-container"
      );
      expect(clusterColorContainer).toHaveLength(1);

      const clusterColorField = findByTestAttr(
        component,
        "cluster-color-field"
      );

      expect(clusterColorField.props().defaultValue).toBe("#000000");

      const clusterColorDisplay = findByTestAttr(
        component,
        "cluster-color-display"
      );
      expect(clusterColorDisplay.props().style.backgroundColor).toBe("#000000");
    });

    it("should render no cluster color message if cluster color is not available", () => {
      const noClusterColor = findByTestAttr(component, "no-cluster-color");
      expect(noClusterColor).toHaveLength(1);
    });
  });

  describe("with mount", () => {
    beforeEach(() => {
      component = setupMount({
        clusterColor: "#000000",
        clusterLabels: "test,demo",
      });
    });

    it("clusterColor and clusterLabels provided in prop should be updated in state", () => {
      const expandButton = findByTestAttr(component, "expand-button").first();

      act(() => {
        expandButton.props().onClick();
      });

      const clusterColorField = findByTestAttr(
        component,
        "cluster-color-field"
      ).first();

      expect(clusterColorField.props().defaultValue).toBe("#000000");

      const clusterLabelItems = findByTestAttr(component, "cluster-label");
      expect(clusterLabelItems.length).toBeGreaterThanOrEqual(2);
    });
  });
});
