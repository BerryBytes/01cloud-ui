import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import {
  findByTestAttr,
  getDateInStandardFormat,
} from "../../../../../helpers/utils";
import { RegistryTab } from "../../../../../pages/organization/organizationinfo/registrytab/RegistryTab";
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../../../i18n";
import createStore from "../../../../../redux/createStore";
import { Provider } from "react-redux";
import AddRegistry from '../../../../../pages/organization/organizationinfo/registrytab/AddRegistry';

configure({ adapter: new Adapter() });

const getRegistries = jest.fn()
const deleteRegistry = jest.fn()

const setup = (props = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(<RegistryTab {...initialProps} t={() => ""} {...props} />);
  return comp;
};

describe("RegistryTab unit test", () => {
  let component;
  beforeEach(() => {
    component = setup({
      getRegistries,
      deleteRegistry,
    });
  })

  it("mount event", () => {
    const props = {
      getRegistries: jest.fn(),
      clearRegistryInfo: jest.fn(),
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>
          <RegistryTab classes={{}} t={() => ""} {...props} />
        </I18nextProvider>
      </Provider>
    );
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the 'Add Registry' button without fail", () => {
    const wrapper = findByTestAttr(component, "add-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the Add Registry Popup by default", () => {
    const wrapper = findByTestAttr(component, "add-reg-popup");
    expect(wrapper.length).toBe(0);
  });

  it("Clicking the 'Add Registry' button to open the popup", () => {
    const wrapper = findByTestAttr(component, "add-btn");
    wrapper.simulate("click");
    const popup = findByTestAttr(component, "add-reg-popup");
    expect(popup.length).toBe(1);
  });

  it("popup onClose event", () => {
    const wrapper = findByTestAttr(component, "add-btn");
    wrapper.simulate("click");
    let popup = findByTestAttr(component, "add-reg-popup");
    popup.props().onClose()
    popup = findByTestAttr(component, "add-reg-popup");
    expect(popup.length).toBe(0);
  });

  it("openAddPopup true must render AddRegistry", () => {
    const wrapper = findByTestAttr(component, "add-btn");
    wrapper.simulate("click");
    const addRegistry = component.find(AddRegistry)
    expect(addRegistry.length).toBe(1);
  });

  it(" AddRegistry successCallback event", () => {
    const wrapper = findByTestAttr(component, "add-btn");
    wrapper.simulate("click");
    const addRegistry = component.find(AddRegistry)
    addRegistry.props().successCallback()
    expect(getRegistries).toHaveBeenCalled();
  });

  it("should render the Registry list table container", () => {
    const wrapper = findByTestAttr(component, "table-container");
    expect(wrapper.length).toBe(1);
  });

  it("no table rows should be displayed if registry list is empty", () => {
    component = setup({ registrylist: [] });
    const wrapper = findByTestAttr(component, "registry-row");
    expect(wrapper.length).toBe(0);
  });

  it("correct number of table rows should be displayed", () => {
    component = setup({ registrylist: [{}, {}] });
    const wrapper = findByTestAttr(component, "registry-row");
    expect(wrapper.length).toBe(2);
  });

  describe("Registry Table row", () => {
    beforeEach(() => {
      component = setup({
        deleteRegistry,
        registrylist: [
          {
            id: 2,
            name: "my-registry",
            provider: "aws",
            createdat: "2021-03-25T11:09:11.736657Z",
          },
        ],
      })
    })

    it("should display correct rgistry name in the table row", () => {
      const wrapper = findByTestAttr(component, "registry-name").at(0);
      expect(wrapper.text()).toBe(" my-registry ");
    });

    it("should display correct rgistry name in the table row", () => {
      const wrapper = findByTestAttr(component, "registry-provider").at(0);
      expect(wrapper.text()).toBe("aws");
    });

    it("should display correct rgistry name in the table row", () => {
      const wrapper = findByTestAttr(component, "registry-created").at(0);
      expect(wrapper.text()).toBe(
        getDateInStandardFormat("2021-03-25T11:09:11.736657Z")
      );
    });

    it("should display registry edit icon without fail", () => {
      const wrapper = findByTestAttr(component, "registry-edit").at(0);
      expect(wrapper.length).toBe(1);
    });

    it("Registry edit icon call", () => {
      const wrapper = findByTestAttr(component, "registry-edit").at(0);
      wrapper.props().onClick({
        id: 2
      })
      const reg = findByTestAttr(component, "add-reg-popup");
      expect(reg.length).toBe(1);
    });

    it("should display registry delete icon without fail", () => {
      const wrapper = findByTestAttr(component, "registry-delete").at(0);
      expect(wrapper.length).toBe(1);
    });

    it("Registry delete icon click event", () => {
      const wrapper = findByTestAttr(component, "registry-delete").at(0);
      wrapper.props().onClick({ id: 2 })
      const delPop = findByTestAttr(component, "delete-reg-popup")
      expect(delPop.length).toBe(1)
    });

    it("Confirm Delete handleDisAgree event", () => {
      const wrapper = findByTestAttr(component, "registry-delete").at(0);
      wrapper.props().onClick({ id: 2 })
      let delPop = findByTestAttr(component, "delete-reg-popup")
      delPop.props().handleDisAgree()
      delPop = findByTestAttr(component, "delete-reg-popup")
      expect(delPop.length).toBe(0)
    });

    it("Confirm Delete handleAgree event", () => {
      const wrapper = findByTestAttr(component, "registry-delete").at(0);
      wrapper.props().onClick({ id: 2 })
      let delPop = findByTestAttr(component, "delete-reg-popup")
      delPop.props().handleAgree()
      expect(deleteRegistry).toHaveBeenCalled()
    });
  });
});
