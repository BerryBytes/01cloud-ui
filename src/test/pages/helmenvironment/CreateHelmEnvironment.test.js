import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { Provider } from "react-redux";
import DeploymentForm from "../../../components/deploymentformbody/DeploymentForm";
import { CreateHelmEnvironment } from "../../../pages/helmenvironment/CreateHelmEnvironment"
import createStore from "../../../redux/createStore";

configure({ adapter: new Adapter() });

const fetchAppDetails = jest.fn()

const appDetails = {
    id: 1213,
}

const setup = (props = {}) => {
    const initialProps = {
        classes: {},
        fetchAppDetails,
        appDetails,
        match: {
            params: {
                appId: 5
            }
        },
        ...props,
    }

    let component = shallow(
        <CreateHelmEnvironment {...initialProps} t={() => ""} />
    )

    return component
}

describe("CreateHelmEnvironment component", () => {
    let component;
    beforeEach(() => {
        component = setup({})
    })

    it("should render DeploymentForm", () => {
        const wrapper = component.find(DeploymentForm)
        expect(wrapper.length).toBe(1)
    })

    it("should pass correct prop DeploymentForm", () => {
        const wrapper = component.find(DeploymentForm)
        expect(JSON.stringify(wrapper.props().appDetails)).toBe(JSON.stringify(appDetails))
    })

    it("mount event", () => {
        const props = {
            classes: {},
            fetchAppDetails,
            appDetails,
            match: {
                params: {
                    appId: 5
                }
            },
        }
        const { store } = createStore()
        component = mount(
            <Provider store={store}>
                <CreateHelmEnvironment {...props} t={() => ""} />
            </Provider>
        )
    })
})