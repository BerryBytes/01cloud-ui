import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import Plugin from "../../../../../pages/plugin/Plugin";
import OrganizationResource from "../../../../../pages/resource/Resource";
import Subscription from "../../../../../pages/subscription/Susbcription";
import ChartCatalogTab from "../../../../../pages/organization/organizationinfo/chartcatalogtab/ChartCatalogTab";
import ChartRepoTab from "../../../../../pages/organization/organizationinfo/chartrepostab/ChartRepoTab";
import { AdminTab } from "../../../../../pages/organization/organizationinfo/admintab/AdminTab";
import { TabPanel } from "../../../../../components/tabpanel/TabPanel"
import CreateOrganization from "../../../../../pages/organization/createorganization/CreateOrganization";
import { StyledTab, StyledTabs } from "../../../../../components/StyledTab/StyledTab";

configure({ adapter: new Adapter() });

const updateInnerTab = jest.fn()

const setup = (props = {}) => {
    const initialProps = { classes: {} };
    let comp = shallow(
        <AdminTab {...initialProps} t={() => ""} {...props} />
    );
    return comp;
};

const tabs = {
    general: {
        index: 0,
        component: CreateOrganization
    },
    subscription: {
        index: 1,
        component: Subscription
    },
    resource: {
        index: 2,
        component: OrganizationResource
    },
    plugin: {
        index: 3,
        component: Plugin
    },
    chartRepos: {
        index: 4,
        component: ChartRepoTab
    },
    chartCatalog: {
        index: 5,
        component: ChartCatalogTab
    }
}

describe("OrgInfo Admin Tab Component", () => {
    let component

    beforeEach(() => {
        component = setup({
            updateInnerTab
        })
    });

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render the Tabs component", () => {
        const wrapper = component.find(StyledTabs)
        expect(wrapper.length).toBe(1);
    });

    it("Tabs component change event should call updateInnerTab", () => {
        const wrapper = component.find(StyledTabs)
        wrapper.props().onChange()
        expect(updateInnerTab).toHaveBeenCalled()
    });

    it("should render 8 Tab component ", () => {
        const tab = component.find(StyledTab)
        expect(tab.length).toBe(6);
    });

    it("should render the subscription tab", () => {
        const tab = findByTestAttr(component, "general-tab");
        expect(tab.length).toBe(1);
    });

    it("should render the subscription tab", () => {
        const tab = findByTestAttr(component, "subscription-tab");
        expect(tab.length).toBe(1);
    });

    it("should render the resource tab", () => {
        const tab = findByTestAttr(component, "resource-tab");
        expect(tab.length).toBe(1);
    });

    it("should render the plugin tab", () => {
        const tab = findByTestAttr(component, "plugin-tab");
        expect(tab.length).toBe(1);
    });

    it("should render the repo tab", () => {
        const tab = findByTestAttr(component, "repo-tab");
        expect(tab.length).toBe(1);
    });

    it("should render the catalog tab", () => {
        const tab = findByTestAttr(component, "catalog-tab");
        expect(tab.length).toBe(1);
    });

    describe("Tab Panels", () => {
        let tabPanels
        beforeEach(() => {
            tabPanels = component.find(TabPanel)
        })

        it("should render 8 Tabpanels", () => {
            expect(tabPanels.length).toBe(6)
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