import { configure, mount, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { BillingTab } from "../../../../pages/account/billingtab/BillingTab";
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn() };
  return shallow(<BillingTab {...initialProps} {...props} />);
};

describe("BillingTab Component", () => {
  let component = setup({ paymentSetting: {}});

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the payment due section without error", () => {
    const wrapper = findByTestAttr(component, "payment-due");
    expect(wrapper.length).toBe(1);
  });

  it("should render the promo code section without error", () => {
    const wrapper = findByTestAttr(component, "promo-code");
    expect(wrapper.length).toBe(1);
  });


  it("should render the payment summary section without error", () => {
    const wrapper = findByTestAttr(component, "payment-summary");
    expect(wrapper.length).toBe(1);
  });

  it("should render the billing history section without error", () => {
    const wrapper = findByTestAttr(component, "billing-history");
    expect(wrapper.length).toBe(1);
  });

  it("should render the billing settings section without error", () => {
    const wrapper = findByTestAttr(component, "billing-settings");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the backdrop loader if not loading", () => {
    const wrapper = findByTestAttr(component, "loader");
    expect(wrapper.length).toBe(0);
  });

  it("should render the backdrop loader when loading", () => {
    component = setup({ updatingPaymentSetting: true });
    const wrapper = findByTestAttr(component, "loader");
    expect(wrapper.length).toBe(1);
  });

  it("mount event", () =>{
    const initialProps= {
      getInvoice:jest.fn(),
      getPaymentSetting:jest.fn(), 
      getLatestPaymentHistory:jest.fn(),
      resetInvoice:jest.fn(),
      resetPaymentSetting:jest.fn()
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
          <BillingTab classes={{}} t={() => ""} {...initialProps} />
      </Provider>
    );
    component.unmount()
  })

});
