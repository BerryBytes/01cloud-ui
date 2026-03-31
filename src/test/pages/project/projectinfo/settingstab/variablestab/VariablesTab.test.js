import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { VariablesTab } from "../../../../../../pages/project/projectinfo/settingstab/variablestab/VariablesTab";

configure({ adapter: new Adapter() });

const editProjectApiCall = jest.fn()

const setup = (props = {}, state = {}) => {
  const initialProps = { classes: {}, projectDetails:{
    id: 123,
    name: "test",
    variables: '[{"type":"secret"}, {}]'
  }, editProjectApiCall };
  let comp = shallow(
    <VariablesTab {...initialProps} t={() => ""} {...props} />
  );
  comp.setState({ ...state });
  return comp;
};

describe("VariablesTab Component", () => {
  let component 
  beforeEach(() =>{
     component= setup()
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });
  it("should render componentWillReceiveProps",() =>{
    const projectDetails = {
      id: "1234",
      name: "test",
      variables: '[{"type":"secret"}]',
  }
    component.setProps({projectDetails:projectDetails})
    component.unmount()

  })

  it("should render the uservariablestable component without error", () => {
    const wrapper = findByTestAttr(component, "var-table");
    expect(wrapper.length).toBe(1);
  });

  it("should render the uservariablestable component and call handleSaveVariables ", () => {
    const varTable = findByTestAttr(component, "var-table");
    expect(varTable.length).toBe(1);
    varTable.props().handleSave({vars: {user_variables: "test-variable"}})
  });

  it("should not open the confirmaction popup if popupOpen state is false", () => {
    component.setState({ popupOpen: false });
    const wrapper = findByTestAttr(component, "confirm-popup");
    expect(wrapper.props().open).toBe(false);
  });

  it("should open the confirmaction popup if popupOpen state is true", () => {
    component.setState({ popupOpen: true });
    const wrapper = findByTestAttr(component, "confirm-popup");
    expect(wrapper.props().open).toBe(true);
  });

  it("should call handleDisAgreeHandler on confirmation popup and change popupOpen to false", () => {
    component.setState({ popupOpen: true });
    const confirmPopup = findByTestAttr(component, "confirm-popup");
    confirmPopup.props().handleDisAgree()
    component.setState({popupOpen:false})
  });

  it("should call handleAgreeHandler on confirmation popup", () => {
    component.setState({ popupOpen: true });
    const confirmPopup = findByTestAttr(component, "confirm-popup");
    confirmPopup.props().handleAgree()
    component.setState({popupOpen:false})
  });
  
  it("should not render the backdrop loader if not loading", () => {
    const wrapper = findByTestAttr(component, "loader");
    expect(wrapper.length).toBe(0);
  });

  it("should render the backdrop loader if loading", () => {
    component.setProps({ editingProject: true });
    const wrapper = findByTestAttr(component, "loader");
    expect(wrapper.length).toBe(1);
  });
});
