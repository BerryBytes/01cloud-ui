import React from "react";
import Scripts from "../../../components/scripts/Scripts";
import { configure, mount, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { CardHeader } from "@material-ui/core";
import AceEditor from "react-ace";

configure({ adapter: new Adapter() });

const handleSubmit = jest.fn()
const setUp = (props) => {
  const newprops = {
    scripts: null,
    readOnly: false,
    edit: false,
    source: 1,
    envRole: {},
    onChange: jest.fn(),
    handleSubmit,
    ...props,
  };

  const component = shallow(
    <Scripts classes={{}} t={() => ""} {...newprops} />
  );

  return component;
};
describe("Scripts component", () => {
  let component;
  beforeEach(() => {
    component = setUp({});
  });

  it("mount event", () => {
    const props = {
      source: 1,
      scripts: {
        build: "build",
        run: "run",
      },
      onChange: jest.fn()
    }
    component = mount(<Scripts classes={{}} t={() => ""}  {...props} />)
  })

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "scriptsContainer");
    expect(wrapper.length).toBe(1);
  });









  describe("Props source 1 and readOnly false", () => {
    beforeEach(() => {
      component = setUp({
        source: 1,
        readOnly: false,
      });
    });

    it("shouldn't render any card actions", () => {
      const header = component.find(CardHeader);
      expect(header?.props()?.action).toBe("");
    });
  });

  describe("Props source 2 and readOnly true", () => {
    let scripts = {
      run: "npm run",
      build: "npm build",
    };
    beforeEach(() => {
      component = setUp({
        source: 2,
        readOnly: true,
        envRole: { name: "Admin" },
        scripts,
      });
    });

    it("should render card actions with envRole 'Admin' ", () => {
      const actions = component.find(CardHeader)?.props()?.action;
      const action = findByTestAttr(shallow(actions), "actionsContainer");
      expect(action.length).toBe(1);
    });

    it("shouldn't render card actions with envRole 'Read' ", () => {
      component = setUp({
        source: 2,
        readOnly: true,
        envRole: { name: "Read" },
        scripts,
      });
      const action = component.find(CardHeader)?.props().action;
      expect(action).toBe("");
    });

    it("should render edit button initially ", () => {
      const actions = component.find(CardHeader)?.props()?.action;
      const action = findByTestAttr(shallow(actions), "actionsContainer");
      const edit = findByTestAttr(action, "editButton");
      expect(edit.length).toBe(1);
    });

    it("should render update button if edit button is clicked ", () => {
      let action, edit;
      let actions = component.find(CardHeader)?.props()?.action;
      action = findByTestAttr(shallow(actions), "actionsContainer");
      let update = findByTestAttr(action, "updateButton");
      edit = findByTestAttr(action, "editButton");
      expect(edit.length).toBe(1);
      expect(update.length).toBe(0);
      edit.simulate("click");
      actions = component.find(CardHeader)?.props()?.action;
      action = findByTestAttr(shallow(actions), "actionsContainer");
      edit = findByTestAttr(action, "editButton");
      expect(edit.length).toBe(0);
      update = findByTestAttr(action, "updateButton");
      expect(update.length).toBe(1);
    });

    it("Update button click event should call handleSubmit ", () => {
      let action, edit;
      let actions = component.find(CardHeader)?.props()?.action;
      action = findByTestAttr(shallow(actions), "actionsContainer");
      let update = findByTestAttr(action, "updateButton");
      edit = findByTestAttr(action, "editButton");
      expect(edit.length).toBe(1);
      expect(update.length).toBe(0);
      edit.simulate("click");
      actions = component.find(CardHeader)?.props()?.action;
      action = findByTestAttr(shallow(actions), "actionsContainer");
      edit = findByTestAttr(action, "editButton");
      expect(edit.length).toBe(0);
      update = findByTestAttr(action, "updateButton");
      update.props().onClick()
      expect(handleSubmit).toHaveBeenCalled();
    });

    it("should render cancel button if edit button is clicked ", () => {
      let action, edit;
      let actions = component.find(CardHeader)?.props()?.action;
      action = findByTestAttr(shallow(actions), "actionsContainer");
      let cancel = findByTestAttr(action, "cancelButton");
      expect(cancel.length).toBe(0);
      edit = findByTestAttr(action, "editButton");
      edit.simulate("click");
      actions = component.find(CardHeader)?.props()?.action;
      action = findByTestAttr(shallow(actions), "actionsContainer");
      cancel = findByTestAttr(action, "cancelButton");
      expect(cancel.length).toBe(1);
    });

    it("Cancel button click event ", () => {
      let action, edit;
      let actions = component.find(CardHeader)?.props()?.action;
      action = findByTestAttr(shallow(actions), "actionsContainer");
      let cancel = findByTestAttr(action, "cancelButton");
      expect(cancel.length).toBe(0);
      edit = findByTestAttr(action, "editButton");
      edit.simulate("click");
      actions = component.find(CardHeader)?.props()?.action;
      action = findByTestAttr(shallow(actions), "actionsContainer");
      cancel = findByTestAttr(action, "cancelButton");
      cancel.props().onClick()
      expect(cancel.length).toBe(1);
    });

    it("should render dockerfile container", () => {
      const wrapper = findByTestAttr(component, "dockerfileContainer");
      expect(wrapper.length).toBe(1);
    });

    it("should render dockerfile AceEditor", () => {
      const wrapper = findByTestAttr(component, "dockerfileContainer");
      const ace = wrapper.find(AceEditor);
      expect(ace.length).toBe(1);
    });

    it("dockerfile AceEditor change event", () => {
      let wrapper = findByTestAttr(component, "dockerfileContainer");
      let ace = wrapper.find(AceEditor);
      ace.props().onChange(" Build Scripts ")
      wrapper = findByTestAttr(component, "dockerfileContainer");
      ace = wrapper.find(AceEditor);
      expect(ace.props().value).toBe("Build Scripts");
    });

    it("should render dockerfile AceEditor with empty value", () => {
      const wrapper = findByTestAttr(component, "dockerfileContainer");
      const ace = wrapper.find(AceEditor);
      expect(ace.props().value).toBe("");
    });
  });
});
