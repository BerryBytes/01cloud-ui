import { configure, shallow, mount} from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { PaymentPopup } from "../../../components/billing/PaymentPopup";

configure({ adapter: new Adapter() });

const getGatewayData = jest.fn()
const resetPaymentDetails = jest.fn()
const getPaymentDetails = jest.fn()

const gatewayData = [{
  id: 12
}]

const paymentDetails = {
  amount:1234
}

const setup = (props = {}) => {
  const initialProps = { classes: {}, getPaymentDetails};
  let comp = shallow(
    <PaymentPopup {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

const setupMount = (props) =>{
  const initialProps = {
    classes:{},
    getGatewayData,
    gatewayData,
    resetPaymentDetails,
    paymentDetails,
    ...props
  } 
  return mount(<PaymentPopup {...initialProps}/>)
}

describe("Payment Popup Component", () => {
  let component
  beforeEach(() =>{
      component = setup({
      gatewayData: gatewayData,
      userDetails: {
        first_name: "John",
        last_name: "Doe",
        email: "johndoe@gmail.com",
      },
      paymentSetting: {
        street: "123 Main St",
        city: "San Francisco",
        state: "CA",
        postal_code: "94105",
        country: "US",
      },
      amount: "1.00",
    });
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the close icon without fail", () => {
    const wrapper = findByTestAttr(component, "close-icon");
    expect(wrapper.length).toBe(1);
  });






  it("should render correct number of gateway buttons", () => {
    component.setProps({
      gatewayData: [
        {
          code: "payU",
          active: true,
        },
        {
          code: "paypal",
          active: true,
        },
      ],
    });
    const wrapper = findByTestAttr(component, "gateway-btn").first()
    expect(wrapper.length).toBe(1);
    wrapper.props().onClick()
  });

  it("should render correct gateway logo source in buttons", () => {
    component.setProps({gatewayData: [
      {
        code: "payU",
        active: true,
      },
      {
        code: "paypal",
        active: true,
      },
    ],})
    const payU = findByTestAttr(component, "gateway-logo").at(0);
    expect(payU.length).toBe(1);
    const paypal = findByTestAttr(component, "gateway-logo").at(1);
    expect(paypal.length).toBe(1);
    const logoCount = findByTestAttr(component, "gateway-logo");
    expect(logoCount.length).toBe(2);
  });
  
  describe("mount event", () =>{
     beforeEach(() =>{
       component = setupMount()
     })

     it("should call getGatewayData on component mount", () =>{
        expect(getGatewayData).toHaveBeenCalled() 
     })
    
       it("should call resetPaymentDetails on component unmount", () =>{
       component.unmount()
       expect(resetPaymentDetails).toHaveBeenCalled()
     })

  })
  
});
