import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { AddMemberPopup } from "../../../components/addmemberpopup/AddMemberPopup";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  MenuItem,
} from "@material-ui/core";

configure({ adapter: new Adapter() });

const setup = (props) => {
  const initialProps = {
    classes: {},
    editMember: false,
    rolesData: [],
    handleAgree: jest.fn(),
    ...props,
  };

  let component = shallow(<AddMemberPopup {...initialProps} t={() => ""} />);

  return component;
};

const rolesData = [
  {
    id: 1,
    name: "Read",
  },
  {
    id: 2,
    name: "Admin",
  },
  {
    id: 3,
    name: "Write",
  },
];

const editMember = {
  user: {
    email: "test@test.com",
  },
  user_role: 1,
};

describe("Add member Popup test", () => {
  let component;
  beforeEach(() => {
    component = setup()
  })

  it("Should Render Dialog Component", () => {
    const wrapper = component.find(Dialog);
    expect(wrapper.length).toBe(1);
  });

  describe("Pass open as false", () => {
    component = setup();
    it("Shouldn't Render Dialog Component", () => {
      const wrapper = component.find(Dialog).first();
      expect(wrapper.props().open).toBeFalsy();
    });
  });

  describe("Pass open as true", () => {
    const handleDisagree = jest.fn();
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

    it("should render roles field ", () => {
      const wrapper = component.find(DialogContent);
      const container = findByTestAttr(wrapper, "content-container");
      const field = findByTestAttr(container, "roles-field");
      expect(field.length).toBe(1);
    });

    it("should render roles field with correct menu items ", () => {
      component = setup({
        open: true,
        rolesData,
      });
      const wrapper = component.find(DialogContent);
      const container = findByTestAttr(wrapper, "content-container");
      const field = findByTestAttr(container, "roles-field");
      const items = field.find(MenuItem);
      expect(items.length).toBe(rolesData.length + 1);
    });

    it("Role field change event ", () => {
      component = setup({
        open: true,
        rolesData,
      });
      let field = findByTestAttr(component, "roles-field");
      field.simulate("change", { target: { value: rolesData[2].name } });
      field = findByTestAttr(component, "roles-field");
      expect(field.props().value).toBe(rolesData[2].name);
    });

    it(" should set roleError to true if role selected is 'Select role ", () => {
      component = setup({
        open: true,
        rolesData,
      });
      let field = findByTestAttr(component, "roles-field");
      field.simulate("change", { target: { value: "Select Role" } });
      field = findByTestAttr(component, "roles-field");
      expect(field.props().error).toBe(true);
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
          member: false,
        });
      });
      it("shouldn't render member field if props has member false ", () => {
        const field = findByTestAttr(component, "member-field");
        expect(field.length).toBe(0);
      });

      it("should render email field if member false ", () => {
        const field = findByTestAttr(component, "email-field");
        expect(field.length).toBe(1);
      });

      it(" email field setEmail event ", () => {
        let field = findByTestAttr(component, "email-field");
        field.props().updateError("email")
        field.props().setEmail("email")
        field = findByTestAttr(component, "email-field")
        expect(field.props().email).toBe("email");
      });
    });

    describe("Member prop true", () => {
      beforeEach(() => {
        component = setup({
          open: true,
          member: true,
        });
      });
      it("should render member field if props has member true ", () => {
        const field = findByTestAttr(component, "member-field");
        expect(field.length).toBe(1);
      });

      it("member field change event ", () => {
        let field = findByTestAttr(component, "member-field");
        field.props().onBlur();
        field.props().onChange({target: {
          value: "member"
        }});
        field = findByTestAttr(component, "member-field")
        expect(field.props().value).toBe("member")
      });

      it("shouldn't render email field if member true ", () => {
        const field = findByTestAttr(component, "email-field");
        expect(field.length).toBe(0);
      });
    });

    describe("Edit Member", () => {
      beforeEach(() => {
        component = setup({
          open: true,
          editMember,
        });
      });

      it("should pass email as value to email-field", () => {
        const field = findByTestAttr(component, "email-field");
        expect(field.props().email).toBe(editMember.user.email);
      });

      it("should pass correct role as value to roles-field", () => {
        const field = findByTestAttr(component, "roles-field");
        expect(field.props().value).toBe(editMember.user_role);
      });
    });
  });
});
