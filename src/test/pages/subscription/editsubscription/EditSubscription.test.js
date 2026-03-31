import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { EditSubscription } from "../../../../pages/subscription/editsubscription/EditSubscription";
import { findByTestAttr } from "../../../../helpers/utils";
import SubscriptionForm from "../../../../pages/subscription/SubscriptionForm";

configure({ adapter: new Adapter() });

const editSubscriptionApiCall = jest.fn();
const fetchSubData = jest.fn();

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    editSubscriptionApiCall,
    fetchSubData,
    editSubscriptionCallSuccess: false,
    handleCreateEditSuccess: jest.fn(),
    ...props,
  };
  let component = shallow(
    <EditSubscription {...initialProps} t={() => ""} history={{}} />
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

const subscription = {
  id: 195,
  createdat: "2021-04-16T11:36:33.044919Z",
  updatedat: "2021-04-21T04:56:02.724268Z",
  deletedat: null,
  name: "Price 0",
  apps: 2,
  disk_space: 1024,
  memory: 1024,
  cores: 1000,
  data_transfer: 1024,
  price: 0,
  weight: 10,
  attributes: "",
  active: true,
  cron_job: 1,
  backups: 2,
  resource_list: {
    gpu: "0",
    pods: "20",
    secrets: "20",
    services: "10",
    configmaps: "10",
    loadbalancers: "1",
    persistentvolumeclaims: "4",
    replicationcontrollers: "40",
  },
  organization_id: 6,
  load_balancer: 0,
};

describe("Testing of Subscription Form", () => {
  let component;
  beforeEach(() => {
    component = setup({
      subscription,
    });
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render SubscriptionForm component", () => {
    component.setProps({
      editSubscriptionCallSuccess: true
    })
    const form = component.find(SubscriptionForm);
    expect(form.length).toBe(1);
  });

  it("should pass subscriptionAction to SubscriptionForm", () => {
    const form = component.find(SubscriptionForm);
    expect(form.props().subscriptionAction).toBeTruthy();
  });

  it("should pass edit as true to SubscriptionForm", () => {
    const form = component.find(SubscriptionForm);
    expect(form.props().edit).toBe(true);
  });

  it("should pass correct subData as true to SubscriptionForm", () => {
    const form = component.find(SubscriptionForm);
    expect(JSON.stringify(form.props().subData)).toBe(
      JSON.stringify(subscription)
    );
  });

  it("subscriptionAction call event", () => {
    const form = component.find(SubscriptionForm);
    form.props().subscriptionAction(values);
    expect(editSubscriptionApiCall).toHaveBeenCalled();
  });

  it(" subscriptionAction call event must call editSubscription", () => {
    const editSubscription = jest.fn();
    component.instance().editSubscription = editSubscription;
    const form = component.find(SubscriptionForm);
    form.props().subscriptionAction(values);
    expect(editSubscription).toHaveBeenCalled();
  });
});
