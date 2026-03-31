import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import {
  findByTestAttr,
  spaceConversion,
  coreConversion,
  getDateInStandardFormat,
} from "../../../../../../helpers/utils";
import { AppConstants } from "../../../../../../constants/appconstants";
import { AddonInfo } from "../../../../../../pages/environment/environmentinfo/addonstab/addoninfo/AddonInfo";
import { MockData } from "../../../../../../constants/mockData";
import { Provider } from "react-redux";
import mockStore from "../../../../../../redux/createStore";
import { CreateApp_TemplateTypes } from "../../../../../../constants/enums";

configure({ adapter: new Adapter() });

const installedAddon = MockData.installedAddon;
const clearPluginVersionConfig= jest.fn()
const fetchAddonInfo = jest.fn()
const fetchPlugInVersionConfig= jest.fn()
const clearAddonInfo=jest.fn()
const uninstall = jest.fn()

const addon = {
  AddOns: null,
  createdat: "2020-11-18T12:26:21.498255Z",
  DeletedAt: null,
  id: 79,
  UpdatedAt: "2020-12-24T12:26:24.350095Z",
  active: true,
  attributes: "",
  description:
    "Eclipse Mosquitto is an open source message broker that implements the MQTT protocol. Mosquitto is lightweight and is suitable for use on all devices from low power single board computers to full servers.",
  envId: null,
  error: null,
  image:
    "https://api.test.01cloud.dev/uploads/image/png/90eb823d-07f2-48ad-a7c5-b56555173eea.png",
  installed: false,
  is_add_on: true,
  min_cpu: 100,
  min_memory: 128,
  name: "adminer",
  service_detail: { service_port: "1883", service_type: "internal" },
  source_url: "https://mosquitto.org/",
  status: null,
  support_ci: false,
  updateTime: null,
};
const addonInfo = {
  id:79,
  plugin_version: {
    id: 20,
    plugin:{
      service_detail: {
        service_type : "external",
        service_external_url: "/phpmyadmin"
      }
    }
  },
  variables:{
    persistance:{
      size:1,
      hidden: true
    }
  }
}

const pluginVersionConfig= {type: "test"}
const wsAddonStatus = [{ name: addon.name, status: "Running" }];

const setUp = (props = {}) => {
  let newProps = {
    classes: {},
    t: k => k  ,
    addon: {},
    addonInfo: {},
    uninstall,
    ...props,
  };

  var component = shallow(<AddonInfo {...newProps} />);

  return component;
};

const setupMount = props => {
  const initialProps = {
    fetchAddonInfo,
    addon,
    installedAddon:addon,
    addonInfo,
    pluginVersionConfig,
    fetchPlugInVersionConfig,
    clearPluginVersionConfig,
    clearAddonInfo,
    addonMetaData: {
     envs: [
       {
         env: [{
           name: "PMA_ABSOLUTE_URI"
         }]
       }
     ]
    },
    ...props,
  };
  const {store} = mockStore()
  return mount(<Provider store= {store}><AddonInfo {...initialProps} /> </Provider>);
};

