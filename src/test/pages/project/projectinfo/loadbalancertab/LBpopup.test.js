import {
  Dialog,
  DialogActions,
  DialogContent,
  MenuItem,
} from "@material-ui/core";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { LBpopup } from "../../../../../pages/project/projectinfo/loadbalancertab/LBpopup";

configure({ adapter: new Adapter() });

const setUp = (props = {}, state = {}) => {
  const _props = {
    fetchRegionsListAction: jest.fn(),
    ...props,
  };
  const component = shallow(<LBpopup classes={{}} t={() => ""} {..._props} />);
  component.setState({
    isPopupOpened: false,
    lb_title: "",
    error: {},
    helperText: {},
    lb_region: props.region ?? "",
    confirmPopup: false,
    ...state,
  });
  return component;
};

const regionsList = [1, 2, 3];

const loadbalancerInfo = {
  id: 1122,
  name: "test",
  cluster: {
    zone: "test"
  }
}
describe("LoadbalancerTab", () => {
  let component
  beforeEach(() => {
    component = setUp();
  })

  it("should render Dialog component", () => {
    const wrapper = component.find(Dialog);
    expect(wrapper.length).toBe(1);
  });

  describe("Open as false", () => {
    beforeEach(() => {
      component = setUp({
        loadbalancerInfo
      }, {});
    });

    it("should render Dialog component with open as false", () => {
      const wrapper = component.find(Dialog);
      expect(wrapper.length).toBe(1);
      expect(wrapper.props().open).toBeFalsy();
    });
  });

  describe("Open as true", () => {
    let handleDisAgree = jest.fn();
    let handleAgree = jest.fn();
    beforeEach(() => {
      component = setUp(
        { open: true, handleDisAgree, handleAgree, regionsList },
        {}
      );
    });

    it("should render Dialog component with open as false", () => {
      component.setProps({
        open: true
      })
      const wrapper = component.find(Dialog);
      expect(wrapper.length).toBe(1);
      expect(wrapper.props().open).toBe(true);
    });

    it("should render dialog title", () => {
      component = setUp({}, {})
      component.setProps({
        loadbalancerInfo,
        regionsList,
      })
      const wrapper = findByTestAttr(component, "lb-title");
      expect(wrapper.length).toBe(1);
    });

    it("should render close icon", () => {
      const wrapper = findByTestAttr(component, "close-icon");
      expect(wrapper.length).toBe(1);
    });

    it("simulate close icon click", () => {
      const wrapper = findByTestAttr(component, "close-icon");
      wrapper.simulate("click");
      expect(handleDisAgree).toHaveBeenCalled();
    });

    it("should render DialogContent", () => {
      const wrapper = component.find(DialogContent);
      expect(wrapper.length).toBe(1);
    });

    it("should render DialogActiions", () => {
      const wrapper = component.find(DialogActions);
      expect(wrapper.length).toBe(1);
    });

    it("should render submit button", () => {
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.length).toBe(1);
    });

    it(" submit button click event", () => {
      const wrapper = findByTestAttr(component, "submit-button");
      wrapper.props().onClick()
    });

    it("should render lb-title-field", () => {
      const wrapper = findByTestAttr(component, "lb-title-field");
      expect(wrapper.length).toBe(1);
    });

    it("lb-title-field change event with empty value", () => {
      const wrapper = findByTestAttr(component, "lb-title-field");
      wrapper.props().onChange({
        target: {
          name: "name",
          value: ""
        }
      })
      expect(component.state().name).toBe("");
    });

    it("lb-title-field change event with valid value", () => {
      const wrapper = findByTestAttr(component, "lb-title-field");
      wrapper.props().onChange({
        target: {
          name: "name",
          value: "value"
        }
      })
      expect(component.state().name).toBe("value");
    });

    it("should render lb-region-field", () => {
      const wrapper = findByTestAttr(component, "lb-region-field");
      expect(wrapper.length).toBe(1);
    });

    it("lb-region-field change event with Select Region as value", () => {
      const wrapper = findByTestAttr(component, "lb-region-field");
      wrapper.props().onChange({
        target: {
          name: "name",
          value: "Select Region"
        }
      })
      expect(component.state().lb_region).toBe("Select Region");
    });

    it("lb-title-field change event with valid value", () => {
      const wrapper = findByTestAttr(component, "lb-region-field");
      wrapper.props().onChange({
        target: {
          name: "name",
          value: "value"
        }
      })
      expect(component.state().lb_region).toBe("value");
    });
    it("should render lb-region-field with correct MenuItems", () => {
      const wrapper = findByTestAttr(component, "lb-region-field");
      const items = wrapper.find(MenuItem);
      expect(items.length).toBe(regionsList.length);
    });
  });
});
