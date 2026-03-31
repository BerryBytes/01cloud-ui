import React from "react";
import { PodsOverview } from "../../../pages/pods/PodsOverview";
import { PodInfo } from "../../../pages/pods/PodInfo";
import BackdropLoader from "../../../components/loader/BackdropLoader";
import { mount } from "enzyme";
import { findByTestAttr } from "../../../helpers/utils";
import { MockData } from "../../../constants/mockData";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";
import { act } from "react-dom/test-utils";

const { podsList } = MockData;

const environmentId = 1;

const fetchPods = jest.fn();
const clearPods = jest.fn();
const podWithMatchLabels = podsList[0];
podWithMatchLabels.match_labels = {
  "app.kubernetes.io/instance": "zerone-addon-4258-79",
  "app.kubernetes.io/provider": "zerone",
};
const setup = (props) => {
  const initialProps = {
    fetchPods,
    clearPods,
    podsList,
    podWithMatchLabels,
    environmentId,
    ...props,
  };

  const { store } = createStore();

  return mount(
    <Provider store={store}>
      <PodsOverview {...initialProps} />
    </Provider>
  );
};

describe("PodsOverview test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render pods overview container", () => {
    const container = findByTestAttr(component, "pods-overview-container");

    expect(container.length).toBeGreaterThanOrEqual(1);
  });

  it("on mount, fetchPods should be called", () => {
    expect(fetchPods).toHaveBeenCalled();
  });

  it("for helm env, on mount fetchPods should be called with isHelmEnv true", () => {
    component = setup({ isHelmEnv: true });

    expect(fetchPods).toHaveBeenCalledWith(environmentId, true);
  });

  describe("when fetchingPods prop is false", () => {
    beforeEach(() => {
      component = setup({ fetchingPods: false });
    });

    it("it should render pod items", () => {
      const podItems = findByTestAttr(component, "pod-item");

      expect(podItems).toHaveLength(podsList.length);
    });

    it("it should set correct podDetail prop in pod item", () => {
      const podItems = findByTestAttr(component, "pod-item").first();

      expect(podItems.props().podDetail).toBe(podsList[0]);
    });

    describe("on clicking pod item", () => {
      beforeEach(() => {
        const podItem = findByTestAttr(component, "pod-item").first();

        act(() => {
          podItem.props().handleClick(podsList[0]);
        });

        component.update();
      });

      it("on clicking pod item, PodInfo component should be rendered with correct props", () => {
        const podInfo = component.find(PodInfo);

        expect(podInfo).toHaveLength(1);
        expect(podInfo.props().podInfo).toBe(podsList[0]);
      });

      it("on pod info handleBack, pod info should not be rendered", () => {
        let podInfo = component.find(PodInfo);

        act(() => {
          podInfo.props().handleBack();
        });

        component.update();

        podInfo = component.find(PodInfo);

        expect(podInfo).toHaveLength(0);
      });
    });
  });

  describe("when fetchingPods prop is true", () => {
    beforeEach(() => {
      component = setup({ fetchingPods: true });
    });

    it("should render skeleton", () => {
      const skeletonItems = findByTestAttr(component, "skeleton-items");

      expect(skeletonItems.length).toBeGreaterThanOrEqual(4);
    });

    it("BackdropLoader should be rendered", () => {
      const backdropLoader = component.find(BackdropLoader);

      expect(backdropLoader).toHaveLength(1);
    });
  });

  it("on component unmount, clearPods should be called", () => {
    component.unmount();

    expect(clearPods).toHaveBeenCalled();
  });
});
