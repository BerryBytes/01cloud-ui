import React from "react";
import { InviteLogin, Terms } from "../../../pages/registration/InviteLogin";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import ComapnyBanner from "../../../components/companybanner/CompanyBanner";
import { Formik } from "formik";

configure({ adapter: new Adapter() });

const requestInviteSignup = jest.fn()
const getInviteDetails = jest.fn()
const logoSrc = "/images/logos/logo-blue.svg"

const setup = (props = {}, state = {}) => {
	const initialProps = { 
        classes: {},
        t: jest.fn(),
        match: { 
            params: {
                token: ""
            }
        },
        requestInviteSignup,
        getInviteDetails,
        }
	let comp = shallow(<InviteLogin {...initialProps} {...props} />);
	comp.setState({ ...state });
	return comp;
};

describe("Terms Conponent", () => {
    let component = shallow(<Terms />)

    it("should render term text", () => {
        const wrapper = findByTestAttr(component, "term-text")
        expect(wrapper.length).toBe(1)
    })

    it("should render Link to term", () => {
        const wrapper = findByTestAttr(component, "term-link")
        expect(wrapper.length).toBe(1)
    })

    it("should render Link with prop 'to' redirecting to terms page ", () => {
        const wrapper = findByTestAttr(component, "term-link")
        expect(wrapper.props().to).toBe("/terms")
    })

    it("should render Link to privacy", () => {
        const wrapper = findByTestAttr(component, "privacy-link")
        expect(wrapper.length).toBe(1)
    })

    it("should render Link with props 'to' redirecting to privacy page ", () => {
        const wrapper = findByTestAttr(component, "privacy-link")
        expect(wrapper.props().to).toBe("/privacy")
    })
})

describe("Invite Login Component", () => {
	let component = setup();

	it("should render the main container without error", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should render Company Banner", () => {
		const wrapper = component.find(ComapnyBanner);
		expect(wrapper.length).toBe(1);
	});

	it("should render Back arrow with link to home page", () => {
		const wrapper = findByTestAttr(component, "back-arrow")
		expect(wrapper.length).toBe(1);
        expect(wrapper.props().to).toBe("/")
	});

	it("should render image logo", () => {
		const wrapper = findByTestAttr(component, "logo-image")
		expect(wrapper.length).toBe(1);
	});

	it("should render image logo with correct source", () => {
		const wrapper = findByTestAttr(component, "logo-image")
		expect(wrapper.props().src).toBe(logoSrc)
	});

    describe("Invitation Details without token as prop", () => {
        beforeEach(() => {
            component = setup({ 
                invitationDetails: {
                    token: null
                } 
            })
        })

        it("shouldn't render page-header ", () => {
            const wrapper = findByTestAttr(component, "page-header")
            expect(wrapper.length).toBe(0)
        })

        it("shouldn't render Formik ", () => {
            const wrapper = component.find(Formik)
            expect(wrapper.length).toBe(0)
        })

        it("should render invalid invitation details container ", () => {
            const wrapper = findByTestAttr(component, "invalid-invitaion-container")
            expect(wrapper.length).toBe(1)
        })
    })

    describe("Invitation Details with valid token as prop", () => {
        const invitationDetails  = {
            token: "token",
            email: "test@test.com",id:1
        } 
        beforeEach(() => {
            component = setup({ 
                invitationDetails
            })
        })

        it("should render page-header ", () => {
            const wrapper = findByTestAttr(component, "page-header")
            expect(wrapper.length).toBe(1)
        })

        it("should render Formik ", () => {
            const wrapper = component.find(Formik)
            expect(wrapper.length).toBe(1)
        })

        it("should pass correct email as initial value to Formik ", () => {
            const wrapper = component.find(Formik)
            const email = wrapper.props().initialValues?.email
            expect(email).toBe(invitationDetails.email)
        })

        it("should pass empty string to password as initial value to Formik ", () => {
            const wrapper = component.find(Formik)
            const password = wrapper.props().initialValues?.password
            expect(password).toBe("")
        })

        it("Formik on submit event ", () => {
            const wrapper = component.find(Formik)
            wrapper.props().onSubmit({}, {setSubmitting: jest.fn()})
            expect(requestInviteSignup).toHaveBeenCalled()
        })

        it("shouldn't render invalid invitation details container ", () => {
            const wrapper = findByTestAttr(component, "invalid-invitaion-container")
            expect(wrapper.length).toBe(0)
        })

        it("should render email field inside Formik", () => {
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "email-field")
            expect(field.length).toBe(1)
        })

        it("should render email field inside Formik ith disabled true", () => {
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "email-field")
            expect(field.props().disabled).toBe(true)
        })
        
        it("should render password field inside Formik", () => {
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "password-field")
            expect(field.length).toBe(1)
        })
        
        it("should render password field inside Formik with type password when showpassword is false", () => {
            component.setState({
                showPassword: false,
            })
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "password-field")
            expect(field.props().type).toBe("password")
        })
        
        it("should render password field inside Formik with type text when showpassword is true", () => {
            component.setState({
                showPassword: true,
            })
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "password-field")
            expect(field.props().type).toBe("text")
        })

        it("should render password field inside Formik with with password-toggle button at endAdornment", () => {
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "password-field")
            const end = shallow(field.props().InputProps.endAdornment)
            const toggleButton = findByTestAttr(end, "password-toggle")
            expect(toggleButton.length).toBe(1)
        })

        it("password-toggle button at endAdornment click event", () => {
            const showPass = component.state().showPassword
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "password-field")
            const end = shallow(field.props().InputProps.endAdornment)
            const toggleButton = findByTestAttr(end, "password-toggle")
            toggleButton.props().onClick()
            expect(component.state().showPassword).toBe(!showPass)
        })
             
        it("should render confirm password field inside Formik", () => {
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "confirm-password-field")
            expect(field.length).toBe(1)
        })
             

        it("should render agree checkbox inside formik",() => {
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "agree-check-field")
            const inner = shallow(field.props().control)
            expect(inner.length).toBe(1)
        })

        it("Agree checkbox change event inside formik",() => {
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "agree-check-field")
            const inner = shallow(field.props().control)
            inner.props().onChange({target: {checked: true}})
            expect(component.state().agreeTerms).toBe(true)
        })

        it("should render submit button with type submit",() => {
            const wrapper = component.find(Formik)
            const field = findByTestAttr(wrapper.dive(), "submit-button")
            expect(field.length).toBe(1)
            expect(field.props().type).toBe("submit")
        })
    })
});
