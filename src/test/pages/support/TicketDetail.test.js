import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import ImagePopupModal from "../../../components/imagepopupmodal/ImagePopupModal";
import MarkdownField from "../../../components/markdownfield/MarkdownField";
import MultiFileUpload from "../../../components/multifileupload/MultiFileUpload";
import { findByTestAttr, getDateInStandardFormat } from "../../../helpers/utils";
import Reply from "../../../pages/support/Reply";
import { TicketDetail } from "../../../pages/support/TicketDetail";
import ConfirmActionPopup from "../../../components/confirmactionpopup/ConfirmActionPopup";
import paths from "../../../constants/paths";
import { Provider } from "react-redux";
import mockStore from "../../../redux/createStore";
import { act } from "react-dom/test-utils";

configure({ adapter: new Adapter() });

const push = jest.fn();
const getTicketDetail = jest.fn();
const replyIssue = jest.fn();
const updateTicket = jest.fn();
const navigationCheck = jest.fn();
const handleBack = jest.fn();
const deleteTicket = jest.fn();
const updateBreadcrumb = jest.fn();
const resetTicketDetail = jest.fn();

const ticketDetail = {
  ok: true,
  ticketDetails: {
    id: 68,
    title: "My new",
    category: "Engineering",
    priority: "Medium",
    status: "Open",
    date: 1612334134,
    lastResponse: 18446744011573955000,
    isLastResponse: true,
    description: "hjhhhj",
  },
  files: [
    {
      fileType: "image/jpeg",
      fileValue:
        "https://api.test.01cloud.dev/uploads/image/jpeg/7dea065d-3c3e-47b5-bf46-24c12332280c.jpg",
      fileName: "Buddha.jpg",
    },
    {
      fileType: "image/png",
      fileValue:
        "https://api.test.01cloud.dev/uploads/image/png/caa38f09-8c11-49db-a619-51f9839f9006.png",
      fileName: "aws.png",
    },
  ],
  conversation: [
    {
      id: 28,
      userId: 90,
      userName: "Sanjeev Roka",
      userAvatar:
        "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
      message: "Test Reply",
      date: 1612347536,
      files: [
        {
          fileType: "image/png",
          fileValue:
            "https://api.test.01cloud.dev/uploads/image/png/8247a15a-6f35-4afa-9d8f-355b1676df76.png",
          fileName: "aws.png",
        },
        {
          fileType: "image/jpeg",
          fileValue:
            "https://api.test.01cloud.dev/uploads/image/jpeg/218ca3f4-7027-472c-850f-1df661b2afb3.jpg",
          fileName: "Buddha.jpg",
        },
        {
          fileType: "image/jpeg",
          fileValue:
            "https://api.test.01cloud.dev/uploads/image/jpeg/e7082cbb-9046-4893-abe9-8e444a9bc9f5.jpeg",
          fileName: "download.jpeg",
        },
      ],
    },
    {
      id: 29,
      userId: 90,
      userName: "Sanjeev Roka",
      userAvatar:
        "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
      message: "New Reply",
      date: 1612347552,
    },
  ],
};

