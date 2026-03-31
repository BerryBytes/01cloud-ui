import React from "react";
import { ClusterList, ClusterMenu, ClusterMenuItems, StatusDOM} from "../../../pages/cluster/ClusterList";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { FormControlLabel} from '@material-ui/core';
import NoContentImage from '../../../components/nocontentimagecontainer/NoContentImage';

configure({ adapter: new Adapter() });

const history = {push : jest.fn()}

const clusterList= [{ id:1, status: "imported", region: "Mumbai", provider: "gcp", cluster_version: "1.17.12-gke.1501", cluster_name:"test", type:"imported", vpc_name: "test" }]

const clusterDetails = {
    "id": 473,
    "createdat": "2021-09-06T05:56:43.73579Z",
    "UpdatedAt": "2021-12-01T05:03:09.768979Z",
    "DeletedAt": null,
    "cluster_name": "gcp40",
    "cluster_version": "",
    "region": "us-east1",
    "zone": "us-east1-b",
    "provider": "gcp",
    "project_id": "",
    "credentials": "",
    "access_key": "",
    "secret_key": "",
    "vpc_name": "",
    "subnet_cidr_range": "",
    "network_cidr": "",
    "network_policy": false,
    "pvc_write_many": false,
    "active": false,
    "status": "package-installing",
    "type": "imported",
    "tls": "",
    "nfs_detail": null,
    "regional_cluster": false,
    "remove_default_node_pool": false,
    "node_group_count": 0,
    "node_group_detail": null,
    "organization_id": 6,
    "cluster": {
        "id": 279,
        "createdat": "2021-09-06T05:56:43.722669Z",
        "UpdatedAt": "2021-09-07T06:02:03.562961Z",
        "DeletedAt": null,
        "name": "gcp40",
        "context": "",
        "configPath": "/data/config/berrybytes/e1dd8283-29ab-4f5b-a02e-4abcf5262301",
        "token": "",
        "region": "us-east1",
        "provider": "gcp",
        "project_name": "",
        "zone": "us-east1-b",
        "dns_id": 105,
        "labels": "",
        "nodes": 0,
        "pv_capacity": 20,
        "weight": 10,
        "attributes": "",
        "ArgoServerUrl": "",
        "PrometheusServerUrl": "",
        "cloud_storage": {
            "region": "us-east-1",
            "provider": "aws",
            "access_key": "Raman@12345@!",
            "secret_key": "fdasfda"
        },
        "image_registry_id": 158,
        "active": false,
        "organization_id": 6,
        "total_memory": 30720,
        "provision_percentage": 0.7,
        "cluster_request": null,
        "cluster_request_id": 0
    },
    "cluster_id": 279
}

const clusterPackageStatus = {
	olm:{
		"status": "not-installed",
		"namespace": "olm",
		"pod_log": null
	},
	velero: {
		"status": "not-installed",
		"namespace": "velero",
		"pod_log": null
	}

}

const setup = (props) => {
	const testProps = {
		classes: {},
		getClusterList: jest.fn(),
		clusterList,
		clusterDetails,
		clusterPackageStatus,
		history,
		exportUrl: "",
		getClusterDetails: jest.fn(),
		destroyingCluster:jest.fn(),
		destroyCluster: jest.fn(),
		applyTerraform: jest.fn(),
		exportWorkflow:jest.fn(),
		applyingTerraform:jest.fn(),
		deleteCluster: jest.fn(),
		clearClusterInfo:jest.fn(),
		clearNewClusterData:jest.fn(),
		handleHistoryClick: jest.fn(),
		...props
	};
	return shallow(<ClusterList t={() => ""} {...testProps} />);
};

