import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import ChartCatalogContainer from '../../../../../components/chartcatalog/ChartCatalogContainer'
import { ChartCatalogTab } from "../../../../../pages/organization/organizationinfo/chartcatalogtab/ChartCatalogTab"

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = {
        classes: {},
        ...props,
    }

    let component = shallow(
        <ChartCatalogTab {...initialProps} t={() => ""} />
    )

    return component
}

describe("ChartCatalogTab component", () => {
    let component;
    beforeEach(() => {
        component = setup({})
    })

    it("should render ChartCatalogContainer", () => {
        const wrapper = component.find(ChartCatalogContainer)
        expect(wrapper.length).toBe(1)
    })
})