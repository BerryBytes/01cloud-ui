import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { AddonInstallFormNew } from "../../../../../../pages/environment/environmentinfo/addonstab/addonintallform/AddonInstallForm_New";

configure({ adapter: new Adapter() });

const fetchPluginVersions = jest.fn();
const fetchPlugInVersionConfig = jest.fn();
const fetchResources = jest.fn();
const fetchProjectDetails = jest.fn();
const fetchProjectUsedResources = jest.fn();
const handleContinue = jest.fn();
const clearPluginVersionConfig = jest.fn();
const clearPlugInVersions = jest.fn();
const clearProjectDetails = jest.fn();
const clearProjectUsedResources = jest.fn();

const setUp = (props = {}, state) => {
  let newProps = {
    classes: {},
    t: jest.fn(),
    fetchPluginVersions,
    fetchPlugInVersionConfig,
    fetchResources,
    fetchProjectDetails,
    fetchProjectUsedResources,
    handleContinue,
    clearPluginVersionConfig,
    clearPlugInVersions,
    clearProjectDetails,
    clearProjectUsedResources,
    addon: {
      min_cpu: "1",
      min_memory: "1",
    },
    projectDetails: {},
  };
  const component = shallow(<AddonInstallFormNew {...newProps} {...props} />);
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

describe("EnvironmentInfo Unit Test", () => {
  let component;

  beforeEach(() => {
    component = setUp({}, {});
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("on component mount, if currentProject is available, fetchProjectDetails should be called", () => {
    component = setUp({ currentProject: 1 });

    expect(fetchProjectDetails).toHaveBeenCalledWith(1);
  });

  it("on component mount, if resources list is available, it should be updated in state", () => {
    component = setUp({ resourcesList: [{ memory: 2, cores: 2 }] });

    expect(component.state().selectedResourceObject).toStrictEqual({
      memory: 2,
      cores: 2,
    });
  });

  it("on component mount, if envAddon is available, fetchProjectDetails should be called", () => {
    component = setUp({
      resourcesList: [{ memory: 2, cores: 2 }],
      envAddon: {
        resource_id: "1",
        version: { name: "test_version" },
        variables: {},
        resource: {
        id: "1",
        },
      },
    });

    expect(component.state().selectedVersion).toBe("test_version");
  });

  it("on component prop update if version list is available, fetchPlugInVersionConfig should be called", () => {
    component.setState({ selectedVersion: "test" });
    component.setProps({ versionsList: { id: 1 }, projectDetails: {} });

    expect(fetchPlugInVersionConfig).toHaveBeenCalledWith(1);
  });

  it("on component prop update if resource list is available, it should be updated in state", () => {
    component.setProps({ resourcesList: [{ memory: 2, cores: 2 }] });

    expect(component.state().selectedResourceObject).toStrictEqual({
      memory: 2,
      cores: 2,
    });
  });

  it("on component prop update if project details is available, fetchProjectUsedResources should be called", () => {
    component.setProps({ currentProject: 1 });
    component.setProps({ projectDetails: { id: 1 } });

    expect(fetchProjectUsedResources).toHaveBeenCalledWith(1);
  });

  it("on component prop update if project used resources is available, fetchProjectUsedResources should be called", () => {
    component.setProps({
      projectDetails: { id: 1, subscription: { memory: 2, cores: 2 } },
    });
    component.setProps({ projectUsedResources: { memory: 1, core: 1 } });

    expect(component.state().availableResource).toStrictEqual({
      memory: 1,
      cores: 1,
    });
  });

  it("should render the version selection input dropdown without fail", () => {
    const wrapper = findByTestAttr(component, "version-select");
    expect(wrapper.length).toBe(1);
  });

  it("on version change in the dropdown, it should be updated in state", () => {
    component.setProps({
      versionsList: { versions: [{ versions: [{ id: 1, name: "test" }] }] },
      projectDetails: {},
    });

    const versionSelect = findByTestAttr(component, "version-select");
    versionSelect.props().onChange({ target: { value: "test" } });

    expect(component.state().selectedVersion).toBe("test");
    expect(component.state().versionError).toBe("");
    expect(handleContinue).toHaveBeenCalled();

    versionSelect.props().onChange({ target: { value: "" } });

    expect(component.state().selectedVersion).toBe("");
    expect(component.state().versionError).toBe("Invalid Version");
    expect(handleContinue).toHaveBeenCalled();
  });

  it("should render the resources selection input dropdown without fail", () => {
    const wrapper = findByTestAttr(component, "resource-select");
    expect(wrapper.length).toBe(1);
  });

  it("on resource change in the dropdown, it should be updated in state", () => {
    component.setProps({ resourcesList: [{ memory: 2, cores: 2, id: "1" }] });

    const resourceSelect = findByTestAttr(component, "resource-select");
    resourceSelect.props().onChange({ target: { value: "1" } });

    expect(component.state().selectedResource).toBe("1");
    expect(component.state().selectedResourceObject).toStrictEqual({
      memory: 2,
      cores: 2,
      id: "1",
    });
  });

  it("should render the plugin config form without fail", () => {
    const wrapper = findByTestAttr(component, "plugin-form");
    expect(wrapper.length).toBe(1);
  });

  it("on plugin confirm form change, variables should be updated in state", () => {
    const pluginForm = findByTestAttr(component, "plugin-form");

    pluginForm.props().handleValueChange({ db: { user: "admin" } });

    expect(component.state().variables).toStrictEqual({
      db: { user: "admin" },
    });
  });

  it("on component unmount, it should call clearing functions", () => {
    component.unmount();

    expect(clearPluginVersionConfig).toHaveBeenCalled();
    expect(clearPlugInVersions).toHaveBeenCalled();
    expect(clearProjectDetails).toHaveBeenCalled();
    expect(clearProjectUsedResources).toHaveBeenCalled();
  });
});
