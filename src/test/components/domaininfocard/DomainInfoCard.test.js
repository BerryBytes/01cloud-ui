import { configure, mount } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import React from 'react';
import { findByTestAttr } from "../../../helpers/utils";
import DomainInfoCard from "../../../components/domainInfoCard/DomainInfoCard"

configure({ adapter : new Adapter()})

const setup = (props) => {
    const intialProps = {
        ...props,
        t: jest.fn(),
        classes: {}
    }
    return mount(<DomainInfoCard {...intialProps} />)
}

const environmentState = {
    "cname": "zerone-2021-3884.test.01cloud.dev",
    "certificates": null,
    "ready": true,
    "release_id": "zerone-metadata-3884",
    "state": "Running"
}

describe('Domain Info Card', () => {
    let component
    beforeEach(() => {
        component = setup({})
    }) 
    it('should render domain info component without error', () => {
        const wrapper = findByTestAttr(component, "main-card")
        expect(wrapper.length).toBeGreaterThanOrEqual(1)
    })

    describe('when tab is overview tab', () => {
        beforeEach(() => {
            component = setup({
                tab : 'Overview',
                environmentState: environmentState
            })
        })

        it('should render overview tab withoud error', () => {
            const wrapper = findByTestAttr(component, "overview-tab")
            expect(wrapper.length).toBeGreaterThanOrEqual(1)
        })

        it('state typography should be same as state of environmentState', () => {
            const wrapper = findByTestAttr(component, "state-typography").first()
            expect(wrapper.text()).toBe(environmentState.state)
        })

        it('status text should be empty as props.helm is not true', () => {
            const wrapper = findByTestAttr(component, "status-text").first()
            expect(wrapper.text()).toBe("  Your site is live on ")
        })

        it('see variables div should be rendered', () => {
            const wrapper = findByTestAttr(component, "see-variables")
            expect(wrapper.length).toBeGreaterThanOrEqual(1)
        })

        it('see variables div should not be rendered', () => {
            component.setProps({
                environmentState: {
                    ...environmentState,
                    state: 'Stopped'
                }
            })
            const wrapper = findByTestAttr(component, "see-variables")
            expect(wrapper.length).toBe(0)
        })

        it('start now button should be rendered', () => {
            component.setProps({
                environmentState: {
                    ...environmentState,
                    state: 'Stopped',
                },
                envRole:{name:'Admin'}
            })
            const wrapper = findByTestAttr(component, "start-now")
            expect(wrapper.length).toBeGreaterThanOrEqual(1)
        })

        it('should render the overview image', () => {
            const wrapper = findByTestAttr(component, "overview-image")
            expect(wrapper.length).toBeGreaterThanOrEqual(1)
        })

        it('should render the overview image with the src /images/infographics/overview.svg', () => {
            const wrapper = findByTestAttr(component, "overview-image").first()
            expect(wrapper.props().src).toBe("/images/infographics/overview.svg")
        })
    })

    describe('when tab is domain tab', () => {
        beforeEach(() => {
            component = setup({
                tab : 'Domain',
                environmentState: environmentState
            })
        })

        it('should render doamin tab withoud error', () => {
            const wrapper = findByTestAttr(component, "domain-card")
            expect(wrapper.length).toBeGreaterThanOrEqual(1)
        })

        it('status text should be empty', () => {
            const wrapper = findByTestAttr(component, "domain-status-text").first()
            expect(wrapper.text()).toBe(" Your site is live on ")
        })

        it('domain link should be visisble', () => {
            const wrapper = findByTestAttr(component, "domain-link")
            expect(wrapper.length).toBeGreaterThanOrEqual(1)
        })

        it('domain link text should be same as environmentstate cname ', () => {
            const wrapper = findByTestAttr(component, "domain-link").first()
            expect(wrapper.text()).toBe(environmentState.cname)
        })

        it('should render the overview image', () => {
            const wrapper = findByTestAttr(component, "domain-overview")
            expect(wrapper.length).toBeGreaterThanOrEqual(1)
        })

        it('should render the overview image with the src /images/infographics/overview.svg', () => {
            const wrapper = findByTestAttr(component, "domain-overview").first()
            expect(wrapper.props().src).toBe("/images/infographics/overview.svg")
        })

        it('should not render domain skeleton when there is no environment', () => {
            const wrapper = findByTestAttr(component, "domain-skeleton")
            expect(wrapper.length).toBe(0)
        })
        
        it('should render domain skeleton when there is no environment', () => {
            component.setProps({
                environmentState: {}
            })
            const wrapper = findByTestAttr(component, "domain-skeleton")
            expect(wrapper.length).toBeGreaterThanOrEqual(1)
        })
    })
})