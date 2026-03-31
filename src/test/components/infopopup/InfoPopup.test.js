import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import InfoPopup, { HtmlTooltip } from "../../../components/infopopup/InfoPopup";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), history: jest.fn() };
    let comp = shallow(<InfoPopup {...initialProps} {...props} />);
    return comp;
};

const label = "test"
const message = "test"

describe("InfoPopup", () => {
    let component

    beforeEach(() => {
        component = setup({
            label,
            message
        })
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render HtmlTooltip", () => {
        const wrapper = component.find(HtmlTooltip)
        expect(wrapper.length).toBe(1)
    })

    it("should render message as title if scope is component", () => {
        component.setProps({
            scope: "component"
        })
        const wrapper = component.find(HtmlTooltip)
        const title = wrapper.props().title
        expect(title).toBe(message)
    })

    it("should render title container as title if scope is not component", () => {
        component.setProps({
            scope: "test"
        })
        const wrapper = component.find(HtmlTooltip)
        const title = shallow(wrapper.props().title)
        const container = findByTestAttr(title, "title-container")
        expect(container.length).toBe(1)
    })
})