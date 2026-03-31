import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { UserPermissionTab } from "../../../../../../pages/project/projectinfo/settingstab/users&permissionstab/UserPermissionsTab";
import { findByTestAttr } from "../../../../../../helpers/utils"
import { TableHead } from "@material-ui/core";
import { TableCellStyled as StyledTableCell , StyledTableRow} from '../../../../../../components/styledtabelcell/StyledTabelCell';
import CustomButton from '../../../../../../components/custombutton/CustomButton';

configure({ adapter : new Adapter() })

const avatarSrc = "./Images/profile_image.png";
const usersListInProject = [
    { "createdat": "2021-05-17T05:05:45.671101Z", "id": 420, "active": true, "application": null, "application_id": 0, "email": "suraj.machamasi@berrybytes.com", "environment": null, "environment_id": 0, "group": null, "group_id": 0, "project": null, "project_id": 392, "user": { "createdat": "2021-04-19T11:56:27.418217Z", "id": 200, "active": true, "company": "BerryBytes", "designation": "DevOps", "email": "suraj.machamasi@berrybytes.com", "email_verified": true, "first_name": "Suraj", "is_admin": true, "last_name": "Machamasi" }, "user_id": 200, "user_role": {"createdat":"2020-05-01T13:01:55.722511Z","DeletedAt":null,"id":1,"UpdatedAt":"2020-05-01T13:01:55.722511Z","active":true,"code":1,"description":"Admin role","name":"Admin"},"user_role_id":1},
    { id: 6},

];
const projectRole = { "id": 1,"createdat":"2020-05-01T13:01:55.722511Z","UpdatedAt":"2020-05-01T13:01:55.722511Z","DeletedAt":null,"name":"Admin","code":1,"description":"Admin role","active":true};

const setup = (props, state) => {
    const initialProps = {
        t: jest.fn(),
        classes: {},
        usersListInProject,
        projectRole,
        ...props
    }

    let component = shallow(<UserPermissionTab {...initialProps} />)
    component.setState({ ...state })
    return component
}

describe('User Permission Tab', () => {
    let component

    beforeEach(() => {
        component = setup()
    })

    it('should render main component without error', () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it('should render add user button', () => {
        const wrapper = findByTestAttr(component, "add-user-button")
        expect(wrapper.length).toBe(1)
    })

    it("should render TableContainer with 5 table cells", () => {
        const wrapper = findByTestAttr(component, "details-table");
        const head = wrapper.find(TableHead);
        const row = head.find(StyledTableRow)
        const cell = row.find(StyledTableCell)
        expect(cell.length).toBe(5)
    });

    it('should render data container', () => {
        const wrapper = findByTestAttr(component, "data-container")
        expect(wrapper.length).toBe(usersListInProject.length)
    })

    it('should render avatar with image source', () => {
        const wrapper = findByTestAttr(component, "avatar").first()
        expect(wrapper.props().src).toBe(avatarSrc)
    })

    it('should render name and the name should be "Suraj Machamasi "', () => {
        const wrapper = findByTestAttr(component, "name").first()
        expect(wrapper.text()).toBe("Suraj Machamasi ")
    })

    it('should render email and the email should be "suraj.machamasi@berrybytes.com"', () => {
        const wrapper = findByTestAttr(component, "email").first()
        expect(wrapper.text()).toBe("suraj.machamasi@berrybytes.com")
    })

    it('should render role and the role should be "Admin"', () => {
        const wrapper = findByTestAttr(component, "role").first()
        expect(wrapper.text()).toBe("Admin")
    })

    it('should render action cell since his role is Admin', () => {
        const wrapper = findByTestAttr(component, "action").first()
        expect(wrapper.length).toBe(1)
    })

    it('should not  render no user component when data is present', () => {
        const wrapper = findByTestAttr(component, "no-user-component")
        expect(wrapper.length).toBe(0)
    })

    it('should set userIdToBEDeleted to param value on clicking delete user', () => {
        const wrapper = findByTestAttr(component, "action").first()
        wrapper.props().onClick()
        expect(component.state().userIdToBeDeleted).toBe(usersListInProject[0].id)
    })

    it('should call delete function once delete user is clicked', () => {
        const handleDeleteUser = jest.fn()
        component.instance().handleDeleteUser = handleDeleteUser
        const wrapper = findByTestAttr(component, "action").first()
        wrapper.props().onClick()
        expect(handleDeleteUser).toHaveBeenCalled()
    })

    it('should set isAddUserPopupOpened to truthy value on clicking add user', () => {
        const wrapper = findByTestAttr(component, "add-user-button")
        const addButton = wrapper.find(CustomButton)
        addButton.props().onClick(3)
        expect(component.state().isAddUserPopupOpened).toBeTruthy()
    })

    it('should render no user component when data is not present', () => {
        component.setProps({
            usersListInProject: []
        })
        const wrapper = findByTestAttr(component, "no-user-component")
        expect(wrapper.length).toBe(1)
    })

     it('should not render add user button when role is read', () => {
         component.setProps({
             projectRole: {
                ...projectRole,
                name : "Read"
            }  
         })
         const wrapper = findByTestAttr(component, "add-user-button")
         expect(wrapper.length).toBe(0)
     })

     it('should not render delete button when role is read', () => {
        component.setProps({
            projectRole: {
               ...projectRole,
               name : "Read"
           }  
        })
        const wrapper = findByTestAttr(component, "action")
        expect(wrapper.length).toBe(0)
    })

    it('should not render add user popup initially',() => {
        const wrapper = findByTestAttr(component, "add-user-popup")
        expect(wrapper.props().open).toBe(0)
    })

    it('should not render delete user popup initially',() => {
        const wrapper = findByTestAttr(component, "delete-user-popup")
        expect(wrapper.props().open).toBe(0)
    })

    it('should render add user popup',() => {
        component.setState({
            isAddUserPopupOpened: 1
        })
        const wrapper = findByTestAttr(component, "add-user-popup")
        expect(wrapper.props().open).toBe(1)
    })

    it('should render delete user popup',() => {
        component.setState({
            isDeleteUserPopupOpened: 1
        })
        const wrapper = findByTestAttr(component, "delete-user-popup")
        expect(wrapper.props().open).toBe(1)
    })
})