import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { ResetPassword } from '../../../pages/resetpassword/ResetPassword';
import { findByTestAttr } from '../../../helpers/utils';

configure({ adapter: new Adapter()})

const handleSubmit = jest.fn()
const resetPassword = jest.fn()

const setup = (props,state) => {
    const initialProps = {
        t: jest.fn(),
        handleSubmit,
        resetPassword,
        match: { 
            params: {
                token: ""
            }
        },
        classes: {},
        history: {},
        ...props
    }

    const component = shallow(<ResetPassword {...initialProps} />)
    component.setState({ ...state });
    return component
}

describe('Reset Password Test', () => {
    let component = setup()

    it('should render main component without error', () => {
        const wrapper = findByTestAttr(component,"main-container")
        expect(wrapper.length).toBe(1)
    })

    it('should render typography with translated text', () => {
        const wrapper = findByTestAttr(component,"typography")
        expect(wrapper.length).toBe(1)
    })

    it('should render image container', () => {
        const wrapper = findByTestAttr(component,"image-container")
        expect(wrapper.length).toBe(0)
    })


    it('should render formik component', () => {
        const wrapper = findByTestAttr(component,"formik-component");
        expect(wrapper.length).toBe(1)
    })

    it('new password input should be visible', () => {
        const wrapper = findByTestAttr(component,"formik-component");
        const newPassword = findByTestAttr(wrapper.dive(),"newpassword-input")
        expect(newPassword.length).toBe(1)
    })

    it("should render password field inside Formik with type password when showpassword is false", () => {
        component.setState({
            showPassword: false,
        })
        const wrapper = findByTestAttr(component,"formik-component");
        const field = findByTestAttr(wrapper.dive(), "newpassword-input")
        expect(field.props().type).toBe("password")
    })

    it("should render password field inside Formik with type password when showpassword is false", () => {
        component.setState({
            showPassword: true,
        })
        const wrapper = findByTestAttr(component,"formik-component");
        const field = findByTestAttr(wrapper.dive(), "newpassword-input")
        expect(field.props().type).toBe("text")
    })

    it("should render password field inside Formik with with password-toggle button at endAdornment", () => {
        const wrapper = findByTestAttr(component,"formik-component");
        const field = findByTestAttr(wrapper.dive(), "newpassword-input")
        const end = shallow(field.props().InputProps.endAdornment)
        const toggleButton = findByTestAttr(end, "password-toggle")
        expect(toggleButton.length).toBe(1)
    })

    it("password-toggle button at endAdornment click event", () => {
        const handleClickShowPassword = jest.fn()
        component.instance().handleClickShowPassword = handleClickShowPassword
        const wrapper = findByTestAttr(component,"formik-component");
        const field = findByTestAttr(wrapper.dive(), "newpassword-input")
        const end = shallow(field.props().InputProps.endAdornment)
        const toggleButton = findByTestAttr(end, "password-toggle")
        toggleButton.props().onClick()
        expect(handleClickShowPassword).toHaveBeenCalled()
    })

    it('should render the password confirm input', () => {
        const wrapper = findByTestAttr(component,"formik-component");
        const newPassword = findByTestAttr(wrapper.dive(),"passwordconfirm-input")
        expect(newPassword.length).toBe(1)
    })

    it('should render reset button', () => {
        const wrapper = findByTestAttr(component,"formik-component");
        const newPassword = findByTestAttr(wrapper.dive(),"reset-button")
        expect(newPassword.length).toBe(1)
    })

    it('should call handleSubmit function when submit is clicked', () => {
        let setSubmitting = jest.fn();
        let resetForm = jest.fn();
        const wrapper = findByTestAttr(component,"formik-component")
        wrapper.props().onSubmit({newPass: "abcd", confirmPass: "abcd"}, {setSubmitting, resetForm})
        expect(resetPassword).toHaveBeenCalled()
    })
})