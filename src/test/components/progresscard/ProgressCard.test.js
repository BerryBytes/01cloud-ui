import { LinearProgress } from "@material-ui/core";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { TasksProgress } from "../../../components/progresscard/ProgressCard"

configure({ adapter: new Adapter() });
const title = "Test Title"
const used = 20
const total = 100
const setup = (props = {}) => {
    const initialProps = { classes: {}, ...props };
    let comp = shallow(
        <TasksProgress {...initialProps} t={() => ""} />
    );
    return comp;
};

describe("OAuth Component", () => {
    let component
    beforeEach(() => {
        component = setup({});
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render title-container", () => {
        const wrapper = findByTestAttr(component, "title-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render correct text inside title-container", () => {
        component.setProps({
            title
        })
        const wrapper = findByTestAttr(component, "title-container")
        expect(wrapper.text()).toBe(title)
    })

    it("should render progress-container", () => {
        const wrapper = findByTestAttr(component, "progressCardValue")
        expect(wrapper.length).toBe(1)
    })

    it("should render correct text inside progress-container", () => {
        component.setProps({
            used,
            total
        })
        const wrapper = findByTestAttr(component, "progressCardValue")
        expect(wrapper.text()).toBe(`${used} /${total} `)
    })

    it("should render message-container", () => {
        const wrapper = findByTestAttr(component, "message-container")
        expect(wrapper.length).toBe(0)
    })


    it("should render avatar-container", () => {
        const wrapper = findByTestAttr(component, "avatar-container")
        expect(wrapper.length).toBe(0)
    })

    it("should render LinearProgress Component", () => {
        const wrapper = component.find(LinearProgress)
        expect(wrapper.length).toBe(1)
    })

    it("should pass correct prop value to LinearProgress Component", () => {
        component.setProps({
            used,
            total
        })
        const wrapper = component.find(LinearProgress)
        expect(wrapper.props().value).toBe((used / total) * 100)
    })
});
