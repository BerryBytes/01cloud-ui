import React from "react";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import NewClusterScan from "../../../pages/cluster/NewClusterScan";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";
import { ButtonBase } from "@material-ui/core";
import BackdropLoader from "../../../components/loader/BackdropLoader";

configure({ adapter: new Adapter() });

const handleBack = jest.fn();
const scanCluster = jest.fn();
const clusterId = 1;
const clusterList = [
    { cluster_id: 1, cluster_name: "Cluster 1" },
    { cluster_id: 2, cluster_name: "Cluster 2" }
];
const clusterScanPluginDetails = {
    cluster: [
        { name: "Plugin 1", logo: "/path/to/logo1.png", provider: "Provider 1" },
        { name: "Plugin 2", logo: "/path/to/logo2.png", provider: "Provider 2" }
    ]
};

const setup = (props = {}) => {
    const initialProps = {
        clusterId,
        scanCluster,
        clusterList,
        clusterScanPluginDetails,
        scanningCluster: false,
        handleBack,
        ...props
    };
    const { store } = createStore();
    return mount(
        <Provider store={store}>
            <NewClusterScan {...initialProps} />
        </Provider>
    );
};

describe("New cluster scan", () => {
    let component = setup();

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });
    
    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "select-cluster");
        expect(wrapper.length).toBe(1);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "select-cluster-plugin");
        expect(wrapper.length).toBe(1);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "provider-img");
        expect(wrapper.length).toBe(0);
    });

    it("should render the main component", () => {
        const wrapper = findByTestAttr(component, "provider-name");
        expect(wrapper.length).toBe(0);
    });

    it("should render the back button", () => {
        const button = findByTestAttr(component, "backButton")
        expect(button.length).toBe(3);
        const wrapper = component.find(ButtonBase);
        expect(wrapper.length).toBe(1);
        wrapper.simulate("change")
    });


    it("should render backdroploader", () => {
        const wrapper = component.find(BackdropLoader);
        expect(wrapper.length).toBe(0);
    });
   
})