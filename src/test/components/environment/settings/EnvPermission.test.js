import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import UsersListTable from "../../../../components/environment/settings/UsersListTable";
import { EnvPermission } from "../../../../components/environment/settings/EnvPermission";
import AddUserPopup from "../../../../components/adduserpopup/AddUserPopup";
import { findByTestAttr } from "../../../../helpers/utils";
import DeleteUserPopup from "../../../../components/deleteUserPopup/deleteUserPopup";

configure({ adapter: new Adapter() });

const usersList = [1, 2, 3]
const envRole = { name: "Admin" }
const environmentDetails = { name: "env", id: 1234 }
const currentUser = {
    id: 73
}
const getOrgGroups = jest.fn()
const push = jest.fn()

const setup = () => {
    let props = {
        envRole,
        usersList,
        environmentDetails,
        currentUser,
        getOrgGroups,
        history: {
            push
        }
    };
    return shallow(<EnvPermission t={() => ""} {...props} />);
};

describe("User Permissions tab", () => {
    let component
    beforeEach(() => {
        component = setup();
    })

    it("should render the main component with necessary props", () => {
        let wrapper = findByTestAttr(component, "main-component");
        expect(wrapper.length).toBe(1);
    });

    it("ADD USER button should not appear if user is not 'Admin' or 'Owner'", () => {
        component.setProps({ envRole: { name: "Read" } });
        let addUserBtn = findByTestAttr(component, "add-user-btn");
        expect(addUserBtn.length).toBe(0);
    });

    it("ADD USER button should Simulate", () => {
        component.setProps({ envRole: { name: "Owner" } });
        let addUserBtn = findByTestAttr(component, "add-user-btn");
        addUserBtn.props().onClick()
        let addUser = component.find(AddUserPopup)
        expect(addUser.props().open).toBeTruthy()
    });

    it("ADD USER button should appear if user has the role of 'Admin' or 'Owner'", () => {
        let addUserBtn = findByTestAttr(component, "add-user-btn");
        expect(addUserBtn.length).toBe(1);
    });

    it("should render  UsersListTable", () => {
        const wrapper = component.find(UsersListTable)
        expect(wrapper.length).toBe(1)
    })

    it("should pass correct props to UsersListTable", () => {
        const wrapper = component.find(UsersListTable)
        expect(JSON.stringify(wrapper.props().usersList)).toBe(JSON.stringify(usersList))
        expect(JSON.stringify(wrapper.props().envRole)).toBe(JSON.stringify(envRole))
        expect(JSON.stringify(wrapper.props().currentUser)).toBe(JSON.stringify(currentUser))
    })

    it("goTOGroups call should call history push", () => {
        const wrapper = component.find(UsersListTable)
        wrapper.props().goToGroups()
        expect(push).toHaveBeenCalled()
    })

    it("handle Delete call", () => {
        const wrapper = component.find(UsersListTable)
        wrapper.props().handleDeleteUser()
        const deleteUser = component.find(DeleteUserPopup)
        expect(deleteUser.props().open).toBeTruthy()
        expect(deleteUser.props().isLeave).toBeFalsy()
    })

    it("handle Leave Env call", () => {
        const wrapper = component.find(UsersListTable)
        wrapper.props().handleLeaveEnvironment()
        const deleteUser = component.find(DeleteUserPopup)
        expect(deleteUser.props().open).toBeTruthy()
        expect(deleteUser.props().isLeave).toBeTruthy()
    })

    it("handle Edit call", () => {
        const wrapper = component.find(UsersListTable)
        wrapper.props().handleEdit()
        const addUser = component.find(AddUserPopup)
        expect(addUser.props().open).toBeTruthy()
    })

    describe("AddUserPopup render", () => {
        let addUser
        beforeEach(() => {
            component = setup({})
            addUser = component.find(AddUserPopup)
        })

        it("should render AddUserPopup component", () => {
            expect(addUser.length).toBe(1)
        })

        it("should pass correct initial props", () => {
            expect(addUser.props().open).toBeFalsy()
            expect(JSON.stringify(addUser.props().environmentDetails)).toBe(JSON.stringify(environmentDetails))
        })

        it("should call getOrgGroups on call", () => {
            addUser.props().getOrgGroups()
            expect(getOrgGroups).toHaveBeenCalled()
        })
    })

    describe("DeleteUser popup render", () => {
        let deleteUser
        beforeEach(() => {
            component = setup({})
            deleteUser = component.find(DeleteUserPopup)
        })

        it("should render AddUserPopup component", () => {
            expect(deleteUser.length).toBe(1)
        })

        it("should pass correct initial props", () => {
            expect(deleteUser.props().open).toBeFalsy()
            expect(deleteUser.props().isLeave).toBeFalsy()
            expect(JSON.stringify(deleteUser.props().environmentDetails)).toBe(JSON.stringify(environmentDetails))
        })
    })







});
