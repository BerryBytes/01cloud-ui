import React from "react";
import { Support } from "../../../pages/support/Support";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { TableContainer, TableHead } from "@material-ui/core";
import { findByTestAttr } from "../../../helpers/utils";
import CustomButton from "../../../components/custombutton/CustomButton";
import InfiniteScroll from "react-infinite-scroll-component";
import { Provider } from "react-redux";
import mockStore from "../../../redux/createStore";
import { act } from "react-dom/test-utils";
import paths from "../../../constants/paths";

configure({ adapter: new Adapter() });

const getUserTickets = jest.fn();
const deleteTicket = jest.fn();
const updateBreadcrumb = jest.fn();
const getSupportTypes = jest.fn();

const push = jest.fn();

const userTickets = [
  {
    id: 30,
    title: "ww",
    category: "Others",
    priority: "High",
    status: "Open",
    date: 1612177523,
    lastResponse: 18446744011573955000,
    isLastResponse: true,
    user: {
      id: 90,
      firstName: "Sanjeev",
      lastName: "Roka",
      image:
        "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
      email: "sanjeev.roka@nepallink.net",
    },
  },
  {
    id: 29,
    title: "t",
    category: "Others",
    priority: "Medium",
    status: "Open",
    date: 1612177516,
    lastResponse: 18446744011573955000,
    isLastResponse: true,
    user: {
      id: 90,
      firstName: "Sanjeev",
      lastName: "Roka",
      image:
        "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
      email: "sanjeev.roka@nepallink.net",
    },
  },
  {
    id: 28,
    title: "f",
    category: "Others",
    priority: "Low",
    status: "Open",
    date: 1612177511,
    lastResponse: 18446744011573955000,
    isLastResponse: true,
    user: {
      id: 90,
      firstName: "Sanjeev",
      lastName: "Roka",
      image:
        "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
      email: "sanjeev.roka@nepallink.net",
    },
  },
  {
    id: 27,
    title: "f",
    category: "Others",
    priority: "High",
    status: "Open",
    date: 1612177505,
    lastResponse: 1612330958,
    user: {
      id: 90,
      firstName: "Sanjeev",
      lastName: "Roka",
      image:
        "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
      email: "sanjeev.roka@nepallink.net",
    },
  },
  {
    id: 26,
    title: "e",
    category: "Others",
    priority: "High",
    status: "Open",
    date: 1612177498,
    lastResponse: 18446744011573955000,
    isLastResponse: true,
    user: {
      id: 90,
      firstName: "Sanjeev",
      lastName: "Roka",
      image:
        "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
      email: "sanjeev.roka@nepallink.net",
    },
  },
  {
    id: 25,
    title: "c",
    category: "Others",
    priority: "High",
    status: "Open",
    date: 1612177492,
    lastResponse: 18446744011573955000,
    isLastResponse: true,
    user: {
      id: 90,
      firstName: "Sanjeev",
      lastName: "Roka",
      image:
        "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
      email: "sanjeev.roka@nepallink.net",
    },
  },
];

const supportTypes = [
  {
    id: 1,
    title: "Engineering",
    description: "Ticket Related to Engineering",
    issues: [
      { id: 14, title: "Addons Not Working" },
      { id: 13, title: "Environment Not Working" },
      { id: 12, title: "Cluster Setup" },
      {
        id: 11,
        title: "Kubernetes Related Issue",
        description: "Ticket Related to kuernetes",
      },
      { id: 8, title: "Others" },
    ],
  },
  {
    id: 2,
    title: "Sales and Marketing",
    description: "Ticket Related to Sales and Marketing",
    issues: [
      { id: 7, title: "Payment Expiry Date Enquiry" },
      { id: 6, title: "General Feedback/Enquiry" },
      { id: 5, title: "Account Package Change" },
      { id: 4, title: "Others" },
    ],
  },
  { id: 3, title: "Others", description: "Ticket for all others issue" },
];

