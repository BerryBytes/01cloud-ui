import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { ChartCard } from "../../../components/chartcard/ChartCard";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(<ChartCard {...initialProps} t={() => ""} {...props} />);
  return comp;
};

describe("Payment Popup Component", () => {
  let component = setup();

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the line-chart component if data is not available", () => {
    const wrapper = findByTestAttr(component, "line-chart");
    expect(wrapper.length).toBe(0);
  });

  it("should render the no-data label component if data is not available", () => {
    const wrapper = findByTestAttr(component, "no-data-label");
    expect(wrapper.length).toBe(1);
    expect(wrapper.text()).toBe("No data available");
  });

  it("should render the line-chart component once data is available", () => {
    component = setup({
      data: { data: {} },
    });
    const wrapper = findByTestAttr(component, "line-chart");
    expect(wrapper.length).toBe(1);
  });
});
