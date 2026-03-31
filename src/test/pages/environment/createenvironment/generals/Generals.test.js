import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { Generals } from "../../../../../pages/environment/createenvironment/generals/Generals";
import Scripts from "../../../../../components/scripts/Scripts";
import PluginConfigForm from "../../../../../components/pluginconfigform/PluginConfigForm";
import DeploymentStrategy from "../../../../../components/cddeployment/DeploymentStrategy";

configure({ adapter: new Adapter() });

const fetchPlugInVersionConfig = jest.fn();
const handleChange = jest.fn();
const goBack = jest.fn();
const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    getCronImages: jest.fn(),
    getSettingVariableConfig: jest.fn(),
    fetchLoggerConfigDetails: jest.fn(),
    activeStep: 0,
    completeData: {},
    fetchPlugInVersionConfig,
    handleChange,
    goBack,
    settingConfig:
    {
      "properties":
      {
        "executionTime":
        {
          "description": "set execution time for running web script",
          "title": "Execution Time", "type": "string", "value": "15"
        },
        "uploadSizeMb": {
          "description": "set upload size for web uploads",
          "title": "Upload Size", "type": "string", "value": "8"
        }
      }, "type": "object"
    },
    ...props,
  };
  let comp = shallow(<Generals {...initialProps} t={() => ""} />);
  comp.setState({ ...state, currentStep: 0 });
  return comp;
};

