import { Switch } from "@material-ui/core";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { BooleanParam } from "../../../components/deploymentformbody/BooleanParam";

configure({ adapter: new Adapter() });

const param = {
    path: "test",
    value: "value",
    description: "description"
}

const label = "label"

const handleBasicFormParamChange = jest.fn(() => (() => { }))
const id = 1

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<BooleanParam {...initialProps} {...props} />);
    return comp;
};

describe("Boolean Param", () => {
    let component

    beforeEach(() => {
        component = setup({
            param,
            handleBasicFormParamChange,
            id,
            label
        })
    })

    it("should render label-container", () => {
        const wrapper = findByTestAttr(component, "label-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render Switch component", () => {
        const wrapper = component.find(Switch)
        expect(wrapper.length).toBe(1)
    })

    it("should change event should call handleBasicFormParamChange", () => {
        const wrapper = component.find(Switch)
        wrapper.props().onChange({})
        expect(handleBasicFormParamChange).toHaveBeenCalled()
    })

    it("should pass correct checked value to switch", () => {
        const wrapper = component.find(Switch)
        expect(wrapper.props().checked).toBe(!!param.value)
    })

    it("should render desscription container if param has description", () => {
        const wrapper = findByTestAttr(component, "description-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render correct desscription if param has description", () => {
        const wrapper = findByTestAttr(component, "description-container")
        expect(wrapper.text()).toBe(param.description)
    })

    it("shouldn't render description if param has no description", () => {
        component = setup({
            param: {
                ...param,
                description: null
            }
        })
        const wrapper = findByTestAttr(component, "description-container")
        expect(wrapper.length).toBe(0)
    })
})