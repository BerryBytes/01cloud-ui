import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import FailureCallback from "../../../components/billing/FailureCallback";
import CancelIcon from '@material-ui/icons/Cancel';
import {Provider} from "react-redux"
import createStore from "../../../redux/createStore"

configure({ adapter: new Adapter() });

jest.useFakeTimers();
jest.spyOn(global, 'setInterval');

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), updateAddress: {} };
    return shallow(<FailureCallback {...initialProps} {...props} />);
};

describe("FailureCallback Component", () => {
    let component

    beforeEach(() => {
        component = setup()
    })

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render count-down message", () => {
        const wrapper = findByTestAttr(component, "countdown-message")
        expect(wrapper.length).toBe(1);
    });

    it("should render CancelIcon inside failure message", () => {
        const wrapper = findByTestAttr(component, "failure-message")
        const icon = wrapper.find(CancelIcon)
        expect(icon.length).toBe(1);
    });

    it("should render failure message", () => {
        const wrapper = findByTestAttr(component, "failure-message")
        expect(wrapper.length).toBe(1);
    });

    it("mount event", () => {
        const { store } = createStore()
      
        const postMessage = jest.fn()
        Object.assign(window, {
            opener: {
                postMessage
            },
        });
        component = mount(
            <Provider store={store}>
                <FailureCallback classes={{}}/>
            </Provider>
          );

        jest.runAllTimers();
        expect(postMessage).toHaveBeenCalledWith("Close Window");
        component.unmount()
      })
});
