import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { Provider } from "react-redux";
import SecurityTab from "../../../../../pages/cluster/SecurityTab";
import createStore from "../../../../../redux/createStore";
import { findByTestAttr } from "../../../../../helpers/utils";
import { IconButton, MenuItem } from "@material-ui/core";
import RefreshIcon from "@material-ui/icons/Refresh";
import BackdropLoader from "../../../../../components/loader/BackdropLoader";
import { Skeleton } from "@material-ui/lab";

configure({ adapter: new Adapter() });

const getScanClusterPlugin = jest.fn()
const getClusterScanReport = jest.fn()

let clusterList = [
    { cluster_id: 1, cluster_name: 'Cluster 1' },
    { cluster_id: 2, cluster_name: 'Cluster 2' },
]

const clusterScanedRepoart = []

const mountSetup = (props = {}) => {
    const initialProps = {
      scanningCluster: false, 
      clusterList: [],
      clusterScanedRepoart: [], 
      fetchingClusterScanPlugins: false,
      getScanClusterPlugin,
      getClusterScanReport,
      selectedCluster: { cluster_id: 1, cluster_name: 'Cluster 1' },
      ...props
    };
    const {store} = createStore()
    return mount(
        <Provider store={store}>
            <SecurityTab {...initialProps}/>
        </Provider>
    );
  };

describe("Securitytab Cluster Security unit test", () => {
  let component = mountSetup({
    clusterList,
    clusterScanedRepoart
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1)
  });

  it("should render the 'Refresh' button without fail", () => {
    const wrapper = component.find(IconButton);
    const refresh = findByTestAttr(wrapper, "refresh-button");
    expect(refresh.length).toBe(5)
  });
  it("should render the 'Cluster list' dropdown without fail", () => {
    const wrapper = findByTestAttr(component, "clusterlist-select");
    expect(wrapper.length).toBe(7)
  });

  it("should presence backdroploader if fertching cluster plugins", () => {
    const wrapper = findByTestAttr(component, "fetch-cluster-plugin");
    expect(wrapper.length).toBe(1)
  });

  it("should presence backdroploader if fertching cluster plugins", () => {
    const wrapper = findByTestAttr(component, "fetch-cluster-plugin");
    const providers = wrapper.find(BackdropLoader);
    expect(providers.length).toBe(1); 
  });

  it("Shouldn't render backdroploader if scaning cluster 'false'", () => {
    const wrapper = findByTestAttr(component, "fetch-cluster");
    expect(wrapper.length).toBe(0); 
  });

  it("Shouldn't render backdroploader if scaning cluster 'false' ", () => {
    const wrapper = findByTestAttr(component, "fetch-cluster");
    const providers = wrapper.find(BackdropLoader);
    expect(providers.length).toBe(0); 
  });
  it("should cluster list dropdown selected", () => {
    const wrapper = findByTestAttr(component, "clusterlist-select");
    const providers = wrapper.find(MenuItem);
    expect(providers.length).toBe(0);
  });
  it("should render the 'Refresh' button without fail", () => {
    const wrapper = findByTestAttr(component, "refresh-button");
    const providers = wrapper.find(RefreshIcon);
    expect(providers.length).toBe(1);
  });
  it("Shouldn't render skeleton if scaning cluster 'false' ", () => {
    const wrapper = findByTestAttr(component, "Skeleton-loader");
    const providers = wrapper.find(Skeleton);
    expect(providers.length).toBe(0);
  });
});