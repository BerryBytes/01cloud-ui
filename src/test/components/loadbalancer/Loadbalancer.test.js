import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { Loadbalancer } from "../../../components/loadbalancer/Loadbalancer";

configure({ adapter: new Adapter() });
const fetchLoadbalancers = jest.fn()
const clearLoadBanalcerData = jest.fn()
const createLoadbalancer = jest.fn()
const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    setLoadbalancer: jest.fn(),
    fetchLoadbalancers,
    createLoadbalancer,
    clearLoadBanalcerData,
  };
  let comp = shallow(<Loadbalancer {...initialProps} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("Loadbalancer Component", () => {
  let component
  beforeEach(() => {
    component = setup({});
  })

  it("should render the main container without error", () => {
    component = setup({
      projectId: 1,
      load_balancer_id: 2,
      loadbalancersList: [{ id: 1 }, { id: 2 }]
    })
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
    component.unmount()
  });

  it("should render the LB select component without error", () => {
    component.setProps({
      projectId: 1,
      load_balancer_id: 2,
      loadbalancersList: [{ id: 1 }, { id: 2 }]
    })
    const wrapper = findByTestAttr(component, "lb-select");
    expect(wrapper.length).toBe(1);
  });

  it("LB select change event", () => {
    const wrapper = findByTestAttr(component, "lb-select");
    wrapper.props().onChange({
      target: {
        value: "test"
      }
    })
    expect(component.state().selectedLb).toBe("test");
  });

  it("LB select change event with value Select Loadbalancer", () => {
    const wrapper = findByTestAttr(component, "lb-select");
    wrapper.props().onChange({
      target: {
        value: "Select Loadbalancer"
      }
    })
    expect(component.state().selectedLb).toBe("Select Loadbalancer");
  });

  it("simulating LB change in lb input selection", () => {
    component.instance().handleLBChange = jest.fn();
    const wrapper = findByTestAttr(component, "lb-select");
    wrapper.simulate("change");
    expect(component.instance().handleLBChange).toHaveBeenCalled();
  });

  it("should render the 'Select LB' menu item by default", () => {
    const wrapper = findByTestAttr(component, "select-lb-item");
    expect(wrapper.length).toBe(1);
  });

  it("should not render any loadbalancers item if lbList empty", () => {
    component.setProps({ loadbalancersList: [] });
    const wrapper = findByTestAttr(component, "lb-item");
    expect(wrapper.length).toBe(0);
  });

  it("should render correct number of loadbalancers item", () => {
    component.setProps({
      loadbalancersList: [
        { id: 21, name: "my-lb" },
        { id: 231, name: "lb2" },
      ],
    });
    const wrapper = findByTestAttr(component, "lb-item");
    expect(wrapper.length).toBe(2);
  });

  it("should render 'Add Loadbalancer' button without fail", () => {
    const wrapper = findByTestAttr(component, "add-lb-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should not render add Loadbalancer popup by default", () => {
    const wrapper = findByTestAttr(component, "lb-popup");
    expect(wrapper.length).toBe(0);
  });

  it("should render add Loadbalancer popup by after 'Add Lb' button is clicked", () => {
    const btn = findByTestAttr(component, "add-lb-btn");
    btn.simulate("click");
    const wrapper = findByTestAttr(component, "lb-popup");
    expect(wrapper.length).toBe(1);
  });

  it("Loadbalancer popup handleAgree Event should call createLoadbalancer", () => {
    const btn = findByTestAttr(component, "add-lb-btn");
    btn.simulate("click");
    const wrapper = findByTestAttr(component, "lb-popup");
    wrapper.props().handleAgree({
      project_id: 2
    })
    expect(createLoadbalancer).toHaveBeenCalled();
  });

  it("Loadbalancer popup handleDisAgree Event should set rceateBpopup to false", () => {
    const btn = findByTestAttr(component, "add-lb-btn");
    btn.simulate("click");
    const wrapper = findByTestAttr(component, "lb-popup");
    wrapper.props().handleAgree({
      project_id: 2
    })
    expect(component.state().createLBpopupOpen).toBe(false);
  });

  it("should not render backdroploader by default", () => {
    const wrapper = findByTestAttr(component, "loader");
    expect(wrapper.length).toBe(0);
  });

  it("should render backdroploader if loadbalancer creation in process", () => {
    component.setProps({ creatingLoadbalancer: true });
    const wrapper = findByTestAttr(component, "loader");
    expect(wrapper.length).toBe(1);
  });
});
