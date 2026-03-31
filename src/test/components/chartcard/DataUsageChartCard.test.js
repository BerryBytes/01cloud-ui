import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import DataUsageChartCard from "../../../components/chartcard/DataUsageChartCard";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    return shallow(<DataUsageChartCard {...initialProps} {...props} />);
};

describe("Disk Usage Chart Card Component", () => {
    let component = setup({
        environmentInsights: {
            data_transfer: {
                receive: [
                    {
                        metric: { pod: "zerone-metadata-3931-php-6547978cf6-wqxjp" },
                        values: [
                            [1630302481, "11.805043183889588"],
                        ],
                    },
                ],
                transfer: [
                    {
                        metric: { pod: "zerone-metadata-3931-php-6547978cf6-wqxjp" },
                        values: [
                            [1630302481, "6.076125168178464"],
                        ],
                    },
                ],
            },
        },
        selectedPod: "zerone-metadata-3931-php-6547978cf6-wqxjp",
    });

    it("should render the ChartCard component", () => {
        const wrapper = findByTestAttr(component, "chart-card");
        expect(wrapper.length).toBe(1);
    });

    it("should have chart's x-axis label as 'Time'", () => {
        const wrapper = findByTestAttr(component, "chart-card");
        expect(wrapper.prop("xtitle")).toBe("Time");
    });

    it("should have chart's y-axis label as 'CPU'", () => {
        const wrapper = findByTestAttr(component, "chart-card");
        expect(wrapper.prop("ytitle")).toBe("Data");
    });

    it("should pass data as empty array if no data_transfer_usage Data", () => {
        component.setProps({
            environmentInsights: {
                data_transfer: null
            }
        })
        const wrapper = findByTestAttr(component, "chart-card");
        expect(JSON.stringify(wrapper.prop("data"))).toBe(JSON.stringify([]));
    })
});