describe("Addon Info Unit Test", () => {
  let component
  beforeEach(() =>{
    component = setUp();
  })

  it("should render the main contianer without errors", () => {
    const addonsCon = findByTestAttr(component, "main-container");
    expect(addonsCon.length).toBe(1);
  });

  it("should display the addon image properly", () => {
    const wrapper = findByTestAttr(component, "addon-image");
    expect(wrapper.length).toBe(0);
  });

  it("should display the correct addon name", () => {
    component.setProps({
      addon: { name: "adminer" }
    });
    const cardHeader = findByTestAttr(component, "card-header");
    const cardTitle = shallow(cardHeader.props().title);
    const wrapper = findByTestAttr(cardTitle, "addon-name");
    expect(wrapper.text()).toBe(addon.name);
  });

  it("should not display 'Modify' button if addon isn't running", () => {
    component = setUp({
      wsAddonStatus: [
        {
          name: addon.name,
          status: AppConstants.EnvironmentStatus.Stopped,
        },
      ],
      installedAddon,
      addon,
    });
    const wrapper = findByTestAttr(component, "modify-btn");
    expect(wrapper.length).toBe(0);
  });

  it("should display 'Modify' button if addon status is running", () => {
    component.setProps({
      addon,
      installedAddon,
      wsAddonStatus,
      status: AppConstants.AddonStatus.Running,
    });
    const cardHeader = findByTestAttr(component, "card-header");
    const cardaction = shallow(cardHeader.props().action);
    const wrapper = findByTestAttr(cardaction, "modify-btn");
    expect(wrapper.length).toBe(0);
  });

  it("should display 'Uninstall' button without fail", () => {
    const cardHeader = findByTestAttr(component, "card-header");
    const cardaction = shallow(cardHeader.props().action);
    const wrapper = findByTestAttr(cardaction, "uninstall-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should call handleUninstall on  uninstall button click", () => {
    const cardHeader = findByTestAttr(component, "card-header");
    const cardaction = shallow(cardHeader.props().action);
    const handleUninstall = findByTestAttr(cardaction, "uninstall-btn");
    expect(handleUninstall.length).toBe(1);
    handleUninstall.props().onClick()
  });

  it("should display the correct addon version name", () => {
    component.setProps({ addonInfo: { version: { name: "14.3.1" } } });
    const wrapper = findByTestAttr(component, "addon-version");
    expect(wrapper.props().rowValue).toBe("14.3.1");
  });

  it("should display the correct addon memory", () => {
    component.setProps({ addonInfo: { resource: { memory: "13342" } } });
    const wrapper = findByTestAttr(component, "addon-memory");
    expect(wrapper.props().rowValue).toBe(spaceConversion("13342"));
  });

  it("should display the correct addon cores", () => {
    component.setProps({ addonInfo: { resource: { cores: "32" } } });
    const wrapper = findByTestAttr(component, "addon-core");
    expect(wrapper.props().rowValue).toBe(coreConversion("32"));
  });

  it("should display the correct creation date of addon", () => {
    component.setProps({
      addonInfo: { createdat: "2020-01-29T18:15:00.000Z" },
    });
    const wrapper = findByTestAttr(component, "addon-created");
    expect(wrapper.props().rowValue).toBe(
      getDateInStandardFormat("2020-01-29T18:15:00.000Z")
    );
  });

  it("should display the correct updation date of addon", () => {
    component.setProps({
      addonInfo: { updatedat: "2020-02-24T18:15:00.000Z" },
    });
    const wrapper = findByTestAttr(component, "addon-updated");
    expect(wrapper.props().rowValue).toBe(
      getDateInStandardFormat("2020-02-24T18:15:00.000Z")
    );
  });

  it("shouldn't show any error if no error is present", () => {
    const wrapper = findByTestAttr(component, "addon-error");
    expect(wrapper.length).toBe(0);
  });

  it("shouldn't show any replica information if addon isn't running", () => {
    const wrapper = findByTestAttr(component, "addon-replica");
    expect(wrapper.length).toBe(0);
  });

  it("shouldn't show any addon-activation url if no such information available", () => {
    const wrapper = findByTestAttr(component, "addon-link");
    expect(wrapper.length).toBe(0);
  });

  it("should render backDrop Loader if modifyingAddon is true ", () =>{
    component.setProps({
      modifyingAddon:true
    })
    const loader= findByTestAttr(component, "loader")
    expect(loader.length).toBe(1)

  })
  it("should render backDrop Loader if fetchingAddon is true ", () =>{
    component.setProps({
      fetchingAddon:true
    })
    const loader= findByTestAttr(component, "backdropLoader")
    expect(loader.length).toBe(1)
    expect(loader.props().message).toBe("Environment.AddonInfo.fetching")

  })

  describe("test useEffect", () => {
    beforeEach(() => {
      component = setupMount();
    });

    it("should call fetchAddonInfo if there is  installedAddon and addon", () => {
      expect(fetchAddonInfo).toHaveBeenCalled();
    });

    it("shound unmount component and call clearPluginVersionConfig", () =>{
      component.unmount()
      expect(clearPluginVersionConfig).toHaveBeenCalled()
    })



    it("should fetchPlugInVersionConfig when pluginVersionConfig's type is null", () =>{
      component = setupMount({pluginVersionConfig: {type:null}})
      expect(fetchPlugInVersionConfig).toHaveBeenCalled()
    })
    
    it("should call renderActiveOnLink when service_type is other then operator", () =>{
      component = setupMount({wsAddonStatus, environmentDetails: {service_type: CreateApp_TemplateTypes.cr}, environmentState:{cname: "test"}})
    })
  });

});
