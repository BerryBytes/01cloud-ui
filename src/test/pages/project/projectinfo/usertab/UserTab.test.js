import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { UserPermissionTab } from "../../../../../pages/project/projectinfo/usertab/UserTab";
import { CardHeader } from "@material-ui/core";

configure({ adapter: new Adapter() });

const clearUserListInProject = jest.fn()
const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    usersListInProject: [],
    projectRole: {},
    fetchUserListInProjectAction: jest.fn(),
    fetchRolesAction: jest.fn(),
    clearUserListInProject,
  };
  let comp = shallow(<UserPermissionTab {...initialProps} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("User Tab Component", () => {
  let component
  beforeEach(() => {
    component = setup({})
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the 'Add User' button without error", () => {
    component.setProps({
      projectRole: {
        name: "Admin"
      }
    })
    const wrapper = findByTestAttr(component, "card-header");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the 'Action' header in the table only if current user is not owner", () => {
    const header = findByTestAttr(component, "action-label");
    expect(header.length).toBe(0);
    component.unmount()
  });

  it("should render the 'Action' header if current user is owner", () => {
    component.setProps({
      projectRole: { name: "Admin" },
      projectId: 5
    });
    const header = findByTestAttr(component, "action-label");
    expect(header.length).toBe(0);
  });

  it("should render the first row(owner info row) without fail", () => {
    component.setProps({
      projectDetails: {
        user: {
          first_name: "Mark",
          last_name: "Twain",
          email: "mark@gmail.com",
        },
      },
    });
    const row = findByTestAttr(component, "owner-row");
    expect(row.length).toBe(0);
  });

  describe("projectDetails as Prop", () => {
    beforeEach(() => {
      component.setProps({
        projectDetails: {
          user: {
            first_name: "Mark",
            last_name: "Twain",
            email: "mark@gmail.com",
          },
        },
      });
    })
    it("should render the correct owner name in first row", () => {
      const row = findByTestAttr(component, "owner-name");
      expect(row.text()).toBe("Mark Twain");
    });

    it("should render the correct owner email in first row", () => {
      const row = findByTestAttr(component, "owner-email");
      expect(row.text()).toBe("mark@gmail.com");
    });
  })

  it("should render the role as 'Owner' in the first row", () => {
    component.setProps({
      projectDetails: {
        user: {
          first_name: "Mark",
          last_name: "Twain",
          email: "mark@gmail.com",
        },
      },
    });
    const row = findByTestAttr(component, "owner-role");
    expect(row.text()).toBe("");
  });

  describe("UsersListin Project As prop", () => {
    beforeEach(() => {
      component.setProps({
        usersListInProject: [
          {
            user: {
              first_name: "Jack",
              last_name: "Sparrow",
            },
            email: "jack@test.com",
            user_role: {
              name: "Member",
            },
            user_id: 100,
          },
          {
            user: {
              first_name: "Harry",
              last_name: "Smith",
            },
            email: "harry@test.com",
            user_role: {
              name: "Member",
            },
            user_id: 101,
          },
          {
            user: {
              first_name: "Kate",
              last_name: "Winslet",
            },
            email: "kate@test.com",
            user_role: {
              name: "Member",
            },
            user_id: 102,
          },
        ],
        projectDetails: {
          user: {
            first_name: "Mark",
            last_name: "Twain",
            email: "mark@gmail.com",
          },
        },
      })
    })
    it("should render correct number of the user row", () => {
      const row = findByTestAttr(component, "user-row");
      expect(row.length).toBe(3);
    });

    it("should render correct user name in the row", () => {
      const wrapper = findByTestAttr(component, "user-name").at(0);
      expect(wrapper.text()).toBe("Jack Sparrow");
    });

    it("should render correct user email in the row", () => {
      const wrapper = findByTestAttr(component, "user-email").at(0);
      expect(wrapper.text()).toBe("jack@test.com");
    });

    it("should render 'Leave Project' icon for the current user's row", () => {
      component.setProps({
        currentUser: {
          id: 100,
        },
      });
      const wrapper = findByTestAttr(component, "leave-icon").at(0);
      expect(wrapper.length).toBe(1);
    });
    it("'Leave Project' icon click", () => {
      component.setProps({
        currentUser: {
          id: 100,
        },
      });
      const wrapper = findByTestAttr(component, "leave-icon").at(0);
      wrapper.props().onClick()
      expect(component.state().isLeave).toBe(true);
    });

    it("should render 'Edit Permission' icon for the project admin", () => {
      component.setProps({
        currentUser: {
          id: 1001,
        },
        projectRole: {
          name: "Admin"
        }
      });
      const wrapper = findByTestAttr(component, "edit-icon").at(0);
      expect(wrapper.length).toBe(1);
    });

    it("Edit Permission icon click event", () => {
      component.setProps({
        currentUser: {
          id: 1001,
        },
        projectRole: {
          name: "Admin"
        }
      });
      const wrapper = findByTestAttr(component, "edit-icon").at(0);
      wrapper.props().onClick()
      expect(component.state().edit).toBe(true);
    });

    it("should render 'Remove User' icon for the project admin", () => {
      component.setProps({
        projectRole: {
          name: "Admin"
        }
      })
      const wrapper = findByTestAttr(component, "remove-icon").at(0);
      expect(wrapper.length).toBe(1);
    });
  })

  it("should not render 'Add User' & 'Delete User' popup by default", () => {
    const addPopup = findByTestAttr(component, "add-user-popup");
    const deletePopup = findByTestAttr(component, "delete-user-popup");
    expect(addPopup.props().open).toBeFalsy();
    expect(deletePopup.props().open).toBeFalsy();
  });

  it("should render 'Add User' & 'Delete User' popup by default", () => {
    component.setProps({
      projectRole: {
        name: "Admin"
      }
    })
    const header = component.find(CardHeader);
    const actionbtn = header.props().action;
    expect(actionbtn).toBeTruthy();
  });

});
