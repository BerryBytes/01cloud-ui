import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { OrgSubscriptionCard } from '../../../components/subscriptioncard/OrgSubscriptionCard';
import { findByTestAttr } from '../../../helpers/utils';

configure({ adapter: new Adapter() });

const handleSubscriptionClick = jest.fn()
const setUp = (props) => {
    const newProps = {
        details:null,
        handleClick: jest.fn(),
        handleSubscriptionClick,
        cardDisabled: false,
        ...props
    }

    let component = shallow(<OrgSubscriptionCard classes={{}} t={() => ""} {...newProps}/>)
    return component
}

describe('Org Subscription Card', () => {
    let component;
    beforeEach(() => {
        component = setUp({
            details: {
                id: 10,
                name: 'Advance',
                price: '10',
                no_of_user: 5,
                cluster: 'test',
                memory: 1,
                cores: 1000
            }
        });
      });

    it('should render without errors', () => {
       const wrapper = findByTestAttr(component, "main-container");
       expect(wrapper.length).toBe(1)
    })

    it('should render the link component', () => {
        const wrapper = findByTestAttr(component, "card-link");
        expect(wrapper.length).toBe(1)
    })

    it('card-link click event', () => {
        const wrapper = findByTestAttr(component, "card-link");
        wrapper.props().onClick()
        expect(handleSubscriptionClick).toHaveBeenCalled()
    })

    it('should have name Advance', () => {
        const wrapper = findByTestAttr(component, "details-name");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe('Advance');
    })

    it('should have price 10', () => {
        const wrapper = findByTestAttr(component, "details-price");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe('$10/ PerMonth');
    })

    it('should have number 5 Users', () => {
        const wrapper = findByTestAttr(component, "user-details");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe("5 Users")
    })

    it('should render cluster name component', () => {
        const wrapper = findByTestAttr(component, "cluster-details");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe('test ClusterLabel')
    })



})