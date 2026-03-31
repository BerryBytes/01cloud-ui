import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { CreateApp_TemplateTypes } from "../../../../../constants/enums";
import { findByTestAttr } from "../../../../../helpers/utils";
import SettingsTab from "../../../../../pages/environment/environmentinfo/cicdtab/settingstab/SettingsTab";
import CdTab from "../../../../../pages/environment/environmentinfo/cicdtab/cdtab/CdTab";
import { VerticalTabs } from "../../../../../pages/environment/environmentinfo/cicdtab/CicdTab";
import CiTab from "../../../../../pages/environment/environmentinfo/cicdtab/citab/CiTab";
import OverviewCI from "../../../../../pages/environment/environmentinfo/cicdtab/overviewci/OverviewCI";
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../../../i18n";
import createStore from "../../../../../redux/createStore";
import { Provider } from "react-redux";
import { TabPanel } from "../../../../../components/tabpanel/TabPanel"
import VariablesAdapter from "../../../../../pages/environment/environmentinfo/cicdtab/variables/variablesAdapter";
import ScriptsTab from "../../../../../pages/environment/environmentinfo/settingstab/scriptstab/ScriptsTab";
import { StyledTabs } from "../../../../../components/StyledTab/StyledTab";

configure({ adapter: new Adapter() });
const updateInnerTab = jest.fn()
const environmentDetails = {
     application:{
        project:{
            organization_id:0
        }
    }
}
const tabs = {
    ci: {
        index: 0,
        component: CiTab
    },
    cistats: {
        index: 1,
        component: OverviewCI
    },
    cd: {
        index: 2,
        component: CdTab
    },
    settings: {
        index: 3,
        component: SettingsTab
    },
    scripts: {
        index: 4,
        component: ScriptsTab
    },
    ciVars:{
        index:5,
        component:VariablesAdapter
    }
}

const setup = (props = {}) => {
    const initialProps = { classes: {} };
    const _props = {
        updateInnerTab,
        ws: {},
        innerTab: 2,
    }
    let comp = shallow(
        <VerticalTabs {...initialProps} t={() => ""} {...props} {..._props} />
    );
    return comp;
};

describe("CicdTab Tab Component", () => {
    let component
    beforeEach(() => {
        component = setup()
    })

    it("mount event", () => {
        const props = {
            updateInnerTab,
            innerTab: 2
        }
        const { store } = createStore()
        component = mount(
            <Provider store={store}>
                <I18nextProvider i18n={i18n}>
                    <VerticalTabs classes={{}} t={() => ""} {...props} />
                </I18nextProvider>
            </Provider>
        );
    })

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render Tabs component", () => {
        component.setProps({environmentDetails: {...environmentDetails}})
        const wrapper = component.find(StyledTabs)
        expect(wrapper.length).toBe(1)
    })

    it("Tabs component change event", () => {
        component.setProps({environmentDetails: {...environmentDetails}})
        const wrapper = component.find(StyledTabs)
        wrapper.props().onChange({}, "val")
        expect(updateInnerTab).toHaveBeenCalled()
    })

    describe("Tab Panels", () => {
        let tabPanels
        beforeEach(() => {
            component.setProps({environmentDetails: {...environmentDetails}})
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

            it(`should render ${k} tabpanel with correct component`, () => {
                component.setProps({environmentDetails: {...environmentDetails}})
                const tanPanel = tabPanels.find(`[name='${k}']`)
                const comp = tanPanel.find(tabs[k].component)
                expect(comp.length).toBe(1)
            })
        })
    })

    describe("Git environment", () => {
        beforeEach(() => {
            component.setProps({
                environmentDetails: {
                    ...environmentDetails,
                    service_type: CreateApp_TemplateTypes.git
                }
            })
        })

        it("should render ci-tab", () => {
            const wrapper = findByTestAttr(component, "ci-tab")
            expect(wrapper.length).toBe(1)
        })

        it("should render stats-tab", () => {
            const wrapper = findByTestAttr(component, "stats-tab")
            expect(wrapper.length).toBe(1)
        })

        it("should render settings-tab", () => {
            const wrapper = findByTestAttr(component, "settings-tab")
            expect(wrapper.length).toBe(1)
        })
    })

    describe("CR environment", () => {
        beforeEach(() => {
            component.setProps({
                environmentDetails: {
                    ...environmentDetails,
                    service_type: CreateApp_TemplateTypes.cr
                }
            })
        })

        it("shouldn't render ci-tab", () => {
            const wrapper = findByTestAttr(component, "ci-tab")
            expect(wrapper.length).toBe(0)
        })

        it("shouldn't render stats-tab", () => {
            const wrapper = findByTestAttr(component, "stats-tab")
            expect(wrapper.length).toBe(0)
        })

        it("should render settings-tab", () => {
            const wrapper = findByTestAttr(component, "settings-tab")
            expect(wrapper.length).toBe(1)
        })
    })
});
