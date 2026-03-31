import React from "react";
import { DomainTab } from "../../../../../../pages/environment/environmentinfo/settingstab/domaintab/DomainTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { AppConstants } from "../../../../../../constants/appconstants";
import DnsPopup from "../../../../../../components/dnspopup/DnsPopup";

configure({ adapter: new Adapter() });

const fetchEnvVariables = jest.fn()
const updateEnvVariables = jest.fn()
const updateDomainStatus = jest.fn()
const updateCustomDomain = jest.fn()
const setup = (props) => {
	let testProps = {
		fetchEnvVariables,
		updateEnvVariables,
		updateDomainStatus,
		updateCustomDomain,
		...props
	};
	return shallow(<DomainTab t={() => ""} {...testProps} />);
};

describe("DomainTab component", () => {
	let component
	beforeEach(() => {
		component = setup({
			environmentDetails: {
				id: 5
			}
		});
	})
	it("should render the main component without errors", () => {
		let wrapper = findByTestAttr(component, "domain-tab-div");
		expect(wrapper.length).toBe(1);
	});

	it("shouldn't render environment status card without necessary props", () => {
		let wrapper = findByTestAttr(component, "env-status-card");
		expect(wrapper.length).toBe(0);
	});

	it("shouldn't render environment domain card without necessary props", () => {
		let wrapper = findByTestAttr(component, "env-domain-card");
		expect(wrapper.length).toBe(0);
	});

	it("shouldn't render environment certificate card without necessary props", () => {
		let wrapper = findByTestAttr(component, "env-certificate-card");
		expect(wrapper.length).toBe(0);
	});

	describe("EnvironmentState props", () => {
		beforeEach(() => {
			component.setProps({
				envRole: {
					name: "Owner"
				},
				environmentVariables: {
					system_variables: { clients_fqdn_temp: "test" },
					user_variables: [],
				},
				environmentState: { state: AppConstants.EnvironmentStatus.Running },
			})
			component.setState({
				domainMode: 0,
				dnsReady: false
			})
		})

		it("should render DnsPopup", () => {
			const wrapper = component.find(DnsPopup)
			expect(wrapper.length).toBe(1)
		})

		it("should render domain-delete-popup", () => {
			const wrapper = findByTestAttr(component, "domain-delete-popup")
			expect(wrapper.length).toBe(1)
		})

		it("domain-delete-popup agree venet", () => {
			const wrapper = findByTestAttr(component, "domain-delete-popup")
			wrapper.props().handleAgree()
			expect(component.state().isDomainNameDeleteConfirmPopupOpen).toBe(false)
		})

		it("domain-delete-popup disagree venet", () => {
			const wrapper = findByTestAttr(component, "domain-delete-popup")
			wrapper.props().handleDisAgree()
			expect(component.state().isDomainNameDeleteConfirmPopupOpen).toBe(false)
		})

		it("DnsPopup close event", () => {
			const wrapper = component.find(DnsPopup)
			wrapper.props().handleClose()
			expect(component.state().dnspopupOpen).toBe(false)
		})

		it("shouldn render environment domain card with environmentState props", () => {
			let wrapper = findByTestAttr(component, "env-domain-card");
			expect(wrapper.length).toBe(1);
		});

		it("shouldn render environment certificate card with environmentState props", () => {
			let wrapper = findByTestAttr(component, "env-certificate-card");
			expect(wrapper.length).toBe(1);
		});

		it("should not render the SET button for custom domain unless authorized", () => {
			let setBtn = findByTestAttr(component, "set-btn");
			expect(setBtn.length).toBe(0);
		});

		it("should render check-dns link", () => {
			let setBtn = findByTestAttr(component, "check-dns");
			expect(setBtn.length).toBe(1);
		});

		it("check-dns link cick event", () => {
			const open = component.state().dnspopupOpen
			let setBtn = findByTestAttr(component, "check-dns");
			setBtn.props().onClick()
			expect(component.state().dnspopupOpen).toBe(!open);
		});

		it("should render the SET button for custom domain if user has role 'Owner'", () => {
			component.setProps({
				environmentVariables: {
					system_variables: { clients_fqdn_temp: "" },
					user_variables: [],
				},
			})
			component.setState({clients_fqdn: ""})
			let setBtn = findByTestAttr(component, "set-btn");
			expect(setBtn.length).toBe(1);
		});

		it("should render menu-btn", () => {
			const wrapper = findByTestAttr(component, "menu-btn")
			expect(wrapper.length).toBe(1)
		})

		it("custom dns menu close event", () => {
			const wrapper = findByTestAttr(component, "custom-dns-menu")
			wrapper.props().onClose()
			expect(component.state().anchorEl).toBe(null)
		})

		it("menu-btn click eventt", () => {
			const wrapper = findByTestAttr(component, "menu-btn")
			wrapper.props().onClick({
				currentTarget: "test"
			})
			expect(component.state().anchorEl).toBe("test")
		})

		it("should render save-btn for domain-mode 1", () => {
			component.setState({
				domainMode: 1
			})
			const saveBtn = findByTestAttr(component, "save-btn")
			expect(saveBtn.length).toBe(1)
		})

		it("should render save-cancel-btn for domain-mode 1", () => {
			component.setState({
				domainMode: 1
			})
			const saveBtn = findByTestAttr(component, "save-cancel-btn")
			expect(saveBtn.length).toBe(1)
		})

		it("save-btn click event", () => {
			component.setState({
				domainMode: 1
			})
			const saveBtn = findByTestAttr(component, "save-btn")
			saveBtn.props().onClick()
			expect(updateCustomDomain).toHaveBeenCalled()
		})

		it("domain input field change event", () => {
			component.setState({
				domainMode: 1
			})
			const field = findByTestAttr(component, "domain-name-field")
			field.props().onChange({
				target: {
					value: "test"
				}
			})
			expect(component.state().domain_name).toBe("test")
		})

		it("save-cancel-btn click event", () => {
			component.setState({
				domainMode: 1
			})
			const saveBtn = findByTestAttr(component, "save-cancel-btn")
			saveBtn.props().onClick()
			expect(component.state().domainMode).toBe(0)
		})

		it("SET Button click event", () => {
			component.setProps({
				environmentVariables: {
					system_variables: { clients_fqdn_temp: "" },
					user_variables: [],
				},
			})
			component.setState({clients_fqdn: ""})
			let setBtn = findByTestAttr(component, "set-btn");
			setBtn.props().onClick()
			expect(component.state().domainMode).toBe(1);
		});

		it("should render custom domain if present", () => {
			component.setProps({
				environmentVariables: {
					system_variables: { clients_fqdn_temp: "customdomain.com" },
				},
			});
			component.setState({ domainMode: 0 });
			let wrapper = findByTestAttr(component, "custom-domain");
			expect(wrapper.length).toBe(1);
		});
	})
});
