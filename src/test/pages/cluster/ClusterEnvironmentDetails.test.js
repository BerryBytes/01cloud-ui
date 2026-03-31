import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { ClusterEnvironmentDetails } from "../../../pages/cluster/ClusterEnvironmentDetails";
import {
    TableHead,
    TableBody
  } from "@material-ui/core";
  import { StyledTableCell, StyledTableRow } from "../../../components/styledtabelcell/StyledTabelCell";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter()});

const history= {push:jest.fn()}
const getClusterEnvDetails= jest.fn()

jest.mock('react-router-dom', () => ({
    useHistory: () => ({
      push: jest.fn()
    }),}))

const setup = () => {
    const initialProps = {
        classes : {},
        clusterEnvData: null,
        getClusterDetails: jest.fn(),
        history
    }

    let component = shallow(
        <ClusterEnvironmentDetails {...initialProps} t={() => ""} />
    )

    return component
}

const setupMount = (props) => {
    const initialProps = {
        classes : {},
        clearClusterEnvDetails:jest.fn(),
        getClusterEnvDetails,
        ...props
    }

    return mount(
        <ClusterEnvironmentDetails {...initialProps} t={() => ""} />
    )
}

describe('Cluster Env Details unit Test',() => {
    let component 
    beforeEach(() =>{
      component = setup();
    })

    it('should render card component without error', () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1)
    })

    it('should render if there is no data', () => {
        component.setProps({ clusterEnvData : null})

        const wrapper = findByTestAttr(component, "no-env");
        expect(wrapper.length).toBe(1)
    })

    it("should render tickets table with atleast 3 TableCell", () => {
        const wrapper = findByTestAttr(component, "table-data");
        const head = wrapper.find(TableHead);
        const rows = head.find(StyledTableRow);
        const row = rows.find(StyledTableCell);
        expect(row.length).toBe(3);
    });

    it("should call goToEnv and redirect to specific environment", () => {
        component.setProps({ clusterEnvData :[{ID:12,name:"test-cluster"}]})
        const wrapper = findByTestAttr(component, "table-data");
        const head = wrapper.find(TableBody);
        const rows = head.find(StyledTableRow);
        const row = rows.find(StyledTableCell);
        const button= findByTestAttr(row, "redirect-env-button")
        button.props().onClick()
    });

    it("should call handleExpandClick and setIsExpanded to true", () =>{
        const card = findByTestAttr(component, "card-header")
        const iconButton = shallow(card.props().action)
        iconButton.props().onClick()
    })

    it("should render BackdropLoader while ClusterEnvDetails is being fetched", () =>{
        component.setProps({fetchingClusterEnvDetails:true})
        const loader= findByTestAttr(component, "loader")
        expect(loader).toHaveLength(1)
    })
  
    describe('When Data is Populated', () => {
        beforeEach(() => {
            component = setup();
            component.setProps({ clusterEnvData :{ID:12,name:"test-cluster"}})
        })
    
        it('should not render if there is data', () => {
            const wrapper = findByTestAttr(component, "no-env");
            expect(wrapper.length).toBe(0)
        })
    })

    describe("mount event", () =>{
        let comp
        beforeEach(() =>{
         comp= setupMount()
        })
        it("should call getClusterEnvDetails", () =>{
            const card = findByTestAttr(comp, "card-header").first()
            const iconButton = shallow(card.props().action)
            act(() =>{
                iconButton.props().onClick()
            })
            comp.update()
            expect(getClusterEnvDetails).toHaveBeenCalled()
        })
        
    })
})