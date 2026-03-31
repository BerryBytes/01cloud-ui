import { Button, Link } from "@material-ui/core";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { AppConstants } from "../../../constants/appconstants";
import { ThemeProvider } from '@material-ui/core/styles';
import theme from "../../../theme";
import { AddonsCard } from "../../../components/addonscard/AddonsCard";
import LaunchIcon from "@material-ui/icons/Launch";
import AddonsPopUp from "../../../components/addonspopup/AddonsPopUp";
import { MockData } from "../../../constants/mockData";

configure({ adapter: new Adapter() });

const installedAddon = MockData.installedAddon;

const wsAddonStatus = [{ name: "adminer", status: AppConstants.AddonStatus.Running }];
const installAddon = jest.fn()
const setUp = (props = {}) => {
  let newProps = {
    addon: { id: 1, Categories: [{ id: 1 }] },
    source: 1,
    environmentState: {},
    status: AppConstants.EnvironmentStatus
      .Running,
    loading: false,
    wsAddonStatus: [],
    envRole: {},
    action: jest.fn(),
    viewAddonInfo: jest.fn(),
    fetchPluginVersions: jest.fn(),
    viewAddon: jest.fn(),
    installAddon,
    ...props,
  };

  var component = shallow(
    <AddonsCard classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

describe("Environment AddonsCard Unit Test", () => {
  let component
  beforeEach(() => {
    component = setUp({}, {})
  })

  it("should render addonsCardContainer if currentview is 2", () => {
    component.setProps({
      currentView: 2,
      installedAddon: null
    })
    const addonsCardContainer = findByTestAttr(
      component,
      "addonsCardContainer"
    );
    expect(addonsCardContainer.length).toBeTruthy();
  });

  it("shouldn't render addonsCardContainer if currentview is 1 and not installed", () => {
    component = setUp({
      currentView: 1,
    });
    const addonsCardContainer = findByTestAttr(
      component,
      "addonsCardContainer"
    );
    expect(addonsCardContainer.length).toBe(0);
  });

  describe("With props", () => {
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
      Categories: [{ id: 1 }],
    };
    beforeEach(() => {
      let props = {
        addon,
        currentView: 2,
      };
      component = setUp(props, {});
    });

    it("should render AddonsImage", () => {
      const addonImage = findByTestAttr(component, "addonImage");
      expect(addonImage.length).toBe(1);
      expect(addonImage.props().src).toBe(addon.image);
    });

    it("should render correct addoName", () => {
      const wrapper = findByTestAttr(component, "addonNameContainer");
      const addonName = findByTestAttr(wrapper, "addonName");
      expect(addonName.length).toBe(1);
      expect(addonName.text()).toBe(addon.name);
    });

    it("shouldn't render addon  action if addon is not installed and there is no envRole", () => {
      const wrapper = findByTestAttr(component, "addonAction").first();
      const actionButton = wrapper.find(Button);
      expect(actionButton.length).toBe(0);
    });

    describe("addon installed", () => {
      it("should render View Details as with addon installed", () => {
        component = component.setProps({
          addon,
          installedAddon: null,
          wsAddonStatus,
          currentView: 2,
          envRole: {
            name: "Admin"
          }
        });
        const wrapper = findByTestAttr(component, "addonAction");
        const actionButton = wrapper.find(Button);
        expect(actionButton.length).toBe(1);
      });
    });

    describe("envRole props", () => {
      it("should render addon Action with Admin Role", () => {
        let _props = {
          addon,
          installedAddon,
          wsAddonStatus,
          currentView: 2,
          envRole: {
            name: "Admin",
          },
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "addonAction");
        const actionButton = wrapper.find(Button);
        expect(actionButton.length).toBe(1);
      });

      it("should render addon Action with Owner Role", () => {
        let _props = {
          addon,
          installedAddon,
          wsAddonStatus,
          currentView: 2,
          envRole: {
            name: "Owner",
          },
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "addonAction");
        const actionButton = wrapper.find(Button);
        expect(actionButton.length).toBe(1);
      });

      it("addon action button click", () => {
        let _props = {
          addon,
          installedAddon: null,
          wsAddonStatus,
          currentView: 2,
          envRole: {
            name: "Owner",
          },
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "addonAction");
        const actionButton = wrapper.find(Button);
        actionButton.props().onClick();
        const addonPopup = component.find(AddonsPopUp)
        expect(addonPopup.length).toBe(1)
      });

      it("addon action button click", () => {
        let _props = {
          addon,
          installedAddon: null,
          wsAddonStatus,
          currentView: 2,
          envRole: {
            name: "Owner",
          },
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "addonAction");
        const actionButton = wrapper.find(Button);
        actionButton.props().onClick();
        const addonPopup = component.find(AddonsPopUp)
        addonPopup.props().action()
        expect(installAddon).toHaveBeenCalled()
      });

      it("shouldn't render addon Action with Read Role and addon not installed", () => {
        let _props = {
          addon,
          currentView: 2,
          envRole: {
            name: "Read",
          },
          installedAddon: null,
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "addonAction");
        const actionButton = wrapper.find(Button);
        expect(actionButton.length).toBe(0);
      });
    });

    describe("External addon Link", () => {
      it("shouldn't render Addon Link if addon is not installed", () => {
        let _props = {
          addon,
          source: addon.installed ? 2 : 1,
          installedAddon: null,
          wsAddonStatus: [],
          currentView: 2,
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      it("shouldn't render Addon Link if addon is not internal", () => {
        let _addon = {
          ...addon,
          service_detail: {
            service_type: "internal",
          },
        };
        let _props = {
          _addon,
          source: _addon.installed ? 2 : 1,
        };
        component.setProps({..._props});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      it("shouldn't render Addon Link if addon is Pending", () => {
        let _addon = {
          ...addon,
          status: AppConstants.EnvironmentStatus.Pending,
        };
        let _wsAddonStatus = [{ name: "adminer", status: AppConstants.EnvironmentStatus.Pending }];

        let _props = {
          addon: _addon,
          source: _addon.installed ? 2 : 1,
          wsAddonStatus: _wsAddonStatus,
        };
        component.setProps({..._props});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      it("shouldn't render Addon Link if addon is Succeeded", () => {
        let _addon = {
          ...addon,
          status: AppConstants.EnvironmentStatus.Succeeded,
        };
        let _wsAddonStatus = [
          { name: "adminer", status: AppConstants.EnvironmentStatus.Succeeded }
        ];

        let _props = {
          addon: _addon,
          source: _addon.installed ? 2 : 1,
          wsAddonStatus: _wsAddonStatus,
        };
        component.setProps({..._props});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      it("shouldn't render Addon Link if addon is FetchingStatus", () => {
        let _addon = {
          ...addon,
          status: AppConstants.EnvironmentStatus.FetchingStatus,
        };
        let _wsAddonStatus = [
          { name: "adminer", status: AppConstants.EnvironmentStatus.FetchingStatus }
        ];

        let _props = {
          addon: _addon,
          source: _addon.installed ? 2 : 1,
          wsAddonStatus: _wsAddonStatus,
          installedAddon
        };
        component.setProps({..._props});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      it("shouldn't render Addon Link if addon is Failed", () => {
        let _addon = {
          ...addon,
          status: AppConstants.EnvironmentStatus.Failed,
        };
        let _wsAddonStatus = [
          { name: "adminer", status: AppConstants.EnvironmentStatus.Failed }
        ];

        let _props = {
          addon: _addon,
          source: _addon.installed ? 2 : 1,
          wsAddonStatus: _wsAddonStatus,
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      it("shouldn't render Addon Link if addon is NotReady", () => {
        let _addon = {
          ...addon,
          status: AppConstants.EnvironmentStatus.NotReady,
        };
        let _wsAddonStatus = [
          { name: "adminer", status: AppConstants.EnvironmentStatus.NotReady }
        ];

        let _props = {
          addon: _addon,
          source: _addon.installed ? 2 : 1,
          wsAddonStatus: _wsAddonStatus,
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      it("shouldn't render Addon Link if addon doesn'thave external URL", () => {
        let _addon = {
          ...addon,
          status: AppConstants.EnvironmentStatus.Pending,
          service_detail: {
            service_type: "external",
          },
        };
        let _props = {
          addon: _addon,
          source: _addon.installed ? 2 : 1,
          wsAddonStatus,
          installedAddon,
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      it("shouldn't render Addon Link if EnvironmentState has no CNAME", () => {
        let _addon = {
          ...addon,
        };
        let _props = {
          addon: _addon,
          source: _addon.installed ? 2 : 1,
        };
        component = setUp(_props, {});
        const wrapper = findByTestAttr(component, "externalAddonLink");
        const addonLink = findByTestAttr(wrapper, "externalLink");

        expect(addonLink.length).toBe(0);
      });

      describe("Valid props for showing External URL link", () => {
        let _props;
        beforeEach(() => {
          _props = {
            addon: {
              ...addon,
              status: AppConstants.AddonStatus.Running,
            },
            installedAddon,
            wsAddonStatus,
            currentView: 2,
            environmentState: {
              cname: "zerone-510-2906.test.01cloud.dev",
              ready: true,
            },
            action: jest.fn(),
            viewAddonInfo: jest.fn(),
            fetchPluginVersions: jest.fn(),
            viewAddon: jest.fn(),
          };
          component = mount(
            <ThemeProvider theme={theme}>
              <AddonsCard classes={{}} t={() => ""} {..._props} />
            </ThemeProvider>
          );
        });

        it("should render Addon Link", () => {
          const wrapper = findByTestAttr(component, "externalAddonLink");
          const addonLink = findByTestAttr(wrapper, "externalLink");
          expect(addonLink.length).toBeGreaterThanOrEqual(1);
        });

        it("should render correct Addon Link", () => {
          const wrapper = findByTestAttr(component, "externalAddonLink");
          const addonLink = findByTestAttr(wrapper, "externalLink");
          const l = addonLink.find(Link);
          expect(l.props().href).toBe(
            `https://${_props.environmentState.cname}${_props?.installedAddon?.service_detail?.service_external_url}`
          );
        });

        it("should render Launch Icon", () => {
          const wrapper = findByTestAttr(component, "externalAddonLink");
          const addonLink = findByTestAttr(wrapper, "externalLink");
          const l = addonLink.find(Link);
          const launchIcon = l.find(LaunchIcon);
          expect(launchIcon.length).toBe(1);
        });
      });
    });

  });
});
