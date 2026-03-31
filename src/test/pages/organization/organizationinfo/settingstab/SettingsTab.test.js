import { Tab, Tabs } from "@material-ui/core";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import CreateOrganization from "../../../../../pages/organization/createorganization/CreateOrganization";
import { SettingsTab } from "../../../../../pages/organization/organizationinfo/settingstab/SettingsTab";
import { TabPanel } from "../../../../../components/tabpanel/TabPanel"

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {} };
    let comp = shallow(
        <SettingsTab {...initialProps} t={() => ""} {...props} />
    );
    return comp;
};

const tabs = {
    createOrganization: {
        index: 0,
        component: CreateOrganization
    },
}

describe("OrgInfo> Settings Tab Component", () => {
    let component

    beforeEach(() => {
        component = setup({})
    });

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("Tabs component change value", () => {
        let wrapper = component.find(Tabs)
        expect(wrapper.props().value).toBe(0)
        wrapper.props().onChange({}, 5)
        wrapper = component.find(Tabs)
        expect(wrapper.props().value).toBe(5)
    });

    it("should render 1 Tab component ", () => {
        const tab = component.find(Tab)
        expect(tab.length).toBe(1);
    });

    it("should render the general tab", () => {
        const tab = findByTestAttr(component, "general-tab");
        expect(tab.length).toBe(1);
    });

    describe("Tab Panels", () => {
        let tabPanels
        beforeEach(() => {
            tabPanels = component.find(TabPanel)
        })

        it("should render 1 Tabpanels", () => {
            expect(tabPanels.length).toBe(Object.keys(tabs).length)
        })

        Object.keys(tabs).forEach((k) => {
            it(`should render 1 Tabpanel with name ${k}`, () => {
                const tanPanel = tabPanels.find(`[name='${k}']`)
                expect(tanPanel.length).toBe(1)
            })

            it(`should render ${k} tabpanel with correct index`, () => {
                const tanPanel = tabPanels.find(`[name='${k}']`)
                expect(tanPanel.props().index).toBe(tabs[k].index)
            })

            it(`should render ${k} tabpanel with correct component`, () => {
                const tanPanel = tabPanels.find(`[name='${k}']`)
                const comp = tanPanel.find(tabs[k].component)
                expect(comp.length).toBe(1)
            })
        })
    })
});
