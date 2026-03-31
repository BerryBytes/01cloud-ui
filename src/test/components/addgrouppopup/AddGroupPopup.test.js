import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { AddGroupPopup } from "../../../components/addgrouppopup/AddGroupPopup";
import { Dialog, DialogContent, DialogTitle } from "@material-ui/core";

configure({ adapter: new Adapter() });

jest.useFakeTimers();
jest.spyOn(global, 'setTimeout');

const handleDisagree = jest.fn()

const setup = (props) => {
  const initialProps = {
    classes: {},
    editMember: false,
    rolesData: [],
    handleAgree: jest.fn(),
    handleDisagree,
    ...props,
  };

  let component = shallow(<AddGroupPopup {...initialProps} t={() => ""} />);

  return component;
};

describe("Add Group Popup test", () => {
  let component = setup();

  it("Should Render Dialog Component", () => {
    const wrapper = component.find(Dialog);
    expect(wrapper.length).toBe(1);
  });

  it("should call handleDisagree on Dialog box if reason is not backdropClick", () =>{
    const dialog = findByTestAttr(component, "dialog-box")
    dialog.props().onClose()
    expect(handleDisagree).toHaveBeenCalled()
  })

  describe("Pass open as false", () => {
    component = setup();
    it("Shouldn't Render Dialog Component", () => {
      const wrapper = component.find(Dialog).first();
      expect(wrapper.props().open).toBeFalsy();
    });
  });

  describe("Pass open as true", () => {
    const handleAgree = jest.fn();
    beforeEach(() => {
      component = setup({
        open: true,
        handleDisagree,
        handleAgree,
      });
    });

    it("Should Render Dialog Component with open prop as false by default", () => {
      const wrapper = component.find(Dialog).first();
      expect(wrapper.props().open).toBe(true);
    });

    it("should render close icon on dialog title", () => {
      const wrapper = component.find(DialogTitle);
      const close = findByTestAttr(wrapper, "close-icon");
      expect(close.length).toBe(1);
    });

    it("should call handleClose function on close icon click", () => {
      const wrapper = component.find(DialogTitle);
      const close = findByTestAttr(wrapper, "close-icon");
      close.props().onClick();
      expect(handleDisagree).toHaveBeenCalled();
    });

    it("should render dialog content container ", () => {
      const wrapper = component.find(DialogContent);
      const container = findByTestAttr(wrapper, "content-container");
      expect(container.length).toBe(1);
    });

    it("Should render action button ", () => {
      component = setup({
        open: true,
      });
      let field = findByTestAttr(component, "action-button");
      expect(field.length).toBe(1);
    });

    it("Action button click event ", () => {
      let field = findByTestAttr(component, "action-button");
      field.simulate("click");
      expect(handleAgree).toHaveBeenCalled();
    });

    describe("Member prop false", () => {
      beforeEach(() => {
        component = setup({
          open: true,
        });
      });
      it("shouldn't render email field if props has member false ", () => {
        const field = findByTestAttr(component, "email-field");
        expect(field.length).toBe(0);
      });

      it("should render name field if member false ", () => {
        const field = findByTestAttr(component, "name-field");
        expect(field.length).toBe(1);
        field.props().onBlur()
        field.props().onChange({target: {value:"test-group"}})
      });
    });

    describe("Member prop true", () => {
      beforeEach(() => {
        component = setup({
          open: true,
          member: true,
        });
      });
      it("should render email field if props has member true ", () => {
        const field = findByTestAttr(component, "email-field");
        expect(field.length).toBe(1);
        field.props().updateError()
        field.props().setEmail()
      });

      it("shouldn't render name field if member true ", () => {
        const field = findByTestAttr(component, "name-field");
        expect(field.length).toBe(0);
      });

    });
  });

  it("mount event", () => {
    component = mount(<AddGroupPopup classes={{}} t={() => ""} />);
    jest.runAllTimers();
    component.unmount()
  })
});