describe("ClusterList component", () => {
	let component
	beforeEach(() =>{
		component = setup()
		component.setProps({
			clusterList
		});
	})

	it("should render the main component without error", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should call component will recive props", () =>{
		jest.useFakeTimers();
		component.instance().exportRef = {current:{click: jest.fn()}}
		component.setProps({exportUrl: "url"})
		component.setProps({destroyingCluster : null, applyingTerraform: null})
		expect(setTimeout).toHaveBeenCalled();
		
	})

	it("should display 'Clusters' header without error", () => {
		const wrapper = findByTestAttr(component, "clusters-title");
		expect(wrapper.length).toBe(1);
	});

	it("should render search field",() => {
		const searchField = findByTestAttr(component,"search-field");

		expect(searchField).toHaveLength(1);
	});

	it("on search field handleSearchChange, searchTextTemp state should be updated", () => {
		const searchField = findByTestAttr(component,"search-field");

		searchField.props().handleSearchChange("test");

		expect(component.state().searchTextTemp).toBe("test");
	});

	it("on search field handleSearch, searchText state should be updated", () => {
		const searchField = findByTestAttr(component,"search-field");

		searchField.props().handleSearch("abc");

		component.update();

		expect(component.state().searchText).toBe("abc");

		expect(component.find(NoContentImage)).toHaveLength(1);
	});

	it("should display the 'IMPORT' button", () => {
		const wrapper = findByTestAttr(component, "import-btn");
		expect(wrapper.length).toBe(1);
	});

	it("simulating click event for 'IMPORT' button", () => {
		const mockCall = jest.fn();
		component.instance().handleImportCluster = mockCall();
		const wrapper = findByTestAttr(component, "import-btn");
		wrapper.simulate("click");
		expect(mockCall).toHaveBeenCalled();
	});



	it("should not display the 'Active' button if cluster list is empty", () => {
		component.setProps({clusterList: []})
		const wrapper = findByTestAttr(component, "active-btn");
		expect(wrapper.length).toBe(0);
	});

	it("should not display the 'Destroy' button if cluster list is empty", () => {
		component.setProps({clusterList: []})
		const wrapper = findByTestAttr(component, "destroyed-btn");
		expect(wrapper.length).toBe(0);
	});

	it("should display the no-cluster grid if no clusters are present", () => {
		component.setProps({clusterList: []})
		const wrapper = findByTestAttr(component, "no-cluster-grid");
		expect(wrapper.length).toBe(1);
	});

	it("should display the 'Active' button if cluster list not empty", () => {
		const wrapper = findByTestAttr(component, "active-btn");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleListFilterClick on Active button click", () => {
		const wrapper = findByTestAttr(component, "active-btn");
		wrapper.props().onClick()
		expect(component.state().currentView).toBe(1)
	});

	it("should show skeletons if cluster list is empty", () =>{
		component.setProps({clusterList: null})
		const skeleton = findByTestAttr(component, "skeleton")
		expect(skeleton.length).toBe(3)
	})

	it("should display the 'Destroy' button if cluster list not empty", () => {
		const wrapper = findByTestAttr(component, "destroyed-btn");
		expect(wrapper.length).toBe(1);
	});

	it("should call handleListFilterClick on Destroy button click", () => {
		const wrapper = findByTestAttr(component, "destroyed-btn");
		wrapper.props().onClick()
		expect(component.state().currentView).toBe(2)
	});

	it("'Active' button should be selected if currentView == 1", () => {
		component.setState({ currentView: 1 });
		const wrapper = findByTestAttr(component, "active-btn");
		expect(wrapper.props().variant).toBe("default");
	});

	it("'Destroyed' button should be selected if currentView == 2", () => {
		component.setProps({
			clusterList: [{ status: "active", provider: "gcp" }],
		});
		component.setState({ currentView: 2 });
		const wrapper = findByTestAttr(component, "destroyed-btn");
		expect(wrapper.props().variant).toBe("default");
	});

	it("should destroy the cluster card correctly", () => {
		const wrapper = findByTestAttr(component, "cluster-card");
		expect(wrapper.length).toBe(1);
	});

	it("should only display active clusters when 'Active' selected", () => {
		component.setState({ currentView: 1 });
		component.setProps({
			clusterList: [
				{ status: "active" },
				{ status: "active" },
				{ status: "destroyed" },
				{ status: "destroyed" },
				{ status: "destroyed" },
			],
		});
		const wrapper = findByTestAttr(component, "cluster-card");
		expect(wrapper.length).toBe(2);
	});

	it("should only display destroyed clusters when 'Destroyed' selected", () => {
		component.setState({ currentView: 2 });
		component.setProps({
			clusterList: [
				{ status: "active" },
				{ status: "active" },
				{ status: "destroyed" },
				{ status: "destroyed" },
				{ status: "destroyed" },
			],
		});
		const wrapper = findByTestAttr(component, "cluster-card");
		expect(wrapper.length).toBe(3);
	});

	it("should render BackdropLoader on deleting cluster", () =>{
		component.setProps({deletingCluster: true})
		const backDropLoader = findByTestAttr(component, "delete-cluster")
		expect(backDropLoader.length).toBe(1)
	})

	it("should render BackdropLoader on destroying cluster", () =>{
		component.setProps({destroyingCluster: true})
		const backDropLoader = findByTestAttr(component, "destroy-cluster")
		expect(backDropLoader.length).toBe(1)
	})

	it("should render BackdropLoader on fetching cluster", () =>{
		component.setProps({fetchingClusterList: true})
		const backDropLoader = findByTestAttr(component, "fetch-cluster")
		expect(backDropLoader.length).toBe(1)
	})

	it("should render BackdropLoader on exporting cluster", () =>{
		component.setProps({exportingCluster: true})
		const backDropLoader = findByTestAttr(component, "export-cluster")
		expect(backDropLoader.length).toBe(1)
	})

	it("should render BackdropLoader on applyingTerraform", () =>{
		component.setProps({applyingTerraform: true})
		const backDropLoader = findByTestAttr(component, "apply-form")
		expect(backDropLoader.length).toBe(1)
	})

	it("should render ClusterInfo component when mode is 2 and call updatePackage", () =>{
		component.setState({ mode : 2})
		const clusterInfo = findByTestAttr (component, "cluster-info")
		expect(clusterInfo.length).toBe(1)
		clusterInfo.props().updatePackage()
	})

	it("should render ClusterInfo component when mode is 2 and call afterInstall", () =>{
		component.setState({ mode : 2})
		const clusterInfo = findByTestAttr (component, "cluster-info")
		expect(clusterInfo.length).toBe(1)
		clusterInfo.props().afterInstall()
		expect(component.state().mode).toBe(1)
	})

	it("should call handleInfoMenuClick on action button click", () =>{
		component.setState({ mode : 2})
		const actionButton = findByTestAttr (component, "action-button")
		actionButton.props().onClick({currentTarget : "action"})
		expect (component.state().anchorElInfo).toBe("action")
	})

	it("should call handleInfoMenuClose", () =>{
		component.setState({ mode: 2})
		const wrapper = findByTestAttr(component, "simple-menu")
		wrapper.props().onClose()
		expect(component.state().anchorElInfo).toBe(null)
	})

	it("should render ClusterImportPopup and call importClusterEditDisagree", () =>{
		component.setState({ importClusterEditPopup : true})
		const importPopup = findByTestAttr(component, "import-popup")
		expect(importPopup.length).toBe(1)
        importPopup.props().closeHandler()
		expect(component.state().importClusterEditPopup).toBeFalsy()
	})

	it("should render ClusterImportPopup and call importClusterEditAgree ", () =>{
		component.setState({ importClusterEditPopup : true})
		const importPopup = findByTestAttr(component, "import-popup")
        importPopup.props().successHandler(clusterList)
		expect(component.state().importClusterEditPopup).toBeFalsy()
		expect(component.state().mode).toBe(2)
		expect(component.state().currentCluster).toBe(clusterList)
		expect(component.state().currentClusterId).toBe(clusterList.id)
		expect(component.state().currentClusterName).toBe(clusterList.cluster_name)
	})

	it("should call handleEditDisAgreeHandler and update state isEditPopupOpen to false", () =>{
		const wrapper = findByTestAttr(component, "confirm")
		wrapper.props().handleDisAgree()
		expect(component.state().isEditPopupOpen).toBeFalsy()

	})

	it("should call handleEditAgreeHandler and update state isEditPopupOpen to false", () =>{
		const wrapper = findByTestAttr(component, "confirm")
		wrapper.props().handleAgree()
		expect(component.state().isEditPopupOpen).toBeFalsy()

	})

	it("should call handleDestroyDisAgreeHandler and update state isDestroyPopupOpen to false", () =>{
		const wrapper = findByTestAttr(component, "delete-popup")
		wrapper.props().handleDisAgree()
		expect(component.state().isDestroyPopupOpen).toBeFalsy()

	})

	it("should call handleDestroyAgreeHandler and update state isDestroyPopupOpen to false", () =>{
        component.setState({currentCluster: clusterDetails})
		component.setProps({clusterPackageStatus: {velero:{...clusterPackageStatus.velero}, olm: {...clusterPackageStatus.olm, status:"installed"} }})
		let wrapper = findByTestAttr(component, "delete-popup")
		wrapper.props().handleAgree()

		component.setProps({clusterPackageStatus: clusterPackageStatus})
		wrapper = findByTestAttr(component, "delete-popup")
		wrapper.props().handleAgree()
		
		component.setState({currentCluster: {}})
		wrapper = findByTestAttr(component, "delete-popup")
		wrapper.props().handleAgree()
		expect(component.state().isDestroyPopupOpen).toBeFalsy()

		component.setProps({clusterPackageStatus: clusterPackageStatus})
		component.setState({filteredPackages: clusterDetails})
		wrapper = findByTestAttr(component, "delete-popup")
		wrapper.props().handleAgree()

        component.setState({currentCluster: {...clusterDetails, type:"created", status: "applied"}})
        wrapper = findByTestAttr(component, "delete-popup")
		wrapper.props().handleAgree()	

		component.setState({currentCluster: {...clusterDetails, type:"created"}})
        wrapper = findByTestAttr(component, "delete-popup")
		wrapper.props().handleAgree()
	})

	it("should call handleAgreeHandler on ConfirmDeletePopup", () =>{
		const deletePopup = findByTestAttr (component, "confirm-delete-popup")
		deletePopup.props().handleAgree()
		expect(component.state().isDeletePopupOpen).toBeFalsy()
		expect(component.state().mode).toBe(0)
        
	})
    
	it("should call handleDisAgreeHandler on ConfirmDeletePopup", () =>{
		const deletePopup = findByTestAttr (component, "confirm-delete-popup")
		deletePopup.props().handleDisAgree()
		expect(component.state().isDeletePopupOpen).toBeFalsy()
        
	})

	it("should call handleHistoryClick on history button click", () =>{
		component.setState({mode:2})
        const wrapper = findByTestAttr(component, "history-button")
		wrapper.props().onClick()
		expect(component.state().mode).toBe(1)

	})

	describe("Cluster Card", () => {
		beforeEach (() =>{
			component.setProps({
				clusterList,
				enableDisableCluster: jest.fn()
			})
		})
		it("should display correct cluster provider", () => {
			component.setState({ currentView: 1 });
			const wrapper = findByTestAttr(component, "cluster-provider");
			expect(wrapper.text()).toBe("testActive<ClusterMenu />");
		});

		it("should display correct cluster name", () => {
			const wrapper = findByTestAttr(component, "cluster-name");
			expect(wrapper.text()).toBe("test");
		});

		it("should call handleViewClusterDetails on cluster name click", () => {
			const wrapper = findByTestAttr(component, "cluster-name");
			wrapper.props().onClick()
			expect(component.state().mode).toBe(2)
		});


		it("should display correct cluster version", () => {
			const wrapper = findByTestAttr(component, "cluster-version");
			expect(wrapper.text()).toBe("1.17.12-gke.1501");
		});

		it("should display correct cluster creation date", () => {
			const wrapper = findByTestAttr(component, "cluster-created");
			expect(wrapper.length).toBe(0);
		});


		it("should display the cluster menu", () => {
			const wrapper = findByTestAttr(component, "cluster-menu");
			expect(wrapper.length).toBe(1);
		});

		it("should call importedClusterEdit on cluster menu click", () =>{
            const clusterMenu = findByTestAttr (component, "cluster-menu")
			clusterMenu.props().handleEditCluster()
			expect(component.state().importClusterEditPopup).toBeTruthy()
		})

		it("should call handleClusterExport on cluster menu click", () =>{
            const clusterMenu = findByTestAttr (component, "cluster-menu")
			clusterMenu.props().handleClusterExport()
		})

		it("should call handleEditCluster on cluster menu click", () =>{
			component.setProps({clusterList: [{...clusterList[0], type: "created"}]})
            const clusterMenu = findByTestAttr (component, "cluster-menu")
			clusterMenu.props().handleEditCluster()
			expect(component.state().isEditPopupOpen).toBeTruthy()
		})

		it("should call handleClusterApply on cluster menu click", () =>{
            const clusterMenu = findByTestAttr (component, "cluster-menu")
			clusterMenu.props().handleClusterApply()
			expect(component.state().isApplyPopupOpen).toBeTruthy()
		})

		it("should call handleClusterDestroy on cluster menu click", () =>{
            const clusterMenu = findByTestAttr (component, "cluster-menu")
			clusterMenu.props().handleClusterDestroy()
			expect(component.state().isDestroyPopupOpen).toBeTruthy()
		})

		it("should call handleClusterDelete on cluster menu click", () =>{
            const clusterMenu = findByTestAttr (component, "cluster-menu")
			clusterMenu.props().handleClusterDelete()
			expect(component.state().isDeletePopupOpen).toBeTruthy()
		})

		it("should call handleHistoryClick on cluster menu click", () =>{
            const clusterMenu = findByTestAttr (component, "cluster-menu")
			clusterMenu.props().handleHistoryClick()
			expect(component.state().mode).toBe(1)
		})

		it("should call handleClusterMenu on cluster menu click", () =>{
            const clusterMenu = findByTestAttr (component, "cluster-menu")
			clusterMenu.props().handleClusterMenu(clusterList)
			expect(component.state().currentCluster).toBe(clusterList)
			expect(component.state().currentClusterId).toBe(clusterList.id)
			expect(component.state().currentClusterName).toBe(clusterList.cluster_name)
		})

		it("should call handleEnableDisAgreeHandler on ConfirmActionPopup", () =>{
			const confirmPopup = findByTestAttr(component, "confirm-popup")
			confirmPopup.props().handleDisAgree()
			expect(component.state().isEnablePopupOpen).toBeFalsy()
			expect(component.state().enableSelection).toBe(null)
			expect(component.state().enableDisableId).toBe(0)

		})

		it("should call handleApplyDisAgreeHandler on ConfirmActionPopup", () =>{
			const confirmPopup = findByTestAttr(component, "confirmPopup")
			confirmPopup.props().handleDisAgree()
			expect(component.state().isApplyPopupOpen).toBeFalsy()
			
		})

		it("should call handleApplyAgreeHandler on ConfirmActionPopup", () =>{
			component.setProps({currentOrganization: {id: 1}})
			const confirmPopup = findByTestAttr(component, "confirmPopup")
			confirmPopup.props().handleAgree()
			expect(component.state().isApplyPopupOpen).toBeFalsy()
			
		})

		it("should call handleEnableAgreeHandler on ConfirmActionPopup", () =>{
			const confirmPopup = findByTestAttr(component, "confirm-popup")
			confirmPopup.props().handleAgree()
			
		})

		it("should call importSuccessHandler on ClusterImportPopup", () =>{
			component.setState({isImportPopupOpen: true})
			const importPopup = findByTestAttr(component, "import-cluster")
			importPopup.props().successHandler(clusterList)
			expect(component.state().isImportPopupOpen).toBeFalsy()
			expect(component.state().mode).toBe(2)
			expect(component.state().currentCluster).toBe(clusterList)
			expect(component.state().currentClusterId).toBe(clusterList.id)
			expect(component.state().currentClusterName).toBe(clusterList.cluster_name)
		})

		it("should call closeImportCluster on ClusterImportPopup", () =>{
			component.setState({isImportPopupOpen: true})
			const importPopup = findByTestAttr(component, "import-cluster")
			importPopup.props().closeHandler()
			expect(component.state().isImportPopupOpen).toBeFalsy()
		})

		it("should call handleCluster_Apply on Apply button click", () =>{
			component.setProps({clusterList: [{...clusterList[0], status: "planned"}]})
			const confirmPopup = findByTestAttr(component, "apply")
			confirmPopup.props().onClick()
			expect(component.state().isImportPopupOpen).toBeFalsy()

		})
		
		it("should call handleEnableDisableCluster ", () =>{
			component.setProps({clusterList: [{...clusterList[0], status: "applied"}]})
			const formControlLabel = component.find(FormControlLabel)
			const switchComp = shallow(formControlLabel.props().control)
			switchComp.props().onChange({target: {checked: true}})
			
		})
		it("should call handleBack on button click", () =>{
			component.setState({mode: 2})
			let buttonBase = findByTestAttr(component, "button-base")
			buttonBase.props().onClick()

			component.setState({mode: 1, currentCluster:clusterDetails})
			buttonBase = findByTestAttr(component, "button-base")
			buttonBase.props().onClick()
		})

	});

	describe('componentDidmount',()=>{
		beforeEach(()=>{
		component = setup({newClusterData:clusterList[0]})
		})

		it("when mode is set to 1",()=>{
			expect(component.state().mode).toBe(1)
			component.unmount()
		})
	})
});

