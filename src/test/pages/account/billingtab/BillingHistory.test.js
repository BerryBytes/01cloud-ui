import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { BillingHistory, TablePaginationActions } from "../../../../pages/account/billingtab/BillingHistory";
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const getPaymentHistory = jest.fn()
const downloadInvoiceById = jest.fn()

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn() };
  return shallow(<BillingHistory {...initialProps} {...props} />);
};

const setupMount = (props = {}) => {
  const initialProps = { 
    classes: {},
    t: jest.fn(),
    paymentHistory:{count:12, data:[{invoice_id: 12, date:"2020-05-05",balance:90}]},
    getPaymentHistory,
    resetPaymentHistory:jest.fn(),
    downloadInvoiceById,
    ...props };

  const { store } = createStore()
  return mount(
    <Provider store={store}>
        <BillingHistory classes={{}} t={() => ""} {...initialProps} />
    </Provider>
  )};

describe("BillingHistory Component", () => {

  let component
  beforeEach(() =>{
   component = setup();
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });


  it("should open the collapse container by default", () => {
    const collapse = findByTestAttr(component, "collapse-container");
    expect(collapse.props().in).toBe(true);
  });


  it("should render no history label if billing history is empty", () => {
    component = setup({ paymentHistory: [] });
    const wrapper = findByTestAttr(component, "no-history-label");
    expect(wrapper.length).toBe(1);
  });

  describe("mount event", () => {

    beforeEach(() =>{
     component = setupMount()
    })
    it("should call getPaymentHistory on component mount", () =>{
      expect(getPaymentHistory).toHaveBeenCalled()
      component.unmount()
    })

    it("should call getPaymentHistory on page Change while totalRows is greater then 0  ", () =>{
      const pageChange = findByTestAttr(component, "table-pagination").first()
      act(() =>{
        pageChange.props().onPageChange()
      })
      expect(getPaymentHistory).toHaveBeenCalled()
    })

    it("should call handleOpenSummaryPopup if paymentHistory is greater then 0", () =>{
      const summaryPopup = findByTestAttr(component, "payment-title-cell").first()
      act(() =>{
        summaryPopup.props().onClick()
      })
    })

    it("should call handleInvoiceDownload while downloading invoice", () =>{
      const summaryPopup = findByTestAttr(component, "payment-download-icon").first()
      act(() =>{
        summaryPopup.props().onClick()
      })
      expect(downloadInvoiceById).toHaveBeenCalled()
    })

    it("should call handleCloseSummaryPopup while openSummaryPopup is set to true", () =>{
      let summaryPopup = findByTestAttr(component, "payment-title-cell").first()
      act(() =>{
        summaryPopup.props().onClick()
      })
      component.update()
      const popup = findByTestAttr(component, "payment-popup").first()
      act(() =>{
        popup.props().handleClosePopup()
      })
    })
  })

  describe("TablePaginationActions", () => {
    let initialProps = {
      count:4,
      rowsPerPage:10,
      onPageChange:jest.fn()
    };
    let comp
    beforeEach(() => {
      comp = shallow(<TablePaginationActions {...initialProps} />);
    })

    it("should call handleBackButtonClick on navigating to previous page", () => {
      const backButton = findByTestAttr(comp, "back-icon-button")
      backButton.props().onClick()
    });

    it("should call handleNextButtonClick on navigating to next page", () => {
      const backButton = findByTestAttr(comp, "next-icon-button")
      backButton.props().onClick()
    });

    it("should call handleGotoPageChange on  selecting page", () => {
      const backButton = findByTestAttr(comp, "select-page")
      backButton.props().onChange({target:{value:2}})
    });
  });

});
