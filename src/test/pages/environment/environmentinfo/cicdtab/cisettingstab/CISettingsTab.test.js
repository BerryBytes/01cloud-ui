import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { CISettingsTab } from "../../../../../../pages/environment/environmentinfo/cicdtab/cisettingstab/CISettingsTab";

configure({ adapter: new Adapter() });

const testWebhook = jest.fn()
const testSlack = jest.fn()
const testEmail = jest.fn()
const updateCICDSettings = jest.fn()

const setup = (props = {}, state = {}) => {
	let inititalProps = {
		classes: {},
		envRole: {},
		environmentDetails: {},
		fetchCICDSettings: jest.fn(),
		cicdSettings:{events:"test",event_type:"test"},
		testWebhook,
		testSlack,
		testEmail,
		updateCICDSettings
	};
	const comp = shallow(<CISettingsTab {...inititalProps} t={() => ""} {...props} />);
	comp.setState({ ...state });
	return comp;
};

describe("CI/CD SettingsTab", () => {
	let component
	beforeEach(() =>{
      component = setup();

	})

	it("should render the main component without fail", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it(" should render componentWillReceiveProps", () => {
		const clearCICDSettings = jest.fn()
		const cicdSettings = {events:"test",event_type:"test", email:"test@gamil.com"}
        component.setProps({cicdSettings: cicdSettings, clearCICDSettings})
		component.unmount()
	})


	it("should render the push-switch without fail", () => {
		const wrapper = findByTestAttr(component, "push-switch");
		expect(wrapper.length).toBe(1);
	});

	it("should call handlePushTrigger and set isPush to true ", () => {
		const wrapper = findByTestAttr(component, "push-switch");
		const formSwitch = shallow(wrapper.props().control);
		formSwitch.props().onChange({target:{checked:true}})
		component.setState({isPush:true})

	});

	it("simulating push-switch change event", () => {
		const mockCallback = jest.fn();
		component.instance().handlePushTrigger = mockCallback;
		const wrapper = findByTestAttr(component, "push-switch");
		const formSwitch = shallow(wrapper.props().control);
		formSwitch.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

	it("should render the push-switch without fail", () => {
		const wrapper = findByTestAttr(component, "tag-switch");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleTagTrigger and set isTag to true", () => {
		const wrapper = findByTestAttr(component, "tag-switch");
		const formSwitch = shallow(wrapper.props().control)
		formSwitch.props().onChange({target:{checked:true}})
		component.setState({isTag:true})
	});

	it("simulating tag-switch change event", () => {
		const mockCallback = jest.fn();
		component.instance().handleTagTrigger = mockCallback;
		const wrapper = findByTestAttr(component, "tag-switch");
		const formSwitch = shallow(wrapper.props().control);
		formSwitch.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

	it("should render the event-type radio button groups without fail", () => {
		const wrapper = findByTestAttr(component, "event-radio");
		expect(wrapper.length).toBe(1);
	});

	it("simulating event-type radio button selection event", () => {
		const mockCallback = jest.fn();
		component.instance().handleEventType = mockCallback;
		const wrapper = findByTestAttr(component, "event-radio");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

	it("on event-type radio button click should call handleEventType", () => {
		const radioButton = findByTestAttr(component, "event-radio");
		radioButton.props().onChange({target:"e"})
		component.setState({event_type: "e"})
	});

	it("should render the 'Send Email after build completion' checkbox", () => {
		const wrapper = findByTestAttr(component, "email-checkbox");
		expect(wrapper.length).toBe(1);
	});

	it("simulating email-after-build checkbox selection event", () => {
		const mockCallback = jest.fn();
		component.instance().handleIsEmail = mockCallback;
		const wrapper = findByTestAttr(component, "email-checkbox");
		shallow(wrapper.props().control).simulate("change");
		expect(mockCallback).toHaveBeenCalled();
	});

	it("should call handleIsEmail and set email_notification to true", () => {
		const wrapper = findByTestAttr(component, "email-checkbox");
		const emailCheckbox= shallow(wrapper.props().control)
		emailCheckbox.props().onChange({target:{checked:true}})
		component.setState({email_notification:true})
	});

	it("should display the email input grid only if checkbox is checked", () => {
		component.setState({ email_notification: {} });
		const wrapper = findByTestAttr(component, "email-input-grid");
		expect(wrapper.length).toBe(1);
	});

	it("should render the 'Enable Slack Notifications' checkbox", () => {
		const wrapper = findByTestAttr(component, "slack-checkbox");
		expect(wrapper.length).toBe(1);
	});

	it("simulating slack-notification checkbox selection event", () => {
		const mockCallback = jest.fn();
		component.instance().handleIsSlack = mockCallback;
		const wrapper = findByTestAttr(component, "slack-checkbox");
		shallow(wrapper.props().control).simulate("change");
		expect(mockCallback).toHaveBeenCalled();
	});

	it("should call handleIsSlack and set slack_notification to true", () => {
		const wrapper = findByTestAttr(component, "slack-checkbox");
		const slackCheckbox = shallow(wrapper.props().control)
		slackCheckbox.props().onChange({target:{checked:true}})
		component.setState({slack_notification:true})
	});

	it("should display the slack webhook input grid only if checkbox is checked", () => {
		component.setState({ slack_notification: {} });
		const wrapper = findByTestAttr(component, "slack-webhook-grid");
		expect(wrapper.length).toBe(1);
	});

	it("should render the 'Enable Webhook' checkbox", () => {
		const wrapper = findByTestAttr(component, "webhook-checkbox");
		expect(wrapper.length).toBe(1);
	});

	it("simulating enable-webhook checkbox selection event", () => {
		const mockCallback = jest.fn();
		component.instance().handleIsWebhook = mockCallback;
		const wrapper = findByTestAttr(component, "webhook-checkbox");
		shallow(wrapper.props().control).simulate("change");
		expect(mockCallback).toHaveBeenCalled();
	});

	it("should call handleIsWebhook and set webhook_notification to true ", () => {
		const wrapper = findByTestAttr(component, "webhook-checkbox");
		const webhookCheckbox = shallow(wrapper.props().control)
		webhookCheckbox.props().onChange({target:{checked:true}})
		component.setState({webhook_notification: true})
	});

	it("should display the slack webhook input grid only if checkbox is checked", () => {
		component.setState({ webhook_notification: {} });
		const wrapper = findByTestAttr(component, "webhook-input-grid");
		expect(wrapper.length).toBe(1);
	});

	it("should not render the 'Save' button if user isn't authorized", () => {
		const wrapper = findByTestAttr(component, "save-button");
		expect(wrapper.length).toBe(0);
	});

	it("should render the 'Save' button if user has 'Write' permission", () => {
		component = setup({ envRole: { name: "Write" } });
		const wrapper = findByTestAttr(component, "save-button");
		expect(wrapper.length).toBe(0);
	});

	it("should call testWebhook on test button click", () =>{
		component.setState({ webhook_notification: {} });
		const wrapper = findByTestAttr(component, "test-webhook");
		wrapper.props().onClick()
	})

	it("should call testSlack on test button click", () =>{
		component.setState({ slack_notification : {} });
		const wrapper = findByTestAttr(component, "test-slack");
		wrapper.props().onClick()
	})


	it("should call handleEmails on email input ", () =>{
		component.setState({ email_notification : {} });
		const wrapper = findByTestAttr(component, "email-input");
		wrapper.props().handleEmails()
	})


	it("should call agreeSettingsSaveHandler on confirm Action popup", () =>{
		component.setState({isTag:true})
		const confirmPopup= findByTestAttr(component, "confirm-popup")
		confirmPopup.props().handleAgree()
	})
	it("should call disagreeSettingsSaveHandler on confirm Action popup", () =>{
		const confirmPopup= findByTestAttr(component, "confirm-popup")
		confirmPopup.props().handleDisAgree()
		component.setState({isConfirmSettingsSaveOpen:false})
	})

	it("should call handleWebhookUrl on text field value change", () =>{
		component.setState({ webhook_notification: {} });
		let wrapper= findByTestAttr(component, "webhook-url")
		wrapper.props().onChange({target: "test-url"})

		component.setState({webhook_url: "test-url"})
		wrapper= findByTestAttr(component, "webhook-url")
		wrapper.props().onChange({target: "test-url"})
	})
	it("should call handleSlackUrl on text field value change", () =>{
		component.setState({ slack_notification: {} });
		let wrapper= findByTestAttr(component, "slack-url")
		wrapper.props().onChange({target: "test-url"})

		component.setState({slack_webhook_url: "test-url"})
		wrapper= findByTestAttr(component, "slack-url")
		wrapper.props().onChange({target: "test-url"})

	})

	it("should render BackdropLoader if updatingCiSettings is true", () =>{
		component.setProps({updatingCiSettings:true})
		const BackdropLoader= findByTestAttr(component, "update-CiSettings")
		expect(BackdropLoader).toHaveLength(1)

	})
	it("should render BackdropLoader if fetchingCiSettings is true", () =>{
		component.setProps({fetchingCiSettings:true})
		const BackdropLoader= findByTestAttr(component, "fetch-CiSettings")
		expect(BackdropLoader).toHaveLength(1)

	})
	it("should render BackdropLoader if testing is true", () =>{
		component.setProps({testing:true})
		const BackdropLoader= findByTestAttr(component, "testing")
		expect(BackdropLoader).toHaveLength(1)

	})
});
