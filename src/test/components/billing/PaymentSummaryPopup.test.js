import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { PaymentSummaryPopup } from "../../../components/billing/PaymentSummaryPopup";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(
    <PaymentSummaryPopup {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

describe("Payment Summary Popup Component", () => {
  let component = setup({});

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the close icon without fail", () => {
    const wrapper = findByTestAttr(component, "close-icon");
    expect(wrapper.length).toBe(1);
  });

  it("should render PaymentSummary component without fail", () => {
    const wrapper = findByTestAttr(component, "payment-summary-comp");
    expect(wrapper.length).toBe(1);
  });

  it("should provide correct invoiceId props to the component", () => {
    component.setProps({
      currentInvoice: 124,
    });
    const wrapper = findByTestAttr(component, "payment-summary-comp");
    expect(wrapper.prop("invoiceId")).toBe(124);
  });
});
