import React from "react";
import { UserPermissionTab } from "../../../../../../pages/environment/environmentinfo/settingstab/user&permissionstab/UserPermissionsTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../../../helpers/utils";
import EnvPermission from '../../../../../../components/environment/settings/EnvPermission';

configure({ adapter: new Adapter() });

const usersListInEnvironment = [1, 2, 3]
const envRole = { name: "Admin" }
const environmentDetails = { name: "env", id: 1234 }
const clearUserListInEnvironment = jest.fn()
const setup = () => {
	let props = {
		envRole,
		usersListInEnvironment,
		environmentDetails,
		fetchUserListInEnvironmentAction: jest.fn(),
		clearUserListInEnvironment,
		addingUser: true,
		editingUser: true,
		deletingUser: true,
		fetchingUserList: true,
	};
	return shallow(<UserPermissionTab t={() => ""} {...props} />);
};

describe("User Permissions tab", () => {
	let component
	beforeEach(() => {
		component = setup();
	})

	it("should render the main container with necessary props", () => {
		let wrapper = findByTestAttr(component, "main-container");
		component.setProps({
			environmentDetails: {
				id: 5
			}
		})
		expect(wrapper.length).toBe(1);
		component.unmount()
	});

	it("should render EnvPermission Component", () => {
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
			expect(JSON.stringify(permissionComp.props().usersList)).toBe(JSON.stringify(usersListInEnvironment))
		})

		it("should pass correct envRole prop", () => {
			expect(JSON.stringify(permissionComp.props().envRole)).toBe(JSON.stringify(envRole))
		})

		it("should pass correct environmentDetails prop", () => {
			expect(JSON.stringify(permissionComp.props().environmentDetails)).toBe(JSON.stringify(environmentDetails))
		})
	})










});
