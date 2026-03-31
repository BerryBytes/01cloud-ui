import React from "react";
import { PluginSelection } from "../../../../pages/app/createapp/PluginSelection";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";

configure({ adapter: new Adapter() });

const history= {push: jest.fn()}
const clearPlugInListData= jest.fn()

const setup = () => {
	const testProps = {
		classes: {},
		match: { params: { pId: "1037", tType: "1" } },
		fetchPluginsListAction: jest.fn(),
		currentOrgRole: {},
		history,
		currentOrganization: {id: 120},
		clearPlugInListData
	};
	return shallow(<PluginSelection t={() => ""} {...testProps} />);
};

describe("Plugin Selection component", () => {
	let component
	beforeEach(() =>{
		component = setup();

	})

	it("should render the main component without error", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should render 'Select Plugin' label without error", () => {
		const wrapper = findByTestAttr(component, "select-label");
		expect(wrapper.length).toBe(1);
	});

	it("should render skeletons when loading/no plugins available", () => {
		const wrapper = findByTestAttr(component, "loading-skeleton");
		expect(wrapper.length).toBe(8);
	});

	it("should render the No-plugin grid if there are no plugins available", () => {
		component.setProps({
			pluginsList: [],
		});
		const wrapper = findByTestAttr(component, "no-plugin-grid");
		expect(wrapper.length).toBe(1);
	});

	it("should render correct plugins as available", () => {
		component.setProps({
			pluginsList: ["p1", "p2"],
		});
		const wrapper = findByTestAttr(component, "plugin-grid");
		expect(wrapper.length).toBe(2);
	});

	it("should render plugin name correctly", () => {
		component.setProps({
			pluginsList: [{ name: "plugin_name" }],
		});
		const wrapper = findByTestAttr(component, "plugin-name");
		expect(wrapper.text()).toBe("plugin_name");
	});

	it("should render plugin description correctly", () => {
		component.setProps({
			pluginsList: [
				{ description: "This is a test plugin description." },
			],
		});
		const wrapper = findByTestAttr(component, "plugin-desc");
		expect(wrapper.text()).toBe("This is a test plugin description.");
	});

	it("should render plugin image without error", () => {
		component.setProps({
			pluginsList: [{ image: "image-src" }],
		});
		const wrapper = findByTestAttr(component, "plugin-img");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleSearch while searching for plugin ", () =>{
		const searchBox= findByTestAttr(component, "search-box")
		searchBox.props().handleSearch()
	})

	it("should call handleSearchChange and set state search to searched plugin ", () =>{
		const searchBox= findByTestAttr(component, "search-box")
		searchBox.props().handleSearchChange()
		component.setState({search:"node"})
	})
	it("should call handlePluginClick on plugin click ", () =>{
		component.setProps({
			pluginsList: [{ image: "image-src",id:1 }],
		});
		const plugin= findByTestAttr(component, "plugin-click")
		plugin.props().onClick()
	})

	it("should call fetchMorePlugins on infinite scroll", () =>{
		component.setProps({
			pluginsList: [{ image: "image-src" }],
		});
		const infiniteScroll = findByTestAttr(component, "more-plugins")
        infiniteScroll.props().next()
	})

	it("should call resetFilters on reset button click", () =>{
		component.setProps({
			pluginsList: [{ image: "image-src" }],
		});
		component.setState({search:"plugin"})
		const reset = findByTestAttr(component, "reset")
        reset.props().onClick()
	})

	it("should call clearPlugInListData on component unmount",() =>{
		component.unmount()
		expect(clearPlugInListData).toHaveBeenCalled()
	})
	it("should render ButtonBase and call goBack function", () =>{
		component.setProps({history:{goBack: jest.fn()}})
		const backButton = findByTestAttr(component, "backButton")
		expect(backButton).toHaveLength(1)
	})

});
