import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { findByTestAttr } from '../../../helpers/utils';
import { Registration } from '../../../pages/registration/Registration';
import CompanyBanner from '../../../components/companybanner/CompanyBanner';
import { Formik } from 'formik';

configure({ adapter: new Adapter() })

let oAuthRegisterData = jest.fn()
let signupAction = jest.fn()

const fields = [
    {
        name: "firstName",
    },
    {
        name: "lastName",
    },
    {
        name: "password",
    },
    {
        name: "companyName",
    },
    {
        name: "profession",
    },
]

const setUp = (props) => {
    const initialProps = {
        classes: {},
        oAuthRegisterData,
        signupAction,
        ...props
    }

    let component = shallow(<Registration {...initialProps} t={() => ""} />)
    return component
}

describe("Request Demo Component", () => {
    let component;    
    beforeEach(() => {
        component = setUp()
    })

    it('should render the main container without error', () => {
        const wrapper = findByTestAttr(component, "main-component")
        expect(wrapper.length).toBe(1)
    })

    it("should render CompanyBanner", () => {
        const wrapper = component.find(CompanyBanner)
        expect(wrapper.length).toBe(1)
    })

    it('should render back button ', () => {
        const wrapper = findByTestAttr(component, "back-icon")
        expect(wrapper.length).toBe(1)
    })

    it('should render Link for  back button with correct prop ', () => {
        const wrapper = findByTestAttr(component, "back-icon")
        expect(wrapper.props().to).toBe("/")
    })

    it('should render form container ', () => {
        const wrapper = findByTestAttr(component, "form-container")
        expect(wrapper.length).toBe(1)
    })

    it('should render logo image ', () => {
        const wrapper = findByTestAttr(component, "logo-image")
        expect(wrapper.length).toBe(1)
    })

    it('should render logo image with correct src ', () => {
        const wrapper = findByTestAttr(component, "logo-image")
        expect(wrapper.props().src).toBe("/images/logos/logo-blue.svg")
    })

    it('should render registration text ', () => {
        const wrapper = findByTestAttr(component, "registration-text")
        expect(wrapper.length).toBe(1)
    })

    it("should render Formik component", () => {
        expect(component.find(Formik).length).toBe(1)
    })

    fields.forEach(f => {
        it(`should render ${f.name} input field`, () => {
            const formik = component.find(Formik)
            const field = formik.dive().find(`[name='${f.name}']`)
            expect(field.length).toBe(1)
        })
    })

    it("should render registration button", () => {
        const formik = component.find(Formik)
        const wrapper = findByTestAttr(formik.dive(), "register-button")
        expect(wrapper.length).toBe(1)
    })

    it("simulating captcha verification function", () => {
        const wrapper = component.find(Formik);
        const captcha = findByTestAttr(wrapper.dive(), "captcha");
        captcha.props().onChange("token");
        expect(component.state().captcha_code).toBe("token");
    });

    it("onchange of agree terms and condition", () => {
        const wrapper = component.find(Formik);
        const fc = findByTestAttr(wrapper.dive(), "terms-checkbox");
        const cb = shallow(findByTestAttr(fc, "terms-checkbox").props().control)
        cb.props().onChange({target: { checked : false}});
        expect(component.state().agreeTerms).toBe(false);
    });

    it("form submit event", () => {
        const wrapper = component.find(Formik);
        component.instance().captcha= {current: {resetCaptcha : jest.fn()}}
        wrapper.props().onSubmit({}, {setSubmitting: () => {}})
        expect(signupAction).toHaveBeenCalled()
    })
})