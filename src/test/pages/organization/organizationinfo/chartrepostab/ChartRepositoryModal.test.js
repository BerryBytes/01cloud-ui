import React from "react";
import { ChartRepositoryModal } from "../../../../../pages/organization/organizationinfo/chartrepostab/ChartRepositoryModal";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { AppConstants } from "../../../../../constants/appconstants";
import { findByTestAttr } from "../../../../../helpers/utils";
import { act } from "@testing-library/react";
import { IconButton } from "@material-ui/core";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";

configure({ adapter: new Adapter() });

const action = jest.fn();

const editObject = {
  id: "cf6dd730-8a35-4d36-86f1-1661fdf981b0",
  name: "groundhog",
  url: "https://groundhog2k.github.io/helm-charts/",
  repo_type: "helm",
  filter: "",
  organization_id: 160,
  authorization: {
    type: "Public",
    token: "",
    data: {},
  },
};

const setUp = (props = {}) => {
  let newProps = {
    editObject,
    open: true,
    action,
    ...props,
  };
  const component = shallow(
    <ChartRepositoryModal classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

describe("Chart Repository Modal unit testing", () => {
  let component;
  beforeEach(() => {
    component = setUp();
  });

  it("should render mains container", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("when name field's onChange is called, its value should be updated", async () => {
    const name = "ts";
    let nameField = findByTestAttr(component, "name-field");

    act(() => {
      nameField.props().onChange({ target: { value: "", name: "name" } });
    });

    await new Promise(resolve => {
      setTimeout(resolve);
    });

    nameField = findByTestAttr(component, "name-field");

    expect(nameField.props().value).toBe("");

    nameField.props().onChange({ target: { value: name, name: "name" } });

    nameField = findByTestAttr(component, "name-field");
    expect(nameField.props().value).toBe(name);
  });

  it("when url field's onChange is called, its value should be updated", () => {
    const validUrl = "http://test.com";
    const invalidUrl = "invalid-url";

    let urlField = findByTestAttr(component, "url-field");
    urlField.props().onChange({ target: { name: "url", value: validUrl } });

    urlField = findByTestAttr(component, "url-field");
    expect(urlField.props().value).toBe(validUrl);

    urlField.props().onChange({ target: { name: "url", value: invalidUrl } });
    urlField.props().onBlur({ target: { name: "url" } });
    urlField = findByTestAttr(component, "url-field");
    expect(urlField.props().value).toBe(invalidUrl);

    urlField.props().onChange({ target: { name: "url", value: "" } });
    urlField.props().onBlur({ target: { name: "url" } });
    urlField = findByTestAttr(component, "url-field");
    expect(urlField.props().value).toBe("");
  });

  it("when repo type field's onChange is called, its value should be updated", () => {
    const repoType = "helm";

    let repoTypeField = findByTestAttr(component, "repoType-field");

    repoTypeField
      .props()
      .onChange({ target: { name: "repoType", value: repoType } });

    repoTypeField = findByTestAttr(component, "repoType-field");
    expect(repoTypeField.props().value).toBe(repoType);
  });

  it("when repoAuth field's onChange is called, its value should be updated", () => {
    let repoAuthField = findByTestAttr(component, "repoAuth-field");

    repoAuthField.props().onChange({
      target: {
        name: "repoAuth",
        value: AppConstants.repositoryAuthTypes.PUBLIC,
      },
    });

    repoAuthField = findByTestAttr(component, "repoAuth-field");
    expect(repoAuthField.props().value).toBe(
      AppConstants.repositoryAuthTypes.PUBLIC
    );
  });

  it("when repoAuth type is CUSTOM, it should render authHeader field", () => {
    let repoAuthField = findByTestAttr(component, "repoAuth-field");

    repoAuthField.props().onChange({
      target: {
        name: "repoAuth",
        value: AppConstants.repositoryAuthTypes.CUSTOM,
      },
    });

    let authHeaderField = findByTestAttr(component, "authHeader-field");
    expect(authHeaderField).toHaveLength(1);

    authHeaderField
      .props()
      .onChange({ target: { name: "authHeader", value: "test" } });

    authHeaderField = findByTestAttr(component, "authHeader-field");
    expect(authHeaderField.props().value).toBe("test");

    authHeaderField
      .props()
      .onChange({ target: { name: "authHeader", value: "" } });

    authHeaderField = findByTestAttr(component, "authHeader-field");
    expect(authHeaderField.props().value).toBe("");
  });

  it("when repoAuth type is BASIC, it should render username and password field", () => {
    let repoAuthField = findByTestAttr(component, "repoAuth-field");

    repoAuthField.props().onChange({
      target: {
        name: "repoAuth",
        value: AppConstants.repositoryAuthTypes.BASIC,
      },
    });

    let usernameField = findByTestAttr(component, "username-field");
    expect(usernameField).toHaveLength(1);

    let passwordField = findByTestAttr(component, "password-field");
    expect(passwordField).toHaveLength(1);
  });

  describe("when repoAuth type is BASIC", () => {
    let repoAuthField;
    beforeEach(() => {
      repoAuthField = findByTestAttr(component, "repoAuth-field");

      repoAuthField.props().onChange({
        target: {
          name: "repoAuth",
          value: AppConstants.repositoryAuthTypes.BASIC,
        },
      });
    });

    it("username's value should be updated", () => {
      let usernameField = findByTestAttr(component, "username-field");

      usernameField
        .props()
        .onChange({ target: { name: "username", value: "test" } });

      usernameField = findByTestAttr(component, "username-field");
      expect(usernameField.props().value).toBe("test");

      usernameField
        .props()
        .onChange({ target: { name: "username", value: "" } });

      usernameField = findByTestAttr(component, "password-field");
      expect(usernameField.props().value).toBe("");
    });

    it("password's value should be updated", () => {
      let passwordField = findByTestAttr(component, "password-field");

      passwordField
        .props()
        .onChange({ target: { name: "password", value: "test" } });

      passwordField = findByTestAttr(component, "password-field");
      expect(passwordField.props().value).toBe("test");

      passwordField
        .props()
        .onChange({ target: { name: "password", value: "" } });

      passwordField = findByTestAttr(component, "password-field");
      expect(passwordField.props().value).toBe("");
    });

    describe("in password field", () => {
      let passwordField;
      let visibilityToggleButton;

      beforeEach(() => {
        passwordField = findByTestAttr(component, "password-field");
        visibilityToggleButton = shallow(
          passwordField.props().InputProps.endAdornment
        ).find(IconButton);
      });

      it("initially  VisibilityOff should be rendered", () => {
        const visibilityOffIcon = visibilityToggleButton.find(VisibilityOff);
        expect(visibilityOffIcon).toHaveLength(1);
      });

      it("when visibility toggle button is clicked, Visibility icon should be rendered", () => {
        visibilityToggleButton.props().onClick();

        passwordField = findByTestAttr(component, "password-field");
        visibilityToggleButton = shallow(
          passwordField.props().InputProps.endAdornment
        ).find(IconButton);

        const visibilityIcon = visibilityToggleButton.find(Visibility);
        expect(visibilityIcon).toHaveLength(1);
      });
    });
  });

  it("when repoAuth type is BEARER, it should render token field", () => {
    let repoAuthField = findByTestAttr(component, "repoAuth-field");

    repoAuthField.props().onChange({
      target: {
        name: "repoAuth",
        value: AppConstants.repositoryAuthTypes.BEARER,
      },
    });

    let tokenField = findByTestAttr(component, "token-field");
    expect(tokenField).toHaveLength(1);

    tokenField.props().onChange({ target: { name: "token", value: "test" } });

    tokenField = findByTestAttr(component, "token-field");
    expect(tokenField.props().value).toBe("test");

    tokenField.props().onChange({ target: { name: "token", value: "" } });

    tokenField = findByTestAttr(component, "token-field");
    expect(tokenField.props().value).toBe("");
  });

  it("when editObject is provided, editObject values should be inititalized in form", () => {
    let nameField = findByTestAttr(component, "name-field");
    expect(nameField.props().value).toBe(editObject.name);

    let urlField = findByTestAttr(component, "url-field");
    expect(urlField.props().value).toBe(editObject.url);

    let repoTypeField = findByTestAttr(component, "repoType-field");
    expect(repoTypeField.props().value).toBe(editObject.repo_type);

    let repoAuthField = findByTestAttr(component, "repoAuth-field");
    expect(repoAuthField.props().value).toBe(editObject?.authorization?.type);
  });

  it("when editObject is not provided, form should be initialized with default values", () => {
    component = setUp({ editObject: null });

    const nameField = findByTestAttr(component, "name-field");
    expect(nameField.props().value).toBe("");

    const urlField = findByTestAttr(component, "url-field");
    expect(urlField.props().value).toBe("");

    const repoTypeField = findByTestAttr(component, "repoType-field");
    expect(repoTypeField.props().value).toBe("helm");

    const repoAuthField = findByTestAttr(component, "repoAuth-field");
    expect(repoAuthField.props().value).toBe(
      AppConstants.repositoryAuthTypes.PUBLIC
    );

    const submitButton = findByTestAttr(component, "submit-button");
    submitButton.props().onClick();
  });

  it("on form submit", () => {
    component = setUp({
      editObject: {
        ...editObject,
        authorization: {
          type: AppConstants.repositoryAuthTypes.BASIC,
          data: { username: "username", password: "password" },
        },
      },
    });

    let submitButton = findByTestAttr(component, "submit-button");
    submitButton.props().onClick();

    component = setUp({
      editObject: {
        ...editObject,
        authorization: {
          type: AppConstants.repositoryAuthTypes.CUSTOM,
          data: { header: "header" },
        },
      },
    });

    submitButton = findByTestAttr(component, "submit-button");
    submitButton.props().onClick();

    component = setUp({
      editObject: {
        ...editObject,
        authorization: {
          type: AppConstants.repositoryAuthTypes.BEARER,
          data: { token: "token" },
        },
      },
    });

    submitButton = findByTestAttr(component, "submit-button");
    submitButton.props().onClick();
  });
});
