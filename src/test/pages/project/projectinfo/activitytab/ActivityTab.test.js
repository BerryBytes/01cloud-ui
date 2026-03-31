import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { ActivityTab } from "../../../../../pages/project/projectinfo/activitytab/ActivityTab";
import { findByTestAttr, getDateInStandardFormat } from "../../../../../helpers/utils"

configure({ adapter: new Adapter() })

const setup = (props, state) => {

    const initialState = {
        currentPage: 1,
        limit: 20,
        selectedAction: "all",
        selectedFromDate: "",
        selectedToDate: "",
        selectedUser: "all",
        selectedModule: "all",
        ...state
    }

    const initialProps = {
        t: jest.fn(),
        classes: {},
        history: {},
        fetchProjectActivities: jest.fn(),
        clearProjectActivities: jest.fn(),
        ...props
    }

    const component = shallow(<ActivityTab {...initialProps} />)
    component.setState({ ...initialState })
    return component
}

const projectActivities = [
    { "id": 13304, "createdat": "2021-05-25T10:03:23.148169Z", "UpdatedAt": "2021-05-25T10:03:23.148169Z", "DeletedAt": null, "user": { "id": 200, "createdat": "2021-04-19T11:56:27.418217Z", "UpdatedAt": "2021-05-26T09:43:34.569548Z", "DeletedAt": null, "first_name": "Suraj", "last_name": "Machamasi", "email": "suraj.machamasi@berrybytes.com", "company": "BerryBytes", "designation": "DevOps", "password": "$2a$10$HNo/9gSjUV34.DoYT4rije1.C3lnrkG9N2hCLiaepq8/gGCEkqyp2", "email_verified": true, "active": true, "is_admin": true }, "user_id": 200, "project": { "id": 392, "createdat": "2020-06-09T11:03:05.644817Z", "UpdatedAt": "2021-05-25T10:02:07.742969Z", "DeletedAt": null, "name": "Berrybytes", "description": "Required", "project_code": "", "tags": null, "cluster_scope": 0, "region": "", "logging": null, "monitoring": null, "base_domain": "", "dedicated_lb": false, "optimize_cost": false, "active": true, "attributes": null, "subscription_id": 33, "image": "https://api.test.01cloud.dev/uploads/image/jpeg/be5d413d-1418-49f2-9706-001bef35363f.jpg", "variables": null, "user_id": 2, "organization_id": 0 }, "project_id": 392, "application": null, "application_id": 1824, "environment": null, "environment_id": 0, "action": "delete", "module": "application", "active": true, "remarks": "asd", "extras": "" },
    { "id": 13301, "createdat": "2021-05-25T10:02:38.494422Z", "UpdatedAt": "2021-05-25T10:02:38.494422Z", "DeletedAt": null, "user": { "id": 200, "createdat": "2021-04-19T11:56:27.418217Z", "UpdatedAt": "2021-05-26T09:43:34.569548Z", "DeletedAt": null, "first_name": "Suraj", "last_name": "Machamasi", "email": "suraj.machamasi@berrybytes.com", "company": "BerryBytes", "designation": "DevOps", "password": "$2a$10$HNo/9gSjUV34.DoYT4rije1.C3lnrkG9N2hCLiaepq8/gGCEkqyp2", "email_verified": true, "active": true, "is_admin": true }, "user_id": 200, "project": { "id": 392, "createdat": "2020-06-09T11:03:05.644817Z", "UpdatedAt": "2021-05-25T10:02:07.742969Z", "DeletedAt": null, "name": "Berrybytes", "description": "Required", "project_code": "", "tags": null, "cluster_scope": 0, "region": "", "logging": null, "monitoring": null, "base_domain": "", "dedicated_lb": false, "optimize_cost": false, "active": true, "attributes": null, "subscription_id": 33, "image": "https://api.test.01cloud.dev/uploads/image/jpeg/be5d413d-1418-49f2-9706-001bef35363f.jpg", "variables": null, "user_id": 2, "organization_id": 0 }, "project_id": 392, "application": null, "application_id": 1823, "environment": null, "environment_id": 3642, "action": "update", "module": "environment", "active": true, "remarks": "asdf", "extras": "" },
    { "id": 13308, "createdat": "2021-05-25T10:02:38.494422Z", "UpdatedAt": "2021-05-25T10:02:38.494422Z", "DeletedAt": null, "user": { "id": 200, "createdat": "2021-04-19T11:56:27.418217Z", "UpdatedAt": "2021-05-26T09:43:34.569548Z", "DeletedAt": null, "first_name": "Suraj", "last_name": "Machamasi", "email": "suraj.machamasi@berrybytes.com", "company": "BerryBytes", "designation": "DevOps", "password": "$2a$10$HNo/9gSjUV34.DoYT4rije1.C3lnrkG9N2hCLiaepq8/gGCEkqyp2", "email_verified": true, "active": true, "is_admin": true }, "user_id": 200, "project": { "id": 392, "createdat": "2020-06-09T11:03:05.644817Z", "UpdatedAt": "2021-05-25T10:02:07.742969Z", "DeletedAt": null, "name": "Berrybytes", "description": "Required", "project_code": "", "tags": null, "cluster_scope": 0, "region": "", "logging": null, "monitoring": null, "base_domain": "", "dedicated_lb": false, "optimize_cost": false, "active": true, "attributes": null, "subscription_id": 33, "image": "https://api.test.01cloud.dev/uploads/image/jpeg/be5d413d-1418-49f2-9706-001bef35363f.jpg", "variables": null, "user_id": 2, "organization_id": 0 }, "project_id": 392, "application": null, "application_id": 1823, "environment": null, "environment_id": 3642, "action": "share", "module": "environment", "active": true, "remarks": "asdf", "extras": "" },
    { "id": 13309, "createdat": "2021-05-25T10:02:38.494422Z", "UpdatedAt": "2021-05-25T10:02:38.494422Z", "DeletedAt": null, "user": { "id": 200, "createdat": "2021-04-19T11:56:27.418217Z", "UpdatedAt": "2021-05-26T09:43:34.569548Z", "DeletedAt": null, "first_name": "Suraj", "last_name": "Machamasi", "email": "suraj.machamasi@berrybytes.com", "company": "BerryBytes", "designation": "DevOps", "password": "$2a$10$HNo/9gSjUV34.DoYT4rije1.C3lnrkG9N2hCLiaepq8/gGCEkqyp2", "email_verified": true, "active": true, "is_admin": true }, "user_id": 200, "project_id": 392, "project": null, "application_id": 1823, "environment": null, "environment_id": 3642, "action": "create", "module": "environment", "active": true, "remarks": "asdf", "extras": "" }
];

