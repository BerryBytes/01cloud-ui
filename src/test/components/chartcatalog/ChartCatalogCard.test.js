import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import ChartCatalogCard from "../../../components/chartcatalog/ChartCatalogCard";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const onClick = jest.fn()
const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn(), onClick };
  return shallow(<ChartCatalogCard {...initialProps} {...props} />);
};

describe("ChartCatalogCard Component", () => {
  let component
  beforeEach(() => {
    component = setup({
      catalog: {
        category: "Infrastructure",
        name: "apache",
        icon: "https://bitnami.com/assets/stacks/apache/img/apache-stack-220x234.png",
        description: "Chart for Apache HTTP Server",
      },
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

  it("should render correct catd title in card header", () => {
    const wrapper = findByTestAttr(component, "card-header");
    expect(wrapper.prop("title")).toBe("apache");
  });

  it("should render the catalog image component", () => {
    const wrapper = findByTestAttr(component, "catalogImage");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct catalog image source", () => {
    const wrapper = findByTestAttr(component, "catalogImage");
    expect(wrapper.prop("src")).toBe(
      "https://bitnami.com/assets/stacks/apache/img/apache-stack-220x234.png"
    );
  });

  it("should render the catalog description component", () => {
    const wrapper = findByTestAttr(component, "catalog-description");
    expect(wrapper.length).toBe(1);
  });

  it("should render the correct catalog description", () => {
    const wrapper = findByTestAttr(component, "catalog-description");
    expect(wrapper.text()).toBe("Chart for Apache HTTP Server");
  });

  it("should render the catalog's category chip component", () => {
    const wrapper = findByTestAttr(component, "category-chip");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct category in the chip component", () => {
    const wrapper = findByTestAttr(component, "category-chip");
    expect(wrapper.prop("label")).toBe("Infrastructure");
  });
});
