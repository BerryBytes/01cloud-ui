import React from "react";
import { VerifyEmail } from "../../../pages/registration/VerifyEmail";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import ComapnyBanner from "../../../components/companybanner/CompanyBanner";

configure({ adapter: new Adapter() });

const verifyemail = jest.fn()
const logoSrc = "/images/logos/logo-blue.svg"

const setup = (props = {}, state = {}) => {
	const initialProps = { 
        classes: {},
        t: jest.fn(),
        location: { 
            search: "token=testtoken"
        },
        verifyemail,
        }
	let comp = shallow(<VerifyEmail {...initialProps} {...props} />);
	comp.setState({ ...state });
	return comp;
};

describe("Verify Email Component", () => {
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

    describe("emailVerifyDetails without message as prop", () => {
        beforeEach(()=> {
            component = setup({
                emailVerifyDetails: {
                    message: null
                }
            })
        })

        it("should render verifying text", () => {
            const wrapper = findByTestAttr(component, "verifying-text")
            expect(wrapper.length).toBe(1)
        })

        it("shouldn't render verify message", () => {
            const wrapper = findByTestAttr(component, "verify-message")
            expect(wrapper.length).toBe(0)
        })
    })

    describe("emailVerifyDetails with message as prop", () => {
        const message = "Verify Message"
        beforeEach(()=> {
            component = setup({
                emailVerifyDetails: {
                    message
                }
            })
        })

        it("shouldn't render verifying text", () => {
            const wrapper = findByTestAttr(component, "verifying-text")
            expect(wrapper.length).toBe(0)
        })

        it("should render verify message", () => {
            const wrapper = findByTestAttr(component, "verify-message")
            expect(wrapper.length).toBe(1)
        })

        it("should render verify message with corret text", () => {
            const wrapper = findByTestAttr(component, "verify-message")
            expect(wrapper.text()).toBe(message)
        })
    })
});
