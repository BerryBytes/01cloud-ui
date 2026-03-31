import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import InfoPopup from "../../../components/infopopup/InfoPopup";
import InfoPopupContainer from "../../../components/infopopup/InfoPopupContainer";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), history: jest.fn() };
    let comp = shallow(<InfoPopupContainer {...initialProps} {...props} />);
    return comp;
};

const label = "test"

describe("InfoPopupContainer", () => {
    let component

    beforeEach(() => {
        component = setup({
            label,
        })
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render label-container", () => {
        const wrapper = findByTestAttr(component, "label-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render correct label inside label-container", () => {
        const wrapper = findByTestAttr(component, "label-container")
        expect(wrapper.text()).toBe(` ${label} `)
    })

    it("should render InfoPopup component", () => {
        const wrapper = component.find(InfoPopup)
        expect(wrapper.length).toBe(1)
    })
})