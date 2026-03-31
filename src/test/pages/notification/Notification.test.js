import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import InfiniteScroll from 'react-infinite-scroll-component';
import { findByTestAttr } from "../../../helpers/utils";
import { NotificationComponent } from "../../../pages/notification/Notification";
import NotificationRow from '../../../pages/notification/NotificationItem';
configure({ adapter: new Adapter() });

const setUp = (props = {}, state) => {
  let newProps = {
    notificationList: null,
    fetchingNotifications: {},
    isCheckNavigation: {},
    getNotifications: jest.fn(),
    updateSeenUnseen: jest.fn(),
    updateBreadcrumb: jest.fn(),
    clearNotification: jest.fn(),
    ...props,
  };
  const component = shallow(
      <NotificationComponent classes={{}} t={() => ""} {...newProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

describe("Notification Unit Test", () => {
    let component = setUp({}, {});
  
    it("should render without errors", () => {
      const wrapper = findByTestAttr(component, "notificationContainer");
      expect(wrapper.length).toBe(1);
    });
    


    it("should render skeleton", () => {
        const wrapper = findByTestAttr(component, "notySkeleton");
        expect(wrapper.length).toBe(5);
    });




    describe("Render notifications list", () => {
        beforeEach(() => {
          const props = {
            notificationList: [
                {
                  "model_id": 1443,
                  "model": "environment",
                  "type": "info",
                  "body": "environment 1443 started",
                  "send_by": "api",
                  "priority": "normal",
                  "id": 3585559562464,
                  "user": 64,
                  "seen": true,
                  "create_timestamp": 1602161700,
                  "update_timestamp": 1602161700
                },
                {
                  "model_id": 2066,
                  "model": "environment",
                  "type": "info",
                  "body": "environment 2066 started",
                  "send_by": "api",
                  "priority": "normal",
                  "id": 4237182063741,
                  "user": 64,
                  "seen": false,
                  "create_timestamp": 1604471130,
                  "update_timestamp": 1604471130
                },
              ]
          };
          component = setUp(props, {});
        });

        it("should render notification list container", () => {
            const wrapper = findByTestAttr(component, "notyListContainer");
            expect(wrapper.length).toBe(1);
        });

        it("should render No Notification message if notificationList is empty", () => {
          component.setProps({notificationList:{}})
          const Card = findByTestAttr(component, "notyCard");
          expect(Card.length).toBe(1);
      });

        it("should render scroll component", () => {
            expect(component.find(InfiniteScroll)).toHaveLength(1);
        });

        it("should render noty list item container", () => {
            const wrapper = findByTestAttr(component, "notyListItemContainer");
            expect(wrapper.length).toBe(2);
        });
        it("should call loadMore on infiniteScroll", () =>{
          const loadMore = findByTestAttr(component, "infinite-scroll")
          loadMore.props().next()
        })
        
        it("should render row component for each noty in list", () => {
            expect(component.find(NotificationRow)).toHaveLength(2);
        });

        it("should render BackdropLoader if all notification is Marked as Read ", () =>{
          component.setProps({isMarkAllAsRead:true})
          const backdropLoader = findByTestAttr(component, "backdrop-loader")
          expect(backdropLoader.length).toBe(1)
        })
        



    })
});
