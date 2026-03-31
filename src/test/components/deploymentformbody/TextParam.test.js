import { TextField } from "@material-ui/core";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { TextParam } from "../../../components/deploymentformbody/TextParam";

configure({ adapter: new Adapter() });

const param = {
    path: "test",
    value: 1,
    description: "description",
    enum: [],
}
const enumParam = [1, 2, 3]

const textparam = {
    param,
    id: 1,
    label: "label",
    inputType: "",
    handleBasicFormParamChange: jest.fn()
}

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), param };
    let comp = shallow(<TextParam {...initialProps} {...props} />);
    return comp;
};

describe("Boolean Param", () => {
    let component

    beforeEach(() => {
        component = setup({
            ...textparam,
            param
        })
    })

    it("should render textfield", () => {
        const wrapper = component.find(TextField)
        expect(wrapper.length).toBe(1)
    })

    it("should pass type 'text' to textfield if props has empty or no inputType", () => {
        const wrapper = component.find(TextField)
        expect(wrapper.props().type).toBe("text")
    })

    it("should render textarea if inputType is textarea", () => {
        component.setProps({
            ...textparam,
            inputType: "textarea"
        })
        const wrapper = findByTestAttr(component, "textarea")
        expect(wrapper.length).toBe(1)
    })

    it("should render textarea if inputType is textarea and call onChange on value change", () => {
        component.setProps({
            ...textparam,
            inputType: "textarea"
        })
        const wrapper = findByTestAttr(component, "textarea")
        expect(wrapper.length).toBe(1)
        wrapper.props().onChange({currentTarget:{value:"test"}})
    })

    it("should render select if param has enum length greater than 0", () => {
        component.setProps({
            ...textparam,
            param: {
                ...textparam.param,
                enum: [1, 2, 3]
            }
        })
        const wrapper = findByTestAttr(component, "select")
        expect(wrapper.length).toBe(1)
    })

    it("should render option ewual to the length of enum if param has enum length greater than 0", () => {
        component.setProps({
            ...textparam,
            param: {
                ...textparam.param,
                enum: enumParam
            }
        })
        const wrapper = findByTestAttr(component, "option")
        expect(wrapper.length).toBe(enumParam.length)
    })
})