import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { Popup } from "../../../components/adduserpopup/AddUserPopup";

configure({ adapter: new Adapter() });

const addUserInProjectAction = jest.fn()
const editUserInProjectAction = jest.fn()
const editUserInEnvironmentAction = jest.fn()
const addUserInEnvironmentHandler = jest.fn()
const addUserInEnvironmentAction = jest.fn()
const addUserInHelmEnvironmentAction = jest.fn()
const editUserInHelmEnvironmentAction = jest.fn()

const setup = (props = {}, state = {}) => {
  const initialProps = { classes: {}, rolesData: [], getOrgGroups: jest.fn(), addUserInProjectAction, editUserInProjectAction, editUserInEnvironmentAction, addUserInEnvironmentHandler, addUserInEnvironmentAction, addUserInHelmEnvironmentAction, editUserInHelmEnvironmentAction, instance: { group: { id: 1}}};
  let comp = shallow(<Popup {...initialProps} t={() => ""} {...props} />);
  comp.setState({ ...state, isPopupOpened: true });
  return comp;
};

describe("Create Environment: Template", () => {
  let component 
  beforeEach(() =>{
     component = setup();

  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
    wrapper.props().onClose()
    component.unmount()
  });

  it("should render the popup close icon without fail", () => {
    const wrapper = findByTestAttr(component, "close-popup");
    expect(wrapper.length).toBe(1);
  });

  it("should close the popup once the icon is clicked", () => {
    const btn = findByTestAttr(component, "close-popup");
    btn.simulate("click");
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.props().open).toBe(false);
  });

  it("should not render email/group select-input if organization_id is 0", () => {
    component.setProps({
      environmentDetailsComponent: {},
      environmentDetails: { application: { project: { organization_id: 0 } } },
    });
    const wrapper = findByTestAttr(component, "type-select");
    expect(wrapper.length).toBe(0);
  });

  it("should render email/group select-input if organization_id is not 0", () => {
    component.setProps({
      environmentDetailsComponent: {},
      environmentDetails: {
        application: { project: { organization_id: 101 } },
      },
      projectDetails: { organization_id: 305 },
    });
    const wrapper = findByTestAttr(component, "type-select");
    expect(wrapper.length).toBe(1);
  });

  it("type selection input should be disabled if edit mode enabled", () => {
    component.setState({ edit: true });
    const wrapper = findByTestAttr(component, "type-select");
    expect(wrapper.props().disabled).toBe(true);
  });

  it("simulating type change(email/group) event", () => {
    component.setState({ edit: false });
    const mockCallback = jest.fn();
    component.instance().handleShareTypeChange = mockCallback;
    const wrapper = findByTestAttr(component, "type-select");
    wrapper.simulate("change", { target: { value: "" } });
    expect(mockCallback).toHaveBeenCalled();
  });

  it("shouldn't render group select-input if shareType is not 'group'", () => {
    component.setState({ shareType: "" });
    const wrapper = findByTestAttr(component, "group-select");
    expect(wrapper.length).toBe(0);
  });

  it("should render group select-input if shareType is 'group'", () => {
    component.setProps({organizationGroups:[{id:1, Name:"test-org"}]})
    component.setState({ shareType: "group" });
    const wrapper = findByTestAttr(component, "group-select");
    expect(wrapper.length).toBe(1);
    wrapper.props().onChange({target:{value:"Select"}})
  });

  it("shouldn't render email input field if shareType is not 'group'", () => {
    component.setState({ shareType: "" });
    const wrapper = findByTestAttr(component, "email-input");
    expect(wrapper.length).toBe(0);
  });

  it("should render group select-input if shareType is 'group'", () => {
    component.setProps({
      environmentDetailsComponent: {},
      environmentDetails: { application: { project: { organization_id: 0 } } },
    });
    component.setState({ shareType: "email" });
    const wrapper = findByTestAttr(component, "email-input");
    expect(wrapper.length).toBe(1);
    wrapper.props().onChange({target:{value:"test@gmail.com"}})
    component.setState({userEmail: "test@gmail.com"})
  });

  it("should call handleUserEmailOnBlur and set isEmailFieldError to true if userEmail is empty", () =>{
    component.setProps({
      environmentDetailsComponent: {},
      environmentDetails: { application: { project: { organization_id: 0 } } },
    });
    component.setState({ shareType: "email" });
    const wrapper = findByTestAttr(component, "email-input")
    wrapper.props().onBlur()
    component.setState({ isEmailFieldError: true });

  })

  it("should render AutoComplete and call handleEmailChange if shareType is email ", () => {
    component.setState({ shareType: "email" });
    const wrapper = findByTestAttr(component, "autocomplete-email");
    expect(wrapper.length).toBe(1);
    wrapper.props().setEmail()
    wrapper.props().updateError()
  });

  it("should display role selection input without fail", () => {
    component.setProps({rolesData: [{id:1, name:"test-role"}]})
    const wrapper = findByTestAttr(component, "role-select");
    expect(wrapper.length).toBe(1);
    wrapper.props().onChange({target:{value: 'Select role'}})
    component.setState({selectedRole: 'Select role', isRoleFieldError:true})
  });

  it("should display 'Add' button without fail", () => {
    component.setProps({projectDetails: { organization_id: 305 }, environmentDetailsComponent:{}, environmentDetails: {application: {project_id: 12}}, helm:{}})
    component.setState({edit:true})
    const wrapper = findByTestAttr(component, "add-btn");
    expect(wrapper.length).toBe(1);
    wrapper.props().onClick()
  });

  it("should call sendRequest and check for empty environmentDetailsComponent when edit is true", () =>{
    component.setProps({projectDetails: { organization_id: 305 }, environmentDetails: {application: {project_id: 12}}})
    component.setState({edit:true})
    const add_btn = findByTestAttr(component, "add-btn");
    add_btn.props().onClick()
  })

  it("should call sendRequest and check for if edit is false ", () =>{
    component.setProps({projectDetails: { organization_id: 305 }, environmentDetailsComponent:{}, environmentDetails: {application: {project_id: 12}},helm:{}})
    component.setState({edit:false,shareType: 'group'})
    let add_btn = findByTestAttr(component, "add-btn");
    add_btn.props().onClick()
  })

  it("should call sendRequest and check for empty environmentDetailsComponent when edit is false", () =>{
    component.setProps({projectDetails: { organization_id: 305 },environmentDetails: {application: {project_id: 12}}})
    component.setState({edit:false, shareType: 'group'})
    const add_btn = findByTestAttr(component, "add-btn");
    add_btn.props().onClick()
  })

  it("should call addUserInProjectHandler and check for shareType is not group", () =>{
    component.setProps({projectDetails: { organization_id: 305 },environmentDetails: {application: {project_id: 12}}})
    component.setState({edit:false, shareType: ''})
    const add_btn = findByTestAttr(component, "add-btn");
    add_btn.props().onClick()
  })

  it("should call addUserInEnvironmentHandler and check for shareType is not group", () =>{
    component.setProps({projectDetails: { organization_id: 305 }, environmentDetailsComponent:{}, environmentDetails: {application: {project_id: 12}}})
    component.setState({edit:false, shareType: ''})
    const add_btn = findByTestAttr(component, "add-btn");
    add_btn.props().onClick()
  })

  it("should call editUserInEnvironmentAction when helm is empty ", () =>{
    component.setProps({projectDetails: { organization_id: 305 }, environmentDetailsComponent:{}, environmentDetails: {application: {project_id: 12}}})
    component.setState({edit:true})
    const add_btn = findByTestAttr(component, "add-btn");
    add_btn.props().onClick()
    expect(editUserInEnvironmentAction).toHaveBeenCalled()
  })

  it("should remain the button disabled by default", () => {
    const wrapper = findByTestAttr(component, "add-btn");
    expect(wrapper.length).toBe(1);
    expect(wrapper.props().disabled).toBe(true);
  });

  it("should enable the button once all the fields are selected/filed", () => {
    component = setup();
    component.setProps({
      environmentDetailsComponent: {},
      environmentDetails: {
        application: { project: { organization_id: 101 } },
      },
      projectDetails: { organization_id: 305 },
    });
    findByTestAttr(component, "type-select").simulate("change", {
      target: { value: "group" },
    });
    findByTestAttr(component, "group-select").simulate("change", {
      target: { value: "my-group" },
    });
    findByTestAttr(component, "role-select").simulate("change", {
      target: { value: "Admin" },
    });
    const btn = findByTestAttr(component, "add-btn");
    expect(btn.props().disabled).toBe(false);
  });
});
