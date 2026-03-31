import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { ClusterImportEndpoints } from "../../../pages/cluster/ClusterImportEndpoints"

configure({ adapter: new Adapter() });

const updateClusterRepo = jest.fn()

const setup = (props = {}) => {
    const initialProps = {
        classes: {},
        ...props,
        updateClusterRepo,
        updatingRepoDetails: false,
    }

    let component = shallow(
        <ClusterImportEndpoints {...initialProps} t={() => ""} />
    )

    return component
}

describe("ClusterImportEndpoints component", () => {
    let component;
    beforeEach(() => {
        component = setup({})
    })

    it("should render card container", () => {
        const wrapper = findByTestAttr(component, "card-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render card header", () => {
        const wrapper = findByTestAttr(component, "card-header")
        expect(wrapper.length).toBe(1)
    })

    it("should render Image Repo service field", () => {
        const wrapper = findByTestAttr(component, "image-repo-service")
        expect(wrapper.length).toBe(1)
        wrapper.props().onChange({target:{name:"test-data"}, currentTarget:{getAttribute:jest.fn()}})
    })

    it("should render Image Repo project field", () => {
        const wrapper = findByTestAttr(component, "image-repo-project")
        expect(wrapper.length).toBe(1)
        wrapper.props().onChange({target:{name:"test-data"}, currentTarget:{getAttribute:jest.fn()}})
    })

    it("should render Image Repo username field", () => {
        const wrapper = findByTestAttr(component, "image-repo-username")
        expect(wrapper.length).toBe(1)
        wrapper.props().onChange({target:{name:"test-data"}, currentTarget:{getAttribute:jest.fn()}})
    })

    it("should render Image Repo password field", () => {
        const wrapper = findByTestAttr(component, "image-repo-password")
        expect(wrapper.length).toBe(1)
        wrapper.props().onChange({target:{name:"test-data"}, currentTarget:{getAttribute:jest.fn()}})
    })

    it("should render update button", () => {
        const wrapper = findByTestAttr(component, "update-button")
        expect(wrapper.length).toBe(1)
    })

    it("update button click should call updateClusterRepo", () => {
        const wrapper = findByTestAttr(component, "update-button")
        wrapper.props().onClick()
        expect(updateClusterRepo).toHaveBeenCalled()
    })

    it("should render BackdropLoader while updating repo details", () =>{
       component.setProps({updatingRepoDetails:true})
       const loader = findByTestAttr(component, "loader")
       expect(loader).toHaveLength(1)
    })
})