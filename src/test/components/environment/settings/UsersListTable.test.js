import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import UsersListTable from "../../../../components/environment/settings/UsersListTable";
import { findByTestAttr } from "../../../../helpers/utils";

configure({ adapter: new Adapter() });

const usersList = [
    {
        id: 987,
        email: "test@gmail.com",
        user: {
            id: 160,
            first_name: "test",
            last_name: "user",
            email: "test@gmail.com",
        },
        user_id: 190,
        user_role: {
            id: 3,
            name: "Read",
        },
    },
    {
        id: 956,
        email: "test2@gmail.com",
        user: {
            id: 167,
            first_name: "test",
            last_name: "user",
            email: "test@gmail.com",
        },
        user_id: 190,
        user_role: {
            id: 3,
            name: "Read",
        },
    },
]
const envRole = { name: "Admin" }
const currentUser = {
    id: 73
}
const goToGroups = jest.fn()
const handleLeaveEnvironment = jest.fn()
const handleEdit = jest.fn()
const handleDeleteUser = jest.fn()

const setup = (_props) => {
    let props = {
        envRole,
        usersList,
        currentUser,
        goToGroups,
        handleLeaveEnvironment,
        handleEdit,
        handleDeleteUser,
        ..._props
    };
    return shallow(<UsersListTable t={() => ""} {...props} />);
};

describe("User Permissions tab", () => {
    let component
    beforeEach(() => {
        component = setup();
    })

    it("should display the user list table without any error", () => {
        let table = findByTestAttr(component, "user-list-table");
        expect(table.length).toBe(1);
    });

    it("should not show user row in table if no shared users", () => {
        component = setup({
            usersList: null
        })
        let wrapper = findByTestAttr(component, "user-row");
        expect(wrapper.length).toBe(0);
    });

    it("should show correct no. of user's row in table", () => {
        let wrapper = findByTestAttr(component, "user-row");
        expect(wrapper.length).toBe(2);
    });

    it("should display correct role of the added user", () => {
        let wrapper = findByTestAttr(component, "user-role").first();
        expect(wrapper.text()).toBe(
            usersList[0].user_role.name
        );
    });

    it("should display EDIT button for the shared user if 'Owner'", () => {
        let wrapper = findByTestAttr(component, "edit-btn");
        expect(wrapper.length).toBe(2);
    });

    it("should display DELETE button for the shared user if 'Owner'", () => {
        let wrapper = findByTestAttr(component, "delete-btn");
        expect(wrapper.length).toBe(2);
    });
});
