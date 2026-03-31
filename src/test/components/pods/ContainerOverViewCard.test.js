import React from "react";
import { ContainerOverViewCard } from "../../../components/pods";
import { shallow, mount } from "enzyme";
import {
  findByTestAttr,
  getDateInStandardFormat,
} from "../../../helpers/utils";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";
import { MockData } from "../../../constants/mockData";

const { containerInsights } = MockData;

const pod = MockData.podsList[0];

const container = { ...pod.containers[0], status: "Running" };

const containerCreatedAt = "2022-01-25T05:03s:45Z";

const containerIndex = 0;

const clearUpdatePodLabels = jest.fn();
const updatePodLabels = jest.fn();
const setup = (props) => {
  const initialProps = { ...props };
  const { store } = createStore();
  return mount(
    <Provider store={store}>
      <ContainerOverViewCard {...initialProps} />
    </Provider>
  );
};

describe("ContainerOverViewCard test", () => {
  let component;


  it("should render container overview card", () => {
    component = setup();
    const containerOverviewCard = findByTestAttr(
      component,
      "container-overview-card"
    );

    expect(containerOverviewCard.length).toBeGreaterThanOrEqual(1);
  });

  describe("when type is pod", () => {
    beforeEach(() => {
      component = setup({
        type: "pod",
        container: pod,
        restartCount: 0,
        pod: pod,
        updatingPodLabels: false,
        updatePodLabelsSuccess: false,
        clearUpdatePodLabels,
        updatePodLabels,
      });
    });

    it("should render pod data", () => {
      const podNamespace = findByTestAttr(component, "pod-namespace");
      expect(podNamespace.props().rowValue).toBe(pod.namespace);

      const podCreatedAt = findByTestAttr(component, "pod-createdAt");
      expect(podCreatedAt.props().rowValue).toBe(
        getDateInStandardFormat(pod.created_at)
      );

      const podRestarts = findByTestAttr(component, "pod-restarts");
      expect(podRestarts.props().rowValue).toBe("0");

      const podLabelsContainer = shallow(
        findByTestAttr(component, "pod-labels").props().rowValue
      );
      const podLabelsItems = findByTestAttr(podLabelsContainer, "tags-item");
      expect(podLabelsItems).toHaveLength(Object.keys(pod.labels).length);

      const podAnnotationsContainer = shallow(
        findByTestAttr(component, "pod-annotations").props().rowValue
      );
      const podAnnotationsItems = findByTestAttr(
        podAnnotationsContainer,
        "tags-item"
      );
      expect(podAnnotationsItems).toHaveLength(
        Object.keys(pod.annotations).length
      );
    });
  });

  describe("when type is container", () => {
    beforeEach(() => {
      component = setup({
        type: "container",
        container,
        containerInsights,
        containerIndex,
        restartCount: 0,
        containerCreatedAt,
      });
    });

    it("should render container data", () => {
      const containerImage = findByTestAttr(component, "container-image");
      expect(containerImage.props().rowValue).toBe(container.image);

      const containerPortsContainer = shallow(
        findByTestAttr(component, "container-ports").props().rowValue
      );
      const containerPortsItems = findByTestAttr(
        containerPortsContainer,
        "tags-item"
      );
      expect(containerPortsItems).toHaveLength(
        Object.keys(container.ports).length
      );

      const containerCreatedAtComp = findByTestAttr(
        component,
        "container-startedAt"
      );
      expect(containerCreatedAtComp.props().rowValue).toBe(
        getDateInStandardFormat(containerCreatedAt)
      );

      const containerRestarts = findByTestAttr(component, "container-restarts");
      expect(containerRestarts.props().rowValue).toBe("0");

      const containerCPURequest = findByTestAttr(
        component,
        "container-cpu-request"
      );
      expect(containerCPURequest.props().rowValue).toBe(
        container.resources.requests.cpu
      );

      const containerCPULimit = findByTestAttr(
        component,
        "container-cpu-limit"
      );
      expect(containerCPULimit.props().rowValue).toBe(
        container.resources.limits.cpu
      );

      const containerMemoryRequest = findByTestAttr(
        component,
        "container-memory-request"
      );
      expect(containerMemoryRequest.props().rowValue).toBe(
        container.resources.requests.memory
      );

      const containerMemoryLimit = findByTestAttr(
        component,
        "container-memory-limit"
      );
      expect(containerMemoryLimit.props().rowValue).toBe(
        container.resources.limits.memory
      );


    });
  });
});
