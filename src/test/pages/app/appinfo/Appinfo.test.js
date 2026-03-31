import React from "react";
import { AppInfo } from "../../../../pages/app/appinfo/AppInfo";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";

configure({ adapter: new Adapter() });

const fetchEnvironmentsByAppId= jest.fn()
const deleteApp= jest.fn()
const clearAppdetail = jest.fn()
const updateBreadcrumb= jest.fn()
const setCurrentProject= jest.fn()

const setup = () => {
  let props = {
		classes: {
			env: "withI18nextTranslation(AppInfo)-env-62",
			globalVariables:
				"withI18nextTranslation(AppInfo)-globalVariables-63",
			createEnv: "withI18nextTranslation(AppInfo)-createEnv-64",
			topmargin: "withI18nextTranslation(AppInfo)-topmargin-65",
			delete: "withI18nextTranslation(AppInfo)-delete-66",
			svgicon: "withI18nextTranslation(AppInfo)-svgicon-67",
		},
		appRole: { id: 0, name: "" },
		appDetails: {id:1124, createdat: "2020-12-31T07:49:59.406412Z" },
    match: { params: { appId: "1488" } },
    envListLoading: false,
    fetchAppDetails: jest.fn(),
    fetchEnvironmentsByAppId,
    fetchAppRole: jest.fn(),
    fetchAppAvailableResource: jest.fn(),
    history:{push:jest.fn()},
    clearAppdetail,
    updateBreadcrumb,
    setCurrentProject,
    deleteApp
  };
  return shallow(<AppInfo t={() => ""} {...props} />);
}

describe("AppInfo tab", () => {
  const component =  setup();

  it("should render the main component without any error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1)
  })

  it("should render componentWillReceiveProps", () =>{
    component.setProps({match:{params:{appId:"1489"}}, appDetails:{id:1234, project:{name:"test-project"}}})
  })

  it("should render refresh Icon", () => {
    const wrapper = findByTestAttr(component, "refreshIcon");
    expect(wrapper.length).toBe(1)
    component.unmount()
  })

  it("should not render the CREATE ENVIRONMENT button if user is not 'Owner'", () => {
    const wrapper = findByTestAttr(component, "create-env-button");
    expect(wrapper.length).toBe(0)
  })

  it("should render the CREATE ENVIRONMENT button if user is the 'Owner' & cluster is active", () => {
    component.setProps({appRole: {name: "Owner"}, appDetails: {cluster: {active: true}}})
    const wrapper = findByTestAttr(component, "create-env-btn");
    expect(wrapper.length).toBe(1);
  })

  it("should call isEnoughResource to check for avialability of resource", () => {
    component.setProps({appRole: {name: "Owner"}, appDetails: {cluster: {active: true}, plugin:{id:1,min_memory:128, min_cpu:0.2}},appAvailableResource:{memory:256, cpu:0.5}})
    component.setState({isHelmChart:true})
    let createEnv = findByTestAttr(component, "create-env-btn");
    createEnv.props().disabled
  })

  it("should call navigateToCreateEnv while creating environment", () => {
    component.setProps({appRole: {name: "Owner"}, appDetails: {cluster: {active: true},operator_package_name:"argo-cd"}})
    component.setState({isHelmChart:true})
    let createEnv = findByTestAttr(component, "create-env-btn");
    createEnv.props().onClick()

    component.setState({isHelmChart:false})
    createEnv = findByTestAttr(component, "create-env-btn");
    createEnv.props().onClick()

    component.setProps({appRole: {name: "Owner"}, appDetails: {cluster: {active: true}}})
    component.setState({isHelmChart:false})
    createEnv = findByTestAttr(component, "create-env-btn");
    createEnv.props().onClick()
  })

  it("should render 'Application not found' grid if no app is found", () => {
    component.setProps({isDataNotFound: true});
    const wrapper = findByTestAttr(component, "app-not-found");
    expect(wrapper.length).toBe(1)
    component.setProps({isDataNotFound: false})
  })

  it("should render 'No environments...' grid if no environmentList is empty", () => {
    component.setProps({envListLoading: false, environmentList: []})
    const wrapper = findByTestAttr(component, "env-not-found");
    expect(wrapper.length).toBe(1)
  })

  it("should display correct no. of environment cards", () => {
    component.setProps({envListLoading: false, environmentList: [{id: 435}, {id: 887}]})
    const wrapper = findByTestAttr(component, "env-card");
    expect(wrapper.length).toBe(2)
  })

  it("should call handleMenuClick on action button click ", () =>{
    component.setProps({isDataNotFound:false, appRole: {name: "Owner"}, appDetails: {name:"test-app"}})
    const actionButton= findByTestAttr(component, "action-button")
    expect(actionButton).toHaveLength(0)
   
  })

  it("should call handleMenuClose on action menu click ", () =>{
    component.setProps({isDataNotFound:false, appRole: {name: "Owner"}, appDetails: {name:"test-app"}})
    const menu= findByTestAttr(component, "action-menu")
    expect(menu).toHaveLength(0)
  })

  it("should call handleDeleteApp on delete button click ", () =>{
    component.setProps({isDataNotFound:false, appRole: {name: "Owner"}, appDetails: {name:"test-app"}})
    const deleteButton= findByTestAttr(component, "action-delete")
    expect(deleteButton).toHaveLength(0)
  })

  it("should call onRefresh on refreshing", () =>{
    const refreshIcon= findByTestAttr(component, "refresh-icon")
    refreshIcon.props().onClick()
    expect(fetchEnvironmentsByAppId).toHaveBeenCalled()
  })

  it("should call handleDisAgreeHandler and set isConfirmPopupOpen to false", () =>{
    const deletePopup = findByTestAttr(component, "delete-popup")
    deletePopup.props().handleDisAgree()
    component.setState({isConfirmPopupOpen:false})
  })

  it("should call handleAgreeHandler and set isConfirmPopupOpen to false and call deleteApp", () =>{
    const deletePopup = findByTestAttr(component, "delete-popup")
    deletePopup.props().handleAgree()
    component.setState({isConfirmPopupOpen:false})
    expect(deleteApp).toHaveBeenCalled()
  })

  it("should render BackdropLoader while app is being deleted", () =>{
    component.setProps({deletingApp:true})
    const loader= findByTestAttr(component, "delete-app")
    expect(loader).toHaveLength(1)
  })

  it("should render BackdropLoader while loading", () =>{
    component.setProps({isLoading:true})
    const loader= findByTestAttr(component, "loading")
    expect(loader).toHaveLength(1)
  })

})