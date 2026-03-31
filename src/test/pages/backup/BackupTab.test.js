import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { BackupTab } from "../../../pages/backup/BackupTab";
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../i18n";
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const environmentDetails = {
    application:{
       project:{
           organization_id:0
       }
   }
}

const updateInnerTab = jest.fn()
const setUp = (props) => {
    const component = shallow(
        <BackupTab classes={{}} t={() => ""} history={{}} {...props} />
    );
    return component;
};

describe("Backup Tab Unit Test", () => {
    let component
    beforeEach(() => {
        component = setUp({
            updateInnerTab
        }, {});
    })

    it("mount event", () => {
        const props = {
            updateInnerTab,
            innerTab: 2,
        }
        const { store } = createStore()
        component = mount(
            <Provider store={store}>
                <I18nextProvider i18n={i18n}>
                    <BackupTab classes={{}} t={() => ""} {...props} />
                </I18nextProvider>
            </Provider>
        );
    })

    it("should render without errors", () => {
        const wrapper = findByTestAttr(component, "backupContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render tabs container", () => {
        component.setProps({environmentDetails: {...environmentDetails}})
        const wrapper = findByTestAttr(component, "tabsContainer");
        expect(wrapper.length).toBe(1);
    });

    it("tabs container change event", () => {
        component.setProps({environmentDetails: {...environmentDetails}})
        const wrapper = findByTestAttr(component, "tabsContainer");
        wrapper.props().onChange({}, 2)
        expect(updateInnerTab).toHaveBeenCalled();
    });

    it("should render Snapshots tab", () => {
        component.setProps({environmentDetails: {...environmentDetails}})
        const snapshot = findByTestAttr(component, "snapshotsLabel");
        expect(snapshot.length).toBe(1);
    });

    it("should render Settings tab", () => {
        component.setProps({environmentDetails: {...environmentDetails}})
        const setting = findByTestAttr(component, "settingsLabel");
        expect(setting.length).toBe(1);
    });

    it("should render Restores tab", () => {
        component.setProps({environmentDetails: {...environmentDetails}})
        const setting = findByTestAttr(component, "restoresLabel");
        expect(setting.length).toBe(1);
    });
});