import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { AdvancedDeploymentForm } from "../../../components/deploymentformbody/AdvancedDeploymentForm";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<AdvancedDeploymentForm {...initialProps} {...props} />);
    return comp;
};

const handleValuesChange = jest.fn()

describe("Advanced DeploymentForm", () => {
    let component
    beforeEach(() => {
        component = setup({
            handleValuesChange
        });
    })
    it("should render main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render ace editor", () => {
        const wrapper = findByTestAttr(component, "editor-container")
        expect(wrapper.length).toBe(1)
    })

    it('should render correct values', () => {
        component = setup({
            appValues: "Test Values"
        })

        const wrapper = findByTestAttr(component, "editor-container")
        expect(wrapper.props().value).toBe('Test Values')
    })

    it('should render children passed', () => {
        component = setup({
            children: "Test Values"
        })
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.text()).toBe("<ReactAce />Test Values")
    })

    it("AcEditor onchange event", () => {
        jest.useFakeTimers();
        const wrapper = findByTestAttr(component, "editor-container")
        wrapper.props().onChange("val")
        jest.runAllTimers(); // you can also use run.runOnlyPendingTimers()
        expect(handleValuesChange).toHaveBeenCalled()
    })
})