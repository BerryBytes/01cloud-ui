import React from "react";
import GenerateToken from "../../../../pages/account/accessToken/GenerateToken";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { Provider } from "react-redux";
import createStore from "../../../../redux/createStore";
import { findByTestAttr } from "../../../../helpers/utils";
import { act } from "react-dom/test-utils";

configure({ adapter: new Adapter() });

const {store} = createStore();

const setOpen = jest.fn();
const createAccessToken = jest.fn();

const setUp = (props={}) => {
    const initialProps = {
        open: true,
        setOpen,
        createAccessToken,
        ...props
    }
    const component = mount(<Provider store={store}><GenerateToken classes={{}} t={() => ""} {...initialProps}/></Provider>);
    return component;
}

describe("Unit testing for Generate Token", () => {
    let component;
    beforeEach(() => {
        component = setUp();
    })

    it("should render main component", () => {
        const main = findByTestAttr(component, "main");
        expect(main.length).toBe(1);
    })

    it("note filed on change ", () => {
        const note = findByTestAttr(component, "note").first();
        act(() => {
            note.props().onChange({target: {value: "test"}});
        })
    })

    it("select date", () => {
        const select = findByTestAttr(component, "select").first();
        act(() => {
            select.props().onChange({target: {value: "test"}});
        })
    })

    it("calender on change", () => {
        const select = findByTestAttr(component, "select").first();
        act(() => {
            select.props().onChange({target: {value: 0}});
        })
        component.update();
        const calender = findByTestAttr(component, "calender").first();
        act(() => {
            calender.props().onChange({target:{value: "test"}});
        });
    })

    it("when expiration is -1", () => {
        const select = findByTestAttr(component, "select").first();
        act(() => {
            select.props().onChange({target: {value: -1}});
        })
    })

    it("closing popup", () => {
        const dialog = findByTestAttr(component, "close-popup").first();
            dialog.props().onClick();
    })

})