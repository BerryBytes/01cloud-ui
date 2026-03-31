import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import AddonsTab from "../../../../../pages/environment/environmentinfo/addonstab/AddonsTab";

configure({ adapter: new Adapter() });

const setUp = (props = {}) => {
    let newProps = {
        ...props,
    };
    var component = shallow(<AddonsTab {...newProps} />);
    return component;
};

describe("AddonsTab Unit Test", () => {
    let component
    beforeEach(() => {
        component = setUp();
    })

    it("should render the main contianer without errors", () => {
        const addonsCon = findByTestAttr(component, "addons-tab-container");
        expect(addonsCon.length).toBe(1);
    });

    it("should render AvailableTab without errors", () => {
        const wrapper = findByTestAttr(component, "availabletab");
        expect(wrapper.length).toBe(1);
    });
});