import React from "react"
import { configure, shallow } from "enzyme"
import Adapter from "enzyme-adapter-react-16"
import { HelmPermissions } from "../../../../../pages/helmenvironment/helmenvironmentinfo/helmsettings/HelmPermissions"
import EnvPermission from "../../../../../components/environment/settings/EnvPermission"
import { findByTestAttr } from "../../../../../helpers/utils"

configure({ adapter: new Adapter() });

const helmEnvironmentDetails = {
    ID: "asasd-jkdsyu-cdj-asj",
}

const envRole = {
    name: "Admin"
}

const usersListInHelmEnvironment = [1, 2, 3]

const fetchUserListInHelmEnvironment = jest.fn()
const clearUserListInHelmEnvironment = jest.fn()

const setup = (props = {}) => {
    const newProps = {
        helmEnvironmentDetails,
        envRole,
        usersListInHelmEnvironment,
        fetchUserListInHelmEnvironment,
        clearUserListInHelmEnvironment,
        addingUser: true,
        editingUser: true,
        deletingUser: true,
        fetchingUserList: true,
        ...props,
    }
    const component = shallow(
        <HelmPermissions classes={{}} t={() => ""}  {...newProps} />
    )
    return component;
}

describe("HelmInsights component", () => {
    let component
    beforeEach(() => {
        component = setup({})
    })

    it("should render main container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render EnvPermission tab", () => {
        const wrapper = component.find(EnvPermission)
        expect(wrapper.length).toBe(1)
    })

    describe("Correct props to EnvPermission", () => {
        let permissionComp
        beforeEach(() => {
            component = setup()
            permissionComp = component.find(EnvPermission)
        })

        it("should pass correct userList prop", () => {
            expect(JSON.stringify(permissionComp.props().usersList)).toBe(JSON.stringify(usersListInHelmEnvironment))
        })

        it("should pass correct envRole prop", () => {
            expect(JSON.stringify(permissionComp.props().envRole)).toBe(JSON.stringify(envRole))
        })

        it("should pass correct environmentDetails prop", () => {
            expect(JSON.stringify(permissionComp.props().environmentDetails)).toBe(JSON.stringify(helmEnvironmentDetails))
        })
    })

})