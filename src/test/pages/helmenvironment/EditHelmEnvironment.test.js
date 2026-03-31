import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import UpgradeForm from "../../../components/deploymentformbody/UpgradeForm";
import { EditHelmEnvironment } from "../../../pages/helmenvironment/EditHelmEnvironment"
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const fetchHelmEnvDetails = jest.fn()

const helmEnvironmentDetails = {
    id: 1213,
    application: {
        id: 12
    },
    values: "helm env values",
    rleaseName: ""
}

const setup = (props = {}) => {
    const initialProps = {
        classes: {},
        fetchHelmEnvDetails,
        helmEnvironmentDetails,
        ...props,
    }

    let component = shallow(
        <EditHelmEnvironment {...initialProps} t={() => ""} />
    )

    return component
}

describe("EditHelmEnvironment component", () => {
    let component;
    beforeEach(() => {
        component = setup({})
    })

    it("should render DeploymentForm", () => {
        const wrapper = component.find(UpgradeForm)
        expect(wrapper.length).toBe(1)
    })

    it("should pass correct prop DeploymentForm", () => {
        const wrapper = component.find(UpgradeForm)
        expect(JSON.stringify(wrapper.props().edit)).toBe("true")
        expect(JSON.stringify(wrapper.props().environmentDetails)).toBe(JSON.stringify(helmEnvironmentDetails))
        expect(JSON.stringify(wrapper.props().appDetails)).toBe(JSON.stringify(helmEnvironmentDetails.application))
        expect(JSON.stringify(wrapper.props().appCurrentValues)).toBe(JSON.stringify(helmEnvironmentDetails.values))
    })

    it("mount event", () => {
        const props = {
            classes: {},
            fetchHelmEnvDetails,
            helmEnvironmentDetails,
            match: {
                params: {
                    appId: 5
                }
            },
        }
        const { store } = createStore()
        component = mount(
            <Provider store={store}>
                <EditHelmEnvironment {...props} t={() => ""} />
            </Provider>
        )
    })

})