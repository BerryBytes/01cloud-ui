import RegistryTab from "../../../../../pages/organization/organizationinfo/registrytab/RegistryTab";
import DNSTab from "../../../../../pages/organization/organizationinfo/dnstab/DnsTab";
import ClusterList from "../../../../../pages/cluster/ClusterList";
import { configure, mount, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { ClusterTab } from "../../../../../pages/organization/organizationinfo/Clustertab/Clustertab";
import SecurityTab from "../../../../../pages/cluster/SecurityTab";
import { findByTestAttr } from "../../../../../helpers/utils";
import { Tab, Tabs } from "@material-ui/core";
import { TabPanel } from "../../../../../components/tabpanel/TabPanel";
import { I18nextProvider } from "react-i18next";
import createStore from "../../../../../redux/createStore";
import { Provider } from "react-redux";
import i18n from "../../../../../i18n";

configure({ adapter: new Adapter() });

const updateInnerTab = jest.fn()

const setup = (props = {}) => {
    const initialProps = {classes: {}};
    let comp = shallow(
        <ClusterTab {...initialProps} t={() => ""} {...props}/>
    );
    return comp;
};

const tabs = {
    cluster: {
        index: 0,
        component: ClusterList
    },
    registry: {
        index: 1,
        component: RegistryTab
    },
    dns: {
        index: 2,
        component: DNSTab
    },
    security: {
        index: 3,
        component: SecurityTab
    },
}

describe("ClusterTab component" , () => {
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
        const wrapper = component.find(Tabs)
        expect(wrapper.length).toBe(0);
    });


    it("should render 8 Tab component ", () => {
        const tab = component.find(Tab)
        expect(tab.length).toBe(0);
    });

    it("should render the subscription tab", () => {
        const tab = findByTestAttr(component, "cluster-tab");
        expect(tab.length).toBe(1);
    });

    it("should render the resource tab", () => {
        const tab = findByTestAttr(component, "registry-tab");
        expect(tab.length).toBe(1);
    });

    it("should render the registry tab", () => {
        const tab = findByTestAttr(component, "dns-tab");
        expect(tab.length).toBe(1);
    });

    it("should render the dns tab", () => {
        const tab = findByTestAttr(component, "security-tab");
        expect(tab.length).toBe(1);
    });

    it("mount event", () => {
        const props = {
            updateInnerTab,
            redirectToClusterChanger: jest.fn(),
            newClusterData: {
                id: 1
            },
            innerTab: 2,
        }
        const { store } = createStore()
        component = mount(
            <Provider store={store}>
                <I18nextProvider i18n={i18n}>
                    <ClusterTab classes={{}} t={() => ""} {...props} />
                </I18nextProvider>
            </Provider>
        );
    })

    describe("Tab Panels", () => {
        let tabPanels
        beforeEach(() => {
            tabPanels = component.find(TabPanel)
        })

        it("should render 4 Tabpanels", () => {
            expect(tabPanels.length).toBe(4)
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
})