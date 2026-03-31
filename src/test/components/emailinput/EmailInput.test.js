import React from "react";
import { EmailInput } from "../../../components/emailinput/EmailInput";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const handleEmails = jest.fn()
const setFieldValue = jest.fn()
const preventDefault = jest.fn()

const setup = () => {
	let props = {
		classes: {
			tagItem: "MultiValueChipInput-tagItem-214",
			button: "MultiValueChipInput-button-215",
    },
    emails: ['test@test1.com'],
	handleEmails,
	source: "formik",
	setFieldValue,
	helperText:"email",
	error:"error message",
	preventDefault
	};
	return shallow(<EmailInput t={() => ""} {...props} />);
};

describe("EmailInput component", () => {
	let component = setup();
  
  it("should render the main component without fail", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
		wrapper.props().onClick()
  });

  it("should render the email input field", () => {
		const wrapper = findByTestAttr(component, "email-input");
		expect(wrapper.length).toBe(1);
  });

  it("should render no emails if emails list is empty", () => {
		component.setProps ({emails: []})
		const wrapper = findByTestAttr(component, "email-div");
		expect(wrapper.length).toBe(0);
	});

	it("should render the correct number of emails as provided in props", () => {
		component.setProps({ emails: ["test@test1.com"] });
		const wrapper = findByTestAttr(component, "email-div");
		expect(wrapper.length).toBe(1);
    });

  it("simulating key press in the email input field", () => {
    const wrapper = findByTestAttr(component, "email-input");
    const mockCall = jest.fn()
    component.instance().handleKeyDown = mockCall();
    wrapper.simulate('keydown', {key: ""})
		expect(mockCall).toHaveBeenCalled();
  });

  it("should call handleDelete on delete button click", () =>{
	const handleDelete = findByTestAttr(component, "handleDelete")
	handleDelete.props().onClick()
  })

  it("should call handleEmails if source is other then formik", () =>{
	component.setProps({source: ""})
	const handleDelete = findByTestAttr(component, "handleDelete")
	handleDelete.props().onClick()
	expect(handleEmails).toHaveBeenCalled()
  })

  it("should call handleChange on email input value change", () => {
    const emailInput = findByTestAttr(component, "email-input");
    emailInput.props().onChange({target: "test"})
	component.setState({value: "test"})
  });

  it("should call focusOut and meet if condition having value && this.isValid(value)", () => {
	component.setState({value: 'test@test2.com'})
    const emailInput = findByTestAttr(component, "email-input");
    emailInput.props().onBlur()
	expect(handleEmails).toHaveBeenCalled()

  });

  it("pass same email that already exists to check if email is already in list ", () => {
	component.setState({value: 'test@test1.com'})
    const emailInput = findByTestAttr(component, "email-input");
    emailInput.props().onBlur()
  });

  it("pass wrong email address for email validation ", () => {
	component.setState({value: 'test'})
    const emailInput = findByTestAttr(component, "email-input");
    emailInput.props().onBlur()
  });

  it("should call handlePaste function", () =>{
	const emailInput = findByTestAttr(component, "email-input");
	emailInput.props().onPaste({preventDefault, clipboardData: {getData: () => "test@gmail.com"}})
    
  })

});