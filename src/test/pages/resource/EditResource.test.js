import React from 'react';
import { configure, shallow } from 'enzyme'
import Adapter from 'enzyme-adapter-react-16'
import { EditResource } from '../../../pages/resource/EditResource'
import { findByTestAttr } from '../../../helpers/utils';

configure({ adapter : new Adapter() })
const editResourceApiCall = jest.fn()
const setup = (props) => {
    const initialProps = {
        classes : {},
        editResourceApiCall,
        fetchResourceData: jest.fn(),
        history: jest.fn(),
        handleCreateEditSuccess: jest.fn(),
        ...props
    }

    const component = shallow(<EditResource {...initialProps} t={() => ""} history={{}} />)
    return component
}

describe('Create Resouce Component', () => {
    let component 
    beforeEach(() => {
        component = setup()
    }) 

    it('renders main component without errors', () => {
        const wrapper = findByTestAttr(component,"main-container")
        expect(wrapper.length).toBe(1)
    })

    it('render resource form without errors', () => {
        const wrapper = findByTestAttr(component,"resource-form")
        expect(wrapper.length).toBe(1)
    })

    it('should not render loader intially', () => {
        const wrapper = findByTestAttr(component,"loader")
        expect(wrapper.length).toBe(0)
    })

    it('should  render loader ', () => {
        component.setProps({
            executingEditResource: true
        })
        const wrapper = findByTestAttr(component,"loader")
        expect(wrapper.length).toBe(1)
    })

    it('should not render fetching-resource-loader intially', () => {
        const wrapper = findByTestAttr(component,"fetching-resource-loader")
        expect(wrapper.length).toBe(0)
    })

    it('for edit form edit prop should always be true', () => {
        const wrapper = findByTestAttr(component,"resource-form")
        expect(wrapper.props().edit).toBeTruthy()
    })

    it('should  render fetching-resource-loader ', () => {
        component.setProps({
            fetchingResource: true
        })
        const wrapper = findByTestAttr(component,"fetching-resource-loader")
        expect(wrapper.length).toBe(1)
    })

    it('should call edit function when edit is done', ()=>{
        const payload = {
            resourceName: 'a',
            cores: 10,
            memory: 10,
            weight: 10,
            active: true
        }
        const editResource = jest.fn()
        component.instance().editResource = editResource
        const wrapper = findByTestAttr(component,"resource-form")
        wrapper.props().resourceAction(payload)
        expect(editResource).toHaveBeenCalled()
    })

    it('should call editResourceApiCall function when edit is done', ()=>{
        const payload = {
            resourceName: 'a',
            cores: 10,
            memory: 10,
            weight: 10,
            active: true, 
            id: 2
        }
        component.setProps({
            editResourceCallSuccess : true
        })
        const wrapper = findByTestAttr(component,"resource-form")
        wrapper.props().resourceAction(payload)
        expect(editResourceApiCall).toHaveBeenCalled()
    })
})