import React from "react";
import { ClusterInfo } from "../../../pages/cluster/ClusterInfo";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr, getDateInStandardFormat } from "../../../helpers/utils";
import NodeGroup  from "../../../pages/cluster/NodeGroup";
import ClusterPackage from "../../../pages/cluster/clusterpackage";

configure({ adapter: new Adapter() });

const clearClusterInfo = jest.fn()
const getClusterDetails = jest.fn()

const setup = () => {
	const testProps = {
		classes: {},
		clusterDetails: { cluster: {}, provider: "gcp" },
		clusterId:12,
		getClusterDetails,
		clearClusterInfo
	};
	return shallow(<ClusterInfo t={() => ""} {...testProps} />);
};

describe("ClusterInfo component", () => {
	const component = setup();
	let cd = { cluster: {}, provider: "gcp" };

	it("should render the main component without error", () => {
		const wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	describe("Cluster Info Card", () => {
		it("should render the cluster info card", () => {
			const wrapper = findByTestAttr(component, "cluster-info");
			expect(wrapper.length).toBe(1);
		});

		it("should display correct cluster version", () => {
			component.setProps({
				clusterDetails: { ...cd, cluster_version: 32 },
			});
			const wrapper = findByTestAttr(component, "cluster-version");
			expect(wrapper.props().rowValue).toBe(32);
		});

		it("should display correct cluster region", () => {
			component.setProps({
				clusterDetails: {
					...cd,
					type: "imported",
					cluster: { region: "region1" },
				},
			});
			
			const wrapper = findByTestAttr(component, "cluster-region");
			expect(wrapper.props().rowValue).toBe("region1");
		});

		it("should display correct cluster provider", () => {
			component.setProps({
				clusterDetails: { ...cd, provider_name: "gcp" },
			});
			const wrapper = findByTestAttr(component, "cluster-provider");
			expect(wrapper.props().rowValue).toBe("gcp");
		});


		it("should display correct cluster creation date", () => {
			component.setProps({
				clusterDetails: {
					...cd,
					createdat: "2020-11-08T12:27:35.422126Z",
				},
			});
			const wrapper = findByTestAttr(component, "cluster-created");
			expect(wrapper.props().rowValue).toBe(
				getDateInStandardFormat("2020-11-08T12:27:35.422126Z")
			);
		});
	});

	describe("Project Info Card", () => {
		it("should render the project info card", () => {
			const wrapper = findByTestAttr(component, "project-info");
			expect(wrapper.length).toBe(1);
		});






		it("should display correct Zone", () => {
			component.setProps({ clusterDetails: { ...cd, zone: ["zone1"] } });
			const wrapper = findByTestAttr(component, "project-zone");
			expect(wrapper.props().rowValue).toBe("zone1");
		});


	});

	describe("Imported Cluster Info Card", () => {
		it("should not render the imported info card if cluster is not imported", () => {
			const wrapper = findByTestAttr(component, "cluster-imported");
			expect(wrapper.length).toBe(0);
		});

		it("should render the imported info card if cluster is imported", () => {
			component.setProps({ clusterDetails: { ...cd, type: "imported" } });
			const wrapper = findByTestAttr(component, "cluster-imported");
			expect(wrapper.length).toBe(1);
		});

		it("should display correct cluster zone", () => {
			component.setProps({
				clusterDetails: {
					...cd,
					type: "imported",
					cluster: { zone: "zone1" },
				},
			});
			const wrapper = findByTestAttr(component, "imported-zone");
			expect(wrapper.props().rowValue).toBe("zone1");
		});



	});

	it("shouldn't render NodeGroup component if cluster is imported", () => {
		component.setProps({
			clusterDetails: {
				...cd,
				cluster: {
					dns_id: 1,
					image_registry_id: 1,
				},
				type: "imported",
			},
		});
		const nodeGroup = component.find(NodeGroup)
		expect(nodeGroup.length).toBe(0)
	})

	it("should render NodeGroup component if cluster is not imported", () => {
		component.setProps({
			clusterDetails: {
				...cd,
				cluster: {
					dns_id: 1,
					image_registry_id: 1,
				},
				type: "",
				node_group_count: 1
			},
		});
		const nodeGroup = component.find(NodeGroup)
		expect(nodeGroup.length).toBe(1)
	})

	it("should display the DNS setup card if cluster's dns id < 0", () => {
		component.setProps({ clusterDetails: { cluster: { dns_id: -1 } } });
		const wrapper = findByTestAttr(component, "cluster-dns");
		expect(wrapper.length).toBe(1);
	});

	it("should display the Package installation component for imported cluster ", () => {
		component.setProps({
			clusterDetails: {
				...cd,
				cluster: {
					dns_id: 1,
					image_registry_id: 1,
				},
				type: "imported",
			},
		});
		const wrapper = component.find(ClusterPackage)
		expect(wrapper.length).toBe(1);
	});

	it("should render cluster registry", () =>{
		component.setProps({ clusterDetails:{cluster:{id: 1}}})
		const wrapper = findByTestAttr(component, "cluster-registry");
	expect(wrapper.length).toBe(1);
	})

	it("shouldn't render cluster registry", () =>{
		component.setProps({ clusterDetails:null})
		const wrapper = findByTestAttr(component, "cluster-registry");
	expect(wrapper.length).toBe(0);
	})

	it("should call clearClusterInfo on component unmount", () =>{
		component.unmount()
		expect(clearClusterInfo).toHaveBeenCalled()
	})

	it("should call getClusterDetails when clusterId is greater then 0", () =>{
		expect(getClusterDetails).toHaveBeenCalled()
	})

	it("should render BackdropLoader while cluster Details is being fetched", () => {
		component.setProps({fetchingClusterDetails:true})
		const loader= findByTestAttr(component, "loader")
        expect(loader).toHaveLength(1)
	})

});
