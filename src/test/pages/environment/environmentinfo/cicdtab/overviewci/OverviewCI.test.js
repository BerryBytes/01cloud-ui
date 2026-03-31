import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { OverviewCI } from "../../../../../../pages/environment/environmentinfo/cicdtab/overviewci/OverviewCI";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn() };
  let comp = shallow(<OverviewCI {...initialProps} {...props} />);
  return comp;
};

describe("OverviewCI Component", () => {
  let component = setup();

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the PieChart component if no statistics available", () => {
    const wrapper = findByTestAttr(component, "pie-chart");
    expect(wrapper.length).toBe(0);
  });

  it("should render the PieChart component if statistics are available", () => {
    component = setup({
      ciStatistics: { Aborted: 2, NotBuild: 1, Success: 1, Unstable: 3 },
    });
    const wrapper = findByTestAttr(component, "pie-chart");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct number of Cell components inside the Pie component", () => {
    const cells = findByTestAttr(component, "pie-cell");
    expect(cells.length).toBe(4);
  });

  it("should render the legend component for the pie chart without fail", () => {
    const legend = findByTestAttr(component, "chart-legend");
    expect(legend.length).toBe(1);
  });

  it("should render the circular skeleten in ci stats are not available", () => {
    component = setup({ ciStatistics: null });
    const skeleton = findByTestAttr(component, "ci-skel");
    expect(skeleton.length).toBe(1);
  });
});
