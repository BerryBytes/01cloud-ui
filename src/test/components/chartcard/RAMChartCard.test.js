import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { RAMChartCard } from "../../../components/chartcard/RAMChartCard";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn() };
  return shallow(<RAMChartCard {...initialProps} {...props} />);
};

describe("RAM Chart Card Component", () => {
  let component = setup({
    environmentInsights: {
      memory_usages: [
        {
          metric: {
            pod: "node-pod",
          },
          values: [[0.43, 0.321]],
        },
      ],
      total_cpu: 2,
    },
    selectedPod: "node-pod",
  });

  it("should render the ChartCard component", () => {
    const wrapper = findByTestAttr(component, "chart-card");
    expect(wrapper.length).toBe(1);
  });

  it("should have chart's x-axis label as 'Time'", () => {
    const wrapper = findByTestAttr(component, "chart-card");
    expect(wrapper.prop("xtitle")).toBe("Time");
  });

  it("should have chart's y-axis label as 'Memory'", () => {
    const wrapper = findByTestAttr(component, "chart-card");
    expect(wrapper.prop("ytitle")).toBe("Memory");
  });
});
