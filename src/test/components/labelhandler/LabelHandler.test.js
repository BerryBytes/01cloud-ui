import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { LabelHandler } from "../../../components/labelHandler/LabelHandler";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = {
    icon: React.createElement("svg"),
    classes: {},
    t: jest.fn(),
  };
  return shallow(<LabelHandler {...initialProps} {...props} />);
};

describe("LabelHander Component", () => {
  let component = setup();

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the tooltip for icon if icon component is provided", () => {
    const wrapper = findByTestAttr(component, "icon-tooltip");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct tooltip data for icon", () => {
    component = setup({
      iconTooltip: "I am an icon tooltip",
    });
    const wrapper = findByTestAttr(component, "icon-tooltip");
    expect(wrapper.prop("title")).toBe("I am an icon tooltip");
  });

  it("should not render the label tooltip component if labelTooltip is not provided", () => {
    const wrapper = findByTestAttr(component, "label-tooltip");
    expect(wrapper.length).toBe(0);
  });

  it("should render the label tooltip component if labelTooltip is provided", () => {
    component = setup({
      labelTooltip: "I am label tooltip",
    });
    const wrapper = findByTestAttr(component, "label-tooltip");
    expect(wrapper.length).toBe(1);
  });

  it("should render the label tooltip component if labelTooltip is provided", () => {
    const wrapper = findByTestAttr(component, "label-tooltip");
    expect(wrapper.prop("title")).toBe("I am label tooltip");
  });

  it("should render the Label component", () => {
    const wrapper = findByTestAttr(component, "label-comp");
    expect(wrapper.length).toBe(1);
  });
});