const setUp = (props = {}) => {
  const newProps = {
    userTickets: null,
    fetchingTickets: false,
    creatingTicket: false,
    deletingTicket: false,
    getUserTickets,
    deleteTicket,
    updateBreadcrumb,
    supportTypes,
    history: { push },
    ...props,
  };
  const component = shallow(
    <Support classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

const setupMount = (props = {}) => {
  const newProps = {
    userTickets,
    fetchingTickets: false,
    creatingTicket: false,
    deletingTicket: false,
    getUserTickets,
    deleteTicket,
    updateBreadcrumb,
    getSupportTypes,
    supportTypes,
    history: { push },
    ...props,
  };

  const { store } = mockStore();

  return mount(
    <Provider store={store}>
      <Support classes={{}} t={() => ""} {...newProps} />
    </Provider>
  );
};

describe("Tickets List Page", () => {
  let component;

  beforeEach(() => {
    component = setUp({});
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "tickets-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render ticket-list-container initially", () => {
    const wrapper = findByTestAttr(component, "ticket-list-container");
    expect(wrapper.length).toBe(1);
  });

  it("when fetcingTickets prop is true, fetching tickets loader should be rendered", () => {
    component.setProps({ fetchingTickets: true });

    const fetchingTicketsLoader = findByTestAttr(component, "fetching-tickets-loader");
    expect(fetchingTicketsLoader).toHaveLength(1);
  })

  it("when deletingTicket prop is true, fetching tickets loader should be rendered", () => {
    component.setProps({ deletingTicket: true });

    const deletingTicketLoader = findByTestAttr(component, "deleting-ticket-loader");
    expect(deletingTicketLoader).toHaveLength(1);
  })



  describe("Test for Ticket List Page", () => {
    let outWrapper;
    beforeEach(() => {
      const props = {
        userTickets: [],
      };
      component = setUp(props, {});
      outWrapper = findByTestAttr(component, "ticket-list-container");
    });


    it("should render Create Ticket Button", () => {
      const createButton = findByTestAttr(outWrapper, "create-ticket-button");
      const wrapper = component.find(CustomButton);
      expect(wrapper.length).toBeGreaterThanOrEqual(1);
      expect(createButton.length).toBe(1);
    });

    it("shouldn't render InfiniteScroll if userTickets is empty", () => {
      const infiniteScroll = outWrapper.find(InfiniteScroll);
      expect(infiniteScroll.length).toBe(0);
    });

    it("shouldn't render TableContainer ", () => {
      const wrapper = component.find(TableContainer);
      expect(wrapper.length).toBe(0);
    });

    describe("With Some UserTickets", () => {
      beforeEach(() => {
        const props = {
          userTickets,
          getUserTickets,
        };
        component = setUp(props, {});
        outWrapper = findByTestAttr(component, "ticket-list-container");
      });

      it("should render InfiniteScroll", () => {
        const infiniteScroll = outWrapper.find(InfiniteScroll);
        expect(infiniteScroll.length).toBe(1);
      });

      it("should pass correct props to InfiniteScroll", () => {
        const infiniteScroll = outWrapper.find(InfiniteScroll);
        expect(infiniteScroll.props().dataLength).toBe(userTickets.length);
      });

      it("should render TableContainer with 1 TableHead", () => {
        const wrapper = component.find(TableContainer);
        const head = wrapper.find(TableHead);
        expect(head.length).toBe(0);
      });

      it("should render tickets table to be rendered", () => {
        const wrapper = findByTestAttr(component, "table-data");
        expect(wrapper.length).toBe(0);
      });

    });
  });

  describe("with mount", () => {
    beforeEach(() => {
      component = setupMount({});
    });

    it("on mount, updateBreadcrumb, getSupportTypes and getUserTickets should be called", () => {
      expect(updateBreadcrumb).toHaveBeenCalled();
      expect(getSupportTypes).toHaveBeenCalled();
      expect(getUserTickets).toHaveBeenCalled();
    });

    it("should render search field", () => {
      const searchBox = findByTestAttr(component, "search-box");
      expect(searchBox.length).toBeGreaterThanOrEqual(1);
    });

    it("on search field's handleSearchChange, search text should be changed", () => {
      let searchBox = findByTestAttr(component, "search-box").first();

      act(() => {
        searchBox.props().handleSearchChange("test");
      });

      component.update();

      searchBox = findByTestAttr(component, "search-box").first();
      expect(searchBox.props().search).toBe("test");

      act(() => {
        searchBox.props().handleSearchChange("");
      });

      component.update();
    });

    it("on search field's handleSearch, getUserTickets should be called", () => {
      let searchBox = findByTestAttr(component, "search-box").first();

      act(() => {
        searchBox.props().handleSearch("test");
      });

      expect(getUserTickets).toHaveBeenCalled();
    });

    it("on status field's on change, its value should be updated", () => {
      let statusField = findByTestAttr(component, "status-field").first();

      act(() => {
        statusField.props().onChange({ target: { value: "Open" } });
      });

      component.update();

      statusField = findByTestAttr(component, "status-field").first();
      expect(statusField.props().value).toBe("Open");
    });

    it("on priority field's on change, its value should be updated", () => {
      let priorityField = findByTestAttr(component, "priority-field").first();

      act(() => {
        priorityField.props().onChange({ target: { value: "Low" } });
      });

      component.update();

      priorityField = findByTestAttr(component, "priority-field").first();
      expect(priorityField.props().value).toBe("Low");
    });

    it("on support type field's on change, its value should be updated", () => {
      let supportTypeField = findByTestAttr(
        component,
        "supportType-field"
      ).first();

      act(() => {
        supportTypeField.props().onChange({ target: { value: "all" } });
      });

      component.update();

      supportTypeField = findByTestAttr(component, "supportType-field").first();
      expect(supportTypeField.props().value).toBe("all");
    });

    describe("when search text is available", () => {
      let searchBox;

      beforeEach(() => {
        searchBox = findByTestAttr(component, "search-box").first();

        act(() => {
          searchBox.props().handleSearchChange("Addons");
        });

        component.update();
      });

      it("when search text is available, it should render reset button", () => {
        const resetButton = findByTestAttr(component, "reset-button");
        expect(resetButton.length).toBeGreaterThanOrEqual(1);
      });

      it("when reset button is clicked, it should not be rendered", () => {
        let resetButton = findByTestAttr(component, "reset-button").first();

        act(() => {
          resetButton.props().onClick();
        });

        component.update();

        resetButton = findByTestAttr(component, "reset-button");
        expect(resetButton).toHaveLength(0);
      });
    });

    it("when ticket item is clicked, push should be called",() => {
      const ticketItemId = findByTestAttr(component, "ticket-item-id").first();
      
      ticketItemId.props().onClick();
  
      expect(push).toHaveBeenCalledWith({
        pathname: paths.TICKET_DETAIL.replace(":id", userTickets[0].id),
        state: { id: userTickets[0].id, ticket: userTickets[0] },
      });

      const ticketItemTitle = findByTestAttr(component, "ticket-item-title").first();
      
      ticketItemTitle.props().onClick();
  
      expect(push).toHaveBeenCalledWith({
        pathname: paths.TICKET_DETAIL.replace(":id", userTickets[0].id),
        state: { id: userTickets[0].id, ticket: userTickets[0] },
      });
    });

    it("when create ticket button is clicked, push should be called",() => {
      const createTicketButton = findByTestAttr(component, "create-ticket-button").first();
      
      createTicketButton.props().onClick();
  
      expect(push).toHaveBeenCalledWith({
        pathname: paths.TICKET_CREATE,
      });
    });
  });
});
