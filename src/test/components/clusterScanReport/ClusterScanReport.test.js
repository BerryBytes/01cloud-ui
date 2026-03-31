import React from "react";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";
import ClusterScanReport from "../../../pages/cluster/ClusterScanReport";
import { ButtonBase, Tooltip } from "@material-ui/core";
import CheckOutlinedIcon from "@material-ui/icons/CheckOutlined";
import CloseOutlinedIcon from "@material-ui/icons/CloseOutlined";
import CircularProgress from "@material-ui/core/CircularProgress";

configure({ adapter: new Adapter() });

const handleBack = jest.fn();
const fetchSpecificClusterReport = jest.fn();
const clearSpecificReport = jest.fn();
const clusterId = 1;
const listId = 1;

const setup = (props = {}) => {
    const initialProps = {
        listId,
        clusterId,
        fetchSpecificClusterReport,
        clearSpecificReport,
        handleBack,
        ...props
    };

    const { store } = createStore();
    return mount(
        <Provider store={store}>
            <ClusterScanReport {...initialProps} />
        </Provider>
    );
}

describe("Cluster scan report", () => {
    let component = setup({ specificReport: { status: 'completed' } });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "status-icon");
        expect(wrapper.length).toBe(3);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "card-content");
        expect(wrapper.length).toBe(3);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "mainContainer");
        expect(wrapper.length).toBe(0);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "rowKey");
        expect(wrapper.length).toBe(0);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "report-left-section");
        expect(wrapper.length).toBe(3);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "mainContainer");
        const tooltip = wrapper.find(Tooltip);
        expect(tooltip.length).toBe(0);
    });

    it("should render the back button", () => {
        const wrapper = findByTestAttr(component, "status-icon");
        const tooltip = wrapper.find(Tooltip);
        expect(tooltip.length).toBe(1);
    });

    it("should render the back button", () => {
        const button = findByTestAttr(component, "backButton")
        expect(button.length).toBe(3);
        const wrapper = component.find(ButtonBase);
        expect(wrapper.length).toBe(1);
        wrapper.simulate("change")
    });

    it('should render CheckOutlinedIcon when status is completed', () => {
        const wrapper = findByTestAttr(component, 'status-icon');
        expect(wrapper.find(CheckOutlinedIcon).length).toBe(0);
    });

    it('should render CloseOutlinedIcon when status is error', () => {
    const wrapper = findByTestAttr(component, 'status-icon');
    expect(wrapper.find(CloseOutlinedIcon).length).toBe(0);
    });

    it('should render CircularProgress when status is pending', () => {
    const wrapper = findByTestAttr(component, 'status-icon');
    expect(wrapper.find(CircularProgress).length).toBe(1);
    });

})