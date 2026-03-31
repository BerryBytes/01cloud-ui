import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { RequestDemo } from '../../../pages/registration/RequestDemo';
import { findByTestAttr } from '../../../helpers/utils';

configure({ adapter: new Adapter()})

let requestInvite = jest.fn()

const setUp = (props) => {
    const initialProps = {
        classes: {},
        requestInvite,
        ...props
    }

    let component = shallow(<RequestDemo {...initialProps} t={() => ""} />)
    return component
}

describe("Request Demo Component", () => {
    let component
    beforeEach(() => {
        component = setUp()
    })

    it('should render the request demo component without error',() => {
        const wrapper = findByTestAttr(component,"main-component")
        expect(wrapper.length).toBe(1)
    })

    /*it('should render the header component without error',() => {
        const wrapper = findByTestAttr(component,"header-component")
        expect(wrapper.length).toBe(1)
    })*/

    it('should render the fomik component without error',() => {
        const wrapper = findByTestAttr(component,"formik-component")
        expect(wrapper.length).toBe(1)
    })

    it('should render input first name',() => {
        const wrapper = findByTestAttr(component,"formik-component")
        const input = findByTestAttr(wrapper.dive(), "firstname-input");
        expect(input.length).toBe(1)
    })

    it('should render input last name',() => {
        const wrapper = findByTestAttr(component,"formik-component")
        const input = findByTestAttr(wrapper.dive(), "lastname-input");
        expect(input.length).toBe(1)
    })

    it('should render input email',() => {
        const wrapper = findByTestAttr(component,"formik-component")
        const input = findByTestAttr(wrapper.dive(), "email-input");
        expect(input.length).toBe(1)
    })

    it('should render companyname input',() => {
        const wrapper = findByTestAttr(component,"formik-component")
        const input = findByTestAttr(wrapper.dive(), "companyname-input");
        expect(input.length).toBe(1)
    })

    it('should render designation input',() => {
        const wrapper = findByTestAttr(component,"formik-component")
        const input = findByTestAttr(wrapper.dive(), "designation-input");
        expect(input.length).toBe(1)
    })

    it('should render purpose input',() => {
        const wrapper = findByTestAttr(component,"formik-component")
        const input = findByTestAttr(wrapper.dive(), "purpose-input");
        expect(input.length).toBe(1)
    })

    it('should render purpose input',() => {
        component.setProps({
            executingRequestInvite: true
        })
        const wrapper = findByTestAttr(component,"formik-component")
        const input = findByTestAttr(wrapper.dive(), "loader");
        expect(input.length).toBe(1)
    })

    it('should render purpose input',() => {
        component.setProps({
            executingRequestInvite: false
        })
        const wrapper = findByTestAttr(component,"formik-component")
        const input = findByTestAttr(wrapper.dive(), "button");
        expect(input.length).toBe(1)
    })

    it("simulating captcha verification function", () => {
		const wrapper = findByTestAttr(component, "formik-component");
		const captcha = findByTestAttr(wrapper.dive(), "captcha");
		captcha.props().onChange("token");
		expect(component.state().captcha_code).toBe("token");
	});

    it('on clicking submit it should submit with the provided data',() => {
        let setSubmitting = jest.fn();
        let data = {
            firstName: "A",
            lastName: "B",
            email: "a@gmail.com",
            companyName: "a",
            designation: "A",
            purpose: "O"
        }

        component.instance().captcha = React.createRef()
        component.instance().captcha.current = {}
        component.instance().captcha.current.resetCaptcha = jest.fn()
        const wrapper = findByTestAttr(component,"formik-component")
        wrapper.props().onSubmit(data, {setSubmitting})
        expect(requestInvite).toHaveBeenCalled()
    })

})