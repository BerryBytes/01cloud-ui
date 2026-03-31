import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { BillingTab } from "../../../../../../pages/project/projectinfo/settingstab/subscriptiontab/SubscriptionTab";
import BackdropLoader from "../../../../../../components/loader/BackdropLoader";

configure({ adapter: new Adapter() });

const projectDetails = {
  id: 1,
  name: "test",
  image: "test/projectimage.jpg",
  createdat: "2020-08-28T06:11:42.769379Z",
  subscription: {
    name: "testSubscription",
    price: 1000,
  },
  user: {
    first_name: "first",
    last_name: "last",
  },
  subscription_id: 1111,
};

const getSubList = jest.fn();
const editProjectApiCallAction = jest.fn();

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    t: () => {},
    getSubList,
    editProjectApiCallAction,
    projectSubscription: {},
    projectDetails,
    subscriptionList: [{ id: 123 }],
    projectRole: {
      name: "Owner",
    },
    currentOrganization:{
      id:0
    }
  };
  let comp = shallow(<BillingTab {...initialProps} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("SubscriptionTab Component", () => {
  let component;

  beforeEach(() => {
    component = setup({}, { isConfirmPopupOpen: false });
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render skeletons if no subscription list data available", () => {
    component.setState({
      subscriptionList: null,
    });
    const wrapper = findByTestAttr(component, "sub-skel");
    expect(wrapper.length).toBe(6);
  });

  it("should render subscription card component if user doesn't have update access", () => {
    component.setProps({ projectRole: {} });
    component.setState({
      projectSubscription: {},
    });
    const wrapper = findByTestAttr(component, "sub-card");
    expect(wrapper.length).toBe(1);
  });

  it("should render subscription list component if user has update access", () => {
    component.setProps({
      projectRole: {
        name: "Admin",
      },
      projectDetails: {},
    });
    const wrapper = findByTestAttr(component, "sub-list");
    expect(wrapper.length).toBe(1);
  });

  it("should  render Upgrade button if user has admin access &  organization admin/owner", () => {
    component.setProps({
      projectRole: {
        name: "Admin",
      },
      currentOrganization:{
        ID:12
      },
      currentOrgRole:1,
      projectDetails: {},
    });

    const wrapper = findByTestAttr(component, "upgrade-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should not open Confirm action popup by default", () => {
    const wrapper = findByTestAttr(component, "confirm-popup");
    expect(wrapper.props().open).toBe(false);
  });

  it("should render Confirm action popup when upgrade button clicked", () => {
    component.setProps({
      projectRole: {
        name: "Admin",
      },
      currentOrgRole:1,
      currentOrganization:{
        ID:12
      },

      projectDetails: {},
    });

    const btn = findByTestAttr(component, "upgrade-btn");
    btn.simulate("click");
    const wrapper = findByTestAttr(component, "confirm-popup");
    expect(wrapper.props().open).toBe(true);
  });

  it("when component's props are updated, component's state should be updated", () => {
    component = setup({
      projectDetails: { ...projectDetails, id: 999 },
      subscriptionList: [],
    });

    component.setProps({
      projectDetails,
      subscriptionList: [{ id: 123 }],
      projectRole: {
        name: "Admin",
      },
    });

    expect(component.state().selectedSubscriptionId).toBe(
      projectDetails.subscription_id
    );
    expect(component.state().upgradeDisabled).toBeTruthy();
    expect(component.state().subscriptionList).toEqual([{ id: 123 }]);
  });

  it("on subscription click in subscription list, when projectDetails subscription price is more than selected subscription price upgradeDisable state should be true", () => {
    component.setProps({
      projectDetails,
      subscriptionList: [{ id: 123 }],
      projectRole: {
        name: "Admin",
      },
    });

    const subscriptionList = findByTestAttr(component, "sub-list");
    subscriptionList.props().handleSubscriptionClick({ id: 123, price: 500 });

    expect(component.state().selectedSubscriptionId).toBe(123);
    expect(component.state().upgradeDisabled).toBeTruthy();
  });

  it("on subscription click in subscription list, when projectDetails subscription price is less than selected subscription price upgradeDisable state should be false", () => {
    component.setProps({
      projectDetails,
      subscriptionList: [{ id: 123 }],
      projectRole: {
        name: "Admin",
      },
    });

    const subscriptionList = findByTestAttr(component, "sub-list");
    subscriptionList.props().handleSubscriptionClick({ id: 123, price: 2000 });

    expect(component.state().selectedSubscriptionId).toBe(123);
    expect(component.state().upgradeDisabled).toBeFalsy();
  });

  it("on subscription's isLowerSubscription prop being called, when selected subscription's id is greater than project details subscription id in subscription list, false should be returned, true should be returned", () => {
    const subscriptionList = findByTestAttr(component, "sub-list");

    expect(
      subscriptionList.props().isLowerSubscription({ id: 123 })
    ).toBeFalsy();
  });

  describe("when upgrade btn is clicked", () => {
    let confirmActionPopup;

    beforeEach(() => {
      confirmActionPopup = findByTestAttr(component, "confirm-popup");

      const upgradeButton = findByTestAttr(component, "upgrade-btn");
      upgradeButton.props().onClick();
    });

    it("on confirm popup's agree, editProjectApiCallAction should be called", () => {
      confirmActionPopup.props().handleAgree();

      expect(editProjectApiCallAction).toHaveBeenCalled();
    });

    it("on confirm popup's disagree, confirm popup's open prop should be false", () => {
      confirmActionPopup.props().handleDisAgree();

      confirmActionPopup = findByTestAttr(component, "confirm-popup");

      expect(confirmActionPopup.props().open).toBeFalsy();
    });

    it("when editingProject is true, BackdropLoader should be rendered", () => {
      component.setProps({ editingProject: true });

      const backdropLoader = component.find(BackdropLoader);
      expect(backdropLoader).toHaveLength(1);
    });

    it("when projectDetails is not provided in props, selectedSubscriptionId state should be 0", () => {
      component = setup({ projectDetails: null });

      expect(component.state().selectedSubscriptionId).toBe(0);
    });
  });
});
