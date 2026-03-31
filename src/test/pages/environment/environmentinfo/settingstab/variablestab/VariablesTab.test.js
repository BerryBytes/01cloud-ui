import React from "react";
import { shallow } from "enzyme";
import { VariablesTab } from "../../../../../../pages/environment/environmentinfo/settingstab/variablestab/VariablesTab";
import { findByTestAttr } from "../../../../../../helpers/utils";
import UserVariablesTable from "../../../../../../components/uservariablestable/UserVariablesTable";
import { CreateApp_TemplateTypes } from "../../../../../../constants/enums";
import ConfirmActionPopup from "../../../../../../components/confirmactionpopup/ConfirmActionPopup";

const fetchEnvVariables = jest.fn();
const fetchPlugInVersionConfig = jest.fn();
const clearPluginVersionConfig = jest.fn();
const updateEnvVariables = jest.fn();
const fetchProjectDetailForEnv=jest.fn()
const environmentVariables = {
  system_variables: {
    service: {
      TargetPort: "3000",
    },
    clients_fqdn: "",
  },
  user_variables: [
    {
      key: "PORT",
      type: "normal",
      value: "3000",
    },
  ],
};

const setup = (props = {}) => {
  const initialProps = {
    t: key => key,
    fetchEnvVariables,
    fetchPlugInVersionConfig,
    clearPluginVersionConfig,
    updateEnvVariables,
    fetchProjectDetailForEnv,
    getSettingVariableConfig: jest.fn(),
    ...props,
  };

  return shallow(<VariablesTab {...initialProps} classes={{}} />);
};

describe("VariablesTab test", () => {
  let component;

  beforeEach(() => {
    component = setup({ environmentDetails: {
      name: "test",
      application: {
        project_id:1,

        plugin: {
          image: "test/path",
        },
      },
    }});
  });

  it("on component mount, fetchEnvVariables and fetchPlugInVersionConfig should be called", () => {
    expect(fetchEnvVariables).toHaveBeenCalled();
    expect(fetchPlugInVersionConfig).toHaveBeenCalled();
  });

  it("if environment variables is available in props, variables should be updated in component state", () => {
    component.setProps({ environmentVariables });

    expect(component.state().systemVariables[0].key).toBe("service.TargetPort");
    expect(component.state().systemVariables[0].value).toBe("3000");
    expect(component.state().systemVariables[1].key).toBe("clients_fqdn");
    expect(component.state().systemVariables[1].value).toBe("");
    expect(component.state().userVariables[0].key).toBe("PORT");
    expect(component.state().userVariables[0].value).toBe("3000");
  });

  it("on user variables table save, variable should be updated in state and confirm popup should be opened", () => {
    const userVariablesTable = component.find(UserVariablesTable);

    userVariablesTable.props().handleSave(environmentVariables.user_variables);

    expect(component.state().vars).toStrictEqual(
      environmentVariables.user_variables
    );
    expect(component.state().popupOpen).toBeTruthy();
  });

  it("if environment is of service type other than template, user variable should be supported", () => {
    component.setProps({
      environmentDetails: { service_type: CreateApp_TemplateTypes.default },
    });

    let userVariablesTable = component.find(UserVariablesTable);

    expect(userVariablesTable.props().supportUserVariable).toBeFalsy();

    component.setProps({
      environmentDetails: { service_type: CreateApp_TemplateTypes.git },
    });

    userVariablesTable = component.find(UserVariablesTable);

    expect(userVariablesTable.props().supportUserVariable).toBeTruthy();
  });

  it("on agree in confirm action popup, updateEnvVariables should be called and popup should be closed", () => {
    component.setState({
      vars: environmentVariables.user_variables,
    });
    component.setProps({ environmentDetails: { id: 1 } });

    const confirmActionPopup = component.find(ConfirmActionPopup);

    confirmActionPopup.props().handleAgree();

    expect(updateEnvVariables).toHaveBeenCalledWith(
      1,
      environmentVariables.user_variables
    );

    expect(component.state().popupOpen).toBeFalsy();
  });

  it("on disagree in confirm action popup,  popup should be closed", () => {
    const confirmActionPopup = component.find(ConfirmActionPopup);

    confirmActionPopup.props().handleDisAgree();

    expect(component.state().popupOpen).toBeFalsy();
  });

  it("when updatingVariables is true, updating variable loader should be rendered", () => {
    component.setProps({ updatingVariables: true });

    const updatingVarLoader = findByTestAttr(component, "updatingVar-loader");

    expect(updatingVarLoader).toHaveLength(1);
  });

  it("when fetchingEnvVar is true, fetching variable loader should be rendered", () => {
    component.setProps({ fetchingEnvVar: true });

    const fetchingVarLoader = findByTestAttr(component, "fetchingVar-loader");

    expect(fetchingVarLoader).toHaveLength(1);
  });

  it("on component unmount, clearPluginVersionConfig should be called", () => {
    component.unmount();

    expect(clearPluginVersionConfig).toHaveBeenCalled();
  });
});
