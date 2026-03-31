import React from "react";
import { CreateApp } from "../../../../pages/app/createapp/CreateApp";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";

configure({ adapter: new Adapter() });

const fetchGITOrganizations= jest.fn()
const history = {push: jest.fn()}
const match= {params: {pId: 12}}
const resetIsGITNotAuthorized = jest.fn()
const clearGITOrganizations = jest.fn()

const setup = () => {
	const testProps = {
		classes: {
			root: "",
			paperContainer: "",
			icon: "",
			iconContainer: "",
			selectTemplateTypography: "",
		},
		t: jest.fn(),
		fetchGITOrganizations,
		history,
		match,
		isGITNotAuthorized:false,
		resetIsGITNotAuthorized,
		gitOrganizations:{name:"test-org"},
		clearGITOrganizations
	};
	return shallow(<CreateApp t={() => ""} {...testProps} />);
};

describe("CreateApp component", () => {

	let component
	beforeEach(() =>{
		component = setup();
	})
	
	it("should render the main component without error", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should render component will receive props", () =>{
		component.setState({selectedProvider:{authType:1}})
        component.setProps({isGITNotAuthorized:true, gitOrganizations:{name:"test"}})
		expect(resetIsGITNotAuthorized).toHaveBeenCalled()
		component.unmount()
	})

	it("should render the 'Create New App' label without fail", () => {
		const wrapper = findByTestAttr(component, "create-label");
		expect(wrapper.length).toBe(1);
	});

	it("should render the 'Select Template' grid without error", () => {
		const wrapper = findByTestAttr(component, "template-grid");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleTemplateTypeSelection on 'Select Template' grid", () =>{
		const template= findByTestAttr(component, "template-selection")
		template.props().onClick()
	})

	it("should call handleTemplateTypeSelection on 'Connect to Github' grid", () =>{
		const template= findByTestAttr(component, "github-selection")
		template.props().onClick()
	})

	it("should call handleTemplateTypeSelection on 'Container Registry' grid", () =>{
		const template= findByTestAttr(component, "cr-selection")
		template.props().onClick()
	})

	it("should call handleTemplateTypeSelection on 'Helm' grid", () =>{
		component.setProps({currentOrganization:{id: 123}})
		const template= findByTestAttr(component, "helm-selection")
		template.props().onClick()
	})

	it("should call handleTemplateTypeSelection on 'Operator' grid", () =>{
		component.setProps({currentOrganization:{id: 123}})
		const template= findByTestAttr(component, "op-selection")
		template.props().onClick()
	})

	it("should render the 'Connect to Github' grid without error", () => {
		const wrapper = findByTestAttr(component, "github-grid");
		expect(wrapper.length).toBe(1);
	});

	it("simulating click on 'Select Template' grid", () => {
		const mockCall = jest.fn();
		component.instance().handleDefaultTemplate = mockCall();
		const wrapper = findByTestAttr(component, "template-grid");
		wrapper.simulate("click");
		expect(mockCall).toHaveBeenCalled();
	});

	it("simulating click on 'Connect to Github' grid", () => {
		const mockCall = jest.fn();
		component.instance().handleConnectToGithub = mockCall();
		const wrapper = findByTestAttr(component, "github-grid");
		wrapper.simulate("click");
		expect(mockCall).toHaveBeenCalled();
	});

	it("should render AuthorizeContainerPopUp and  call authTokenTypeCallBack", () =>{
        component.setState({isOpenAuthPopup:true})
		const containerPopup = findByTestAttr(component, "auth-popup")
        expect(containerPopup).toHaveLength(1)
		containerPopup.props().authTokenTypeCallBack()
	})

	it("should render AuthorizeContainerPopUp and  call handleCancelPopUp and set isOpenAuthPopup to false", () =>{
        component.setState({isOpenAuthPopup:true})
		const containerPopup = findByTestAttr(component, "auth-popup")
        expect(containerPopup).toHaveLength(1)
		containerPopup.props().handleCancelPopUp()
		component.setState({isOpenAuthPopup:false})
	})

	it("should  call handleServiceSelection on 'Select Service' grid ", () =>{
		component.setState({selectedTemplateType: 1})
		const serviceSelection = findByTestAttr(component, "service-selection").first()
		expect(serviceSelection).toHaveLength(1)
		serviceSelection.props().onClick()
	})

	it("should  call handleServiceSelection if TemplateType is cr", () =>{
		component.setState({selectedTemplateType: 2})
		const serviceSelection = findByTestAttr(component, "cr-serviceSelction").first()
		expect(serviceSelection).toHaveLength(1)
		serviceSelection.props().onClick()
	})

	it("should render ButtonBase and call handleBack function on Back Icon click", () => {
		component.setProps({history:{goBack: jest.fn()}})
		const backButton = findByTestAttr(component, "backButton");
		expect(backButton.length).toBe(1);
	});

	it("should render BackdropLoader while linking Account", () =>{
		component.setProps({connecting:true})
		const loader= findByTestAttr(component, "linkingAccount")
		expect(loader).toHaveLength(1)
	})
});
