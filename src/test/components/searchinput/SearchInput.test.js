import React from "react";
import { Search, SearchRow } from "../../../components/searchinput/SearchInput";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const updateHeaderOnSearch = jest.fn()
const fetchSearchResult = jest.fn()

jest.useFakeTimers();
jest.spyOn(global, "setTimeout");

const setup = () => {
	const testProps = {
		classes: {
			icon: "withI18nextTranslation(Search)-icon-16",
			input: "withI18nextTranslation(Search)-input-17",
			popover: "withI18nextTranslation(Search)-popover-18",
			searchImg: "withI18nextTranslation(Search)-searchImg-19",
			resultList: "withI18nextTranslation(Search)-resultList-20",
		},
		t: jest.fn(),
		fetchSearchResult,
		updateHeaderOnSearch,
		searchResult: { projects: [], applications: [], environments: [] },
	};
	return shallow(<Search {...testProps} />);
};

describe("Search Box", () => {
	let searchComponent

	beforeEach(() =>{
		searchComponent = setup();
	})

	it("should render the search box without any error", () => {
		const searchBox = findByTestAttr(searchComponent, "search-box");
		expect(searchBox.length).toBe(1);
	});

	it("should render the search box and call handleOnChange and update state with passed value " , () => {
		const searchBox = findByTestAttr(searchComponent, "search-box");
		expect(searchBox.length).toBe(1);
		searchBox.props().onChange({target: {value: "test-value"}})
		jest.runAllTimers();
	});

	it("should render the search box and call handleOnChange with no value passed" , () => {
		const searchBox = findByTestAttr(searchComponent, "search-box");
		expect(searchBox.length).toBe(1);
		searchBox.props().onChange({target: {value: ""}})
	});

	it("should render the no-result popup if no result found", () => {
		let grid = findByTestAttr(searchComponent, "no-result-grid");
		expect(grid.length).toBe(1);
	});

	it("should render results Menuitems if results found", () => {
		searchComponent.setProps({
			searchResult: {
				projects: ["testP"],
				applications: ["testA"],
				environments: ["testE"],
			},
		});
		let grid = findByTestAttr(searchComponent, "no-result-grid");
		expect(grid.length).toBe(0);
	});

	it("should render 2 projects list items after search", () => {
		searchComponent.setProps({
			searchResult: {
				projects: ["testP", "testP2"],
				applications: [],
				environments: [],
			},
		});
		const projectItem = findByTestAttr(searchComponent, "pro-menu-item");
		expect(projectItem.length).toBe(2);
	});

	it("should call getSubscriptionName if projects length is not empty", ()=>{
		searchComponent.setProps({
			searchResult: {
				projects: [{name:"testP", subscription_id:1}],
				applications: [],
				environments: [],
			},
			subscriptionList: [{id:1, name:"starter"}]
		});
		const searchRow = findByTestAttr(searchComponent, "search-row")
		expect(searchRow.length).toBe(1);
		searchRow.props().handleResultClick()
	})

	it("should call handleClose on closing Popover", () =>{
		const simplePopover = findByTestAttr(searchComponent, "simple-popover")
		simplePopover.props().onClose()
	})

	it("should display the 'Projects' header if projects found after search", () => {
		searchComponent.setProps({
			searchResult: {
				projects: ["testP", "testP2"],
				applications: [],
				environments: [],
			},
		});
		const proHeader = findByTestAttr(searchComponent, "pro-header");
		expect(proHeader.length).toBe(1);
	});

	it("should not display the 'Projects' header if no projects found after search", () => {
		searchComponent.setProps({
			searchResult: {
				projects: [],
				applications: [],
				environments: [],
			},
		});
		const proHeader = findByTestAttr(searchComponent, "pro-header");
		expect(proHeader.length).toBe(0);
	});

	it("should render 2 apps list items after search", () => {
		searchComponent.setState({ mode: 1 });
		searchComponent.setProps({
			searchResult: {
				projects: [],
				applications: ["testA", "testA2"],
				environments: [],
			},
		});
		searchComponent.update();
		const projectItem = findByTestAttr(searchComponent, "app-menu-item");
		expect(projectItem.length).toBe(2);
	});

	it("should display the 'Applications' header if applications found after search", () => {
		searchComponent.setProps({
			searchResult: {
				projects: [],
				applications: ["app"],
				environments: [],
			},
		});
		const appHeader = findByTestAttr(searchComponent, "app-header");
		expect(appHeader.length).toBe(1);
	});

	it("should not display the 'Applications' header if no applications found after search", () => {
		searchComponent.setProps({
			searchResult: {
				projects: [],
				applications: [],
				environments: [],
			},
		});
		const appHeader = findByTestAttr(searchComponent, "app-header");
		expect(appHeader.length).toBe(0);
	});

	it("should render 3 environment list items after search", () => {
		searchComponent.setState({ mode: 2 });
		searchComponent.setProps({
			searchResult: {
				projects: [],
				applications: [],
				environments: ["e1", "e2", "e3"],
			},
		});
		searchComponent.update();
		const projectItem = findByTestAttr(searchComponent, "env-menu-item");
		expect(projectItem.length).toBe(3);
	});

	it("should display the 'Environments' header if environments found after search", () => {
		searchComponent.setProps({
			searchResult: {
				projects: [],
				applications: [],
				environments: ["my environment"],
			},
		});
		const envHeader = findByTestAttr(searchComponent, "env-header");
		expect(envHeader.length).toBe(1);
	});

	it("should not display the 'Environments' header if no environments found after search", () => {
		searchComponent.setProps({
			searchResult: {
				projects: [],
				applications: [],
				environments: [],
			},
		});
		const envHeader = findByTestAttr(searchComponent, "env-header");
		expect(envHeader.length).toBe(0);
	});
});

describe("Search Row",() =>{
	let comp
	const handleResultClick= jest.fn()
	beforeEach(() =>{
	comp= shallow(<SearchRow name = "test" handleResultClick = {handleResultClick}/>);	
	})
	it("should call handleResultClick", () =>{
        const linkTo= findByTestAttr(comp, "link-to")
		linkTo.props().onClick()
		expect(handleResultClick).toHaveBeenCalled()
	})

})
