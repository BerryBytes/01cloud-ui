import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import IpWhitelisting from "../../../pages/environment/environmentinfo/ipwhitelisting/IpWhitelisting";
import { findByTestAttr } from "../../../helpers/utils";
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const environmentDetails = { id: 124, name: "test-env", service_type: 4, whitelisted_ips: [] };
const ipWhitelistingData = null;
const isIPWhitelisting = false;
const updateIPWhitelisting = jest.fn();

const setup = (props = {}) => {
    const initialProps = { 
        environmentDetails: { ...environmentDetails, whitelisted_ips: [] }, 
        ipWhitelistingData,
        isIPWhitelisting,
        updateIPWhitelisting,
        ...props
    };

    const { store } = createStore();

    let comp = mount(
        <Provider store={store}>
            <IpWhitelisting {...initialProps} />
        </Provider>
    );
    return comp;
};

describe("IpWhitelisting", () => {
    let component;

    beforeEach(() => {
        component = setup({
            environmentDetails: { id: 124, name: "test-env", service_type: 4, whitelisted_ips: [] }, 
        });
    });

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "Ipwhitelisting-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render the parent container without error", () => {
        const wrapper = findByTestAttr(component, "env-network-cardHeader");
        expect(wrapper.length).toBe(3); 
    });

    it("should render the sub-title without error", () => {
        const wrapper = findByTestAttr(component, "env-ip-key");
        expect(wrapper.length).toBe(0);
    });

    it("should render the sub-title without error", () => {
        const wrapper = findByTestAttr(component, "enable-edit");
        expect(wrapper.length).toBe(5);
    });

    it("should render the sub-title without error", () => {
        const wrapper = findByTestAttr(component, "update-button");
        expect(wrapper.length).toBe(0);
    });

    it("should render the sub-title without error", () => {
        const wrapper = findByTestAttr(component, "cancel-button");
        expect(wrapper.length).toBe(0);
    });

    it("should render the sub-title without error", () => {
        const wrapper = findByTestAttr(component, "add-new-row");
        expect(wrapper.length).toBe(0);
    });

    it("should render the sub-title without error", () => {
        const wrapper = findByTestAttr(component, "remove-ip-from-list");
        expect(wrapper.length).toBe(0);
    });

    it("should render the sub-title without error", () => {
        const wrapper = findByTestAttr(component, "Updating-ipwhitelisting");
        expect(wrapper.length).toBe(0);
    });

});