import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { BasicDeploymentForm } from "../../../components/deploymentformbody/BasicDeploymentForm";
import Param from "../../../components/deploymentformbody/Param";

configure({ adapter: new Adapter() });

const params = [
    {
        path: "test",
    },
    {
        path: "test",
    },
    {
        path: "test",
    },
]

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<BasicDeploymentForm {...initialProps} {...props} />);
    return comp;
};

describe("Basic DeploymentForm", () => {
    let component

    describe("Empty params", () => {
        beforeEach(() => {
            component = setup({
                params: []
            })
        })

        it("shouldn't render params-container", () => {
            const wrapper = findByTestAttr(component, "param-container")
            expect(wrapper.length).toBe(0)
        })
    })

    describe("Valid params", () => {
        beforeEach(() => {
            component = setup({
                params
            })
        })

        it("should render params-container", () => {
            const wrapper = findByTestAttr(component, "param-container")
            expect(wrapper.length).toBe(params.length)
        })

        it("should render Param component", () => {
            const wrapper = component.find(Param)
            expect(wrapper.length).toBe(params.length)
        })

        it("should render Param component with correct props", () => {
            const wrapper = component.find(Param)
            wrapper.forEach((w, i) => {
                expect(JSON.stringify(w.props().allParams)).toBe(JSON.stringify(params))
                expect(JSON.stringify(w.props().param)).toBe(JSON.stringify(params[i]))
            })
        })
    })
})