describe("Activity Tab Testing", () => {
    let component
    beforeEach(() => {
        component = setup()
    })

    it('should render main component without error', () => {
        const wrapper = findByTestAttr(component, "main-component")
        expect(wrapper.length).toBe(1)
    })

    it('should not render reset button when initial state is not changed', () => {
        component.setState({
            selectedAction: "all",
            selectedFromDate: "",
            selectedToDate: "",
            selectedUser: "all",
            selectedModule: "all"
        })
        const wrapper = findByTestAttr(component, "reset-button")
        expect(wrapper.length).toBe(0)
    })

    it('should render reset button when initial state is changed', () => {
        component.setState({
            selectedAction: "create",
            selectedFromDate: "",
            selectedToDate: "",
            selectedUser: "all",
            selectedModule: "all"
        })
        const wrapper = findByTestAttr(component, "reset-button")
        expect(wrapper.length).toBe(1)
    })

    it('reset button click event', () => {
        component.setState({
            selectedAction: "create",
            selectedFromDate: "",
            selectedToDate: "",
            selectedUser: "all",
            selectedModule: "all"
        })
        const wrapper = findByTestAttr(component, "reset-button")
        wrapper.props().onClick()
        expect(component.state().currentPage).toBe(1)
    })

    it('should render action selector select which can select actions', () => {
        const wrapper = findByTestAttr(component, "action-selector")
        expect(wrapper.length).toBe(1)
    })

    it('on value change of action selector the action should be changed and value should be "create"', () => {
        let wrapper = findByTestAttr(component, "action-selector")
        wrapper.props().onChange(
            {
                target: {
                    value: 'create'
                }
            }
        )
        wrapper = findByTestAttr(component, "action-selector")
        expect(wrapper.props().value).toBe('create')
    })
    it('on value change of module selector, the module should be changed', () => {
        let moduleSelector = findByTestAttr(component, "module-selector")
        moduleSelector.props().onChange(
            {
                target: {
                    value: 'project'
                }
            }
        )
        moduleSelector = findByTestAttr(component, "module-selector")
        expect(moduleSelector.props().value).toBe('project')
    })

    it('should render toDate text field', () => {
        const wrapper = findByTestAttr(component, "toDate-textField")
        expect(wrapper.length).toBe(1)
    })

    it('on value change of toDate the date should be changed and handle date change should be called', () => {
        let wrapper = findByTestAttr(component, "toDate-textField")
        wrapper.props().onChange({
            target: {
                value: "test"
            }
        })
        expect(component.state().currentPage).toBe(1)
    })

    it('should render from Date text field', () => {
        const wrapper = findByTestAttr(component, "fromDate-textField")
        expect(wrapper.length).toBe(1)
    })

    it('on value change of fromDate the date should be changed and handle data change should be called', () => {
        let wrapper = findByTestAttr(component, "fromDate-textField")
        wrapper.props().onChange({
            target: {
                value: "test"
            }
        })
        expect(component.state().currentPage).toBe(1)
    })

    it('should render activity master container', () => {
        component.setProps({
            projectId: 5
        })
        const wrapper = findByTestAttr(component, "activityMaster-container")
        expect(wrapper.length).toBe(1)
    })

    it('activity loader should not be loaded initially', () => {
        const wrapper = findByTestAttr(component, "activity-loader")
        expect(wrapper.length).toBe(0)
    })

    it('activity loader should be loaded only after activityloading is true', () => {
        component.setProps({
            activityLoading: true
        })
        const wrapper = findByTestAttr(component, "activity-loader")
        expect(wrapper.length).toBe(1)
    })

    it('should load skeleton when is loading is true', () => {
        component.setProps({
            isLoading: true
        })
        const wrapper = findByTestAttr(component, "skeleton")
        expect(wrapper.length).toBe(12)
        component.unmount()
    })

    describe('with some project activities', () => {
        beforeEach(() => {
            component.setProps({
                projectActivities
            })
        });

        it('should render inifinte scroll component', () => {
            const wrapper = findByTestAttr(component, "infiniteScroll-component")
            expect(wrapper.length).toBe(1)
        })

        it('inifinte scroll component next function call', () => {
            const wrapper = findByTestAttr(component, "infiniteScroll-component")
            const currentPage = component.state().currentPage
            wrapper.props().next()
            expect(component.state().currentPage).toBe(currentPage + 1)
        })

        it("should pass correct props to InfiniteScroll", () => {
            const infiniteScroll = findByTestAttr(component, "infiniteScroll-component")
            expect(infiniteScroll.props().dataLength).toBe(projectActivities.length);
        });

        it('should not render no project Activities component', () => {
            const wrapper = findByTestAttr(component, "noProjectActivities")
            expect(wrapper.length).toBe(0)
        })

        it('should render project Activities component', () => {
            component.setProps({
                projectActivities: []
            })
            const wrapper = findByTestAttr(component, "noProjectActivities")
            expect(wrapper.length).toBe(1)
        })

        it('should render card data component', () => {
            const wrapper = findByTestAttr(component, "card-data")
            expect(wrapper.length).toBe(projectActivities.length)
        })

        it('should render date component with value', () => {
            const wrapper = findByTestAttr(component, "date-component").at(0)
            expect(wrapper.text()).toBe(getDateInStandardFormat(projectActivities[0].createdat) + " UTC")
        })

        it('should render user component with value', () => {
            const wrapper = findByTestAttr(component, "username").at(0)
            expect(wrapper.text()).toBe(projectActivities[0].user.first_name + ' ' + projectActivities[0].user.last_name)
        })

    })
})