import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { BillingSettings } from "../../../../pages/account/billingtab/BillingSettings";
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const paymentThreshold= {active:true, threshold_limit: 2}
const getPaymentThreshold = jest.fn()
const resetPaymentThreshold = jest.fn()
const history= {action: "REPLACE", location:{state:{data: "no-billing-address"}}}

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn() };
  return shallow(<BillingSettings {...initialProps} {...props} />);
};

const setupMount = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn(),paymentThreshold, getPaymentThreshold,resetPaymentThreshold, history, ...props };

  const { store } = createStore()
  return mount(
    <Provider store={store}>
        <BillingSettings classes={{}} t={() => ""} {...initialProps} />
    </Provider>
  )};

describe("BillingSettings Component", () => {

  let component
  beforeEach(() =>{
    component = setup();
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  describe("mount event", () => {

    beforeEach(() =>{
     component = setupMount()
    })
    it("should call getPaymentThreshold on component mount", () =>{
       expect(getPaymentThreshold).toHaveBeenCalled()
       component.unmount()
    })
  })

  it("should render the expand button without error", () => {
    const expand = shallow(
      findByTestAttr(component, "card-header").props().action
    );
    expect(expand.length).toBe(1);
  });

  it("should render the collapse container", () => {
    const wrapper = findByTestAttr(component, "collapse-container");
    expect(wrapper.props().in).toBe(true);
  });

  it("should close the collapse container on clicking the expand button", () => {
    const expand = shallow(
      findByTestAttr(component, "card-header").props().action
    );
    expand.simulate("click");
    const wrapper = findByTestAttr(component, "collapse-container");
    expect(wrapper.props().in).toBe(false);
  });

  it("should render correct address", () => {
    component = setup({
      paymentSetting: {
        country: "USA",
        state: "MA",
        city: "Boston",
        street: "Cambridge St.",
        postal_code: "02109",
      },
    });
    const wrapper = findByTestAttr(component, "address");
    expect(wrapper.text()).toBe(`Cambridge St.Boston, MA - 02109USA`);
  });

  it("should render the alert switch without fail", () => {
    const sw = shallow(
      findByTestAttr(component, "switch-form").props().control
    );
    expect(sw.length).toBe(1);
  });

  it("should render alert switch and call handleAlertChange ", () => {
    const alert = findByTestAttr(component, "switch-form")
    expect(alert).toHaveLength(1)
    alert.props().onChange()
  });

  it("should not render threshold input  if alert props is false", () => {
    component = setup({ paymentThreshold: { active: false } });
    const input = findByTestAttr(component, "input-field");
    expect(input.length).toBe(0);

  });



  it("should call handleUpdate on Update button click", () => {
    const preventDefault = jest.fn()
    component = setup({ paymentThreshold: { active: true },updatePaymentThreshold:preventDefault });
    const btn = findByTestAttr(component, "update-btn");
    btn.props().onClick({preventDefault})
    expect(preventDefault).toHaveBeenCalled();
    
  });

  it("should render threshold input and update button if alert props is true", () => {
    component = setup({ paymentThreshold: { active: true } });
    const btn = findByTestAttr(component, "update-btn");
    expect(btn.length).toBe(1);

  });

  it("should not open address form by default", () => {
    const addressPopup = findByTestAttr(component, "address-form");
    expect(addressPopup.length).toBe(0);
  });

  it("should open address form after clicking the edit icon", () => {
    const edit = findByTestAttr(component, "edit-address");
    edit.simulate("click");
    const addressPopup = findByTestAttr(component, "address-form");
    expect(addressPopup.length).toBe(1);
  });

  it("should open address form after clicking the edit icon", () => {
    const edit = findByTestAttr(component, "edit-address");
    edit.props().onClick()
    const addressPopup = findByTestAttr(component, "address-form");
    addressPopup.props().handleClosePopup()
  });

  it("should not open confirmation popup by default", () => {
    const addressPopup = findByTestAttr(component, "confirm-popup");
    expect(addressPopup.length).toBe(0);
  });

  it("should render BackdropLoader while payment threshhold is being updated ", () =>{
    component.setProps({updatingPaymentThreshold:true})
    const loader = findByTestAttr(component, "backdrop-loader")
    expect(loader).toHaveLength(1)
  })

});
