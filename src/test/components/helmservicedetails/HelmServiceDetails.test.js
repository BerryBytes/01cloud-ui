import { CardHeader, TableContainer, TableRow } from "@material-ui/core";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import HelmServiceDetails from "../../../components/HelmServiceDetails/HelmServiceDetails";
import { StyledTableCell } from '../../../components/styledtabelcell/StyledTabelCell';

configure({ adapter: new Adapter() });

const serviceDetails = {
    items: [
        {
            spec: {
                type: "ClusterIP",
                ports: [
                    {
                        port: 4400
                    }
                ]
            }
        },
        {
            spec: {
                type: "LoadBalancer",
                ports: [
                    {
                        port: 4400
                    }
                ]
            }
        },
    ]
}

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), history: jest.fn() };
    let comp = shallow(<HelmServiceDetails {...initialProps} {...props} />);
    return comp;
};

describe("Upgrade Form", () => {
    let component

    beforeEach(() => {
        component = setup({
            serviceDetails
        })
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render CardHeader", () => {
        const wrapper = component.find(CardHeader)
        expect(wrapper.length).toBe(1)
    })

    it("should render CardHeader with correct title", () => {
        const wrapper = component.find(CardHeader)
        expect(wrapper.props().title).toBe("Service Details")
    })

    it("should render TableContainer", () => {
        const wrapper = component.find(TableContainer)
        expect(wrapper.length).toBe(1)
    })

    it("should render 7 StyStyledTableCell inside TableRow", () => {
        const wrapper = component.find(TableContainer)
        const row = wrapper.find(TableRow)
        const cells = row.find(StyledTableCell)
        expect(cells.length).toBe(7)
    })

    it("should render StyledTableRow for each service Details", () => {
        const wrapper = component.find(TableContainer)
        const cells = findByTestAttr(wrapper, "data-container")
        expect(cells.length).toBe(serviceDetails.items.length)
    })

    it("should render skeleton ifno serviceDetails", () => {
        component.setProps({
            serviceDetails: null
        })
        const wrapper = component.find(TableContainer)
        const skeleton = findByTestAttr(wrapper, "skeleton")
        expect(skeleton.length).toBe(4)
    })
})