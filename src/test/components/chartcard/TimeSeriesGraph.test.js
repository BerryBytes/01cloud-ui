import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { TimeSeriesGraph } from "../../../components/chartcard/TimeSeriesGraph";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn() };
  return shallow(<TimeSeriesGraph {...initialProps} {...props} />);
};

describe("TimeSeriesGraph Component", () => {
  let component = setup({
    data: {
      cpu_usage: {
        values: ["1628572479.732", "1628572449.632"],
      },
    },
  });

  it("should render the main component without fail", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the chart title container", () => {
    component = setup({ title: "Disk v/s Memory Graph" });
    const wrapper = findByTestAttr(component, "chart-title");
    expect(wrapper.length).toBe(1);
  });

  it("should render the correct chart title", () => {
    const wrapper = findByTestAttr(component, "chart-title");
    expect(wrapper.text()).toBe("Disk v/s Memory Graph");
  });

  it("should render the chart component without fail", () => {
    const wrapper = findByTestAttr(component, "chart-component");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct width and width for the chart", () => {
    const wrapper = findByTestAttr(component, "chart-component");
    expect(wrapper.prop("width")).toBe("100%");
  });

  it("should render correct height and width for the chart", () => {
    const wrapper = findByTestAttr(component, "chart-component");
    expect(wrapper.prop("height")).toBe(300);
  });

  it("should have correct prop for chart type", () => {
    const wrapper = findByTestAttr(component, "chart-component");
    expect(wrapper.prop("type")).toBe("area");
  });
});
