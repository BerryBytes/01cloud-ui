import React from "react";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import SearchField from "../../../components/searchfield/SearchField";
import MuiTextField from "../../../components/textfield/MuiTextField";
import { act } from "react-dom/test-utils";

configure({ adapter: new Adapter() });
const search = "search"
const label = "label"
const handleSearchChange = jest.fn()
const handleSearch = jest.fn()

const setup = (props) => {
    let _props = {
        search,
        label,
        handleSearchChange,
        handleSearch,
        ...props,
    };
    return mount(<SearchField {..._props} />);
};

describe("SearchField component", () => {
    let component
    beforeEach(() => {
        component = setup({})
    })

    it("should render Mui text field", () => {
        const wrapper = component.find(MuiTextField);
        expect(wrapper.length).toBeGreaterThanOrEqual(1);
    });

    it("should render pass value as props search", () => {
        component.setProps({
            label: null
        })
        const wrapper = component.find(MuiTextField);
        expect(wrapper.props().value).toBe(search);
    });

    it("should render pass label as props label", () => {
        const wrapper = component.find(MuiTextField);
        expect(wrapper.props().label).toBe(label);
    });

    it("should call handleSearchChange on change event ", () => {
        const wrapper = component.find(MuiTextField);
        act(() => {
            wrapper.props().onChange({ target: { value: 'test' } })
        })
        expect(handleSearchChange).toHaveBeenCalled()
    });

    it("should run timer function", () => {
        const wrapper = component.find(MuiTextField);
        act(() => {
            wrapper.props().onChange({ target: { value: 'test' } })
        })
        expect(handleSearchChange).toHaveBeenCalled()
        jest.useFakeTimers();
        act(() => {
            wrapper.props().onChange({ target: { value: 'test' } })
        })
        jest.runAllTimers();
        expect(handleSearch).toHaveBeenCalled()
    })
});
