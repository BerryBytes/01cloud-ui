import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { Resources } from "../../../../../pages/environment/createenvironment/resources/Resources";

configure({ adapter: new Adapter() });

const handleChange = jest.fn();
const updateBlockInfo = jest.fn();
const createEnvAction = jest.fn();

const CreateApp_TemplateTypes={
	git:'test'
}

const completeData = {
	external_secret:false,
	systemDetail:{
		environment: "development",
		gitBranch: "Select Branch",
		resource:{
			'​UpdatedAt': "2022-05-16T05:44:18.124743Z",
		},
		triggers:{
			isPush: true,
			isTag:true,
		},
		storage:{
			path: "/data",
			size: 1,
			storageClass: "default",
		},
		load_balancer_id:null,
		enable_loadbalancer:false,
	},
	user_variables:["test1","test2"],
}

const setup = (props = {}, state = {}) => {
	const initialProps = { 
		classes: {}, 
		t: jest.fn(),
		handleChange,
		updateBlockInfo,
		completeData,
		_triggerEvents:"",
		createEnvAction,
		CreateApp_TemplateTypes,
	};
	let comp = shallow(<Resources {...initialProps} {...props} />);
	comp.setState({ ...state, currentStep: 0 });
	return comp;
};

describe("Create Environment: Resources", () => {
	let component = setup();

	it("should not render the main container if activeStep is not equal to currentStep", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(0);
	});

	it("should render the main container if activeStep is equal to currentStep", () => {
		component.setProps({ activeStep: 1 }, () =>
			component.setState({ currentStep: 1 })
		);
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should render the Resource Paper component wihtout fail", () => {
		const wrapper = findByTestAttr(component, "resource-paper");
		expect(wrapper.length).toBe(1);
	});

	it('resource-paper on handleResourceUpdate', () => {
		const wrapper = findByTestAttr(component, "resource-paper");
		wrapper.props().handleResourceUpdate();
		expect(handleChange).toHaveBeenCalled();
	})

	it('resource-paper on handleButton', () => {
		const wrapper = findByTestAttr(component, "resource-paper");
		wrapper.props().handleButton();
		expect(updateBlockInfo).toHaveBeenCalled();
	})

	it("shouldn't render the backdrop loader if environment is not being created", () => {
		const wrapper = findByTestAttr(component, "creating-backdrop");
		expect(wrapper.length).toBe(0);
	});

	it("should show backdrop loader if environment is being created", () => {
		component.setProps({ creatingEnv: true });
		const wrapper = findByTestAttr(component, "creating-backdrop");
		expect(wrapper.length).toBe(1);
	});

});
