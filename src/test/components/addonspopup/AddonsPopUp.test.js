import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import {
  AddonsPopUp,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "../../../components/addonspopup/AddonsPopUp";
import { Dialog } from "@material-ui/core";
import AddonInstallFormNew from "../../../pages/environment/environmentinfo/addonstab/addonintallform/AddonInstallForm_New";

configure({ adapter: new Adapter() });

const setup = (props) => {
  const initialProps = {
    classes: {},
    editMember: false,
    rolesData: [],
    handleAgree: jest.fn(),
    ...props,
  };

  let component = shallow(<AddonsPopUp {...initialProps} t={() => ""} />);

  return component;
};

const addon = {
  id: 93,
  createdat: "2021-04-06T08:15:49.257942Z",
  UpdatedAt: "2021-04-30T03:04:10.294311Z",
  DeletedAt: null,
  name: "mongoclient",
  description: "Mongoclient is a tool to connect to your mongoDB Instance.",
  source_url: "https://www.nosqlclient.com/",
  image:
    "https://api.test.01cloud.dev/uploads/image/png/1830d5dd-ea22-4ccc-857f-b96e2638139e.png",
  active: true,
  support_ci: false,
  min_cpu: 100,
  min_memory: 128,
  is_add_on: true,
  service_detail: { service_port: "80", service_type: "external" },
  AddOns: null,
  attributes: "",
  Categories: [],
  plugin_version:{
plugin:{
  service_detail:{
    external_url:true
},
  }}
};

const setOpen = jest.fn()
const action = jest.fn()
describe("AddonsPopUp component", () => {
  let component = setup({
    setOpen,
    action
  });

  it("dhould render Dialog component", () => {
    const wrapper = component.find(Dialog);
    expect(wrapper.length).toBe(1);
  });

  it(" Dialog component onClose event", () => {
    const wrapper = component.find(Dialog);
    wrapper.props().onClose({}, "")
    expect(setOpen).toHaveBeenCalled();
  });

  describe("Pass open as false", () => {
    it("Should pass open as false to Dialog Component", () => {
      component = setup();
      const wrapper = component.find(Dialog).first();
      expect(wrapper.props().open).toBeFalsy();
    });
  });

  describe("Pass open as true", () => {
    beforeEach(() => {
      component = setup({
        open: true,
        addon,
        action,
        setOpen,
      });
    });

    it("Should pass open as true to Dialog", () => {
      const wrapper = component.find(Dialog).first();
      expect(wrapper.props().open).toBe(true);
    });

    it("should render DialogTitle", () => {
      const wrapper = component.find(DialogTitle);
      expect(wrapper.length).toBe(1);
    });

    it("should render addon image inside dialog title with correct src", () => {
      const wrapper = component.find(DialogTitle);
      const img = findByTestAttr(wrapper, "title-image");
      expect(img.length).toBe(1);
      expect(img.props().src).toBe(addon.image);
    });

    it("should render addon name as title with correct value", () => {
      const wrapper = component.find(DialogTitle);
      const img = findByTestAttr(wrapper, "title-text");
      expect(img.length).toBe(1);
      expect(img.text()).toBe(addon.name);
    });

    it("should render DialogContent", () => {
      const wrapper = component.find(DialogContent);
      expect(wrapper.length).toBe(1);
    });

    describe("Source 1", () => {
      beforeEach(() => {
        component = setup({
          open: true,
          addon,
          source: 1,
        });
      });

      it("should render Addon InstallForm_New component Form is addon is not installed", () => {
        const addonInstall = component.find(AddonInstallFormNew);
        expect(addonInstall.length).toBe(1);
      });

      it("shouldn't render Addon InstallForm_New component Form is addon is installed", () => {
        component.setProps({
          ...component.props(),
          installed: true,
        });
        const addonInstall = component.find(AddonInstallFormNew);
        expect(addonInstall.length).toBe(0);
      });
    });

    describe("Source 2", () => {
      beforeEach(() => {
        component.setProps({
          open: true,
          addon,
          source: 2,
        });
      });

      it("shouldn't render Addon InstallForm_New component Form", () => {
        const addonInstall = component.find(AddonInstallFormNew);
        expect(addonInstall.length).toBe(0);
      });

      it("shouldn't render unintall text", () => {
        const addonInstall = findByTestAttr(component, "uninstall-text");
        expect(addonInstall.length).toBe(1);
      });
    });

    describe("Source 3", () => {
      let envAddon = addon
      beforeEach(() => {
        component.setProps({
          open: true,
          addon,
          source: 3,
          envAddon,
        });
      });

      it("should render Addon InstallForm_New component Form", () => {
        const addonInstall = component.find(AddonInstallFormNew);
        expect(addonInstall.length).toBe(1);
      });

      it("handleContinue click event", () => {
        const addonInstall = component.find(AddonInstallFormNew);
        addonInstall.props().handleContinue({ test: "test" }, { error: "error" })
        expect(addonInstall.length).toBe(1);
        const wrapper = component.find(DialogActions);
        const btn = findByTestAttr(wrapper, "action-button");
        btn.props().onClick({ test: "test" }, {})

      });

      it("should render Addon InstallForm_New component with correct envAddon", () => {
        const addonInstall = component.find(AddonInstallFormNew);
        expect(addonInstall.length).toBe(1);
        expect(addonInstall.props().envAddon.id).toBe(envAddon.id);
      });
    });

    it("should render DialogActions", () => {
      const wrapper = component.find(DialogActions);
      expect(wrapper.length).toBe(1);
    });

    it("Should render button in action", () => {
      const wrapper = component.find(DialogActions);
      const btn = findByTestAttr(wrapper, "action-button");
      expect(btn.length).toBe(1);
    });

    it("Action Button click simulate", () => {
      const wrapper = component.find(DialogActions);
      const btn = findByTestAttr(wrapper, "action-button");
      btn.simulate("click");
      expect(action).toHaveBeenCalled();
    });
  });
});
