import React from "react";
import { ForgotPassword } from "../../../pages/forgotpassword/ForgotPassword";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const forgotpwdAction = jest.fn()
const setup = (props = {}, state = {}) => {
	const initialProps = { classes: {}, t: jest.fn() };
	let comp = shallow(<ForgotPassword {...initialProps} {...props} />);
	comp.setState({ ...state });
	return comp;
};

describe("Forgot Password page", () => {
	let component
	beforeEach(() => {
		component = setup({
			forgotpwdAction
		});
	})

	it("should render the main container without error", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should render the Formik form component without error", () => {
		const wrapper = findByTestAttr(component, "formik-component");
		expect(wrapper.length).toBe(1);
	});

	it("Formik component onSubmit event", () => {
		component.instance().captcha = {
			current: {
				resetCaptcha: jest.fn()
			}
		}
		const wrapper = findByTestAttr(component, "formik-component");
		wrapper.props().onSubmit({ email: "email" }, { setSubmitting: () => { } })
		expect(forgotpwdAction).toHaveBeenCalled();
	});

	it("should render the email input textfield without fail", () => {
		const wrapper = findByTestAttr(component, "formik-component");
		const input = findByTestAttr(wrapper.dive(), "email-input");
		expect(input.length).toBe(1);
	});

	it("should render the Hcaptcha component without fail", () => {
		const wrapper = findByTestAttr(component, "formik-component");
		const captcha = findByTestAttr(wrapper.dive(), "captcha");
		expect(captcha.length).toBe(1);
	});

	it("Hcaptcha component onVerifify event", () => {
		const wrapper = findByTestAttr(component, "formik-component");
		const captcha = findByTestAttr(wrapper.dive(), "captcha");
		captcha.props().onChange("token")
		expect(component.state().captcha_code).toBe("token");
	});

	it("simulating captcha verification function", () => {
		const mockCallback = jest.fn();
		component.instance().onChangeRecaptcha = mockCallback;
		const wrapper = findByTestAttr(component, "formik-component");
		const captcha = findByTestAttr(wrapper.dive(), "captcha");
			captcha.props().onChange();
		expect(mockCallback).toHaveBeenCalled();
	});

	it("should render the 'Forgot Password' button without fail", () => {
		const wrapper = findByTestAttr(component, "formik-component");
		const button = findByTestAttr(wrapper.dive(), "forgot-btn");
		expect(button.length).toBe(1);
	});
});
