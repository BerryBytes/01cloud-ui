import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import ResourceCatalogCard from "../../../../pages/operators/resources/ResourceCatalogCard"
import { findByTestAttr } from "../../../../helpers/utils";

configure({ adapter: new Adapter() });

const onClick = jest.fn()
const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), onClick };
    return shallow(<ResourceCatalogCard {...initialProps} {...props} />);
};

describe("ResourceCatalogCard Component", () => {
    let component
    beforeEach(() => {
        component = setup({
            resource: {
                category: "Infrastructure",
                displayName: "apache",
                description: "Chart for Apache HTTP Server",
            },
            imgUrl: "https://bitnami.com/assets/stacks/apache/img/apache-stack-220x234.png"
        });
    })

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("Main container click event", () => {
        const wrapper = findByTestAttr(component, "main-container");
        wrapper.props().onClick()
        expect(onClick).toHaveBeenCalled();
    });

    it("should render the card header component", () => {
        const wrapper = findByTestAttr(component, "card-header");
        expect(wrapper.length).toBe(1);
    });

    it("should render the resource image component", () => {
        const wrapper = findByTestAttr(component, "resourceImage");
        expect(wrapper.length).toBe(1);
    });

    it("should render correct resource image source", () => {
        const wrapper = findByTestAttr(component, "resourceImage");
        expect(wrapper.prop("src")).toBe(
            "https://bitnami.com/assets/stacks/apache/img/apache-stack-220x234.png"
        );
    });

    it("should render the resource description component", () => {
        const wrapper = findByTestAttr(component, "resource-description");
        expect(wrapper.length).toBe(1);
    });

    it("should render the correct resource description", () => {
        const wrapper = findByTestAttr(component, "resource-description");
        expect(wrapper.text()).toBe("Chart for Apache HTTP Server");
    });
});