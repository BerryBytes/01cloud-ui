import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import {
  UserVariablesTable,
  CopyIcon,
} from "../../../components/uservariablestable/UserVariablesTable";
import { BrowserRouter as Router, Prompt } from "react-router-dom";
import { act } from "@testing-library/react";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";

configure({ adapter: new Adapter() });

const userVariables = [
  { id: 2, key: "PORT", value: "80808", isError: "" },
  {
    id: 1,
    key: "API_KEY",
    value: "SDFNF5445NXHDF998DF9",
    isProtected: true,
    isShowPassword: false,
  },
];

const systemVariables = [
  {
    id: 0,
    isProtected: true,
    isShowPassword: false,
    key: "mariadb.db.pass",
    value: "7e0ce731-6c2c-40a4-9205-43079f02f37b",
  },
  {
    id: 1,
    isProtected: undefined,
    isShowPassword: false,
    key: "mariadb.db.user",
    value: "mariadb_user",
  },
];

const handleSave = jest.fn();

jest.useFakeTimers();
jest.spyOn(global, "setTimeout");

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    userVariables,
    systemVariables: [],
    supportUserVariable: true,
    role: { name: "Admin" },
    envDetails: { id: 1, apply_immediately: true },
    handleSave,
  };

  let comp = shallow(<UserVariablesTable {...initialProps} {...props} />);
  comp.setState({ ...state });
  return comp;
};

const setupCopyIcon = (props = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    userVariables,
    systemVariables: [],
    supportUserVariable: true,
    role: { name: "Admin" },
    envDetails: { id: 1, apply_immediately: true },
    handleSave,
    ...props,
  };

  return shallow(<CopyIcon {...initialProps} />);
};

const setupMount = (props = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    userVariables,
    systemVariables: [],
    supportUserVariable: true,
    role: { name: "Admin" },
    envDetails: { id: 1, apply_immediately: true },
    ...props,
  };

  return mount(
    <Router>
      <UserVariablesTable {...initialProps} />
    </Router>
  );
};

