import React from "react";
import { mount } from "enzyme";
import { ContainerMonitoring } from "../../../components/pods/ContainerMonitoring";
import CPUChartCard from "../../../components/chartcard/CPUChartCard";
import RAMChartCard from "../../../components/chartcard/RAMChartCard";
import DataUsageChartCard from "../../../components/chartcard/DataUsageChartCard";
import BackdropLoader from "../../../components/loader/BackdropLoader";
import { findByTestAttr } from "../../../helpers/utils";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";
import { MockData } from "../../../constants/mockData";

const { podInsightGraphData, containerInsightGraphData } = MockData;

const podName = "zerone-metadata-4843-mariadb-0";
const containerName = "mariadb";

const fetchInsightGraphData = jest.fn();
const clearInsightGraphData = jest.fn();

const setup = props => {
  const initialProps = {
    type: "pod",
    podName,
    podInsightGraphData,
    fetchInsightGraphData,
    clearInsightGraphData,
    ...props,
  };

  const { store } = createStore();

  return mount(
    <Provider store={store}>
      <ContainerMonitoring {...initialProps} />
    </Provider>
  );
};

describe("ContainerMonitoring test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render monitoring container", () => {
    const container = findByTestAttr(component, "monitoring-container");

    expect(container.length).toBeGreaterThanOrEqual(1);
  });

  it("on mount, fetchInsightGraphData should be called", () => {
    expect(fetchInsightGraphData).toHaveBeenCalled();
  });

  it("when type is pod, podInsights should be passed to chart components", () => {
    component = setup({ type: "pod", podName, podInsightGraphData });

    const cpuChartCardComp = component.find(CPUChartCard);

    expect(cpuChartCardComp.length).toBeGreaterThanOrEqual(1);
    expect(cpuChartCardComp.first().props().selectedPod).toBe(podName);
    expect(cpuChartCardComp.first().props().environmentInsights).toBe(
      podInsightGraphData
    );

    const ramChartCardComp = component.find(RAMChartCard);

    expect(ramChartCardComp.length).toBeGreaterThanOrEqual(1);
    expect(ramChartCardComp.first().props().selectedPod).toBe(podName);
    expect(ramChartCardComp.first().props().environmentInsights).toBe(
      podInsightGraphData
    );
    const dataUsageChartCardComp = component.find(DataUsageChartCard);

    expect(dataUsageChartCardComp.length).toBeGreaterThanOrEqual(1);
    expect(dataUsageChartCardComp.first().props().selectedPod).toBe(podName);
    expect(dataUsageChartCardComp.first().props().environmentInsights).toBe(
      podInsightGraphData
    );
  });

  it("when type is container, containerInsights should be passed to chart components", () => {
    component = setup({
      type: "container",
      containerName,
      containerInsightGraphData,
    });

    const cpuChartCardComp = component.find(CPUChartCard);

    expect(cpuChartCardComp.length).toBeGreaterThanOrEqual(1);
    expect(cpuChartCardComp.first().props().selectedPod).toBe(containerName);
    expect(cpuChartCardComp.first().props().environmentInsights).toBe(
      containerInsightGraphData
    );

    const ramChartCardComp = component.find(RAMChartCard);

    expect(ramChartCardComp.length).toBeGreaterThanOrEqual(1);
    expect(ramChartCardComp.first().props().selectedPod).toBe(containerName);
    expect(ramChartCardComp.first().props().environmentInsights).toBe(
      containerInsightGraphData
    );
    

  });

  it("on clicking refresh button, fetchInsightGraphData should be called", () => {
    const refreshButton = findByTestAttr(component, "refresh-button").first();

    refreshButton.props().onClick();

    expect(fetchInsightGraphData).toHaveBeenCalled();
  });

  it("on duration select change, fetchInsightGraphData should be called", () => {
    const durationSelect = findByTestAttr(component, "duration-select").first();

    durationSelect.props().onChange({ target: { value: "100" } });

    expect(fetchInsightGraphData).toHaveBeenCalled();
  });

  it("when fetchingInsightGraphData is true, backdrop loader should be rendered", () => {
    component = setup({ fetchingInsightGraphData: true });

    const backdropLoader = component.find(BackdropLoader);

    expect(backdropLoader).toHaveLength(1);
  });

  it("on component unmount, clearInsightGraphData should be called", () => {
    component.unmount();

    expect(clearInsightGraphData).toHaveBeenCalled();
  });
});
