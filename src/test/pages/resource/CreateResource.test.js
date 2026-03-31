import React from 'react';
import { configure, shallow } from 'enzyme'
import Adapter from 'enzyme-adapter-react-16'
import { CreateResource } from '../../../pages/resource/CreateResource'
import { findByTestAttr } from '../../../helpers/utils';

configure({ adapter : new Adapter() })

const createResourceCall = jest.fn()
const handleCreateEditSuccess = jest.fn()
const setup = (props) => {
    const initialProps = {
        classes : {},
        createResourceCall,
        handleCreateEditSuccess,
        ...props
    }

    const component = shallow(<CreateResource {...initialProps} t={() => ""} history={{}} />)
    return component
}

describe('Create Resouce Component', () => {
    let component;
    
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
            executingCreateResource: true
        })
        const wrapper = findByTestAttr(component,"loader")
        expect(wrapper.length).toBe(1)
    })

    it('should call create function when create is done', ()=>{
        const payload = {
            resourceName: 'a',
            cores: 10,
            memory: 10,
            weight: 10,
            active: true
        }
        const handleCreateResource = jest.fn()
        component.instance().handleCreateResource = handleCreateResource
        const wrapper = findByTestAttr(component,"resource-form")
        wrapper.props().resourceAction(payload)
        expect(handleCreateResource).toHaveBeenCalled()
    })

    it('should call createResourceCall function when create is done', ()=>{
        const payload = {
            resourceName: 'a',
            cores: 10,
            memory: 10,
            weight: 10,
            active: true
        }
        component.setProps({
            createResourceCallSuccess: true
        })
        const wrapper = findByTestAttr(component,"resource-form")
        wrapper.props().resourceAction(payload)
        expect(createResourceCall).toHaveBeenCalled()
    })
})