describe("UserVariablesTable Component", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render bulk edit switch without fail", () => {
    const wrapper = shallow(
      findByTestAttr(component, "bulk-edit-form").props().control
    );
    expect(wrapper.length).toBe(1);
  });

  it("should not render bulk variables editor if not in bulk edit mode", () => {
    const editor = findByTestAttr(component, "bulk-editor");
    expect(editor.length).toBe(0);
  });

  describe("when bulk-edit switch is changed", () => {
    beforeEach(() => {
      const bulkSwitch = shallow(
        findByTestAttr(component, "bulk-edit-form").props().control
      );
      bulkSwitch.simulate("change");
    });

    it("should render bulk variables editor", () => {
      const editor = findByTestAttr(component, "bulk-editor");
      expect(editor.length).toBe(1);
    });

    it("on bulk variables editor change", () => {
      const editor = findByTestAttr(component, "bulk-editor");

      editor.props().onChange("test_key=test_value");

      expect(component.state().bulkVars).toBe("test_key=test_value");
    });
  });

  it("if duplicate data is passed in user variables, duplicate key error should be passed to bulk editor annotation", () => {
    component.setProps({
      userVariables: [
        { id: 0, key: "PORT", value: "80808" },
        { id: 1, key: "API_KEY", value: "SDFNF5445NXHDF998DF9" },
        { id: 2, key: "API_KEY", value: "SDFNF5445NXHDF998DF9" },
      ],
    });

    const bulkSwitch = shallow(
      findByTestAttr(component, "bulk-edit-form").props().control
    );
    bulkSwitch.simulate("change");

    const editor = findByTestAttr(component, "bulk-editor");

    expect(editor.props().annotations).toStrictEqual([
      { row: 1, column: 1, type: "error", text: "Duplicate key Error" },
      { row: 2, column: 2, type: "error", text: "Duplicate key Error" },
    ]);
  });

  it("should not render the 'Apply Immediately' switch if not environment module", () => {
    const wrapper = findByTestAttr(component, "apply-immediately-form");
    expect(wrapper.length).toBe(0);
  });

  describe("if updateModule is 'environment'", () => {
    beforeEach(() => {
      component.setProps({ updateModule: "environment" });
    });

    it("should render the 'Apply Immediately' switch", () => {
      const wrapper = shallow(
        findByTestAttr(component, "apply-immediately-form").props().control
      );
      expect(wrapper.length).toBe(1);
    });

    it("on clicking apply immediately switch, if apply_immediately and checked value is same, applyChanged state should be false", () => {
      component.setProps({ envDetails: { apply_immediately: true } });
      const applyImmediatelySwitch = shallow(
        findByTestAttr(component, "apply-immediately-form").props().control
      );

      applyImmediatelySwitch.props().onChange({ target: { checked: true } });

      expect(component.state().apply_immediately).toBeTruthy();
      expect(component.state().applyChanged).toBeFalsy();
    });

    it("on clicking apply immediately switch, if apply_immediately and checked value is not same, applyChanged state should be true", () => {
      component.setProps({ envDetails: { apply_immediately: false } });
      const applyImmediatelySwitch = shallow(
        findByTestAttr(component, "apply-immediately-form").props().control
      );

      applyImmediatelySwitch.props().onChange({ target: { checked: true } });

      expect(component.state().apply_immediately).toBeTruthy();
      expect(component.state().applyChanged).toBeTruthy();
    });
  });

  it("should not render the 'Add Variable' button if not authorized", () => {
    component.setProps({ role: { name: "" } });
    const wrapper = findByTestAttr(component, "add-var-btn");
    expect(wrapper.length).toBe(0);
  });

  it("should not render the 'Save' button if not authorized", () => {
    component.setProps({ role: { name: "" } });
    const wrapper = findByTestAttr(component, "save-btn");
    expect(wrapper.length).toBe(0);
  });

  it("should render the 'Add Variable' button if authorization available", () => {
    const wrapper = findByTestAttr(component, "add-var-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should render the 'Save' button if authorization available", () => {
    const wrapper = findByTestAttr(component, "save-btn");
    expect(wrapper.length).toBe(0);
  });








  it("should not render the table for system variables if no system variables available", () => {
    component.setProps({ systemVariables: [] });
    const wrapper = findByTestAttr(component, "system-var-table");
    expect(wrapper.length).toBe(0);
  });

  it("should render delete icon for user variables", () => {
    const deleteIcon = findByTestAttr(component, "userVariable-delete-icon");

    expect(deleteIcon).toHaveLength(userVariables.length);
  });

  it("on user variable delete, user row id should be updated in state", () => {
    const deleteIcon = findByTestAttr(
      component,
      "userVariable-delete-icon"
    ).first();
    if (userVariables[0].id) {
      deleteIcon.props().onClick();

      expect(component.state().userVariables).toHaveLength(
        userVariables.length - 1
      );
    } else {
      deleteIcon.props().onClick();

      expect(component.state().userVariables).toHaveLength(
        userVariables.length
      );
    }
  });

  describe("when system variables are available", () => {
    beforeEach(() => {
      component.setProps({
        updateModule: "environment",
        systemVariables,
      });
    });

    it("should render system variables table if system variables are available", () => {
      const wrapper = findByTestAttr(component, "system-var-table");
      expect(wrapper.length).toBe(1);
    });

    it("on system variable key change,it should be updated in state", () => {
      const systemVariableKeyInput = findByTestAttr(
        component,
        "systemVariable-key-input"
      ).first();

      systemVariableKeyInput
        .props()
        .onChange({ target: { name: "0", value: "test" } });

      expect(component.state().systemVariables[0].key).toBe("test");
    });

    it("on system variable value change,it should be updated in state", () => {
      const systemVariableValueInput = findByTestAttr(
        component,
        "systemVariable-value-input"
      ).first();

      systemVariableValueInput
        .props()
        .onChange({ target: { name: "0", value: "test" } });

      expect(component.state().systemVariables[0].value).toBe("test");
    });
  });

  it("should display correct number of user variables table row", () => {
    component.setState({ bulkEdit: false });

    const wrapper = findByTestAttr(component, "var-row");
    expect(wrapper.length).toBe(2);
  });

  it("should add empty variable row after 'Add Variable' button is clicked", () => {
    const previousLength = findByTestAttr(component, "var-row").length;
    const addBtn = findByTestAttr(component, "add-var-btn");
    addBtn.simulate("click");
    const rows = findByTestAttr(component, "var-row");
    expect(rows.length === previousLength + 1).toBe(true);
  });

  describe("Each variable row", () => {
    it("should render input field to enter variable key", () => {
      const wrapper = findByTestAttr(component, "var-key");
      expect(wrapper.length > 0).toBe(true);
    });

    it("on user variable key change, it should be updated in state", () => {
      const varKeyInput = findByTestAttr(component, "var-key").first();
      varKeyInput.props().onChange({ target: { name: "2", value: "test" } });
      expect(component.state().userVariables[0].key).toBe("test");
    });

    it("should render input field to enter variable value", () => {
      const wrapper = findByTestAttr(component, "var-value");
      expect(wrapper.length > 0).toBe(true);
    });

    it("on user variable value change, it should be updated in state", () => {
      const varValueInput = findByTestAttr(component, "var-value").first();

      varValueInput.props().onChange({ target: { name: "2", value: "test" } });

      expect(component.state().userVariables[0].value).toBe("test");
    });
   
    it("should render 'secret' checkbox if edit mode is enabled", () => {
      component.setProps({ disableEdit: false, isReadOnly:false});
      const wrapper = findByTestAttr(component, "userVariables-secret-check");
      expect(wrapper.length).toBe(2);
    });

    it("on 'secret' checkbox change", () => {
      component.setState({ editUserRowId: 0 });

      const secretCheck = findByTestAttr(
        component,
        "userVariables-secret-check"
      ).first();

      secretCheck.props().onChange({ target: { checked: true } });

      expect(component.state().userVariables[0].isProtected).toBeTruthy();
      expect(component.state().userVariables[0].isShowPassword).toBeFalsy();
    });

  it("promt should be rendered with correct message", () => {
    const promtComp = component.find(Prompt);

    expect(promtComp.props().message()).toBe(
      "There are unsaved changes. Are you sure you want leave ?"
    );
  });
});

  describe("with mount", () => {
    it("on system variable value's visibility toggle, it should be updated in state", () => {
      component = setupMount({
        updateModule: "environment",
        systemVariables,
      });

      let systemVariablePasswordVisibility = findByTestAttr(
        component,
        "systemVariable-password-visibility"
      ).first();

      expect(
        systemVariablePasswordVisibility.find(VisibilityOff).length
      ).toBeGreaterThanOrEqual(1);

      const passwordVisibility = findByTestAttr(
        component,
        "systemVariable-password-visibility"
      ).first();

      act(() => {
        passwordVisibility.props().onClick();
      });

      component.update();

      systemVariablePasswordVisibility = findByTestAttr(
        component,
        "systemVariable-password-visibility"
      ).first();

      expect(
        systemVariablePasswordVisibility.find(Visibility).length
      ).toBeGreaterThanOrEqual(1);
    });

    it("on user variable value's visibility toggle, it should be updated in state", () => {
      component = setupMount();

      let userVariablePasswordVisibility = findByTestAttr(
        component,
        "userVariable-password-visibility"
      ).first();

      expect(
        userVariablePasswordVisibility.find(VisibilityOff).length
      ).toBeGreaterThanOrEqual(1);

      const passwordVisibility = findByTestAttr(
        component,
        "userVariable-password-visibility"
      ).first();

      act(() => {
        passwordVisibility.props().onClick();
      });

      component.update();

      userVariablePasswordVisibility = findByTestAttr(
        component,
        "userVariable-password-visibility"
      ).first();

      expect(
        userVariablePasswordVisibility.find(Visibility).length
      ).toBeGreaterThanOrEqual(1);
    });
  });

  describe("Copy Icon test", () => {
    it("on clicking copy icon, tooltip should be updated", () => {
      Object.assign(navigator, {
        clipboard: {
          writeText: jest.fn(),
        },
      });

      component = setupCopyIcon({ copyText: "test" });

      const copyIcon = findByTestAttr(component, "copy-icon");

      act(() => {
        copyIcon.props().onClick();
      });

      component.update();

      jest.runAllTimers();

      const toolTip = findByTestAttr(component, "tool-tip");
      expect(toolTip.props().title).toBe("Copy");

      delete navigator.clipboard;
    });

    it("on clicking copy icon, tooltip should be Couldn't Copy if any error occurs", () => {
      component = setupCopyIcon({ copyText: "test" });

      const copyIcon = findByTestAttr(component, "copy-icon");

      act(() => {
        copyIcon.props().onClick();
      });
      component.update();

      const toolTip = findByTestAttr(component, "tool-tip");
      expect(toolTip.props().title).toBe("Couldn't Copy");
    });
  });
})
