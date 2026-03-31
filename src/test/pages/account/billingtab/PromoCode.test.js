import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { PromoCode } from "../../../../pages/account/billingtab/PromoCode";

configure({ adapter: new Adapter() });

const preventDefault = jest.fn()
const updatePaymentSetting = jest.fn()

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn(),preventDefault, updatePaymentSetting};
  return shallow(<PromoCode {...initialProps} {...props} />);
};

describe("PromoCode Component", () => {
  let component 

  beforeEach(() =>{
   component = setup();
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render promo code container if promo code is applied", () => {
    component = setup({ paymentSetting: { promocode: "HNY" } });
    const wrapper = findByTestAttr(component, "promo-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct promo code in the container", () => {
    component.setProps({paymentSetting:{promocode:"HNY"}})
    const wrapper = findByTestAttr(component, "promo-code");
    expect(wrapper.text()).toBe("HNY");
  });

  it("should not render the input forms if promo code is available", () => {
    component.setProps({paymentSetting:{promocode:"HNY"}})
    const wrapper = findByTestAttr(component, "promo-input-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render the input forms if promo code is not available", () => {
    component = setup({ paymentSetting: { promocode: "" } });
    const wrapper = findByTestAttr(component, "promo-input-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the promo input field", () => {
    const wrapper = findByTestAttr(component, "promo-input");
    expect(wrapper.length).toBe(1);
  });

  it("should render the promo apply button and call handleButtonClick", () => {
    const wrapper = findByTestAttr(component, "apply-btn");
    expect(wrapper.length).toBe(1);
    wrapper.props().onClick({preventDefault})
  });

  it("should disable the promo apply button by default", () => {
    const wrapper = findByTestAttr(component, "apply-btn");
    expect(wrapper.props().disabled).toBe(true);
  });

  it("should enable the apply button once code is entered in the field", () => {
    const input = findByTestAttr(component, "promo-input");
    input.simulate("change", { target: { value: "NEW" } });
    const wrapper = findByTestAttr(component, "apply-btn");
    expect(wrapper.props().disabled).toBe(false);
  });

  it("should call handleAgree while openConfirmPopup is true", () =>{
    component.setProps({paymentSetting:{promocode:"HNY"}})
    const clearIcon = findByTestAttr(component, "clear-icon")
    clearIcon.props().onClick()
    const confirmPopup = findByTestAttr(component, "confirm-popup")
    confirmPopup.props().handleAgree()
  })

  it("should call handleClearClick on clearIcon click", () =>{
    component.setProps({paymentSetting:{promocode:"HNY"}})
    const clearIcon = findByTestAttr(component, "clear-icon")
    clearIcon.props().onClick()
  })
});
