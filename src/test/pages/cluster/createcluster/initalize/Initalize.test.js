import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { Initalize } from "../../../../../pages/cluster/createcluster/initalize/Initalize";
import { findByTestAttr } from "../../../../../helpers/utils";

configure({ adapter: new Adapter() });

const setup = (props = {}, state = {}) => {
  const initialProps = { classes: {}, t: jest.fn() };
  let comp = shallow(<Initalize {...initialProps} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("Initialize Component", () => {
  let component = setup();

  it("should not render the main container when 'activeStep' prop is not equal to 'currentStep' state", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render the main container when 'activeStep' prop is equal to 'currentStep' state", () => {
    component.setState({ currentStep: 3 });
    component.setProps({ activeStep: 3 });
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the infographics image without fail", () => {
    const wrapper = findByTestAttr(component, "download-svg");
    expect(wrapper.props().src).toBeDefined();
    expect(wrapper.length).toBe(1);
  });

  it("should render the waiting info text without fail", () => {
    const wrapper = findByTestAttr(component, "wait-info");
    expect(wrapper.length).toBe(1);
  });

  it("should render the download info text without fail", () => {
    const wrapper = findByTestAttr(component, "download-info");
    expect(wrapper.length).toBe(1);
  });

  it("should render the progress bar", () => {
    const wrapper = findByTestAttr(component, "progress-bar");
    expect(wrapper.length).toBe(1);
  });
});
