import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { Breadcrumb } from "../../../pages/header/Breadcrumb";

configure({ adapter: new Adapter() });

const setup = (props = {}, state = {}) => {
	const initialProps = { classes: {}, t: jest.fn() };
	let comp = shallow(<Breadcrumb {...initialProps} {...props} />);
	comp.setState({ ...state, currentStep: 0 });
	return comp;
};

describe("Breadcrumb unit test", () => {
	let component = setup();

	it("should the main container without error", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should not render the breadcrumb container if no breadcrumb data is available", () => {
		const wrapper = findByTestAttr(component, "breadcrumb-container");
		expect(wrapper.length).toBe(0);
	});

	it("should render the breadcrumb container once the breadcrumb data is available", () => {
		component.setProps({ breadcrumbData: {} });
		const wrapper = findByTestAttr(component, "breadcrumb-container");
		expect(wrapper.length).toBe(1);
	});

	it("should the home icon in breadcrumb without error", () => {
		const wrapper = findByTestAttr(component, "home-icon");
		expect(wrapper.length).toBe(1);
	});

	it("should have correct home link in the home icon if organization ID is available", () => {
		component.setProps({ currentOrganization: { id: 9 } });
		const wrapper = findByTestAttr(component, "home-link");
		expect(wrapper.props().to).toBe("/organization/9");
	});

	it("should have projects link in home icon if user isn't navigated in organization", () => {
		component.setProps({ currentOrganization: { id: 0 } });
		const wrapper = findByTestAttr(component, "home-link");
		expect(wrapper.props().to).toBe("/projects");
	});



	it("shouldn't display other nested links in breadcrumb if breadcrumb data is empty", () => {
		component.setProps({ breadcrumbData: [] });
		const wrapper = findByTestAttr(component, "breadcrumb-links");
		expect(wrapper.length).toBe(0);
	});

	it("should display correct number of nested links", () => {
		component.setProps({
			breadcrumbData: [{ name: "app" }, { name: "environments" }],
		});
		const wrapper = findByTestAttr(component, "breadcrumb-links");
		expect(wrapper.length).toBe(2);
	});
});
