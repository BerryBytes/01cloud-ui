import React from "react";
import { shallow } from "enzyme";
import CreateSnapShotPopup from "../../../components/CreateSnapshotPopup/CreateSnapshotPopup";
import { findByTestAttr } from "../../../helpers/utils";
import { DialogActions, DialogContent, DialogTitle, IconButton, Typography } from "@material-ui/core";

const setup = (props = {}) => {
    let component = shallow(<CreateSnapShotPopup {...props}/>);
    return component;
}

describe("CreateSnapshot Component", () => {
    let component = setup({});
    const handleDisAgree = jest.fn();
    const handleAgree = jest.fn();

    beforeEach(() => {
        component = setup({
            handleDisAgree,
            handleAgree
        })
    })

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    })

    it("should render the dialog title", () => {  
        const wrapper = component.find(DialogTitle); 
        expect(wrapper.length).toBe(1);
    });

    it("Should render dialog title text", () => {
        const titleText = " Sure ";
        const wrapper = component.find(DialogTitle);
        const title = wrapper.find(Typography);
        expect(title.text()).toContain(titleText);
    })

    it("should render the icon button DialogTitle", () => {
        const wrapper = component.find(DialogTitle); 
        const closeButton = wrapper.find(IconButton); 
        expect(closeButton.length).toBe(1);
    });

    it("should render the close button", () => {
        const wrapper = component.find(DialogTitle); 
        const closeButton = findByTestAttr(wrapper, "close-popup"); 
        expect(closeButton.length).toBe(1);
    });

    it("should render the close button", () => {
        const wrapper = component.find(DialogTitle); 
        const closeButton = findByTestAttr(wrapper, "close-popup"); 
        expect(closeButton.length).toBe(1);
        closeButton.simulate('click');
        expect(handleDisAgree).toHaveBeenCalled();
    });

    it("Should render dialog content", () => {
        const wrapper = component.find(DialogContent);  
        expect(wrapper.length).toBe(1);
    })

    it("Should render Dialogcontent", () => {
        const contentText = "";
        const wrapper = component.find(DialogContent);
        const title = wrapper.find(Typography);
        expect(title.text()).toContain(contentText);
    })

    it("Should render Dialogcontent message", () => {
        const wrapper = component.find(DialogContent);
        const popupmessage = findByTestAttr(wrapper, "popup-msg")
        expect(popupmessage.length).toBe(1);
    })

    it("should render dialogcontent textfield", () => {
        const wrapper = component.find(DialogContent);
        const popupmessage = findByTestAttr(wrapper, "snapshot-remark")
        expect(popupmessage.length).toBe(1);
    })

    it("should render dialogcontent textfield", () => {
        const wrapper = component.find(DialogContent);
        const popupmessage = findByTestAttr(wrapper, "snapshot-remark")
        expect(popupmessage.length).toBe(1);
        popupmessage.props().onChange({target: {value:"test-snapshot-remark"}})
    })

    it("should render dialogactions", () => {
        const wrapper = component.find(DialogActions);
        expect(wrapper.length).toBe(1);
    })

    it("should render agree button when loading is false", () => {
        const wrapper = setup({ loading: false });
        const agreeButton = findByTestAttr(wrapper, "agree-btn")
        expect(agreeButton.length).toBe(1); 
    });

    it("should not render agree button when loading is true", () => {
        const wrapper = setup({ loading: true });
        const agreeButton = findByTestAttr(wrapper, "agree-btn")
        expect(agreeButton.length).toBe(0); 
    });

    it("should disable the button when it was diabled", () => {
        const wrapper = setup({ loading: false, remarks: "" });
        const agreeButton = findByTestAttr(wrapper, "agree-btn")
        expect(agreeButton.prop("disabled")).toBe(true); 
    });

    it("should render agree button when loading is false", () => {
        const wrapper = setup({ loading: false, remarks: "testing" });
        const agreeButton = findByTestAttr(wrapper, "agree-btn");
        expect(agreeButton.length).toBe(1); 
    });
    
})