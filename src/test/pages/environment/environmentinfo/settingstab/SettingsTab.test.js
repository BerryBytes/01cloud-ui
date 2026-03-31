import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { VerticalTabs } from "../../../../../pages/environment/environmentinfo/settingstab/SettingsTab";
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../../../i18n";
import createStore from "../../../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from "react-dom/test-utils";
configure({ adapter: new Adapter() });

const updateInnerTab = jest.fn()

const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn(), updateInnerTab };
  let comp = shallow(<VerticalTabs {...initialProps} {...props} />);
  return comp;
};

const  environmentDetails= {id:124, name:"test-env", service_type: 4}
const setUpwithProvider = (props ) => {
  
  const initialProps = {
    updateInnerTab,
    redirectToCluster: jest.fn(),
    redirectToClusterChanger: jest.fn(),
    newClusterData: {
        id: 1
    },
    environmentDetails: environmentDetails,
    ...props
}

const { store } = createStore()
   return mount(
    <Provider store={store}>
        <I18nextProvider i18n={i18n}>
            <VerticalTabs classes={{}} t={() => ""} {...initialProps} />
        </I18nextProvider>
    </Provider>
);

}

describe("Environment: Settings Tab Component", () => {
  let component
  beforeEach(() => {
    component = setup();
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the Tabs container without error", () => {
    const wrapper = findByTestAttr(component, "tabs-container");
    expect(wrapper.length).toBe(1);
  });

  it("Tabs onchange event", () => {
    const wrapper = findByTestAttr(component, "tabs-container");
    wrapper.props().onChange()
    expect(updateInnerTab).toHaveBeenCalled();
  });

  it("should not render the 'Startup', 'Scripts' & 'IP Whitelisting' tab label if it is a template environment", () => {
    component = setup({ environmentDetails: { service_type: 0 } });
    const startup = findByTestAttr(component, "startup-tab-label");
    const scripts = findByTestAttr(component, "scripts-tab-label");
    const ipwhitelisting = findByTestAttr(component, "ipwhitelisting-tab-label");
    expect(startup.length).toBe(0);
    expect(scripts.length).toBe(0);
    expect(ipwhitelisting.length).toBe(0);
  });

  it("should not render the 'Startup', 'Scripts' & 'IP Whitelisting' tab panel if it is a template environment", () => {
    component = setup({ environmentDetails: { service_type: 0 } });
    const startup = findByTestAttr(component, "startup-tabpanel");
    const scripts = findByTestAttr(component, "scripts-tabpanel");
    const ipwhitelisting = findByTestAttr(component, "ipwhitelisting-tabpanel");
    expect(startup.length).toBe(0);
    expect(scripts.length).toBe(0);
    expect(ipwhitelisting.length).toBe(0);
  });

  describe("", () =>{
   beforeEach(() =>{
     component = setUpwithProvider()
   })
   it("when service_type is 2", () =>{
    component.setProps({environmentDetails: {...environmentDetails, service_type: 2}})
    component.update()
    component.unmount()
   })

   it("should render the 'Domain' tab label", () => {
     act(() =>{

       component= setUpwithProvider({environmentDetails: {...environmentDetails, service_type: 0}})
     })
    component.update()
    const wrapper = findByTestAttr(component, "domain-tab-label");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Permissions' tab label", () => {
    const wrapper = findByTestAttr(component, "permissions-tab-label");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Resources' tab label", () => {
    const wrapper = findByTestAttr(component, "resources-tab-label");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Storage' tab label", () => {
    const wrapper = findByTestAttr(component, "storage-tab-label");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Variables' tab label", () => {
    const wrapper = findByTestAttr(component, "variables-tab-label");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Domain' tab panel", () => {
    act(() =>{

      component= setUpwithProvider({environmentDetails: {...environmentDetails, service_type: 0}})
    })
   component.update()
    const wrapper = findByTestAttr(component, "domain-tabpanel");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Permissions' tab panel", () => {
    const wrapper = findByTestAttr(component, "permissions-tabpanel");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Resources' tab panel", () => {
    const wrapper = findByTestAttr(component, "resources-tabpanel");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Storage' tab panel", () => {
    const wrapper = findByTestAttr(component, "storage-tabpanel");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Variables' tab panel", () => {
    act(() =>{
      component= setUpwithProvider({environmentDetails: {...environmentDetails, service_type: 1}})
    })
    component.update()
    const wrapper = findByTestAttr(component, "variables-tabpanel");
    expect(wrapper.length).toBeGreaterThan(1);
  });

  it("should render the 'Startup' & 'Scripts' tab panel if it service type is 'git'", () => {
    act(() =>{
      component= setUpwithProvider({environmentDetails: {...environmentDetails, service_type: 1}})
    })
    component.update()
    const startup = findByTestAttr(component, "startup-tabpanel");
    expect(startup.length).toBeGreaterThan(1);
  });

  it("should render the 'Startup' & 'Scripts' tab label if it sercide type is 'git'", () => {
    act(() =>{
      component= setUpwithProvider({environmentDetails: {...environmentDetails, service_type: 1}})
    })
    component.update()
    const startup = findByTestAttr(component, "startup-tab-label");
    expect(startup.length).toBeGreaterThan(1);
  });

  })
});
