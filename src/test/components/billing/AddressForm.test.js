import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { AddressForm } from "../../../components/billing/AddressForm";

configure({ adapter: new Adapter() });

const userDetails = {
  first_name: "Archana",
  last_name: "Baral"
}

const updateAddress = {
  country: "Nepal",
  state: "Jhapa",
  city: "Birtamode",
  street: "BTM",
  postal_code: 57200
}

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn(), updateAddress, userDetails, ...props};
  return shallow(<AddressForm {...initialProps} />);
};

describe("AddressForm Component", () => {

  let component
  beforeEach(() =>{
    component = setup();
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the popup close icon", () => {
    const wrapper = findByTestAttr(component, "close-icon");
    expect(wrapper.length).toBe(1);
  });

  it("should render the form component without fail", () => {
    const wrapper = findByTestAttr(component, "form");
    expect(wrapper.length).toBe(1);
    wrapper.props().onSubmit()
  });

  it("should render email input field", () => {
    const wrapper = findByTestAttr(component, "email-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render full name input field", () => {
    const wrapper = findByTestAttr(component, "name-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render country input field", () => {
    const wrapper = findByTestAttr(component, "country-input");
    expect(wrapper.length).toBe(1);
    wrapper.props().onChange("", {name: "Nepal"})
    wrapper.props().getOptionLabel({name: "Nepal"})
    wrapper.props().renderOption({name:"Nepal", code: "57200"})
    wrapper.props().renderInput()
  });

  it("should render state input field", () => {
    const wrapper = findByTestAttr(component, "state-input");
    expect(wrapper.length).toBe(1);
    wrapper.props().onChange()
    wrapper.props().renderInput()
    wrapper.props().getOptionLabel({name: "jhapa"})
    wrapper.props().renderOption({name:"jhapa"})
  });

  it("should render city input field", () => {
    const wrapper = findByTestAttr(component, "city-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render street address input field", () => {
    const wrapper = findByTestAttr(component, "street-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render postal code input field", () => {
    const wrapper = findByTestAttr(component, "postal-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render submit button", () => {
    const wrapper = findByTestAttr(component, "submit-btn");
    expect(wrapper.length).toBe(1);
  });
});
