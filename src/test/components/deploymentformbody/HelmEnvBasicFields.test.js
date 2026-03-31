import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import HelmEnvBasicFields from "../../../components/deploymentformbody/HelmEnvBasicFields";
import { findByTestAttr } from "../../../helpers/utils"
import { MenuItem } from "@material-ui/core";
import DeploymentFormBody from "../../../components/deploymentformbody/DeploymentFormBody";

configure({ adapter: new Adapter() });

const selected = {
    schema: {},
    values: {}
}

const appDetails = {
    chart: {
        Name: "test ",
        Icon: 'src/image'
    }
}
const appValues = []
const setValues = jest.fn()
const setValuesModified = jest.fn()
const deploymentEvent = "upgrade"

const chartVersions = {
    chartVersions: [
        {
            version: 1,
            ID: 1,
        },
        {
            version: 2,
            ID: 2,
        },
        {
            version: 3,
            ID: 3,
        },
    ]
}

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<HelmEnvBasicFields {...initialProps} {...props} />);
    return comp;
};

describe("DeploymentFormBody", () => {
    let component

    beforeEach(() => {
        component = setup({
            appDetails,
            deploymentEvent,
            selected,
            appValues,
            setValues,
            setValuesModified,
            chartVersions
        })
    })

    it("should render form-container", () => {
        const wrapper = findByTestAttr(component, "form-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render image-container", () => {
        const wrapper = findByTestAttr(component, "image-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render chart image", () => {
        const wrapper = findByTestAttr(component, "chart-image")
        expect(wrapper.length).toBe(1)
    })

    it("should render chart image with correct source with appDetails> chart > Icon ", () => {
        const wrapper = findByTestAttr(component, "chart-image")
        expect(wrapper.props().src).toBe(appDetails?.chart.Icon)
    })

    it("should render chart image withdefault img src if not appDetials > chart > Icon ", () => {
        component.setProps({
            appDetails: {
                chart: null
            }
        })
        const wrapper = findByTestAttr(component, "chart-image")
        expect(wrapper.props().src).toBe("/images/icons/defaultcatalog.png")
    })

    it("should render chart Name", () => {
        const wrapper = findByTestAttr(component, "chart-name")
        expect(wrapper.length).toBe(1)
    })

    it("should render correct chart Name", () => {
        const wrapper = findByTestAttr(component, "chart-name")
        expect(wrapper.text()).toBe(appDetails?.chart?.Name)
    })

    it("should render name field", () => {
        const wrapper = findByTestAttr(component, "name-field")
        expect(wrapper.length).toBe(1)
    })

    it("should render name field with disabled false if deploymenrEvent is 'upgrade", () => {
        const wrapper = findByTestAttr(component, "name-field")
        expect(wrapper.props().disabled).toBeTruthy()
    })

    it("should render name field with disabled true if deploymenrEvent is not 'upgrade", () => {
        component.setProps({
            ...component.props(),
            deploymentEvent: "install"
        })
        const wrapper = findByTestAttr(component, "name-field")
        expect(wrapper.props().disabled).toBeFalsy()
    })

    it("should render version field", () => {
        const wrapper = findByTestAttr(component, "version-field")
        expect(wrapper.length).toBe(1)
    })

    it("should render menuitems for every version for the version field", () => {
        const wrapper = findByTestAttr(component, "version-field")
        const items = wrapper.find(MenuItem)
        expect(items.length).toBe(chartVersions?.chartVersions?.length)
    })

    it("should render DeploymentFormBody component", () => {
        const wrapper = component.find(DeploymentFormBody)
        expect(wrapper.length).toBe(1)
    })
})