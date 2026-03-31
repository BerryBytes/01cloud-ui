import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { VerticalTabs } from "../../../../../pages/project/projectinfo/settingstab/SettingsTab";
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../../../i18n";
import createStore from "../../../../../redux/createStore";
import { Provider } from "react-redux";
import { BrowserRouter } from 'react-router-dom';

configure({ adapter: new Adapter() });

const updateInnerTab = jest.fn()

const setup = (props = {}) => {
  const initialProps = { classes: {}, updateInnerTab, innerTab: 2 };
  let comp = shallow(
    <VerticalTabs {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

describe("Project Settings Tab Component", () => {
  let component
  beforeEach(() => {
    component = setup();
  })

  it("mount event", () => {
    const props = {
      updateInnerTab,
    }
    const { store } = createStore()
    component = mount(
      <BrowserRouter>
        <Provider store={store}>
          <I18nextProvider i18n={i18n}>
            <VerticalTabs classes={{}} t={() => ""} {...props} />
          </I18nextProvider>
        </Provider>
      </BrowserRouter>
    );
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the Tabs container without error", () => {
    const wrapper = findByTestAttr(component, "tabs-container");
    expect(wrapper.length).toBe(1);
  });

  it("Tabs containerchange event", () => {
    const wrapper = findByTestAttr(component, "tabs-container");
    wrapper.props().onChange({}, 2)
    expect(updateInnerTab).toHaveBeenCalled();
  });

  it("should render the generals tab without fail", () => {
    const tab = findByTestAttr(component, "general-tab");
    expect(tab.length).toBe(1);
  });

  it("should render the variables tab without fail", () => {
    const tab = findByTestAttr(component, "variables-tab");
    expect(tab.length).toBe(1);
  });

  it("should render the subscription tab without fail", () => {
    const tab = findByTestAttr(component, "subscription-tab");
    expect(tab.length).toBe(1);
  });

  it("should render the generals tabpanel without fail", () => {
    const tab = findByTestAttr(component, "general-tabpanel");
    expect(tab.length).toBe(1);
  });

  it("should render the variables tabpanel without fail", () => {
    const tab = findByTestAttr(component, "variables-tabpanel");
    expect(tab.length).toBe(1);
  });

  it("should render the subscription tabpanel without fail", () => {
    const tab = findByTestAttr(component, "subscription-tabpanel");
    expect(tab.length).toBe(1);
  });

  it("should have index of 0 for general tab", () => {
    const tab = findByTestAttr(component, "general-tabpanel");
    expect(tab.props().index).toBe(0);
  });

  it("should have index of 1 for variables tab", () => {
    const tab = findByTestAttr(component, "variables-tabpanel");
    expect(tab.props().index).toBe(1);
  });

  it("should have index of 2 for subscription tab", () => {
    const tab = findByTestAttr(component, "subscription-tabpanel");
    expect(tab.props().index).toBe(2);
  });
});
