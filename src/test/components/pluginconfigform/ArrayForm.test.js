import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { ArrayForm, FormRow } from "../../../components/pluginconfigform/ArrayForm"
configure({ adapter: new Adapter() });

const handleArrayUpdateChange = jest.fn()

const setup = (props = {}) => {
    const initialProps = {
        classes: {},
        handleArrayUpdateChange
    };
    let comp = shallow(
        <ArrayForm {...initialProps} t={() => ""} {...props} />
    );
    return comp;
};

describe("Array Form Component", () => {
    let component
    beforeEach(() => {
        component = setup()
    })

    it("should render the card container", () => {
        const wrapper = findByTestAttr(component, "card-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render the addnew button", () => {
        const wrapper = findByTestAttr(component, "addnew-button");
        expect(wrapper.length).toBe(1);
    });

    it("Each add new button click should render new FormRow", () => {
        let wrapper = findByTestAttr(component, "addnew-button");
        let formrows = component.find(FormRow)
        expect(formrows.length).toBe(0)
        wrapper.props().onClick()
        formrows = component.find(FormRow)
        expect(formrows.length).toBe(1)
        wrapper = findByTestAttr(component, "addnew-button");
        wrapper.props().onClick()
        formrows = component.find(FormRow)
        expect(formrows.length).toBe(2)
    })

    it("should call handleArrayUpdateChange on updateHeaderObject call", () => {
        let wrapper = findByTestAttr(component, "addnew-button");
        wrapper.props().onClick()
        let formrows = component.find(FormRow).first()
        formrows.props().updateHeaderObject()
        expect(handleArrayUpdateChange).toHaveBeenCalled()
    })
});