describe("Create Environment: Generals", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("when version id is updated, fetchPlugInVersionConfig should be called", () => {
    component.setProps({ completeData: { versionId: 111 } });

    expect(fetchPlugInVersionConfig).toHaveBeenCalled();
  });

  it("should the 'Quick Installation' card without error", () => {
    const wrapper = findByTestAttr(component, "quick-card");
    expect(wrapper.length).toBe(1);
  });

  describe("Quick Installation is selected", () => {
    beforeEach(() => {
      const quickInstallationCard = findByTestAttr(component, "quick-card");
      quickInstallationCard.props().onClick();
    });

    it("on clicking 'Quick Installation' card, selected installation type state should be updated", () => {
      const quickInstallationCard = findByTestAttr(component, "quick-card");
      quickInstallationCard.props().onClick();

      expect(component.state().selectedInstallationType).toBe(1);
      expect(component.state().deployment_strategy).toBe(null);
    });

    it("should not render the Card to enter System variables if custom installation is not selected", () => {
      const wrapper = findByTestAttr(component, "system-const-card");
      expect(wrapper.length).toBe(0);
    });
  });

  it("should the 'Custom Installation' card without error", () => {
    const wrapper = findByTestAttr(component, "custom-card");
    expect(wrapper.length).toBe(1);
  });

  describe("Custom Installation is selected", () => {
    beforeEach(() => {
      const customInstallationCard = findByTestAttr(component, "custom-card");
      customInstallationCard.props().onClick();

      component.update();
    });

    it("on clicking'Custom Installation' card, selectedInstallationType state should be updated", () => {
      expect(component.state().selectedInstallationType).toBe(2);
      expect(component.state().deployment_strategy).not.toBe(null);
    });

    it("should render the Card to enter System variables once custom installation is selected", () => {
      const wrapper = findByTestAttr(component, "system-const-card");
      expect(wrapper.length).toBeGreaterThanOrEqual(1);
    });

    it("on system variables change, system variables state should be updated", () => {
      const sysConstCard = findByTestAttr(component, "system-const-card");
      const pluginConfigFormComp = sysConstCard.find(PluginConfigForm);

      pluginConfigFormComp.props().handleValueChange(
        {
          service: {
            TargetPort: "3000",
          },
        },
        []
      );

      expect(component.state().systemVariables).toStrictEqual({
        service: {
          TargetPort: "3000",
        },
      });
    });

    it("on deployment strategy change", () => {
      component.setProps({ completeData: { service_type: 1 } });

      const deploymentStrategyComp = component.find(DeploymentStrategy);

      deploymentStrategyComp
        .props()
        .handleChange({ maxSurge: 4, maxUnavailable: 2 }, "rollingType", []);

      expect(component.state().deployment_strategy).toStrictEqual({
        rollingType: { maxSurge: 4, maxUnavailable: 2 },
      });
    });

    describe("Environment Variables card", () => {
      beforeEach(() => {
        component = setup(
          { completeData: { service_type: 1 } },
          { selectedInstallationType: 2 }
        );
      });

      it("should render the Card to enter Environment variables if git repo data is available", () => {
        component = setup(
          { completeData: { gitRepository: "repo-link", service_type: 2 } },
          { selectedInstallationType: 2 }
        );
        const wrapper = findByTestAttr(component, "env-var-card");
        expect(wrapper.length).toBe(1);
      });





        


      it("should render the environment variables table without fail", () => {
        const wrapper = findByTestAttr(component, "env-var-table");
        expect(wrapper.length).toBe(1);
      });

      it("should render correct key of the environment variables as provided", () => {
        component.setState({ variables: [{ key: "my-key" }] });
        const wrapper = findByTestAttr(component, "env-var-key").at(0);
        expect(wrapper.props().value).toBe("my-key");
      });

      it("should render correct value of the environment variables as provided", () => {
        component.setState({ variables: [{ value: "my-value" }] });
        const wrapper = findByTestAttr(component, "env-var-value").at(0);
        expect(wrapper.props().value).toBe("my-value");
      });










    });

    describe("when env variable is available", () => {
      beforeEach(() => {
        component = setup(
          { completeData: { service_type: 1 } },
          {
            variables: [
              {
                id: 1,
                key: "my-key1",
                value: "my-value1",
                isProtected: true,
                isShowPassword: false,
              },
              { id: 2, key: "my-key2", value: "my-value2" },
            ],
            selectedInstallationType: 2,
          }
        );
      });

      it("on env var key change, variables state should be updated", () => {
        const envVarKey = findByTestAttr(component, "env-var-key").first();

        envVarKey.props().onChange({ target: { value: "testKey", name: "1" } });

        expect(component.state().variables[0]).toStrictEqual({
          id: 1,
          key: "testKey",
          value: "my-value1",
          isError: "",
          isProtected: true,
          isShowPassword: false,
        });
      });

      it("on env var value change, variables state should be updated", () => {
        const envVarValue = findByTestAttr(component, "env-var-value").first();

        envVarValue
          .props()
          .onChange({ target: { value: "testValue", name: "1" } });

        expect(component.state().variables[0]).toStrictEqual({
          id: 1,
          key: "my-key1",
          value: "testValue",
          isProtected: true,
          isShowPassword: false,
        });
      });

      it("on env var protected toggle, variable protected state should be updated", () => {
        const varProtectedToggle = findByTestAttr(
          component,
          "var-protected-toggle"
        ).first();

        varProtectedToggle.props().onChange({ target: { checked: false } });

        expect(component.state().variables[0].isProtected).toBeFalsy();
      });

      it("on password visibility toggle", () => {
        const envVarValue = findByTestAttr(component, "env-var-value").first();

        const passwordVisibilityToggle = findByTestAttr(
          shallow(envVarValue.props().InputProps.endAdornment),
          "password-visibility-toggle"
        );

        passwordVisibilityToggle.props().onClick();

        expect(component.state().variables[0].isShowPassword).toBeTruthy();
      });

      it("on clicking remove var button, env var should be removed from state", () => {
        const removeUserVarButton = findByTestAttr(component,"remove-user-var").first();

        removeUserVarButton.props().onClick();

        expect(component.state().variables).toHaveLength(1);
      });
    });

    describe("Triggers card", () => {
      beforeEach(() => {
        component = setup(
          { completeData: { gitRepository: "repo-link", service_type: 1 } },
          { selectedInstallationType: 2 }
        );
      });

      it("should render the Triggers card without fail", () => {
        const wrapper = findByTestAttr(component, "triggers-card");
        expect(wrapper.length).toBe(1);
      });

      it("should render the 'Prevent build' switch inside triggers card without fail", () => {
        const wrapper = findByTestAttr(component, "prevent-build-switch");
        expect(wrapper.length).toBe(1);
      });

      it("on prevent build switch change, state should be updated", () => {
        const preventBuildSwitch = findByTestAttr(
          component,
          "prevent-build-switch"
        );

        const preventBuildSwitchField = findByTestAttr(
          shallow(preventBuildSwitch.props().control),
          "prevent-build-switch-field"
        );

        preventBuildSwitchField.props().onChange({ target: { checked: true } });

        expect(component.state().prevent_default_build).toBeTruthy();
      });

      it("should render the 'Push' switch inside triggers card without fail", () => {
        const wrapper = findByTestAttr(component, "push-switch");
        expect(wrapper.length).toBe(1);
      });

      it("on push switch change", () => {
        const pushSwitchControl = findByTestAttr(component, "push-switch");

        const pushSwitchField = findByTestAttr(
          shallow(pushSwitchControl.props().control),
          "push-switch-field"
        );

        pushSwitchField
          .props()
          .onChange({ target: { checked: true, name: "test" } });

        expect(component.state().triggers.test).toBeTruthy();
      });

      it("should render the 'Tag' switch inside triggers card without fail", () => {
        const wrapper = findByTestAttr(component, "tag-switch");
        expect(wrapper.length).toBe(1);
      });
    });

    describe("service type is git", () => {
      beforeEach(() => {
        component = setup(
          { completeData: { gitRepository: "repo-link", service_type: 1 } },
          { selectedInstallationType: 2 }
        );
      });

      it("should render the init container for startup scripts input", () => {
        const wrapper = findByTestAttr(component, "init-container");
        expect(wrapper.length).toBe(1);
      });

      it("on init container change, init container state should be updated", () => {
        const initContainers = [
          {
            name: "test-job",
            command: "test",
            image: "busybox",
            id: 1,
            active: true,
          },
        ];

        const initContainerComp = findByTestAttr(component, "init-container");

        initContainerComp.props().handleChange(initContainers);

        expect(component.state().initContainers).toBe(initContainers);
      });

      it("on scripts change, state should be updated", () => {
        const envScripts = component.find(Scripts);

        envScripts.props().onChange({
          run: "",
          build: "test",
        });

        expect(component.state().scripts).toStrictEqual({
          run: "",
          build: "test",
        });
      });
    });
  });

  it("should render the 'Continue' button without fail", () => {
    const wrapper = findByTestAttr(component, "continue-btn");
    expect(wrapper.length).toBe(1);
  });

  it("on clicking back button, goBack should be called", () => {
    const backButton = findByTestAttr(component, "back-btn");

    backButton.props().onClick();

    expect(goBack).toHaveBeenCalled();
  });

  it("on clicking 'Continue' button, handleChange should be called", () => {
    component = setup(
      { completeData: { service_type: 1 } },
      {
        selectedInstallationType: 2,
        variables: [{ id: 1, key: "testKey", value: "testValue" }],
        deployment_strategy: {
          rollingType: { maxSurge: 4, maxUnavailable: 2 },
        },
      }
    );

    const continueButton = findByTestAttr(component, "continue-btn");
    continueButton.props().onClick();

    expect(handleChange).toHaveBeenCalled();
  });

  it("if fetchingPluginVersionConfig is true, loader should be rendered", () => {
    component.setProps({ fetchingPluginVersionConfig: true });

    const fetchingPluginVersionConfigLoader = findByTestAttr(
      component,
      "fetchingPluginVersionConfig-loader"
    );

    expect(fetchingPluginVersionConfigLoader).toHaveLength(1);
  });
});
