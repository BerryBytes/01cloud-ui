import React from "react";
import { RegionSelection } from "../../../../pages/app/createapp/RegionSelection";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";
import { CreateApp_TemplateTypes } from '../../../../constants/enums'

configure({ adapter: new Adapter() });

const clearOperatorDetails = jest.fn()
const fetchGITOrgRepos = jest.fn()
const history= {goBack: jest.fn()}
const fetchGITOrganizations = jest.fn()
const fetchGITRepos = jest.fn()
const fetchClusterList= jest.fn()
const createApplication = jest.fn()
const fetchChartDetailById = jest.fn()
const clearProjectDetails= jest.fn()
const clearPluginDetails = jest.fn()
const match = { params: { tType: CreateApp_TemplateTypes.helm.toString(), plugId:12} }
const fetchOperatorDetails = jest.fn()
const fetchPluginDetailsById = jest.fn()
const fetchProjectDetails = jest.fn()

const setup = (props) => {
	const testProps = {
		classes: {},
		pluginDetails: { name: "node", image: "image-src" },
		projectDetails:{id:1},
		match,
		currentOrganization:{id:123},
		clusterList:[{name:"sample"}],
		regions: [],
		fetchPluginsListAction: jest.fn(),
		fetchRegionListAction: jest.fn(),
		clearPluginDetails,
		clearProjectDetails,
		clearOperatorDetails,
		fetchGITOrgRepos,
		fetchGITOrganizations,
		fetchProjectDetails,
		fetchChartDetailById,
		fetchGITRepos,
		fetchClusterList,
		createApplication,
		fetchOperatorDetails,
		fetchPluginDetailsById,
		history,
		...props
	};
	return shallow(<RegionSelection t={() => ""} {...testProps} />);
};

