import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { CartesianGrid, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import LineChartComponent from "../../../components/linechart/LineChart";
import { MockData } from "../../../constants/mockData"

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), history: jest.fn() };
    let comp = shallow(<LineChartComponent {...initialProps} {...props} />);
    return comp;
};

const { lineChartData : data } = MockData;
const maxY = 100
const yTitle = "yTitle"
const suffix = "m"
const source = "yTitle"

describe("LineChart Component", () => {
    let component

    beforeEach(() => {
        component = setup({
            data,
            maxY,
            yTitle,
            suffix,
            source
        })
    })

    it("should render ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        expect(wrapper.length).toBe(1)
    })

    it("should render LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        expect(chart.length).toBe(1)
    })

    it("should pass data prop to LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        expect(JSON.stringify(chart.props().data)).toBe(JSON.stringify(data.data))
    })

    it("should parenderss CartesianGrid inside LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        const elem = chart.find(CartesianGrid)
        expect(elem.length).toBe(1)
    })

    it("should render XAxix inside LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        const elem = chart.find(XAxis)
        expect(elem.length).toBe(1)
    })

    it("should pass correct props to  XAxix inside LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        const elem = chart.find(XAxis)
        expect(elem.props().dataKey).toBe("xAxixLabel")
        expect(elem.props().tickMargin).toBe(10)
        expect(elem.props().tickSize).toBe(2)

    })

    it("should render YAxix inside LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        const elem = chart.find(YAxis)
        expect(elem.length).toBe(1)
    })

    it("should pass correct props to  YAxix inside LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        const elem = chart.find(YAxis)
        expect(elem.props().allowDecimals).toBe(false)

        expect(elem.props().domain[0, 1]()).toBe(100)
    })

    it("should render Tooltip inside LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        const elem = chart.find(Tooltip)
        expect(elem.length).toBe(1)

        expect(elem.props().formatter(6.22)).toBe("6.22 m(6.22 %)")
    })

    it("should render Legend inside LineChart inside ReponsiveContainer", () => {
        const wrapper = component.find(ResponsiveContainer)
        const chart = wrapper.find(LineChart)
        const elem = chart.find(Legend)
        expect(elem.length).toBe(0)
    })

})