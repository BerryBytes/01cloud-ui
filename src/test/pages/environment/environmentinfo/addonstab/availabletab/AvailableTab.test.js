import { configure, shallow , mount} from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { AvailableAddons } from "../../../../../../pages/environment/environmentinfo/addonstab/availabletab/AvailableTab";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";
import { AddonsCard } from "../../../../../../components/addonscard/AddonsCard";
import AddonInfo from "../../../../../../pages/environment/environmentinfo/addonstab/addoninfo/AddonInfo";
import createStore from "../../../../../../redux/createStore"
import { Provider } from "react-redux";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const setUp = (props = {}) => {
  let newProps = {
    addons: [{id:1,name:"test"}],
    installedAddons: {},
    environmentDetails: {},
    installingAddon: {},
    environmentState: {},
    addonCategories: [{id:1,name:"test"}],
    addonsStatus: [],
    versionsList: [],
    wsAddonStatus: [],
    envRole: {},
    modifyingAddon: {},
    location: {
      hash: "",
    },
    match: {
      params: {
        id: "2763",
      },
    },
    fetchAddons: jest.fn(),
    installAddon: jest.fn(),
    modifyAddon: jest.fn(),
    uninstallAddon: jest.fn(),
    getAddonStatus: jest.fn(),
    getInstalledAddons: jest.fn(),
    fetchPluginVersions: jest.fn(),
    initiateAddonStatus: jest.fn(),
    updateAddonStatus: jest.fn(),
    clearAddons: jest.fn(),
    ...props,
  };

  var component = shallow(
    <AvailableAddons classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

const fetchAddons = jest.fn()
const fetchAddonCategorys = jest.fn()
const getInstalledAddons = jest.fn()
const initiateAddonStatus= jest.fn()
const uninstallAddon = jest.fn()

const setUpMount = (props = {}) => {
  let newProps = {
    addons: [{name:"test"}],
    installedAddons: {addons:[{id:1 , version:{info:[{name:"test"}]}}]},
    environmentDetails: {id:1,plugin_version: {plugin_id: 12}},
    history: {location:{state:{addonEnvId:1}}},
    installingAddon: {},
    environmentState: {},
    addonsStatus: [],
    versionsList: {id:12},
    wsAddonStatus: [{addonNames:"test"}],
    envRole: {},
    modifyingAddon: {},
    uninstallingAddon: false,
    fetchingAddonsStatus: false,
    addonsLoading: false,
    addonCategories: [],
    location: {
      hash: "",
    },
    match: {
      params: {
        id: "2763",
      },
    },
    fetchAddonCategorys,
    fetchAddons,
    initiateAddonStatus,
    uninstallAddon,
    installAddon: jest.fn(),
    modifyAddon: jest.fn(),
    getAddonStatus: jest.fn(),
    getInstalledAddons,
    fetchPluginVersions: jest.fn(),
    updateAddonStatus: jest.fn(),
    clearAddons: jest.fn(),
    ...props,
  };

  const {store} = createStore()
  return mount(
    <Provider store={store}>
    <AvailableAddons classes={{}} t={() => ""} {...newProps} />
    </Provider>
  );
 
};

describe("Environment AvailableTab Unit Test", () => {
  let component
  beforeEach(() =>{
    component = setUp({})
  })
  
  it("should render without errors", () => {
    const addonsCon = findByTestAttr(component, "addonsContainer");
    expect(addonsCon.length).toBe(1);
  });

  it("shouldn't render ArrowBackButton on default load", () => {
    const backArrow = component.find(ArrowBackIcon);
    expect(backArrow.length).toBe(0);
  });

  it("should render 0 AddonsCard when no addon", () => {
    const addonsCard = component.find(AddonsCard);
    expect(addonsCard.length).toBe(0);
  });

  it("should render no AddonInfo by default", () => {
    const addonInfos = component.find(AddonInfo);
    expect(addonInfos.length).toBe(0);
  });

  it("should render backdropLoader when addon is being installed",()=>{
    component.setProps({installingAddon:true})
    const backdropLoader= findByTestAttr(component, "installingAddon")
    expect(backdropLoader.length).toBe(1)
  })

  it("should render backdropLoader when addon is being uninstalled",()=>{
    component.setProps({uninstallingAddon:true})
    const backdropLoader= findByTestAttr(component, "uninstallingAddon")
    expect(backdropLoader.length).toBe(1)
  })

  it("should render backdropLoader when addon is being loaded",()=>{
    component.setProps({addonsLoading:true})
    const backdropLoader= findByTestAttr(component, "addonsLoading")
    expect(backdropLoader.length).toBe(1)
  })

  describe("when mode equals to 0", () =>{
    it("should call handleSearch on searching", () =>{
      const search = findByTestAttr(component, "search")
      search.props().handleSearch()
    })
  
    it("should call handleSearchChange on searching", () =>{
      const search = findByTestAttr(component, "search")
      search.props().handleSearchChange()
    })  

    it("should call categoryChanged on changing category items", () =>{
      const search = findByTestAttr(component, "category")
      search.props().onChange("e", [{id:1, item:"test"}])
    }) 

    it("should call handleCurrentView and pass currentView value as 1", () =>{
      const wrapper = findByTestAttr(component, "active-btn")
      wrapper.props().onClick(1)
    }) 

    it("should call handleCurrentView on pass currentView value as 2", () =>{
      const wrapper = findByTestAttr(component, "destroyed-btn")
      wrapper.props().onClick(2)
    }) 

    it("should call resetFilters on reset button click ", () =>{
      const search = findByTestAttr(component, "category")
      act(() =>{
       search.props().onChange("e", [{id:1, item:"test"}])
      })
      component.update()
      const resetButton = findByTestAttr(component, "reset-button")
      resetButton.props().onClick()
    }) 

  })

  describe("test mount", () =>{
    beforeEach(() =>{
      component = setUpMount()
    })

    it("should call fetchAddons if there is pluginId", () =>{
      expect(fetchAddons).toHaveBeenCalled()
    })
    it("should call fetchAddonCategorys if there is pluginId", () =>{
      expect(fetchAddonCategorys).toHaveBeenCalled()
      component.unmount()
    })

    it("should call handleBack on back icon click ", () =>{
      const backButton = findByTestAttr(component, "back-button").first()
      backButton.props().onClick()
    })
    
    it("when mode equals to 1 render AddonInfo and call _uninstallAddon", () =>{
      const uninstalAddon = findByTestAttr(component, "addon-info").first()
      uninstalAddon.props().uninstall()
    })

    it("when mode equals to 1 render AddonInfo and call _modifyAddon", () =>{
      const modifyAddon = findByTestAttr(component, "addon-info").first()
      modifyAddon.props().modify(12, {payload: {version:"3.2"}})
    })

    it("should call initiateAddonStatus and getInstalledAddons if environmentDetail's ID is greater then 0", () =>{
      expect(initiateAddonStatus).toHaveBeenCalled()
      expect(getInstalledAddons).toHaveBeenCalled()
    })

    it("should call uninstallAddon on confirmdeletepopup", () =>{
      const confirmdeletepopup = findByTestAttr(component, "delete-popup")
      confirmdeletepopup.props().handleAgree()
      expect(uninstallAddon).toHaveBeenCalled()
    })

    it("'should call handleUninstallDisAgreeHandler on confirmdeletepopup", () =>{
      const confirmdeletepopup = findByTestAttr(component, "delete-popup")
      confirmdeletepopup.props().handleDisAgree()
      expect(uninstallAddon).toHaveBeenCalled()
    })

    it("should  call _installAddon", () =>{
      component= setUpMount({installedAddons:null})
      const installAddon = findByTestAttr(component, "addon-popup")
      installAddon.props().installAddon(12, {payload: {version:"3.2"}})
    })

  })

});
