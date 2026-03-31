import React from 'react';
import { ResponsiveSubscriptionList, SubscriptionList } from '../../../components/subscriptionlist/SubscriptionList';
import { shallow, configure, mount  } from 'enzyme';
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import mediaQuery from 'css-mediaquery';
import { Provider } from "react-redux";
import createStore from '../../../redux/createStore';

configure({ adapter: new Adapter() });

const setUp = (props) => {
    const newProps = {
        subscriptionList: null,
        isLowerSubscription:jest.fn(),
        ...props
    }
    const component = shallow(<ResponsiveSubscriptionList classes={{}} t={() => ""} {...newProps} />)
    return component
}

describe('Subscription List Component', () => {
    let component;
    let handleSubscriptionClick = jest.fn();
    let selectedSubscriptionId = jest.fn();
    beforeEach(() => {
        component = setUp({
            subscriptionList: [{}],
            handleSubscriptionClick,
            selectedSubscriptionId
        });
    });

    it("should render in the UI", () => {
        const wrapper = findByTestAttr(component, "subscription-container-grid");
        expect(wrapper.length).toBe(1);
    });

    it("should should be disabled for Lower Subscription", () => {
        const wrapper = findByTestAttr(component, "subscription-card");
        expect(wrapper.length).toBe(1);
    });

    it("on Clicking handle subscription click handle subscription should be called", () => {
        const wrapper = findByTestAttr(component, "subscription-card");
        wrapper.props().handleSubscriptionClick();
        expect(handleSubscriptionClick).toHaveBeenCalled()
    });

    it("on Clicking select subscription id click selected subscription id should be called", () => {
        const wrapper = findByTestAttr(component, "subscription-card");
        wrapper.props().selectedSubscriptionId();
        expect(selectedSubscriptionId).toHaveBeenCalled()
    });

    it("disabled status of the card should be false when no subscription is lower", () => {
        const wrapper = findByTestAttr(component, "subscription-card");
        expect(wrapper.props().cardDisabled).toBeFalsy()
    });

    it("should not be rendered when matches is not true", () => {
        const wrapper = findByTestAttr(component, "subscription-card-in-carousal");
        expect(wrapper.length).toBe(0);
    });

    it("should render not render in  UI", () => {
        const wrapper = findByTestAttr(component, "subscription-container-carousal");
        expect(wrapper.length).toBe(0);
    });

    describe('when matches is true', () => {
        handleSubscriptionClick = jest.fn();
        selectedSubscriptionId = jest.fn();
        beforeEach(() => {
            component = setUp({
                matches: true,
                subscriptionList: [{}],
                handleSubscriptionClick,
                selectedSubscriptionId
            });
        });

        it("should should be enabled for lower screen width", () => {
            const wrapper = findByTestAttr(component, "subscription-card-in-carousal");
            expect(wrapper.length).toBe(1);
        });

        it("on Clicking handle subscription click handle subscription should be called", () => {
            const wrapper = findByTestAttr(component, "subscription-card-in-carousal");
            wrapper.props().handleSubscriptionClick();
            expect(handleSubscriptionClick).toHaveBeenCalled()
        });
    
        it("on Clicking select subscription id click selected subscription id should be called", () => {
            const wrapper = findByTestAttr(component, "subscription-card-in-carousal");
            wrapper.props().selectedSubscriptionId();
            expect(selectedSubscriptionId).toHaveBeenCalled()
        });
    })
})

function createMatchMedia(width) {
    return (query) => ({
      matches: mediaQuery.match(query, {
        width,
      }),
      addListener: () => { },
      removeListener: () => { },
    });
  }

  const {store}=createStore();

const setupSubscriptionList = (props = {}) => {
    const initialProps = {
        subscriptionList:[
            { id: 1, createdat: '2020-04-29T01:37:25.030451Z', UpdatedAt: '2022-04-29T08:24:35.218995Z', DeletedAt: null, name: 'Basic Plan'},
            { id: 33, createdat: '2020-04-29T01:38:05.162866Z', UpdatedAt: '2022-05-02T04:45:33.698411Z', DeletedAt: null, name: 'Professional Plan'}
        ],
        selectedSubscriptionId:1,
        ...props,
    }
    const component = mount(<Provider store={store}><SubscriptionList {...initialProps}/></Provider>);
    return component;
}

describe("rendring subscription list ", () => {
    let component;
    beforeEach(() => {
        component = setupSubscriptionList();
    })

    beforeAll(() => {
        window.matchMedia = createMatchMedia(window.innerWidth);
      });

    it("should render responsive subscription list according to media quary", () => {
        let respSubList = findByTestAttr(component, "subscription-list");
        expect(respSubList.length).toBe(1);
    })

});