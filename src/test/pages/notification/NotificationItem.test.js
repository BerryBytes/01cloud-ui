import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr, getDateInStandardFormat } from "../../../helpers/utils";
import {  NotificationRow as NotificationItem, NotificationHeaderTitle, NotificationIconNew } from '../../../pages/notification/NotificationItem';

configure({ adapter: new Adapter() });
const notification = {
    "model_id": 1443,
    "organization_id": "24",
    "organization_name": "test",
    "application_id":"124",
    "environment_id": "12",
    "scope":"project",
    "triggered_by_name":"test",
    "project_id":"12",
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
}

const switchOrg = jest.fn()
const updateSeenUnseen = jest.fn()
const navigationCheck = jest.fn()

let newProps = {
    notification,
    source: 2,
    history: {},
    updateSeenUnseen,
    navigationCheck,
    switchOrg
};
const setUpNotificationRow = (props = {}) => {
    newProps = { ...newProps, ...props }
    const component = shallow(
        <NotificationItem classes={{}} t={() => ""} {...newProps} />
    );
    return component;
};

describe("Notification Item Unit Test", () => {
    let component
    beforeEach(() =>{
        component= setUpNotificationRow()
    })
    it("should render notification row container", () => {
        const wrapper = findByTestAttr(component, "notyRowContainer");
        expect(wrapper.length).toBe(1);
    });
    it("should call notificationNavigation on listItem click", () => {
		component.setProps({notification : {...notification, seen: false}, source:1})
        const listItem = findByTestAttr(component, "listItem");
        listItem.props().onClick()
    });
    it("should call expandNotification on cardHeader click", () => {
        component.setProps({notification : {...notification, seen: false}})
        const cardHeader = findByTestAttr(component, "cardHeader");
        cardHeader.props().onClick()
    });
    it("should call handleOrgClick and invoke switchOrg", () =>{
        const keyValue = findByTestAttr(component, "keyValue")
        const rowValue = shallow(keyValue.props().rowValue)
        rowValue.props().onClick()
        expect(switchOrg).toHaveBeenCalled()
    })
    it("should call navigate and invoke navigationCheck", () =>{
        const projectValue = findByTestAttr(component, "projectValue")
        const rowValue = shallow(projectValue.props().rowValue)
        rowValue.props().onClick()
        expect(navigationCheck).toHaveBeenCalled()
        
    })

    it("should call navigate for application id greater then 0", () =>{
        const appValue = findByTestAttr(component, "appValue")
        const rowValue = shallow(appValue.props().rowValue)
        rowValue.props().onClick()
        expect(navigationCheck).toHaveBeenCalled()
        
    })
    it("should call navigate for Environment id greater then 0", () =>{
        const envValue = findByTestAttr(component, "envValue")
        const rowValue = shallow(envValue.props().rowValue)
        rowValue.props().onClick()
        expect(navigationCheck).toHaveBeenCalled()
        
    })

    it("should call navigate for notification's scope is support", () =>{
        component.setProps({notification: {...notification, scope:"support"}})
        const support = findByTestAttr(component, "support")
        const rowValue = shallow(support.props().rowValue)
        rowValue.props().onClick()
        expect(navigationCheck).toHaveBeenCalled()
        
    })
   
})  

describe("Notification Item Header Row Unit Test", () => {
    const component = shallow(<NotificationHeaderTitle classes={{}} t={() => ""} {...newProps} />);
    const createTimeStamp = 1602161700;
    it("should render notification icon", () => {
        expect(component.find(NotificationIconNew)).toHaveLength(1);
    });

    it("should render notification body", () => {
        const wrapper = findByTestAttr(component, "notyBody");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe(newProps.notification.body);
    });

    it("should render notification create time", () => {
        const wrapper = findByTestAttr(component, "notyCreateTime");
        expect(wrapper.text()).toBe(getDateInStandardFormat(createTimeStamp * 1000));
    });
})

describe("Notification Item Header Row Unit Test", () => {
    const component = shallow(<NotificationIconNew classes={{}} t={() => ""} {...newProps} />);
    it("when action of notification is created", () =>{
        component.setProps({notification : {...notification, action:"created"}})
        const addIcon= findByTestAttr(component, "add")
        expect(addIcon.length).toBe(1)

    })  
    it("when action of notification is updated", () =>{
        component.setProps({notification : {...notification, action:"updated"}})
        const updateIcon= findByTestAttr(component, "update")
        expect(updateIcon.length).toBe(1)
    })  
    it("when action of notification is deleted", () =>{
        component.setProps({notification : {...notification, action:"deleted"}})
        const updateIcon= findByTestAttr(component, "delete")
        expect(updateIcon.length).toBe(1)
    })  
    it("when action of notification is started", () =>{
        component.setProps({notification : {...notification, action:"started"}})
        const playIcon= findByTestAttr(component, "play")
        expect(playIcon.length).toBe(1)
    })  
    it("when action of notification is stopped", () =>{
        component.setProps({notification : {...notification, action:"stopped"}})
        const stopIcon= findByTestAttr(component, "stop")
        expect(stopIcon.length).toBe(1)
    })  
    it("when action of notification is plugin-install", () =>{
        component.setProps({notification : {...notification, action:"plugin-install"}})
        const archive= findByTestAttr(component, "archive")
        expect(archive.length).toBe(1)
    })  
    it("when action of notification is plugin-uninstall", () =>{
        component.setProps({notification : {...notification, action:"plugin-uninstall"}})
        const unarchive= findByTestAttr(component, "unarchive")
        expect(unarchive.length).toBe(1)
    }) 
    it("when action of notification is replied", () =>{
        component.setProps({notification : {...notification, action:"replied"}})
        const replied= findByTestAttr(component, "replied")
        expect(replied.length).toBe(1)
    }) 
    it("when action of notification is assigned", () =>{
        component.setProps({notification : {...notification, action:"assigned"}})
        const assigned= findByTestAttr(component, "assigned")
        expect(assigned.length).toBe(1)
    }) 
    it("when type of notification is error", () =>{
        component.setProps({notification : {...notification, type:"error"}})
    })
    it("when type of notification is other then error and info", () =>{
        component.setProps({notification : {...notification, type:""}})
    })
})