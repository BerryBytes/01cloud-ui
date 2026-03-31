import { configure, shallow , mount} from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { PaymentDue } from "../../../../pages/account/billingtab/PaymentDue";
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const getInvoice = jest.fn()
const getLatestPaymentHistory= jest.fn()
const getPaymentHistory= jest.fn()

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn() };
  return shallow(<PaymentDue {...initialProps} {...props} />);
};

const setupMount= (props) =>{
  let newProps = {
      latestPaymentHistory:[{balance:-123}],
      getInvoice,
      getLatestPaymentHistory,
      getPaymentHistory,
      ...props,
    };
    const { store } = createStore()
      return mount(
        <Provider store={store}>
            <PaymentDue classes={{}} t={() => ""} {...newProps} />
        </Provider>, { attachTo: document.getElementById("container")}
      )};

describe("PaymentDue Component", () => {
  let component 
  beforeEach(() =>{
    component = setup();

  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  describe("mount event", () => {
    beforeEach(()=> {
        component= setupMount()
    })

    it("should call handlePayNowClick and update setOpenPaymentPopup to true", () =>{
      const payment = findByTestAttr(component, "payNow-button").first()
      act(()=>{
        payment.props().onClick()
      })
    })
   
    it("should call paymentSuccessCallback while openPaymentPopup is set to  true", () =>{
      const payment = findByTestAttr(component, "payNow-button").first()
      act(()=>{
        payment.props().onClick()
      })
      component.update()
      const paymentPopup = findByTestAttr(component, "payment-popup").first()
      act(() =>{
        paymentPopup.props().callback()
      })
  })
})

  it("should render total due label container without fail", () => {
    const wrapper = findByTestAttr(component, "total-due")
    expect(wrapper.length).toBe(1);
  });


  it("should render $0 label if total due not available", () => {
    component = setup({ userInvoice: null });
    const wrapper = findByTestAttr(component, "total-due");
    expect(wrapper.text()).toBe("$0");
  });
});
