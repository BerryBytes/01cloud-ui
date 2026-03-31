import React from "react"
import { configure, shallow } from "enzyme"
import Adapter from "enzyme-adapter-react-16"
import { HelmSettings } from "../../../../../pages/helmenvironment/helmenvironmentinfo/helmsettings/HelmSettings"
import { findByTestAttr } from "../../../../../helpers/utils"
import { Tabs } from "@material-ui/core"

configure({
    adapter: new Adapter()
})

const helmEnvironmentDetails = {
    ID: "sas-asas-asasd-asdas"
}

const updateInnerTab = jest.fn()
const setup = (props = {}) => {
    const newProps = {
        helmEnvironmentDetails,
        updateInnerTab,
        ...props,
    }
    const component = shallow(
        <HelmSettings classes={{}} t={() => ""}  {...newProps} />
    )
    return component;
}

describe("Helm Settings tab", () => {
    let component
    beforeEach(() => {
        component = setup({})
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render Tabs component", () => {
        const tab = component.find(Tabs)
        expect(tab.length).toBe(1)
    })

    it("Tabs component onChange event", () => {
        const tab = component.find(Tabs)
        tab.props().onChange({}, 2)
        expect(updateInnerTab).toHaveBeenCalled()
    })

    it("should render TabPanel with name Scheduler", () => {
        const tab = findByTestAttr(component, "scheduler-tabpanel")
        expect(tab.length).toBe(1)
    })
})