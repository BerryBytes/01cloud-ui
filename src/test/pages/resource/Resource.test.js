import React from 'react'
import { configure, shallow } from 'enzyme'
import Adapter from 'enzyme-adapter-react-16'
import { OrganizationResource } from '../../../pages/resource/Resource'
import { findByTestAttr, spaceConversion, coreConversion } from '../../../helpers/utils'
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import { StyledTableCell } from "../../../components/styledtabelcell/StyledTabelCell";

configure({ adapter: new Adapter()})

const deleteResource = jest.fn()
const fetchResources = jest.fn()
const setup = (props,state) => {
    let initialProps = {
        t: jest.fn(),
        classes : {},
        history: {},
        updateBreadcrumb: jest.fn(),
        deleteResource,
        fetchResources,
        ...props
    }

    let component = shallow(<OrganizationResource {...initialProps} />)
    component.setState({...state})
    return component
}

const resourceList = [{
    id: 10,
    name: "Resource 1",
    memory: 10,
    cores: 10,
    weight: "10",
    active: true
}]

describe("Resource Component",() => {
    let component
    beforeEach(() => {
        component = setup()
    }) 

    it('Should render main component without any errors', () => {
        const wrapper = findByTestAttr(component, "main-component")
        expect(wrapper.length).toBe(1)
    })

    it('Should render list container typography', () => {
        const wrapper = findByTestAttr(component, "typography")
        expect(wrapper.length).toBe(1)
    })

    it('Should render create resource', () => {
        const wrapper = findByTestAttr(component, "createresource-button")
        expect(wrapper.length).toBe(1)
    })

     it('Should set isCreateEditpopupOpen true on create resource button click', () => {
        const wrapper = findByTestAttr(component, "createresource-button")
        wrapper.props().onClick()
        expect(component.state().isCreateEditPopupOpen).toBe(true)
        expect(component.state().editId).toBe(0)
    })

    it("should render tickets table with atleast 6 TableCell", () => {
        const wrapper = findByTestAttr(component, "table-data");
        const head = wrapper.find(TableHead);
        const rows = head.find(TableRow);
        const row = rows.find(StyledTableCell);
        expect(row.length).toBe(6);
    });

    it('should not render resource data if no resource data is present', () => {
        const wrapper = findByTestAttr(component, "resourceTable-data")
        expect(wrapper.length).toBe(0)
    })

    it('popup should not be opended intially', () => {
        const wrapper = findByTestAttr(component, "confirm-popup")
        expect(wrapper.props().open).toBeFalsy()
    })

    it('if delete popup is true then only popup should be opened', () => {
        component.setState({
            isDeletePopupOpened: true
        })
        const wrapper = findByTestAttr(component, "confirm-popup")
        expect(wrapper.props().open).toBeTruthy()
    })

    it('when disagree is clicked then then popup should not be visisble', () => {
        let wrapper = findByTestAttr(component, "confirm-popup")
        wrapper.props().handleDisAgree()
        wrapper = findByTestAttr(component, "confirm-popup")
        expect(wrapper.props().open).toBeFalsy()
    })

    it('when agree is clicked then then delete function should be called', () => {
        const deletePopupAgreeHandler = jest.fn()
        component.instance().deletePopupAgreeHandler = deletePopupAgreeHandler
        let wrapper = findByTestAttr(component, "confirm-popup")
        wrapper.props().handleAgree()
        wrapper = findByTestAttr(component, "confirm-popup")
        expect(wrapper.props().open).toBeFalsy()
        expect(deletePopupAgreeHandler).toHaveBeenCalled()
    })

    it('when agree is clicked then then call deleteResource ', () => {
        let wrapper = findByTestAttr(component, "confirm-popup")
        wrapper.props().handleAgree()
        wrapper = findByTestAttr(component, "confirm-popup")
        expect(wrapper.props().open).toBeFalsy()
        expect(deleteResource).toHaveBeenCalled()
    })

    it('initially the deleting loader should not appear', () => {
        const wrapper = findByTestAttr(component, "deleting-resource")
        expect(wrapper.length).toBe(0)
    })

    it('initially the fetching loader should not appear', () => {
        const wrapper = findByTestAttr(component, "fetching-resource")
        expect(wrapper.length).toBe(0)
    })

    it('should render deleting loader', () => {
        component.setProps({
            executingDeleteResource: true
        })
        const wrapper = findByTestAttr(component, "deleting-resource")
        expect(wrapper.length).toBe(1)
    })

    it('should render fetching loader', () => {
        component.setProps({
            fetchingResources: true
        })
        const wrapper = findByTestAttr(component, "fetching-resource")
        expect(wrapper.length).toBe(1)
    })

    it('initially the create popup should not appear', () => {
        const wrapper = findByTestAttr(component, "create-popup")
        expect(wrapper.length).toBe(0)
    })

    describe('when create popup is open', () => {
        beforeEach(() => {
            component = setup({
                resourceList
            });
            component.setState({
                isCreateEditPopupOpen: true
            })
        })

        it('the create popup should appear once popup open is true', () => {
            const wrapper = findByTestAttr(component, "create-popup")
            expect(wrapper.length).toBe(1)
        })

        it('on Clicking cancel handle should set editId to 0 and isCreateEditPopupOpento false ', () => {
            let wrapper = findByTestAttr(component, "create-popup")
            wrapper.props().onClose()
            expect(component.state().isCreateEditPopupOpen).toBe(false)
            expect(component.state().editId).toBe(0)
        })

        it('on Clicking close icon cancel should be called', () => {
            const handleCancel = jest.fn()
            component.instance().handleCancel = handleCancel
            let wrapper = findByTestAttr(component, "close-icon")
            wrapper.props().onClick()
            expect(handleCancel).toHaveBeenCalled()
        })

        it('should load edit resource if edit id is greater than 0',() => {
            component.setState({
                editId : 2
            })
            const edit = findByTestAttr(component, "edit-resource")
            expect(edit.length).toBe(1)

            const create = findByTestAttr(component, "create-resource")
            expect(create.length).toBe(0)
        })

        it('handleCreateEditSuccess call should call fetchResources api',() => {
            component.setState({
                editId : 2
            })
            const edit = findByTestAttr(component, "edit-resource")
            edit.props().handleCreateEditSuccess()
            expect(fetchResources).toHaveBeenCalled()

        })

        it('should load create resource if edit id is equal to 0 and edit should be hidden',() => {
            component.setState({
                editId :0
            })
            const edit = findByTestAttr(component, "edit-resource")
            expect(edit.length).toBe(0)

            const create = findByTestAttr(component, "create-resource")
            expect(create.length).toBe(1)
        })

    })

    describe('When Data is Populated', () => {
        beforeEach(() => {
            component = setup();
            component.setProps({
                resourceList
            })
        })

        it('should render resource data if resource data is present', () => {
            const wrapper = findByTestAttr(component, "resourceTable-data")
            expect(wrapper.length).toBe(1)
        })

        it('should render resouce name component with text Resource 1', () => {
            const wrapper = findByTestAttr(component, "resource-name")
            expect(wrapper.text()).toBe(resourceList[0].name)
        })

        it('should render resouce memory component with text 10MB', () => {
            const wrapper = findByTestAttr(component, "resource-memory")
            expect(wrapper.text()).toBe(spaceConversion(resourceList[0].memory))
        })

        it('should render resouce cores component with 0.01 CPU', () => {
            const wrapper = findByTestAttr(component, "resource-cores")
            expect(wrapper.text()).toBe(coreConversion(resourceList[0].cores))
        })

        it('should render resource weight component with 10', () => {
            const wrapper = findByTestAttr(component, "resource-weight")
            expect(wrapper.text()).toBe(resourceList[0].weight)
        })

        it('should render active component when active',() => {
            const wrapper = findByTestAttr(component, "active-status")
            expect(wrapper.length).toBe(1)
        })

        it('should not render inactive component', () => {
            const wrapper = findByTestAttr(component, "inactive-status")
            expect(wrapper.length).toBe(0)
        })

        it('should not render active component when active',() => {
            component.setProps({
                resourceList: [{
                    ...resourceList,
                    active: false
                }]
            })
            const wrapper = findByTestAttr(component, "active-status")
            expect(wrapper.length).toBe(0)
        })

        it('should render inactive component', () => {
            component.setProps({
                resourceList: [{
                    ...resourceList,
                    active: false
                }]
            })
            const wrapper = findByTestAttr(component, "inactive-status")
            expect(wrapper.length).toBe(1)
        })

        it('should render edit button component', () => {
            const wrapper = findByTestAttr(component, "edit-button")
            expect(wrapper.length).toBe(1)
        })

        it('on clicking edit button handle edit should set isCreateEditPopupOpen to true', () => {
            const wrapper = findByTestAttr(component,"edit-button")
            wrapper.props().onClick()
            expect(component.state().isCreateEditPopupOpen).toBe(true)
        })

        it('should render delete button component', () => {
            const wrapper = findByTestAttr(component, "delete-button")
            expect(wrapper.length).toBe(1)
        })

        it('on clicking delete button should set isDeletePopupOpened to true', () => {
            const wrapper = findByTestAttr(component,"delete-button")
            wrapper.props().onClick()
            expect(component.state().isDeletePopupOpened).toBe(true)
        })
    })
}) 