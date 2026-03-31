import React from "react";
import { Clusterworkflow } from "../../../pages/cluster/ClusterWorkflow";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const handleClusterApply = jest.fn()
const getWorkflows = jest.fn()
const getWorkflowLog = jest.fn()
const clearClusterWorkflows = jest.fn()

const clusterDetails = {
	id:1,
	cluster_name:"test",
	status: "active",
	provider: "gcp",
	type: "imported"
}

const clusterWorkflows = [{Name:"cluser", Workflow:{Name:"name"}}]
const clusterWorkflowLog = [{}]

const setup = (props) => {
	const testProps = {
		classes: {},
		handleClusterApply,
		clusterDetails,
		clusterWorkflows,
		getWorkflows,
		getWorkflowLog,
		clusterWorkflowLog,
		clearClusterWorkflows,
		clusterId: 1,
		clusterWorkflowsLoaded:false

	}
	return shallow(<Clusterworkflow t={() => ""} {...props} {...testProps} />);
};

describe("ClusterWorkflow Component", () => {
	let component
	beforeEach(() =>{
      component = setup()
	})
	
	it("should render the main component without fail", () => {
		let wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it(" should render componentWillReceiveProps", () => {
		const clusterWorkflow = [{Name:"cluser-demo", Workflow:{Name:"name", Status: {Phase: "pending"}}}]
        component.setProps({clusterWorkflows: clusterWorkflow, clusterWorkflowsLoaded: true})
		component.unmount()
	})

	it("should render the cluster websocket component", () => {
		let wrapper = findByTestAttr(component, "cluster-ws");
		expect(wrapper.length).toBe(1);
	});

	it("shouldn't render the 'Apply' button if cluster status is not planned", () => {
		let wrapper = findByTestAttr(component, "apply-button");
		expect(wrapper.length).toBe(0);
	});
	it("should render the 'Apply' button if cluster is planned", () => {
		component.setProps({clusterDetails : {...clusterDetails, status: "planned"}})
		let wrapper = findByTestAttr(component, "apply-button");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleApplyTerraform on 'Apply' button click", () =>{
		const appliedClusters= [{id:1}]
		component.setProps({clusterDetails : {...clusterDetails, status: "planned"}, appliedClusters: appliedClusters})
		const button = findByTestAttr (component, "apply-button")
		button.props().onClick()
	})

	it("shouldn't render the infinite scroll component if clusterWorkflows is empty", () => {
		component.setProps({clusterWorkflows : []})
		let wrapper = findByTestAttr(component, "infinite-scroll");
		expect(wrapper.length).toBe(0);
	});

	it("should render the infinite scroll component if clusterWorkflows is not empty", () => {
		component = setup({ clusterWorkflows: [{}] });
		let wrapper = findByTestAttr(component, "infinite-scroll");
		expect(wrapper.length).toBe(1);
	});

	it("should call loadMore on infinite Scroll", () => {
		let wrapper = findByTestAttr(component, "infinite-scroll");
		wrapper.props().next()
	});

	it("should render correct number of cluster history data card", () => {
		let wrapper = findByTestAttr(component, "data-card");
		expect(wrapper.length).toBe(1);
	});

	it("should call fetchWorkflowLogs on CicdCard ", () =>{
		let wrapper = findByTestAttr(component, "data-card");
        wrapper.props().fetchWorkflowLogs()

       component.setProps({clusterWorkflowLog: []})
		wrapper = findByTestAttr(component, "data-card");
        wrapper.props().fetchWorkflowLogs()
	})

	it("should call handleShowLog on CicdCard", () =>{
		let wrapper = findByTestAttr(component, "data-card");
        wrapper.props().handleShowLog()
		expect(component.state().openLogPopup).toBeTruthy()
	})
	
	it("should call handleCloseLogPopup on CicdLogsPopup ", () => {
		let wrapper = findByTestAttr(component, "data-card");
		wrapper.props().handleShowLog()
		expect(component.state().openLogPopup).toBeTruthy()
        wrapper = findByTestAttr(component, "cicd-popup")
		wrapper.props().handleClose()
		expect(component.state().openLogPopup).toBeFalsy()
		expect(component.state().currentWorkflowName_Log).toBe('')
		expect(component.state().currentWorkflowLogStep).toBe(null)
		expect(component.state().currentWorkFlowIsStale).toBeFalsy()
	})

	it("should render the skeletons when clusterWorkflows data hasn't been fetched yet", () => {
		component.setProps({clusterWorkflows: null})
		let wrapper = findByTestAttr(component, "card-skeleton");
		expect(wrapper.length).toBe(5);
	});

	it("should render the 'No history image' when clusterWorkflows is empty", () => {
		component.setProps({clusterWorkflows: []})
		let wrapper = findByTestAttr(component, "no-history");
		expect(wrapper.length).toBe(1);
	});

	it("should render Back Drop Loader if clusterWorkflow is being fetched", () =>{
		component.setProps({fetchingClusterWorkflows: true})
		const loader = findByTestAttr(component, "loader")
		expect(loader.length).toBe(1)
	})
});