describe("ClusterMenu", () =>{
	const handleHistoryClick= jest.fn()
	const handleClusterDelete= jest.fn()
	const handleClusterApply= jest.fn()
	const handleClusterDestroy = jest.fn()
	const handleClusterExport = jest.fn()
	const handleEditCluster= jest.fn()
	const handleClusterMenu= jest.fn()

    let comp 
    beforeEach(() =>{
     comp = shallow(<ClusterMenu handleHistoryClick={handleHistoryClick} handleClusterDelete={handleClusterDelete} handleClusterApply={handleClusterApply} handleClusterDestroy={handleClusterDestroy} handleClusterExport={handleClusterExport} handleEditCluster={handleEditCluster} handleClusterMenu={handleClusterMenu}/>)
    })

    it("should call handleMenuClose ", () =>{ 
     const menu = findByTestAttr(comp, "menu-close")
     menu.props().onClose()
    })

	it("should call handleHistoryClick ", () =>{
		const menuItems = findByTestAttr (comp, "menu-items")
		menuItems.props().handleHistoryClick()
		expect(handleHistoryClick).toHaveBeenCalled()
	})

	it("should call handleClusterDelete ", () =>{
		const menuItems = findByTestAttr (comp, "menu-items")
		menuItems.props().handleClusterDelete()
		expect(handleClusterDelete).toHaveBeenCalled()
	})

	it("should call handleClusterApply ", () =>{
		const menuItems = findByTestAttr (comp, "menu-items")
		menuItems.props().handleClusterApply()
		expect(handleClusterApply).toHaveBeenCalled()
	})

	it("should call handleClusterExport ", () =>{
		const menuItems = findByTestAttr (comp, "menu-items")
		menuItems.props().handleClusterExport()
		expect(handleClusterExport).toHaveBeenCalled()
	})

	it("should call handleClusterDestroy ", () =>{
		const menuItems = findByTestAttr (comp, "menu-items")
		menuItems.props().handleClusterDestroy()
		expect(handleClusterDestroy).toHaveBeenCalled()
	})

	it("should call handleEditCluster ", () =>{
		const menuItems = findByTestAttr (comp, "menu-items")
		menuItems.props().handleEditCluster()
		expect(handleEditCluster).toHaveBeenCalled()
	})

	it("should call handleClusterMenu ", () =>{
		const icon = findByTestAttr (comp, "icon-button")
		icon.props().onClick({currentTarget: "action"})
		expect(handleClusterMenu).toHaveBeenCalled()
	})
}) 