const setUp = (props = {}) => {
  const newProps = {
    userTickets: null,
    ticket: { id: 68 },
    currentUser: {},
    fetchingTicketDetail: false,
    ticketDetail: {},
    replyingIssue: false,
    updatingTicket: false,
    getTicketDetail,
    replyIssue,
    updateTicket,
    navigationCheck,
    handleBack,
    deleteTicket,
    updateBreadcrumb,
    history: { push },
    ...props,
  };
  const component = shallow(
    <TicketDetail classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

const setupMount = (props = {}) => {
  const newProps = {
    userTickets: null,
    ticket: { id: 68 },
    currentUser: {},
    fetchingTicketDetail: false,
    ticketDetail: {},
    replyingIssue: false,
    updatingTicket: false,
    getTicketDetail,
    replyIssue,
    updateTicket,
    navigationCheck,
    handleBack,
    deleteTicket,
    updateBreadcrumb,
    resetTicketDetail,
    ...props,
  };

  const { store } = mockStore();
  Element.prototype.scrollTo = () => { }
  return mount(
    <Provider store={store}>
      <TicketDetail classes={{}} t={() => ""} {...newProps} />
    </Provider>
  );
};

describe("TicketDetails Component", () => {
  let component;
  beforeEach(() => {
    component = setUp({
      ticketDetail,
    });
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "ticket-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render left detail container", () => {
    const wrapper = findByTestAttr(component, "left-detail-container");
    expect(wrapper.length).toBe(1);
  });

  it("shouldn render right detail container", () => {
    const wrapper = findByTestAttr(component, "right-detail-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render ticket title", () => {
    const wrapper = findByTestAttr(component, "ticket-title");
    expect(wrapper.length).toBe(1);
  });

  it("should render ticket description in Markdown Field with readonly set to true", () => {
    const wrapper = findByTestAttr(component, "ticket-description");
    expect(wrapper.length).toBe(1);
    const md = wrapper.find(MarkdownField);
    expect(md.length).toBe(1);
    expect(md.props().readOnly).toBe(true);
    expect(md.props().value).toBe(ticketDetail.ticketDetails.description);
  });

  it("should render files container if there is attachments in the tickets", () => {
    const wrapper = findByTestAttr(component, "files-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render Image Popup modal in readOnly set true", () => {
    const wrapper = component.find(ImagePopupModal);
    expect(wrapper.length).toBe(1);
    expect(wrapper.props().images).toBe(ticketDetail.files);
    expect(wrapper.props().readOnly).toBe(true);
  });

  it("shouldn't render files container if there is attachments in the tickets", () => {
    component = setUp({
      ticketDetail: { ...ticketDetail, files: [] },
    });
    const wrapper = findByTestAttr(component, "files-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render conversation-container if the length of conversation is not 0", () => {
    const wrapper = findByTestAttr(component, "conversation-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render Reply component inside conversation-container if the length of conversation is not 0", () => {
    const wrapper = component.find(Reply);
    expect(wrapper.length).toBe(ticketDetail?.conversation.length);
  });

  it("shouldn't render conversation-container if the length of conversation is 0", () => {
    component = setUp({
      ticketDetail: { ...ticketDetail, conversation: [] },
    });
    const wrapper = findByTestAttr(component, "conversation-container");
    expect(wrapper.length).toBe(0);
  });

  it("on Reply component's handleImageOpen, reply image popup should be rendered", () => {
    let replyImagePopup = findByTestAttr(component, "reply-image-popup");
    expect(replyImagePopup).toHaveLength(0);

    const replyComponent = component.find(Reply).first();

    replyComponent
      .props()
      .handleImageOpen({ fileValue: "fileValue", fileName: "fileName" });

    replyImagePopup = findByTestAttr(component, "reply-image-popup");
    expect(replyImagePopup).toHaveLength(1);
  });

  it("should render valid lastResponse if the length of conversation is not 0", () => {
    const wrapper = findByTestAttr(component, "lastResponse-container");
    expect(wrapper.text()).toBe(
      getDateInStandardFormat(
        ticketDetail.conversation[ticketDetail?.conversation?.length - 1]
          ?.date * 1000,
        true
      )
    );
  });

  it("should render N/A as lastResponse if the length of conversation is 0", () => {
    component = setUp({
      ticketDetail: { ...ticketDetail, conversation: [] },
    });
    const wrapper = findByTestAttr(component, "lastResponse-container");
    expect(wrapper.text()).toBe("N/A");
  });

  it("shouldn't render project name if ticketDetails has no project", () => {
    const wrapper = findByTestAttr(component, "project-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render project name if ticketDetails has project", () => {
    component = setUp({
      replyIssue,
      ticketDetail: {
        ...ticketDetail,
        ticketDetails: {
          ...ticketDetail.ticketDetails,
          project: { id: 225, name: "test" },
        },
      },
    });
    const wrapper = findByTestAttr(component, "project-container");
    expect(wrapper.length).toBe(1);
  });

  it("shouldn't render application name if ticketDetails has no application", () => {
    const wrapper = findByTestAttr(component, "project-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render application name if ticketDetails has application", () => {
    component = setUp({
      replyIssue,
      ticketDetail: {
        ...ticketDetail,
        ticketDetails: {
          ...ticketDetail.ticketDetails,
          application: { id: 225, name: "test" },
        },
      },
    });
    const wrapper = findByTestAttr(component, "application-container");
    expect(wrapper.length).toBe(1);
  });

  it("shouldn't render environment name if ticketDetails has no environment", () => {
    const wrapper = findByTestAttr(component, "environment-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render environment name if ticketDetails has environment", () => {
    component = setUp({
      replyIssue,
      ticketDetail: {
        ...ticketDetail,
        ticketDetails: {
          ...ticketDetail.ticketDetails,
          environment: { id: 225, name: "test" },
        },
      },
    });
    const wrapper = findByTestAttr(component, "environment-container");
    expect(wrapper.length).toBe(1);
  });

  describe("when update button is clicked", () => {
    beforeEach(() => {
      const updateButton = findByTestAttr(component, "update-button");
      updateButton.props().onClick();
    });

    it("confirm action popup should be rendered", () => {
      const confirmActionPopup = component.find(ConfirmActionPopup);
      expect(confirmActionPopup).toHaveLength(1);
    });

    it("on confirm action popup's disagree, confirm action popup should not be rendered", () => {
      let confirmActionPopup = component.find(ConfirmActionPopup);

      confirmActionPopup.props().handleDisAgree();

      confirmActionPopup = component.find(ConfirmActionPopup);
      expect(confirmActionPopup).toHaveLength(0);
    });
  });

  describe("Ticket Status Open", () => {
    beforeEach(() => {
      component = setUp({
        replyIssue,
        ticketDetail: {
          ...ticketDetail,
          ticketDetails: { ...ticketDetail.ticketDetails, status: "Open" },
        },
      });
    });

    it("should render reply-container if ticket ", () => {
      const wrapper = findByTestAttr(component, "reply-container");
      expect(wrapper.length).toBe(1);
    });

    it("should render MarkdownField ", () => {
      const wrapper = findByTestAttr(component, "reply-container");
      expect(wrapper.find(MarkdownField).length).toBe(1);
    });

    it("should render MultiFileUpload ", () => {
      const wrapper = findByTestAttr(component, "reply-container");
      expect(wrapper.find(MultiFileUpload).length).toBe(1);
    });

    it("should render Reply Button ", () => {
      const wrapper = findByTestAttr(component, "reply-button");
      expect(wrapper.length).toBe(1);
    });

    it("should disable Reply Button initially ", () => {
      const wrapper = findByTestAttr(component, "reply-button");
      expect(wrapper.props().disabled).toBe(true);
    });

    it("call replyIssue on reply Button Click ", () => {
      const wrapper = findByTestAttr(component, "reply-button");
      wrapper.props().onClick();
      expect(replyIssue).toHaveBeenCalled();
    });

    it("should render Close Ticket Button ", () => {
      const closeButton = findByTestAttr(component, "update-button");
      expect(closeButton.text()).toBe("Close Ticket");
    });

    describe("when update button is clicked", () => {
      let updateButton;
      beforeEach(() => {
        updateButton = findByTestAttr(component, "update-button");
        updateButton.props().onClick();
      });

      it("when reply and files is not set, on confirm action popup's agree, updateTicket should be called", () => {
        let confirmActionPopup = component.find(ConfirmActionPopup);

        confirmActionPopup.props().handleAgree();

        confirmActionPopup = component.find(ConfirmActionPopup);
        expect(confirmActionPopup).toHaveLength(0);

        expect(updateTicket).toHaveBeenCalledWith(
          ticketDetail?.ticketDetails?.id ?? ticketDetail?.id,
          { status: "Closed" }
        );
      });

      it("when ticketDetails is not available, on confirm action popup's agree, confirm action popup should not rendered", () => {
        component = setUp({ ticketDetail: null });

        updateButton = findByTestAttr(component, "update-button");
        updateButton.props().onClick();

        let confirmActionPopup = component.find(ConfirmActionPopup);

        confirmActionPopup.props().handleAgree();

        confirmActionPopup = component.find(ConfirmActionPopup);
        expect(confirmActionPopup).toHaveLength(0);
      });

      it("when file field is set but reply field not set, on confirm action popup's agree, confirm action popup should not rendered", () => {
        const filesField = findByTestAttr(component, "files-field");

        act(() => {
          filesField
            .props()
            .setFile([
              { file: { name: "file1", type: "jpeg" }, url: "file1_url" },
            ]);
        });

        updateButton = findByTestAttr(component, "update-button");
        updateButton.props().onClick();

        let confirmActionPopup = component.find(ConfirmActionPopup);

        confirmActionPopup.props().handleAgree();

        confirmActionPopup = component.find(ConfirmActionPopup);
        expect(confirmActionPopup).toHaveLength(0);
      });

      it("when reply field is set, on confirm action popup's agree, updateTicket and replyIssue should be called", () => {
        const replyField = findByTestAttr(component, "reply-field");
        const filesField = findByTestAttr(component, "files-field");

        act(() => {
          replyField.props().onChange("reply");
          filesField
            .props()
            .setFile([
              { file: { name: "file1", type: "jpeg" }, url: "file1_url" },
            ]);
        });

        updateButton = findByTestAttr(component, "update-button");
        updateButton.props().onClick();

        let confirmActionPopup = component.find(ConfirmActionPopup);

        confirmActionPopup.props().handleAgree();

        expect(updateTicket).toHaveBeenCalled();
        expect(replyIssue).toHaveBeenCalled();
      });
    });
  });

  describe("Ticket Status Closed", () => {
    beforeEach(() => {
      component = setUp({
        ticketDetail: {
          ...ticketDetail,
          ticketDetails: { ...ticketDetail.ticketDetails, status: "Closed" },
        },
      });
    });

    it("should render Re-open Ticket Button", () => {
      const reopen = findByTestAttr(component, "update-button");
      expect(reopen.text()).toBe("Re-Open Ticket");
    });

    describe("when update button is clicked", () => {
      let updateButton;
      beforeEach(() => {
        updateButton = findByTestAttr(component, "update-button");
        updateButton.props().onClick();
      });

      it("when reply and files is not set, on confirm action popup's agree, updateTicket should be called", () => {
        let confirmActionPopup = component.find(ConfirmActionPopup);

        confirmActionPopup.props().handleAgree();

        confirmActionPopup = component.find(ConfirmActionPopup);

        expect(confirmActionPopup).toHaveLength(0);
        expect(updateTicket).toHaveBeenCalledWith(
          ticketDetail?.ticketDetails?.id ?? ticketDetail?.id,
          { status: "Open" }
        );
      });

      it("when ticketDetails is not available, on confirm action popup's agree, confirm action popup should not rendered", () => {
        component = setUp({ ticketDetail: null });

        updateButton = findByTestAttr(component, "update-button");
        updateButton.props().onClick();

        let confirmActionPopup = component.find(ConfirmActionPopup);

        confirmActionPopup.props().handleAgree();

        confirmActionPopup = component.find(ConfirmActionPopup);
        expect(confirmActionPopup).toHaveLength(0);
      });

      it("when file field is set but reply field not set, on confirm action popup's agree, confirm action popup should not rendered", () => {
        const filesField = findByTestAttr(component, "files-field");

        act(() => {
          filesField
            .props()
            .setFile([
              { file: { name: "file1", type: "jpeg" }, url: "file1_url" },
            ]);
        });

        updateButton = findByTestAttr(component, "update-button");
        updateButton.props().onClick();

        let confirmActionPopup = component.find(ConfirmActionPopup);

        confirmActionPopup.props().handleAgree();

        confirmActionPopup = component.find(ConfirmActionPopup);
        expect(confirmActionPopup).toHaveLength(0);
      });

      it("when reply field is set, on confirm action popup's agree, updateTicket and replyIssue should be called", () => {
        const replyField = findByTestAttr(component, "reply-field");
        const filesField = findByTestAttr(component, "files-field");

        act(() => {
          replyField.props().onChange("reply");
          filesField
            .props()
            .setFile([
              { file: { name: "file1", type: "jpeg" }, url: "file1_url" },
            ]);
        });

        updateButton = findByTestAttr(component, "update-button");
        updateButton.props().onClick();

        let confirmActionPopup = component.find(ConfirmActionPopup);

        confirmActionPopup.props().handleAgree();

        expect(updateTicket).toHaveBeenCalled();
        expect(replyIssue).toHaveBeenCalled();
      });
    });
  });

  it("it should render back button", () => {
    const backButton = findByTestAttr(component, "backButton");
    expect(backButton).toHaveLength(1);
  });

  it("when back button is clicked, push should be called", () => {
    const backButton = findByTestAttr(component, "backButton");

    backButton.props().onClick();

    expect(push).toHaveBeenCalledWith({
      pathname: paths.SUPPORT,
    });
  });

  it("reply field's value should be updated when its onChange is called", () => {
    let replyField = findByTestAttr(component, "reply-field");

    act(() => {
      replyField.props().onChange("reply");
    });

    replyField = findByTestAttr(component, "reply-field");

    expect(replyField.props().value).toBe("reply");
  });

  describe("when reply and files field are set", () => {
    let replyField;
    let filesField;
    beforeEach(() => {
      replyField = findByTestAttr(component, "reply-field");
      filesField = findByTestAttr(component, "files-field");

      act(() => {
        replyField.props().onChange("reply");

        filesField
          .props()
          .setFile([
            { file: { name: "file1", type: "jpeg" }, url: "file1_url" },
          ]);
      });

      component.update();
    });

    it(" cancel button should be rendered", () => {
      const cancelButton = findByTestAttr(component, "cancel-button");
      expect(cancelButton).toHaveLength(1);
    });

    it("when cancel button is clicked, reply and files field should be reset", () => {
      let cancelButton = findByTestAttr(component, "cancel-button");

      act(() => {
        cancelButton.props().onClick();
      });

      component.update();

      replyField = findByTestAttr(component, "reply-field");
      filesField = findByTestAttr(component, "files-field");

      expect(replyField.props().value).toBe("");
      expect(filesField.props().reset).toBeTruthy();
    });
  });

  it("when project navigation button is clicked, navigationCheck should be called", () => {
    component = setUp({
      ticketDetail: {
        ...ticketDetail,
        ticketDetails: { project: { id: 123, name: "Sample Project" } },
      },
    });

    const projectNavigationButton = findByTestAttr(
      component,
      "project-navigation-button"
    );

    projectNavigationButton.props().onClick();

    expect(navigationCheck).toHaveBeenCalled();
  });

  it("when application navigation button is clicked, navigationCheck should be called", () => {
    component = setUp({
      ticketDetail: {
        ...ticketDetail,
        ticketDetails: { application: { id: 123, name: "Sample Application" } },
      },
    });

    const applicationNavigationButton = findByTestAttr(
      component,
      "application-navigation-button"
    );

    applicationNavigationButton.props().onClick();

    expect(navigationCheck).toHaveBeenCalled();
  });

  it("when environment navigation button is clicked, navigationCheck should be called", () => {
    component = setUp({
      ticketDetail: {
        ...ticketDetail,
        ticketDetails: { environment: { id: 123, name: "Sample Environment" } },
      },
    });

    const environmentNavigationButton = findByTestAttr(
      component,
      "environment-navigation-button"
    );

    environmentNavigationButton.props().onClick();

    expect(navigationCheck).toHaveBeenCalled();
  });

  it("when fetchingTicketDetail is true, fetchingTicketDetail loader should be rendered", () => {
    component = setUp({ fetchingTicketDetail: true });

    const fetchingTicketDetailLoader = findByTestAttr(
      component,
      "fetchingTicketDetail-loader"
    );
    expect(fetchingTicketDetailLoader).toHaveLength(1);
  });

  it("when replyingIssue is true, replyingIssue loader should be rendered", () => {
    component = setUp({ replyingIssue: true });

    const replyingIssueLoader = findByTestAttr(
      component,
      "replyingIssue-loader"
    );
    expect(replyingIssueLoader).toHaveLength(1);
  });

  it("when updatingTicket is true, updatingTicket loader should be rendered", () => {
    component = setUp({ updatingTicket: true });

    const updatingTicketLoader = findByTestAttr(
      component,
      "updatingTicket-loader"
    );
    expect(updatingTicketLoader).toHaveLength(1);
  });

  describe("with mount", () => {
    it("on mount, when ticketId is available in match, updateBreadcrumb and getTicketDetail should be called", () => {
      const ticket_id = ticketDetail.ticketDetails.id;

      component = setupMount({
        match: { params: { id: ticket_id } },
      });

      expect(updateBreadcrumb).toHaveBeenCalledWith([
        {
          name: "Tickets",
          path: paths.SUPPORT,
        },
        {
          name: "Ticket#" + ticket_id,
          path: paths.TICKET_DETAIL.replace(":id", ticket_id),
        },
      ]);
      expect(getTicketDetail).toHaveBeenCalledWith(ticket_id);
    });

    it("on mount, when ticketId is not available in match, updateBreadcrumb and getTicketDetail should be called", () => {
      const ticket_id = ticketDetail.ticketDetails.id;

      component = setupMount({
        history: { location: { state: { id: ticket_id } } },
      });

      expect(updateBreadcrumb).toHaveBeenCalledWith([
        {
          name: "Tickets",
          path: paths.SUPPORT,
        },
        {
          name: "Ticket#" + ticket_id,
          path: paths.TICKET_DETAIL.replace(":id", ticket_id),
        },
      ]);
      expect(getTicketDetail).toHaveBeenCalledWith(ticket_id);
    });

    it("on umount, resetTicketDetail should be called", () => {
      component = setupMount();

      component.unmount();

      expect(resetTicketDetail).toHaveBeenCalled();
    });
  });
});
