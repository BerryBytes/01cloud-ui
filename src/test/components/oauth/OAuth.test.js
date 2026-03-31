import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { OAuth } from "../../../components/oauth/OAuth"
import { AppConstants } from '../../../constants/appconstants';

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {}, ...props };
    let comp = shallow(
        <OAuth {...initialProps} t={() => ""} />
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

    /*it("should render signin-text", () => {
        const wrapper = findByTestAttr(component, "signin-text")
        expect(wrapper.length).toBe(1)
    })*/

    it("should render oauth-login-button", () => {
        const wrapper = findByTestAttr(component, "oauth-login-button")
        expect(wrapper.length).toBe(AppConstants.oauthSignupProviders?.length)
    })

    it("should call handleOauthLogin on button click", () => {
        const wrapper = findByTestAttr(component, "oauth-login-button").first()
        wrapper.props().onClick()
    })
});
