import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { CreateSubscription } from "../../../../pages/subscription/createsubscription/CreateSubscription";
import { findByTestAttr } from "../../../../helpers/utils";
import SubscriptionForm from "../../../../pages/subscription/SubscriptionForm";
import BackdropLoader from "../../../../components/loader/BackdropLoader";

configure({ adapter: new Adapter() });

const createSubscriptionApiCall = jest.fn();

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    createSubscriptionApiCall,
    executingCreateSubscription: false,
    ...props,
  };
  let component = shallow(
    <CreateSubscription {...initialProps} t={() => ""} history={{}} />
  );
  component.setState({
    ...state,
  });
  return component;
};

const values = {
  subscriptionName: "",
  disSpace: "1.1",
  memory: "1024",
  dataTransfer: "1024",
  cores: "1",
  apps: "1",
  price: "1",
  backups: "1",
  active: true,
  resource_list: {
    configmaps: "",
    persistentvolumeclaims: "",
    pods: "",
    replicationcontrollers: "",
    secrets: "",
    services: "",
    loadbalancers: "",
    gpu: "",
  },
};

describe("Testing of Subscription Form", () => {
  let component;
  beforeEach(() => {
    component = setup();
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render SubscriptionForm component", () => {
    const form = component.find(SubscriptionForm);
    expect(form.length).toBe(1);
  });

  it("should pass subscriptionAction to SubscriptionForm", () => {
    const form = component.find(SubscriptionForm);
    expect(form.props().subscriptionAction).toBeTruthy();
  });

  it("should pass edit as false to SubscriptionForm", () => {
    const form = component.find(SubscriptionForm);
    expect(form.props().edit).toBeFalsy();
  });

  it(" subscriptionAction call event", () => {
    const form = component.find(SubscriptionForm);
    form.props().subscriptionAction(values);
    expect(createSubscriptionApiCall).toHaveBeenCalled();
  });

  it(" subscriptionAction call event must call createSubscription", () => {
    const createSubscription = jest.fn();
    component.instance().createSubscription = createSubscription;
    const form = component.find(SubscriptionForm);
    form.props().subscriptionAction(values);
    expect(createSubscription).toHaveBeenCalled();
  });

  it("should render Backdrop Loader if executingCreateSubscription  is true", () => {
    component.setProps({
      executingCreateSubscription : true
    })
    const bl = component.find(BackdropLoader)
    expect(bl.length).toBe(1)
  })
});
