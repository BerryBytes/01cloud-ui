import Slider from "../../../components/deploymentformbody/Slider";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { SliderParam } from "../../../components/deploymentformbody/SliderParam";

configure({ adapter: new Adapter() });

const param = {
    path: "test",
    value: "value",
    description: "description",
}
const sliderParam = {
    id: 1,
    label: "label",
    unit: "MB",
    min: 5,
    max: 100,
    param,
    step: 2,
    handleBasicFormParamChange: jest.fn(() => jest.fn())
}

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<SliderParam {...initialProps} {...props} />);
    return comp;
};

describe("Slider Param", () => {
    let component

    beforeEach(() => {
        component = setup({
            ...sliderParam
        })
    })

    it("should render label-container", () => {
        const wrapper = findByTestAttr(component, "label-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render correct label", () => {
        const wrapper = findByTestAttr(component, "label")
        expect(wrapper.text()).toBe(sliderParam.label)
    })

    it("should render Slider", () => {
        const wrapper = component.find(Slider)
        expect(wrapper.length).toBe(1)
    })

    it("Slider onChange event must call handleBasicFormParamChange", () => {
        const wrapper = component.find(Slider)
        wrapper.props().onChange([1])
        expect(sliderParam.handleBasicFormParamChange).toHaveBeenCalled()
    })

    it("should render value-field", () => {
        const wrapper = findByTestAttr(component, "value-field")
        expect(wrapper.length).toBe(1)
    })

    it("should render value-field and call onChangeInput", () => {
        const wrapper = findByTestAttr(component, "value-field")
        wrapper.props().onChange({currentTarget:{value:"1"}})
    })

    it("should render description if param has description", () => {
        const wrapper = findByTestAttr(component, "description-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render correct description if param has description", () => {
        const wrapper = findByTestAttr(component, "description-container")
        expect(wrapper.text()).toBe(sliderParam.param.description)
    })

    it("shouldn't render description if param has no description", () => {
        component = setup({
            ...sliderParam,
            param: {
                ...sliderParam.param,
                description: null
            }
        })
        const wrapper = findByTestAttr(component, "description-container")
        expect(wrapper.length).toBe(0)
    })

    it("should render slider and call onUpdateSlider", () =>{
        const sliderContent = findByTestAttr(component, "slider-content") 
        expect(sliderContent.length).toBe(1)
        sliderContent.props().onUpdate({values:["test"]})
    })

})