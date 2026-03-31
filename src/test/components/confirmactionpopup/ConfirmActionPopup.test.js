import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { Popup } from "../../../components/confirmactionpopup/ConfirmActionPopup";

configure({ adapter: new Adapter() });

const handleDisAgree = jest.fn()
const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn(), handleDisAgree };
  let comp = shallow(<Popup {...initialProps} {...props} />);
  return comp;
};

describe("ConfirmActionPopup Component", () => {
  let component
  beforeEach(() => {
    component = setup();
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("onClose click event", () => {
    const wrapper = findByTestAttr(component, "main-container");
    wrapper.props().onClose({}, '')
    expect(handleDisAgree).toHaveBeenCalled();
  });

  it("should render the close popup icon button", () => {
    const wrapper = findByTestAttr(component, "close-popup");
    expect(wrapper.length).toBe(1);
  });

  it("should show the popup message container", () => {
    const wrapper = findByTestAttr(component, "popup-msg");
    expect(wrapper.length).toBe(1);
  });

  it("should show correct popup message", () => {
    component = setup({ message: "This is a popup message." });
    const wrapper = findByTestAttr(component, "popup-msg");
    expect(wrapper.text()).toBe("This is a popup message.");
  });

  it("should not show the agree button in loading", () => {
    component = setup({ loading: true });
    const wrapper = findByTestAttr(component, "agree-btn");
    expect(wrapper.length).toBe(0);
  });

  it("should show the agree button in not loading", () => {
    component = setup({ loading: false });
    const wrapper = findByTestAttr(component, "agree-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should show correct agree button text as provided", () => {
    component = setup({ loading: false, yesText: "Are you sure?" });
    const wrapper = findByTestAttr(component, "agree-btn");
    expect(wrapper.text()).toBe("Are you sure?");
  });

  it("should show the loader instead of button if loading", () => {
    component = setup({ loading: true });
    const wrapper = findByTestAttr(component, "loader-div");
    expect(wrapper.length).toBe(1);
  });
});
