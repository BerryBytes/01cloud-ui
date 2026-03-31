import React from "react";
import { Header } from "../../../pages/header/Header";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
configure({ adapter: new Adapter() });

const history = {
  push: jest.fn()
}
const i18n = {
  changeLanguage: jest.fn()
}

const logout = jest.fn()
const markAllAsRead = jest.fn()
const showHideNotyBubble = jest.fn()
const updateLanguageSelection = jest.fn()
const setup = (props, width = 'lg') => {
  const testProps = {
    classes: { grow: "withI18nextTranslation(Header)-grow-11" },
    getUnseenCount: jest.fn(),
    getRecentNotifications: jest.fn(),
    getOrgList:jest.fn(),
    history,
    logout,
    markAllAsRead,
    i18n,
    width,
    updateLanguageSelection,
    getSidebarProjectDetails: jest.fn(),
    ...props,
  };
  return shallow(<Header t={() => ""} {...testProps} />).setState({ isSearchIconTouched: false});
};

describe("Header component", () => {
  let component
  beforeEach(() => {
    component = setup({
     userDetails:{first_name:"John",last_name:"Doe",email:"JohnDoe@email.com"},
      showHideNotyBubble
    });
  })
  
  it("should render the header component without error", () => {
    const wrapper = findByTestAttr(component, "header-main-div");
    expect(wrapper.length).toBe(1);
  });


  describe("Notification Component", () => {

    it("should render the notification button without error", () => {
      const notifIcon = findByTestAttr(component, "notif-icon-button");
      expect(notifIcon.length).toBe(1);
    })

    it("should render the notification menu on clicking the button", () => {
      const notifIcon = findByTestAttr(component, "notif-icon-button");
      notifIcon.props().onClick({
        currentTarget: "test"
      })
    })

    it("should render each notification item", () => {
      component.setProps({ recentNotificationList: ['notif1', 'notif2'] })
      component.instance().handleNotificationClick = () => {
        expect(findByTestAttr(component, "notif-item").length).toBe(2);
      }
      const notifIcon = findByTestAttr(component, "notif-icon-button");
      notifIcon.simulate("click");
    })

  });

  describe("User info", () => {


    it("should render the user avatar correctly", () => {
      const wrapper = findByTestAttr(component, "user-avatar");

      expect(wrapper.length).toBe(1);
    })



    it("User menu close event", () => {
      const userBtn = findByTestAttr(component, "user-menu");
      userBtn.props().onClose()
      expect(component.state().anchorEl1).toBe(null)
    })

    it("notif menu close event", () => {
      const wrapper = findByTestAttr(component, "notif-menu")
      wrapper.props().onClose()
      expect(component.state().anchorEl2).toBe(null)
    })





    it("mark read link click event", () => {
      const wrapper = findByTestAttr(component, "mark-read-link")
      wrapper.props().onClick()
      expect(markAllAsRead).toHaveBeenCalled()
    })

    it("notification-link click event", () => {
      const wrapper = findByTestAttr(component, "notification-link")
      wrapper.props().onClick()
      expect(history.push).toHaveBeenCalled()
    })

  })
});
