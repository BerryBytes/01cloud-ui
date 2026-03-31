import MDEditor from "@uiw/react-md-editor";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import MarkdownField from "../../../components/markdownfield/MarkdownField";
configure({ adapter: new Adapter() });

const value = "value"
const onChange = jest.fn()
const setup = (props = {}) => {
    const initialProps = {
        classes: {},
    };
    let comp = shallow(
        <MarkdownField {...initialProps} t={() => ""} {...props} />
    );
    return comp;
};

describe("Array Form Component", () => {
    let component
    beforeEach(() => {
        component = setup({
            value,
            onChange
        })
    })

    it("should render MDEditor component", () => {
        const wrapper = component.find(MDEditor)
        expect(wrapper.length).toBe(1)
    })
    describe("Readonly true", () => {
        beforeEach(() => {
            component = setup({
                value,
                onChange,
                readOnly: true
            })
        })

        it("should render MDEditor.Markdown component", () => {
            const wrapper = component.find(MDEditor.Markdown)
            expect(wrapper.length).toBe(1)
        })

        it("should not pass preview props if readonly is true", () => {
            const wrapper = component.find(MDEditor.Markdown)
            expect(wrapper.props().preview).toBe(undefined)
        })

        it("should pass correct props if to Markdown", () => {
            const wrapper = component.find(MDEditor.Markdown)
            expect(wrapper.props().source).toBe(value)
        })
    })

    describe("Readonly false", () => {
        beforeEach(() => {
            component = setup({
                value,
                onChange,
                readOnly: false
            })
        })

        it("should render MDEditor component", () => {
            const wrapper = component.find(MDEditor)
            expect(wrapper.length).toBe(1)
        })

        it("should not pass preview props if readonly is true", () => {
            const wrapper = component.find(MDEditor)
            expect(wrapper.props().preview).toBe("edit")
        })

        it("should pass correct props if to Markdown", () => {
            const wrapper = component.find(MDEditor)
            expect(wrapper.props().value).toBe(value)
        })
    })
});
