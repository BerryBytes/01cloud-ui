import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { Popup } from "../../../components/deleteUserPopup/deleteUserPopup";

configure({ adapter: new Adapter() });

const setup = (props = {}, state = {}) => {
  const initialProps = { classes: {}, deleteUsersInProjectAction: jest.fn() };
  let comp = shallow(<Popup {...initialProps} t={(text) => text} {...props} />);
  comp.setState({ ...state });
  return comp;
};

const handleClose = jest.fn()
describe("Delete User Popup Component", () => {
  let component
  beforeEach(() => {
    component = setup({
      projectDetails: { id: 2 },
      userId: 198,
      handleClose,
    });
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the popup close button", () => {
    const wrapper = findByTestAttr(component, "close-btn");
    expect(wrapper.length).toBe(1);
  });

  it("popup close button click event", () => {
    const wrapper = findByTestAttr(component, "main-container");
    wrapper.props().onClose({}, '')
    expect(handleClose).toHaveBeenCalled();
  });

  it("should render the popup dialog content", () => {
    const wrapper = findByTestAttr(component, "dialog-content");
    expect(wrapper.length).toBe(1);
  });

  it("should render 'Leave' label if isLeave props is true", () => {
    component.setProps({
      isLeave: true,
    });
    const wrapper = findByTestAttr(component, "dialog-content");
    expect(wrapper.text()).toBe(" Leave");
  });

  it("should render Action button in the popup", () => {
    const wrapper = findByTestAttr(component, "action-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should call handleDeleteUser when action button is clicked", () => {
    const mockCall = jest.fn();
    component.instance().handleDeleteUser = mockCall();
    const wrapper = findByTestAttr(component, "action-btn");
    wrapper.simulate("click");
    expect(mockCall).toHaveBeenCalled();
  });

  it("delete button click event with environmentDetailsComponent true", () => {
    component.setProps({
      environmentDetailsComponent: true,
      environmentDetails: {
        id: 1
      },
      deleteUsersInEnvironmentAction: jest.fn()
    })
    const wrapper = findByTestAttr(component, "action-btn");
    wrapper.simulate("click");
    expect(component.state().isPopupOpened).toBe(false)
  });
});
