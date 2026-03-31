import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { CreateAppMaster } from "../../../../pages/environment/createenvironment/CreateAppMaster";
import DeploymentForm from "../../../../components/deploymentformbody/DeploymentForm";
import { CreateApp_TemplateTypes } from "../../../../constants/enums";
import { Prompt } from "react-router-dom";

configure({ adapter: new Adapter() });

const fetchAppDetails = jest.fn();
const clearPluginVersionConfig = jest.fn();
const clearPlugInVersions = jest.fn();
const clearPluginDetails = jest.fn();
const clearAppdetail = jest.fn();
const clearBranches = jest.fn();
const goBack = jest.fn();
const fetchResources = jest.fn();
const fetchAppAvailableResource = jest.fn();
const fetchPluginDetailsById = jest.fn();
const fetchPluginsVersionAction = jest.fn();
const fetchGITBranches = jest.fn();

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    t: key => key,
    match: { params: {} },
    fetchAppDetails,
    clearPluginVersionConfig,
    clearPlugInVersions,
    clearPluginDetails,
    clearAppdetail,
    clearBranches,
    history: { goBack },
    appDetails: {},
    fetchResources,
    fetchAppAvailableResource,
    fetchPluginDetailsById,
    fetchPluginsVersionAction,
    fetchGITBranches,
  };
  let comp = shallow(<CreateAppMaster {...initialProps} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("Create App Master", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("on component mount, fetchAppDetails should be called", () => {
    expect(fetchAppDetails).toHaveBeenCalled();
  });

  it("on component unmount, clearing functions should be called", () => {
    component.unmount();

    expect(clearPluginVersionConfig).toHaveBeenCalled();
    expect(clearPlugInVersions).toHaveBeenCalled();
    expect(clearPluginDetails).toHaveBeenCalled();
    expect(clearAppdetail).toHaveBeenCalled();
    expect(clearBranches).toHaveBeenCalled();
  });

  it("should render three steps in the stepper ", () => {
    const wrapper = findByTestAttr(component, "step");
    expect(wrapper.length).toBe(3);
  });

  it("should display 'Initials' label in first stepper button ", () => {
    const wrapper = findByTestAttr(component, "step-btn").at(0);
    expect(wrapper.text()).toBe("Initials");
  });

  it("should display 'Generals' label in second stepper button ", () => {
    const wrapper = findByTestAttr(component, "step-btn").at(1);
    expect(wrapper.text()).toBe("Generals");
  });

  it("should display 'Resources' label in first stepper button ", () => {
    const wrapper = findByTestAttr(component, "step-btn").at(2);
    expect(wrapper.text()).toBe("Resources");
  });

  it("should render 'Template' step and have correct active step", () => {
    component.setState({ activeStep: 0 });
    const template = findByTestAttr(component, "template-step");
    expect(template.length).toBe(1);
    expect(template.props().activeStep).toBe(0);
  });

  it("on Template step handleChange, activeStep state should be updated", () => {
    component.setState({ activeStep: 0 });
    const templateStep = findByTestAttr(component, "template-step");

    templateStep.props().handleChange(1);

    expect(component.state().activeStep).toBe(1);
  });
  
  it("should render 'Generals' step and have correct active step", () => {
    component.setState({ activeStep: 1, completeData: { application_id: 1 } });
    const generals = findByTestAttr(component, "generals-step");
    expect(generals.length).toBe(1);
    expect(generals.props().activeStep).toBe(1);
  });

  it("should render 'Resources' step and have correct active step", () => {
    component.setState({ activeStep: 2, completeData: { application_id: 1 } });
    const resources = findByTestAttr(component, "resources-step");
    expect(resources.length).toBe(1);
    expect(resources.props().activeStep).toBe(2);
  });

  it("on Resource step updateBlockInfo, isBlocking state should be set to false", () => {
    component.setState({ activeStep: 2, completeData: { application_id: 1 } });
    const resourcesStep = findByTestAttr(component, "resources-step");

    resourcesStep.props().updateBlockInfo();

    expect(component.state().isBlocking).toBeFalsy();
  });

  it("on clicking back button, goBack should be called", () => {
    const backButton = findByTestAttr(component, "backButton");

    backButton.props().onClick();

    expect(goBack).toHaveBeenCalled();
  });

  it("if template_type state is 1, deployment form should be rendered", () => {
    component.setState({ template_type: 1 });

    const deploymentForm = component.find(DeploymentForm);
    expect(deploymentForm).toHaveLength(1);
  });

  it("on clicking step button, activeStep should be updated in state", () => {
    const stepButton = findByTestAttr(component, "step-btn").first();

    stepButton.props().onClick();

    expect(component.state().activeStep).toBe(0);
  });

  it("when chart_id is available in appDetails of updated prop, template_type state should be set to 1", () => {
    component.setProps({ appDetails: { id: 9, chart_id: 9 } });

    expect(component.state().template_type).toBe(1);
  });

  it("if app is of default service type,fetchPluginDetailsById, fetchPluginsVersionAction, fetchResources and fetchAppAvailableResource should be called", () => {
    component = setup({ appDetails: { id: 999 } });

    component.setProps({
      appDetails: {
        id: 1,
        name: "test",
        service_type: CreateApp_TemplateTypes.default,
        cluster: { region: "region", zone: "zone" },
        project: { name: "test" },
        project_id: 1,
        plugin_id: 111
      },
    });

    expect(fetchPluginDetailsById).toHaveBeenCalled();
    expect(fetchPluginsVersionAction).toHaveBeenCalled();
    expect(fetchResources).toHaveBeenCalled();
    expect(fetchAppAvailableResource).toHaveBeenCalled();
  });

  it("if app is of git service type,fetchPluginDetailsById, fetchPluginsVersionAction, fetchResources, fetchAppAvailableResource and fetchGITBranches should be called", () => {
    component = setup({ appDetails: { id: 999 } });

    component.setProps({
      appDetails: {
        id: 1,
        name: "test",
        service_type: CreateApp_TemplateTypes.git,
        cluster: { region: "region", zone: "zone" },
        project: { name: "test" },
        project_id: 1,
      },
    });

    expect(fetchPluginDetailsById).toHaveBeenCalled();
    expect(fetchPluginsVersionAction).toHaveBeenCalled();
    expect(fetchResources).toHaveBeenCalled();
    expect(fetchAppAvailableResource).toHaveBeenCalled();
    expect(fetchGITBranches).toHaveBeenCalled();
  });

  it("if app is of cr service type,fetchPluginDetailsById, fetchPluginsVersionAction, fetchResources, fetchAppAvailableResource and fetchGITBranches should be called and activeStep state should be set to 1", () => {
    component = setup({ appDetails: { id: 999 } });

    component.setProps({
      appDetails: {
        id: 1,
        service_type: CreateApp_TemplateTypes.cr,
      },
    });

    expect(fetchPluginDetailsById).toHaveBeenCalled();
    expect(fetchPluginsVersionAction).toHaveBeenCalled();
    expect(fetchResources).toHaveBeenCalled();
    expect(fetchAppAvailableResource).toHaveBeenCalled();
    expect(fetchGITBranches).toHaveBeenCalled();

    expect(component.state().activeStep).toBe(1);
  });

  it("proper message should be rendered in prompt", () => {
    const prompt = component.find(Prompt);

    expect(prompt.props().message()).toBe("CronJob.CronJobList.errorMessage");
  });
});
