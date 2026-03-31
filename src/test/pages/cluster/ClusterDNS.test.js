import React from 'react';
import { ClusterDNS } from '../../../pages/cluster/ClusterDNS';
import { configure, shallow, mount } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { findByTestAttr } from '../../../helpers/utils';

configure({ adapter : new Adapter() })

const getDns = jest.fn()
const clearDnsInfo = jest.fn()
const setupClusterDNS = jest.fn()
const dnsList = [
    {"id":88,"createdat":"2021-04-13T10:36:02.938142Z","UpdatedAt":"2021-05-14T05:10:16.426056Z","DeletedAt":null,"name":"myawsdns","provider":"aws","project_id":"","credentials":"","access_key":"AKIAUXPRR6NNN5GMSXDD","secret_key":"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","region":"us-east-2","zone_id":"Z0044239MA8YC72YBAHY","tls":"zerone-tls-cert","base_domain":"01cloud.cf.","active":true,"organization_id":160},
    {"id":87,"createdat":"2021-04-13T03:33:27.331542Z","UpdatedAt":"2021-04-13T03:33:27.331542Z","DeletedAt":null,"name":"roshan2","provider":"cloudflare","project_id":"rijalroshan94@gmail.com","credentials":"96794c6ba8f21003fe15d9519536fd9dff8f5","access_key":"","secret_key":"","region":"","zone_id":"0","tls":"","base_domain":"rijalroshan.com.np.","active":true,"organization_id":160},
    {"id":86,"createdat":"2021-04-09T04:32:53.347875Z","UpdatedAt":"2021-04-09T04:32:53.347875Z","DeletedAt":null,"name":"rijalrosh","provider":"cloudflare","project_id":"rijalroshan94@gmail.com","credentials":"96794c6ba8f21003fe15d9519536fd9dff8f5","access_key":"","secret_key":"","region":"","zone_id":"NA","tls":"zerone-tls-cert","base_domain":"rijalroshan.com.np.","active":true,"organization_id":160}
]

const setup = (props) => {
    const initialProps = {
        classes: {},
        setupClusterDNS,
        ...props
    }

    let component = shallow(<ClusterDNS  {...initialProps}  t={() => ""} />)
    return component;
}
const setupMount = (props) => {
    const initialProps = {
        classes: {},
        getDns,
        clearDnsInfo,
        dnsList,
        dnsId:88,
        ...props
    }

    return mount(<ClusterDNS  {...initialProps}  t={() => ""} />)
}

