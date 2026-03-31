import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import ClusterscanList from "../../../pages/cluster/Clusterscanlist";
import { LabelHandler } from "../../../components/labelHandler/LabelHandler";

configure({ adapter: new Adapter() });

const openDeatils = jest.fn();

const index = 0;
const item = [
    {
        "id": 516,
        "name": "trivy_sbom-2024-08-29 07:32:25",
        "plugin_name": "trivy",
        "namespace": "zerone-1279",
        "status": "error",
        "remarks": "exit status 1",
        "vulnerability_count": 0,
        "createdAt": "2024-08-29T07:32:25.776958Z",
        "time_taken": 0
    }
]

const setup = (props = {}) => {
    const initialProps = {
        index,
        item
    }
    let comp = shallow(<ClusterscanList {...initialProps} {...props}/>);
    return comp;
}

describe("Scaned cluster list", () => {

    let component

    beforeEach(() => {
        component = setup({
            openDeatils,
            index,
            item
        });
    })

    it("should render the main component", () => {
        let wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render cluster list container", () => {
        let wrapper = findByTestAttr(component, "Cluster-scaned-list-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render cluster list container", () => {
        let wrapper = findByTestAttr(component, "cluster-name");
        expect(wrapper.length).toBe(0);
    });

    it("should render cluster list container", () => {
        let wrapper = findByTestAttr(component, "Trivy");
        expect(wrapper.length).toBe(1);
    });

    it("should render cluster list container", () => {
        let wrapper = findByTestAttr(component, "time-taken");
        expect(wrapper.length).toBe(1);
    });

    it("should render cluster list container", () => {
        let wrapper = findByTestAttr(component, "date");
        expect(wrapper.length).toBe(1);
    });

    it("should render cluster list container", () => {
        let wrapper = findByTestAttr(component, "vulnerability-count");
        expect(wrapper.length).toBe(1);
    });

    it("should render clust list labels", () => {
        const wrapper = findByTestAttr(component, "Cluster-scaned-list-container");
        const providers = wrapper.find(LabelHandler);
        expect(providers.length).toBe(4);
    });

})
