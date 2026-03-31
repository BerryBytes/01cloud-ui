import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { SubscriptionCard } from '../../../components/subscriptioncard/SubscriptionCard';
import { spaceCoversion , coreConversion, findByTestAttr } from '../../../helpers/utils';

configure({ adapter: new Adapter() });

const handleSubscriptionClick = jest.fn()
const setUp = (props) => {
    const initialProps = {
        details: null,
        currentOrganization: null,
        handleSubscriptionClick,
        ...props
    }

    let component = shallow(<SubscriptionCard {...initialProps} classes={{}} t={() => ""}/>)
    return component
}

describe("Subscription Card Component", () => {
    let component;
    beforeEach(() => {
        component = setUp({
            details: {
                id: 10,
                name: 'Advance',
                price: '10',
                apps: 5,
                cluster: 'test',
                memory: 1,
                cores: 1000,
                disk_space: 100,
                data_transfer: 2000,
                backups: 15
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

    it('should render price field in card', () => {
        const wrapper = findByTestAttr(component, "details-price");
        expect(wrapper.length).toBe(0);
    })


    it('should render memory details component', () => {
        const wrapper = findByTestAttr(component, "memory-details");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe(spaceCoversion(1) + ' RAM')
    })

    it('should render cores component', () => {
        const wrapper = findByTestAttr(component, "core-details");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe(coreConversion(1000))
    })

    it('should render app details component with 5 Apps text', () => {
        const wrapper = findByTestAttr(component, "app-details");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe("5 Apps")
    })

    it('should render disk space details component with 100 MB Storage text', () => {
        const wrapper = findByTestAttr(component, "disk-details");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe("100 MB Storage")
    })

    it('should render data transfer details component with "1.95 GB Bandwidth" text', () => {
        const wrapper = findByTestAttr(component, "data-details");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe("1.95 GB Bandwidth")
    })

    it('should render backup details component with 15 Backups text', () => {
        const wrapper = findByTestAttr(component, "backups-details");
        expect(wrapper.length).toBe(1);
        expect(wrapper.text()).toBe("15 Backups")
    })

    it('should not render price', () => {
        component = setUp({
            details: {
                id: 10,
                price: 10
            },
            currentOrganization: { id: 123 }
        });
        const wrapper = findByTestAttr(component, "details-price");
        expect(wrapper.length).toBe(0);
    })
})