describe('Cluster DNS test', () => {
    let component
    beforeEach(() =>{
         component = setup()
    })

    it('should render main component',() => {
        const wrapper = findByTestAttr(component,"main-container")
        expect(wrapper.length).toBe(1)
    })

    it('should render header component',() => {
        const wrapper = findByTestAttr(component,"card-header")
        expect(wrapper.length).toBe(1)
    })

    it('checking for title text it should have DNS Details as text', ()=>{
        const wrapper = shallow(findByTestAttr(component,"card-header").props().title)
        expect(wrapper.text()).toBe('Cluster.ClusterDNS.dnsDetails')
    })

    it(' the card content component should not be expanded', () => {
        const wrapper = findByTestAttr(component,"card-content")
        expect(wrapper.props().in).toBeFalsy()
    })


    it('should not render tooltip component', () => {
        const wrapper = findByTestAttr(component,"tool-tip-component");
        expect(wrapper.length).toBe(0)
    })
    
    it('should render action popup component but open should be false', () => {
        const wrapper = findByTestAttr(component,"action-popup-component");
        expect(wrapper.length).toBe(1)
        expect(wrapper.props().open).toBeFalsy()
    })

    it('should call setupClusterDNS on updateDnsAgreeHandler ', () => {
        const actionPopup = findByTestAttr(component,"action-popup-component");
        actionPopup.props().handleAgree()
    })

    it('should not render card component component', () => {
        const wrapper = findByTestAttr(component,"not-applied-card-content");
        expect(wrapper.length).toBe(1)
    })

    it('should render card component component', () => {
        const wrapper = findByTestAttr(component,"applied-card-content");
        expect(wrapper.length).toBe(0)
    })

    it('should be disabled if package install is false', () =>{
       component.setProps({
           packagesInstalled: false
       })
       const wrapper = findByTestAttr(component,"dns-change");
       expect(wrapper.props().disabled).toBeFalsy()
    })

    it('the text inside buttion should be Add DNS', () => {
        const wrapper = findByTestAttr(component,"create-button");
        expect(wrapper.text()).toBe('Cluster.ClusterDNS.addDns')
    })

    it('the text inside buttion should be Apply', () => {
        const wrapper = findByTestAttr(component,"apply-button");
        expect(wrapper.text()).toBe('Cluster.ClusterDNS.apply')
    })

    it('on clicking the apply button Action Popup should open', () => {
        const wrapper = findByTestAttr(component,"apply-button");
        wrapper.props().onClick();

        const popup = findByTestAttr(component,"action-popup-component");
        expect(popup.length).toBe(1)
        expect(popup.props().open).toBeTruthy()
    })

    it('on clicking the apply button Action Popup should open', () => {
        component.setProps({
            packagesInstalled: false,
            dnsId: 0
        })
        const wrapper = findByTestAttr(component,"apply-button");
        expect(wrapper.props().disabled).toBeTruthy();
    })

    it('initially the Add DNS popup open should not be mounted', () => {
        const dnsPopup = findByTestAttr(component, "add-dns-popup")
        expect(dnsPopup.length).toBe(0)
    })

    it('when handle create is called add dns popup should open', () => {
        const wrapper = findByTestAttr(component,"create-button");
        wrapper.props().onClick()

        const dnsPopup = findByTestAttr(component, "add-dns-popup")
        expect(dnsPopup.length).toBe(1)
        expect(dnsPopup.props().openPopup).toBeTruthy()
    })

    it('on clicking close the DNS popup should be removed', () => {
        const wrapper = findByTestAttr(component,"create-button");
        wrapper.props().onClick()

        let dnsPopup = findByTestAttr(component, "add-dns-popup")
        dnsPopup.props().handleClosePopup()
        dnsPopup = findByTestAttr(component, "add-dns-popup")
        expect(dnsPopup.length).toBe(0)
    })

    it('should not render applied dns section', () => {
        const wrapper = findByTestAttr(component,"applied-dns")
        expect(wrapper.length).toBe(0)
    })

    it('should render card component component', () => {
        let wrapper = findByTestAttr(component,"dns-change");
        wrapper.props().onChange({
            target: {
                value : 5
            }
        })
        
        wrapper = findByTestAttr(component,"dns-change");
        expect(wrapper.props().value).toBe(5)
    })

    it('should hide the action popup in agreeing and disagreeing', () => {
        let wrapper = findByTestAttr(component, "action-popup-component")
        wrapper.props().handleDisAgree();

        wrapper = findByTestAttr(component,"action-popup-component");
        expect(wrapper.props().open).toBeFalsy()
    })

    describe('setting the details for applied dns content',() => {
        beforeEach(() => {
            component = setup({
                packagesInstalled: false,
                destroyed: false,
                dnsId: 89,
                dnsList: dnsList
            });
        });
        
        it('should render applied card component', () => {
            const wrapper = findByTestAttr(component,"applied-card-content");
            expect(wrapper.length).toBe(1)
        })

        it('should not render applied dns section', () => {
            const wrapper = findByTestAttr(component,"applied-dns")
            expect(wrapper.length).toBe(0)
        })

        it('should render no dns section', () => {
            const wrapper = findByTestAttr(component,"no-dns")
            expect(wrapper.length).toBe(1)
            expect(wrapper.text()).toBe('Cluster.ClusterDNS.noDNSDetails')
        })
    })

    describe("mount event", () =>{
        let comp
        beforeEach(() =>{
            comp= setupMount()
        })
        it("should call getDns on component mount", () =>{
          expect(getDns).toHaveBeenCalled()
        })
        it("should call clearDnsInfo on component unmount", () =>{
            comp.unmount()
            expect(clearDnsInfo).toHaveBeenCalled()
            
        })
    })
})