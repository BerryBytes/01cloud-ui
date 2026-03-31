import React from 'react'
import { shallow, configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { AuthorizeContainerPopUp } from '../../../components/authorizecontainerpopup/AuthorizeContainerPopUp';
import { findByTestAttr } from "../../../helpers/utils";
import { CreateApp_TemplateTypes } from '../../../constants/enums';
import Alert from '@material-ui/lab/Alert';

configure({ adapter: new Adapter() })

const setup = (props) => {
    const initialProps = {
        classes: {},
        isErrors: [],
        t: jest.fn(),
        ...props
    }

    return shallow(<AuthorizeContainerPopUp {...initialProps} />)
}

let selectedProvider = {
    name: "DockerHub",
    service_name: "dockerhub",
    icon: "/images/icons/dockerhub.svg",
    authType: 2,
    infoLinkUrl: "linkurl",
    config: {
        "keys": [
            "service_code",
            "service_user"
        ],
        "properties": {
            "service_code": {
                "description": "",
                "errorDescription": "",
                "form": true,
                "title": "Token",
                "type": "string",
                "validation": "",
                "value": ""
            },
            "service_user": {
                "description": "",
                "errorDescription": "",
                "form": true,
                "title": "User",
                "type": "string",
                "validation": "",
                "value": ""
            }
        },
        "type": "object"
    },
    tokenEndpoint: "https://auth.docker.io/token",
}

describe('Authorize Container Popup', () => {
    let component = setup()
    let clearErrorMessage = jest.fn()
    let handleCancelPopUp = jest.fn()
    let authorizeAction = jest.fn()
    let crConnect = jest.fn()
    let gitConnect = jest.fn()
    beforeEach(() => {
        component = setup({
            isOpenAuthPopup: true,
            handleCancelPopUp,
            selectedProvider,
            authorizeAction,
            clearErrorMessage,
            crConnect,
            gitConnect
        })
    })

    it('should render the container without errors', () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.props().open).toBeTruthy()
    })

    it('should always be true', () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.props().disableBackdropClick).toBeTruthy()
    })

    it('should close the popup when on close is clicked', () => {
        let wrapper = findByTestAttr(component, "main-container")
        wrapper.props().onClose()
        expect(handleCancelPopUp).toHaveBeenCalled()
    })

    it('should render dialog title', () => {
        const wrapper = findByTestAttr(component, "dialog-Title")
        expect(wrapper.length).toBe(1)
    })

    it('should render dialog title to have text Authorize DockerHub', () => {
        const wrapper = findByTestAttr(component, "title-name")
        expect(wrapper.text()).toBe("Authorize " + selectedProvider.name)
    })

    it('should close the popup when on close icon inside dialog title is clicked', () => {
        let wrapper = findByTestAttr(component, "close-icon")
        wrapper.props().onClick()
        expect(handleCancelPopUp).toHaveBeenCalled()
    })

    it('should render config form', () => {
        const wrapper = findByTestAttr(component, "config-form")
        expect(wrapper.length).toBe(1)
    })

    it('config form handleValueChange event', () => {
        const variables = { vars: "vars" }
        let wrapper = findByTestAttr(component, "config-form")
        wrapper.props().handleValueChange(variables, [])
        wrapper = findByTestAttr(component, "config-form")
        expect(JSON.stringify(wrapper.props().initialValues)).toBe(JSON.stringify(variables))
    })

    it("should render the create token link if provider is DockerHub and has tokenEndpoint", () => {
        const wrapper = findByTestAttr(component, "config-link");
        expect(wrapper.length).toBe(1)
    })

    it('should render button to have text "Authorize"', () => {
        const wrapper = findByTestAttr(component, "authorize-button")
        expect(wrapper.text()).toBe("Authorize")
    })

    it('should call crConnect when button is clicked for templateType cr', () => {
        component.setProps({
            selectedProvider: {
                ...selectedProvider,
                templateType: CreateApp_TemplateTypes.cr
            }
        })

        let wrapper = findByTestAttr(component, "authorize-button")
        wrapper.props().onClick()
        expect(crConnect).toHaveBeenCalled()
    })

    it('should call gitConnect when button is clicked for templateType git', () => {
        component.setProps({
            selectedProvider: {
                ...selectedProvider,
                templateType: CreateApp_TemplateTypes.git
            }
        })

        let wrapper = findByTestAttr(component, "authorize-button")
        wrapper.props().onClick()
        expect(gitConnect).toHaveBeenCalled()
    })

    it('should not be disabled when no errors are present', () => {
        let wrapper = findByTestAttr(component, "authorize-button")
        expect(wrapper.props().disabled).toBeFalsy()
    })


    it("should render Alert when errorMeassage in props", () => {
        component.setProps({
            errorMessage: "message"
        })
        const wrapper = component.find(Alert)
        expect(wrapper.length).toBe(1)
    })

    it("Alert onClose Event", () => {
        component.setProps({
            errorMessage: "message"
        })
        const wrapper = component.find(Alert)
        wrapper.props().onClose()
        expect(clearErrorMessage).toHaveBeenCalled()
    })

    describe("AuthType 3", () => {
        beforeEach(() => {
            component.setProps({
                selectedProvider: {
                    ...selectedProvider,
                    authType: 3,
                }
            })
        })

        it("should render loginMethod Select RadioGroup", () => {
            const wrapper = findByTestAttr(component, "login-method-radio")
            expect(wrapper.length).toBe(1)
        })

        it("loginMethod RadioGroup change event", () => {
            let wrapper = findByTestAttr(component, "login-method-radio")
            wrapper.props().onChange({ target: { value: "test" } })
            wrapper = findByTestAttr(component, "login-method-radio")
            expect(wrapper.props().value).toBe("test")
        })

        it("login method Oauth should render Proceed button", () => {
            let wrapper = findByTestAttr(component, "login-method-radio")
            wrapper.props().onChange({ target: { value: "oauth" } })
            wrapper = findByTestAttr(component, "login-method-radio")
            const proceed = findByTestAttr(component, "proceed-button")
            expect(proceed.length).toBe(1)
        })

        it("Proceed button click event", () => {
            let wrapper = findByTestAttr(component, "login-method-radio")
            wrapper.props().onChange({ target: { value: "oauth" } })
            wrapper = findByTestAttr(component, "login-method-radio")
            const proceed = findByTestAttr(component, "proceed-button")
            proceed.props().onClick()
            expect(proceed.length).toBe(1)
        })
    })
})