describe("ClusterMenuItems",() =>{

   const handleHistoryClick= jest.fn()
   const handleEditCluster = jest.fn()
   const handleClusterDelete = jest.fn()
   const handleClusterApply = jest.fn()
   const handleClusterDestroy = jest.fn()
   const handleClusterExport = jest.fn()
   const appliedClusters= ["cluster"]

   let comp
   beforeEach(() =>{
     comp = shallow(<ClusterMenuItems handleHistoryClick={handleHistoryClick} handleEditCluster={handleEditCluster}handleClusterDestroy={handleClusterDestroy} handleClusterDelete={handleClusterDelete} handleClusterExport={handleClusterExport} appliedClusters={appliedClusters} handleClusterApply={handleClusterApply} cluster={clusterList[0]} />)
   })

   it("should call handleHistoryClick on menu item click", () =>{
    const wrapper = findByTestAttr(comp, "history-click")
    wrapper.props().onClick()
   })

   it("should call handleClusterDelete on delete cluster", () =>{
    const wrapper = findByTestAttr(comp, "cluster-delete")
    wrapper.props().onClick()
   })

   it("should call handleClusterApply", () =>{
	comp.setProps({cluster: {...clusterList[0], status: "planned"}})
    const wrapper = findByTestAttr(comp, "apply-cluster")
    wrapper.props().onClick()
   })

   it("should call handleClusterDestroy on destroy cluster", () =>{
	comp.setProps({cluster: {...clusterList[0], type: "created", status: "applied"}})
    let wrapper = findByTestAttr(comp, "destroy-cluster")
    wrapper.props().onClick()

	comp.setProps({cluster: {...clusterList[0], type: "created", status: "package-installed"}})
    wrapper = findByTestAttr(comp, "destroy-cluster")
    wrapper.props().onClick()
   })

   it("should call handleClusterExport on export cluster", () =>{
	comp.setProps({cluster: {...clusterList[0], type: "created", status: "applied"}})
    const wrapper = findByTestAttr(comp, "cluster-export")
    wrapper.props().onClick()
   })

   it("should call handleEditCluster on edit cluster", () =>{
	comp.setProps({cluster: {...clusterList[0], type: "created", status: "applied"}})
    const wrapper = findByTestAttr(comp, "cluster-edit")
    wrapper.props().onClick()
   })

}) 

describe("StatusDOM", () =>{
	let comp
	beforeEach(() =>{
	comp = shallow(<StatusDOM type={clusterList[0].type} status = {clusterList[0].status} />)
	})

	it("when type of cluster is other then imported", () =>{
		comp.setProps({type: "created", status: "destroyed"})
		comp.setProps({type: "created", status: "imported"})
		comp.setProps({type: "created", status: "planned"})
        comp.setProps({type: "created", status: "default"})
	})
})