describe("Region Selection component", () => {
	let component
	beforeEach(()=>{
		component = setup();
	})

	it("should render the main component without error", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("when params tType is operator", () =>{
		component = setup({match:{params:{tType: CreateApp_TemplateTypes.op.toString(), plugId:"argo__12"}}})
		expect(fetchOperatorDetails).toHaveBeenCalled()

		component = setup({match:{params:{tType: CreateApp_TemplateTypes.op.toString(), plugId:"x"}}})

	})

	it("when params tType is not equal to  container Registry", () =>{
		component = setup({match:{params:{tType: CreateApp_TemplateTypes.git.toString()}}})
		expect(fetchPluginDetailsById).toHaveBeenCalled()

		component = setup({match:{params:{tType: CreateApp_TemplateTypes.cr.toString()}}})

	})

	it("should call fetchProjectDetails with specific plugin Id ", () =>{
		component = setup({match:{params:{pId:1}}})
		expect(fetchProjectDetails).toHaveBeenCalled()
	})

	it("should render component will receive props", () =>{
		component.setProps({projectDetails:{id:12}, regions:["us-east"]})
		component.unmount()
		expect(clearPluginDetails).toHaveBeenCalled()
		expect(clearProjectDetails).toHaveBeenCalled()
	})
	it("should display the selected plugin's image", () => {
		component.setState({ selectedTemplateType: 1 });
		const wrapper = findByTestAttr(component, "plugin-image");
		expect(wrapper.length).toBe(1);
	});

	it("should display correct plugin's name", () => {
		component.setState({ selectedTemplateType: 1 });
		const wrapper = findByTestAttr(component, "plugin-name");
		expect(wrapper.text()).toBe("node");
	});

	it("should render input field for App's name and call handleAppNameOnBlur", () => {
		const wrapper = findByTestAttr(component, "name-input");
		expect(wrapper.length).toBe(1);
		wrapper.props().onBlur()
		component.setState({isappFeildError:true})
	});

	it("should render input field for App's name", () => {
		const wrapper = findByTestAttr(component, "name-input");
		expect(wrapper.length).toBe(1);
	});

	it("should render input field for App's name and call handletextFeildsOnChange on app name change", () => {
		const appName = findByTestAttr(component, "name-input");
		expect(appName.length).toBe(1);
		appName.props().onChange({target:{value:"app-test"}})
	});

	it("should render select input for repository type", () => {
		component.setState({selectedTemplateType:2})
		const wrapper = findByTestAttr(component, "repo-type");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleRepoTypeDropDownChange on changing repos", () => {
		component.setState({selectedTemplateType:2})
		const wrapper = findByTestAttr(component, "repo-type");
		wrapper.props().onChange({target: {value:-1}})
		component.setState({selectedRepositoryType:-1})

		wrapper.props().onChange({target: {value: 1}})
		expect(fetchGITOrganizations).toHaveBeenCalled()

		wrapper.props().onChange({target: {value: 2}})
		expect(fetchGITRepos).toHaveBeenCalled()
	});

	it("should render 'No Organization' div if no organization could be fetched", () => {
		component.setState({ selectedRepositoryType: 1 });
		component.setProps({ gitOrganizations: [] });
		const wrapper = findByTestAttr(component, "no-org");
		expect(wrapper.length).toBe(1);
	});

	it("should render organizations selection input if organizations found", () => {
		component.setState({selectedRepositoryType: 1})
		component.setProps({ gitOrganizations: [{ login: "my-git-org" }] });
		const wrapper = findByTestAttr(component, "org-list");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleOrgSelect on changing organization", () => {
		component.setState({selectedRepositoryType: 1})
		component.setProps({ gitOrganizations: [{ login: "my-git-org", name:"test-org" }] });
		let selectOrg = findByTestAttr(component, "org-list");
		selectOrg.props().onChange("e","test-org")

		component.setProps({ gitOrganizations: [{ login: "my-git-org", name:"test-org" }] });
		selectOrg = findByTestAttr(component, "org-list");
		selectOrg.props().onChange("e","test-org1")
	});

	it("should render 'No Repositories' div if no personal repositories could be fetched", () => {
		component.setState({ selectedRepositoryType: 2 });
		component.setProps({ gitRepos: [] });
		const wrapper = findByTestAttr(component, "no-repo");
		expect(wrapper.length).toBe(1);
	});

	it("should render repositories selection input if repositories found", () => {
		component.setState({selectedRepositoryType: 2})
		component.setProps({ gitRepos: [{ name: "my-git-repo" }] });
		const wrapper = findByTestAttr(component, "repo-list");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleRepoSelect on selecting new repos", () => {
		component.setState({selectedRepositoryType: 2})
		component.setProps({ gitRepos: [{ name: "my-git-repo" }] });
		let repos = findByTestAttr(component, "repo-list");
		repos.props().onChange("e", "my-git-repo")
		component.setState({selectedRepository:"my-git-repo"})

		component.setProps({ gitRepos: [{ name: "my-git-repo" }] });
		repos = findByTestAttr(component, "repo-list");
		repos.props().onChange("e", "my-repo")
		component.setState({selectedRepository:""})

	});

	it("should render select input for region selection", () => {
		const wrapper = findByTestAttr(component, "region-list");
		expect(wrapper.length).toBe(1);
	});

	it("should render select input for region selection and call handleDropDownOnChange", () => {
		const region = findByTestAttr(component, "region-list");
		expect(region.length).toBe(1);
		region.props().onChange({target:{value:"Select Region"}})
		component.setState({region:"Select Region", isDropDownFeildError:true})

		region.props().onChange({target:{value:"us-east"}})
		component.setState({region:"us-east", isDropDownFeildError:false, dropDownErrorMessage:""})
	});

	it("should render region list correctly, as available", () => {
		component.setProps({ regions: ["Munbai", "California"] });
		const wrapper = findByTestAttr(component, "region-item");
		expect(wrapper.length).toBe(2);
	});

	it("should render 'CREATE APP' button without fail", () => {
		component.setState({appName:"test-app",selectedTemplateType:4})
		let wrapper = findByTestAttr(component, "create-btn");
		expect(wrapper.length).toBe(1);

		component.setState({appName:"test-app",selectedTemplateType:1, selectedRepositoryType:1, isappFeildError:false, region:"us-east", selectedOrg:"test-org", selectedRepository:"test-repo"})
		wrapper = findByTestAttr(component, "create-btn");
		expect(wrapper.length).toBe(1);

	});

	it("should call handleCreateApp while creating app", () => {
		component.setState({selectedTemplateType:3})
		let app = findByTestAttr(component, "create-btn");
		app.props().onClick()
		expect(createApplication).toHaveBeenCalled()

		component.setState({selectedTemplateType:4})
		app = findByTestAttr(component, "create-btn");
		app.props().onClick()
		expect(createApplication).toHaveBeenCalled()

		component.setState({selectedTemplateType:1})
		app = findByTestAttr(component, "create-btn");
		app.props().onClick()
		expect(createApplication).toHaveBeenCalled()

	});

	it("simulate click event on the 'CREATE APP' button", () => {
		const mockCall = jest.fn();
		component.instance().handleCreateApp = mockCall;
		const wrapper = findByTestAttr(component, "create-btn");
		wrapper.simulate("click");
		expect(mockCall).toHaveBeenCalled();
	});

	it("should render ButtonBase and call handleBack function on Back Icon click", () => {
		const backButton = findByTestAttr(component, "backButton");
		expect(backButton.length).toBe(1);
	});

	it("should render select input for cluster selection and call handleClusterOnChange", () =>{
		component.setState({region:"us-east",selectedTemplateType: 1})
		const cluster= findByTestAttr(component, "cluster-list")
		cluster.props().onChange({target:{value:"Select Cluster"}})
		component.setState({selectedCluster:"Select Cluster", isClusterDropDownError:true})

		cluster.props().onChange({target:{value:"Sample"}})
		component.setState({selectedCluster:"Sample", isClusterDropDownError:false, clusterDropDownErrorMessage:""})

	}) 
});
