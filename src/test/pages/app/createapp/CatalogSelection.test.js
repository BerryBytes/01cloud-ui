import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import ChartCatalogContainer from "../../../../components/chartcatalog/ChartCatalogContainer";
import { findByTestAttr } from "../../../../helpers/utils";
import { CatalogSelection } from "../../../../pages/app/createapp/CatalogSelection";

configure({ adapter: new Adapter() });

const history= {push: jest.fn(), goBack: jest.fn()}
const match= {params:{pId:12}}

const setup = (props = {}) => {
    const initialProps = { classes: {}, history, match };
    let comp = shallow(
        <CatalogSelection {...initialProps} t={() => ""} {...props} />
    );
    return comp;
};

describe("CatalogSelection Component", () => {
    let component

    beforeEach(() => {
        component = setup({})
    });

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render the back button", () => {
        const backButton = findByTestAttr(component, "back-button");
        expect(backButton.length).toBe(1);
    });

    it("should render ChartCatalogContainer component", () => {
        const wrapper = component.find(ChartCatalogContainer)
        expect(wrapper.length).toBe(1);
    });

    it("should render ChartCatalogContainer component with correct props", () => {
        const wrapper = component.find(ChartCatalogContainer)
        expect(wrapper.props().title).toBe("Helm Charts");
    });

    it("should render ChartCatalogContainer component with correct props", () => {
        const chartCatalog= findByTestAttr(component, "helm-catalog")
        chartCatalog.props().onClick({id:1})
    });
});
