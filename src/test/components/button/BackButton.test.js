import React from "react";
import { shallow } from "enzyme";
import BackButton from "../../../components/button/BackButton";
import { findByTestAttr } from "../../../helpers/utils";

const clickHandler = jest.fn();

const setUp = (props = {}) => {
    const initialProps = {clickHandler,name:"back to list",...props}
    return shallow(<BackButton {...initialProps} />);
  };

describe(" back button component", () => {
    let component;
    beforeEach(() => {
        component = setUp();
    })

    it("should render without error", () => {
        const backBtn = findByTestAttr(component, "back-btn");
        expect(backBtn.length).toBe(1);
    })

    it("onclicking back button, clickHandler should be called",()=>{
        const backBtn = findByTestAttr(component, "back-btn");
        backBtn.props().onClick();
        expect(clickHandler).toHaveBeenCalled();
    })

    it("should render name on pass ", () => {
        const backBtn = findByTestAttr(component, "back-title");
        expect(backBtn.text()).toEqual('back to list');
    })

    it("should render default title ", () => {
        component = setUp({name:""});
        const backBtn = findByTestAttr(component, "back-title");
        expect(backBtn.text()).toEqual('App.CreateApp.back');
    })
})