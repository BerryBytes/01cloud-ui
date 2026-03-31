import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { DeploymentStrategy } from "../../../components/cddeployment/DeploymentStrategy";
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../i18n";
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";
configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(
    <DeploymentStrategy {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

describe("DeploymentStrategy Component", () => {
  let component
  beforeEach(() => {
    component = setup({});
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the input to select deployment type if cdConfig isn't availabel", () => {
    const wrapper = findByTestAttr(component, "deployment-type-select");
    expect(wrapper.length).toBe(0);
  });

  describe("cdConfig as props", () => {
    beforeEach(() => {
      component.setProps({
        cdConfig: {
          properties: {
            ABTesting: {
              title: "AB - Testing",
            },
            blueGreen: {
              title: "Blue green",
            },
            canary: {
              title: "Canary",
            },
            rollingUpdate: {
              title: "Rolling update",
            },
          },
        },

      })
    })

    it("should render the input to select deployment type if cdConfig is available", () => {
      const wrapper = findByTestAttr(component, "deployment-type-select");
      expect(wrapper.length).toBe(1);
    });

    it("should show correct number of deployment type items to select", () => {
      const wrapper = findByTestAttr(component, "deployment-type-item");
      expect(wrapper.length).toBe(4);
    });

    it("should show correct title for each deployment type item", () => {
      const wrapper = findByTestAttr(component, "deployment-type-item");
      expect(wrapper.at(0).text()).toBe("AB - Testing");
      expect(wrapper.at(1).text()).toBe("Blue green");
      expect(wrapper.at(2).text()).toBe("Canary");
      expect(wrapper.at(3).text()).toBe("Rolling update");
    });

    it("deploymentChange event", () => {
      let wrapper = findByTestAttr(component, "deployment-type-select")
      wrapper.props().onChange({
        target: {
          value: "test"
        }
      })
      wrapper = findByTestAttr(component, "deployment-type-select")
      expect(wrapper.props().value).toBe("test")
    })

  })

  it("mount event", () => {
    const props = {
      handleChange: jest.fn(),
      fetchDeploymentTypes: jest.fn(),
      deployment: {
        rollingUpdate: "test"
      },
      cdConfig: {
        properties: {
          name: "Config"
        }
      },
      newClusterData: {
        id: 1,
        rollingUpdate: { test: "test" }
      }
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>
          <DeploymentStrategy classes={{}} t={() => ""} {...props} />
        </I18nextProvider>
      </Provider>
    );
  })
});
