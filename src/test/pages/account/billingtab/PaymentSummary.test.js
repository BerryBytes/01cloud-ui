import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import {
  findByTestAttr,
  paymentSummaryDateFormat,
} from "../../../../helpers/utils";
import { PaymentSummary } from "../../../../pages/account/billingtab/PaymentSummary";
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const getInvoiceById = jest.fn()
const getInvoice = jest.fn()
const getLatestPaymentHistory = jest.fn()
const downloadInvoiceById = jest.fn()

const userInvoice= {
  sub_total: 5.56,
  invoice_items: [
    { particular: "Project1", total: 1.0, days:7},
    { particular: "my java project", days: 7, total: 4.56 },
  ],
  deduct_amount: 0.43,
  deduction: {
    name: "Tax",
    value: "13"
  },
  total_cost: 5.99
}

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn(), userInvoice };
  return shallow(<PaymentSummary {...initialProps} {...props} />);
};

const setupMount = (props = {}) => {
  const initialProps = { 
   classes: {},
   t: jest.fn(),
   getInvoiceById,
   userInvoice,
   resetPreviousInvoice:jest.fn(),
   getInvoice,
   getLatestPaymentHistory,
   downloadInvoiceById,
   ...props 
  };

  const { store } = createStore()
  return mount(
    <Provider store={store}>
        <PaymentSummary classes={{}} t={() => ""} {...initialProps} />
    </Provider>
  )};

describe("PaymentSummary Component", () => {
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
    it("should call getInvoiceById for specific invoiceId", () =>{
     component= setupMount({invoiceId:1})
     expect(getInvoiceById).toHaveBeenCalled()
     component.unmount()
    })   
    
    it("should call handlePayEarlyClick and set openPaymentPopup to true ", () => {
      component= setupMount({latestPaymentHistory:{data:[{balance:0}]}})
      const card= findByTestAttr(component, "card-header").first()
      const action= shallow(card.props().action)
      const payEarly = findByTestAttr(action, "payEarly-button");
      act(()=>{
        payEarly.props().onClick()
      })
    });

    it("should call paymentSuccessCallback on payment Popup when openPaymentPopup is set to true", () =>{
      component= setupMount({latestPaymentHistory:{data:[{balance:0}]}})
      const card= findByTestAttr(component, "card-header").first()
      const action= shallow(card.props().action)
      const payEarly = findByTestAttr(action, "payEarly-button");
      act(()=>{
        payEarly.props().onClick()
      })
      component.update()
      const paymentPopup = findByTestAttr(component, "paymentPopup").first()
      act(()=>{
        paymentPopup.props().callback()
      })
      expect(getInvoice).toHaveBeenCalled()
    })

    it("should call getInvoiceById for specific invoiceId", () =>{
      const downloadInvoice = findByTestAttr(component, "download-invoice").first()
      downloadInvoice.props().onClick()
      expect(downloadInvoiceById).toHaveBeenCalled()
     }) 
  })

  it("should render correct summary date", () => {
    const title = shallow(
      findByTestAttr(component, "card-header").props().title
    );
    const date = findByTestAttr(title, "summary-date");
    expect(date.text()).toBe(
      paymentSummaryDateFormat(userInvoice.start_date, userInvoice.end_date)
    );
  });
  
  it("should render correct number of invoice item rows", () => {
    const row = findByTestAttr(component, "item-row");
    expect(row.length).toBe(2);
  });

  it("should render correct name of the invoice item", () => {
    const row = findByTestAttr(component, "item-row").first()
    const name = findByTestAttr(row, "item-name")
    expect(name.text()).toBe("Project1");
  });

  it("should render correct effective days of the invoive item", () => {
    const row = findByTestAttr(component, "item-row").first()
    const days = findByTestAttr(row, "item-days")
    expect(days.text()).toBe(" 7 ");
  });

  it("should render correct cost of the invoive item", () => {
    const row = findByTestAttr(component, "item-row").first()
    const total = findByTestAttr(row, "item-total")
    expect(total.text()).toBe(" $1.00 ");
  });

  it("should render correct subtotal of the items", () => {
    const wrapper = findByTestAttr(component, "subtotal");
    expect(wrapper.text()).toBe("$5.56");
  });

  it("should render correct deduction name", () => {
    const wrapper = findByTestAttr(component, "deduction-name");
    expect(wrapper.text()).toBe("Tax (13%)");
  });

  it("should render correct deduction amount", () => {
    const wrapper = findByTestAttr(component, "deduction-amount");
    expect(wrapper.text()).toBe(`$0.43`);
  });

  it("should render correct total value", () => {
    const wrapper = findByTestAttr(component, "total");
    expect(wrapper.text()).toBe("$5.99");
  });
});
