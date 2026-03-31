import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { CreateClusterMaster } from "../../../../pages/cluster/createcluster/CreateClusterMaster";
import { Prompt } from "react-router-dom";

configure({ adapter: new Adapter() });

const clearNewClusterData = jest.fn();
const getClusterDetails = jest.fn();
const clearCreateCluster = jest.fn();
const redirectToCluster = jest.fn();
const goBack = jest.fn();
const getProviderConfig = jest.fn();
const cancelWorkflow = jest.fn();

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    t: () => "",
    match: { params: {} },
    clearNewClusterData,
    getClusterDetails,
    clearCreateCluster,
    redirectToCluster,
    history: { goBack },
    getProviderConfig,
    cancelWorkflow,
  };
  let comp = shallow(
    <CreateClusterMaster {...initialProps} t={() => ""} {...props} />
  );
  comp.setState({ ...state });
  return comp;
};

describe("Activity Logs Component", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("on component mount, if cluster id is available in params, getClusterDetails should be called", () => {
    component = setup({ match: { params: { id: 1 } } });

    expect(clearNewClusterData).toHaveBeenCalled();
    expect(getClusterDetails).toHaveBeenCalledWith(1);
  });

  it("should render the back button without fail", () => {
    const wrapper = findByTestAttr(component, "backButton");
    expect(wrapper.length).toBe(1);
  });

  it("on clicking back button, it should call history goBack and redirectToCluster", () => {
    const backButton = findByTestAttr(component, "backButton");

    backButton.props().onClick();

    expect(redirectToCluster).toHaveBeenCalled();
    expect(goBack).toHaveBeenCalled();
  });

  it("should render the stepper component without fail", () => {
    const wrapper = findByTestAttr(component, "stepper");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct number of steps in stepper", () => {
    const wrapper = findByTestAttr(component, "step");
    expect(wrapper.length).toBe(5);
  });

  it("should render correct label for the steps", () => {
    let label = component.instance().getSteps()[0].label;
    const wrapper = findByTestAttr(component, "step-label").at(0);
    expect(wrapper.text()).toBe(label);
  });

  it("should render the Provider component", () => {
    const wrapper = findByTestAttr(component, "provider-component");
    expect(wrapper.length).toBe(1);
  });

  it("should render the Cluster component", () => {
    const wrapper = findByTestAttr(component, "cluster-component");
    expect(wrapper.length).toBe(1);
  });

  it("should render the NodeGroup component", () => {
    const wrapper = findByTestAttr(component, "node-group-component");
    expect(wrapper.length).toBe(1);
  });

  it("should render the Initalize component", () => {
    const wrapper = findByTestAttr(component, "initialize-component");
    expect(wrapper.length).toBe(1);
  });

  it("should render the Plan component", () => {
    const wrapper = findByTestAttr(component, "plan-component");
    expect(wrapper.length).toBe(1);
  });

  it("on edit mode, if cluster details is updated, getProviderConfig should be called", () => {
    component.setState({ isEditMode: true });
    component.setProps({
      clusterDetails: { provider: "test_provider", region: "test_region" },
    });

    expect(getProviderConfig).toHaveBeenCalledWith("test_provider");
    expect(component.state().completeData.provider).toBe("test_provider");
    expect(component.state().completeData.region).toBe("test_region");
  });

  it("on step change, activeStep state should be updated with step number", () => {
    const providerComp = findByTestAttr(component, "provider-component");

    providerComp.props().handleChange(1);

    expect(component.state().activeStep).toBe(1);
  });

  it("on step back, activeStep should be updated and cancelled state should be false", () => {
    const clusterComp = findByTestAttr(component, "cluster-component");

    clusterComp.props().handleBack(2);

    expect(component.state().activeStep).toBe(2);
    expect(component.state().cancelled).toBeFalsy();
  });

  it("on toggling disable continue, disableContinue state should be updated", () => {
    const nodeGroupComp = findByTestAttr(component, "node-group-component");

    nodeGroupComp.props().setDisableContinue(true);

    expect(component.state().disableContinue).toBeTruthy();
  });

  it("on cancel, cancelWorkflow should be called and cancelled state should be updated to true", () => {
    component.setState({ newClusterId: 1, WorkflowName: "test" });

    const planComponent = findByTestAttr(component, "plan-component");

    planComponent.props().cancelWorkflow();

    expect(cancelWorkflow).toHaveBeenCalledWith(1, "test");
    expect(component.state().cancelled).toBeTruthy();
  });

  it("on update block info, isBlocking state should be updated to false", () => {
    const planComponent = findByTestAttr(component, "plan-component");

    planComponent.props().updateBlockInfo();

    expect(component.state().isBlocking).toBeFalsy();
  });

  it("proper message should be shown in promt", () => {
    const promtComp = component.find(Prompt);

    expect(promtComp.props().message()).toBe(
      "There are unsaved changes. Are you sure you want leave ?"
    );
  });

  it("on component unmount, clearCreateCluster should be called", () => {
    component.unmount();

    expect(clearCreateCluster).toHaveBeenCalled();
  });
});
