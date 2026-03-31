import React from "react";
import { Resources } from "../../../../../../pages/environment/environmentinfo/settingstab/resourcestab/ResourcesTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import ResourcePaper from "../../../../../../components/resourceenvironment/ResourcePaper";
import ConfirmActionPopup from '../../../../../../components/confirmactionpopup/ConfirmActionPopup';
configure({ adapter: new Adapter() });

const fetchResources = jest.fn();
const fetchAppAvailableResource = jest.fn();
const updateEnvironment = jest.fn();
const changeEnvTabValue = jest.fn();

const setup = (props) => {
  var testProps = {
    fetchResources,
    fetchAppAvailableResource,
    environmentDetails: {
      application_id: 1
    },
    updateEnvironment,
    changeEnvTabValue,
    appDetails: {},
    resourcesList: [{ id: 1 },{ id: 2 }],
    envRole: {},
    appAvailableResource: {},
    ...props,
  };
  const main = shallow(<Resources t={() => ""} {...testProps} />);
  return main;
};

describe("Resources tab", () => {
  let component
  beforeEach(() => {
    component = setup();
  })

  it("should render ResourcePaper component", () => {
    const wrapper = component.find(ResourcePaper);
    expect(wrapper.length).toBe(1);
  });

  it("should pass edit true to ResourcePaper component", () => {
    const wrapper = component.find(ResourcePaper);
    expect(wrapper.props().edit).toBe(true);
  });

  describe("handle continue event", () => {
    it("if lowersubscription, must open ConfirmDeletePopup", () => {
      component.setState(
        {
          systemDetail: {
            resource: { id: 1 ,memory:512,cores:1000},
          },
          initialResource: { id: 2,memory:1024,cores:2000 },
          updated: true,
        },
        () => {
          const wrapper = component.find(ResourcePaper);
          wrapper.props().handleButton();
          expect(component.state().lowerSubscriptionPopupOpen).toBe(true);
        }
      );
    });

    it("if no lowersubscription, must open ConfirmAction", () => {
      component.setState(
        {
          systemDetail: {
            resource: { id: 2 },
          },
          initialResource: { id: 1 },
          updated: true,
        },
        () => {
          const wrapper = component.find(ResourcePaper);
          wrapper.props().handleButton();
          expect(component.state().isConfirmPopupOpen).toBe(true);
        }
      );
    });
  });

  it("should pass edit true to ResourcePaper component", () => {
    const wrapper = component.find(ResourcePaper);
    expect(wrapper.props().edit).toBe(true);
  });

  it("handleDisAgreeHandler Click Event", () => {
    const wrapper = component.find(ConfirmActionPopup)
    wrapper.props().handleDisAgree()
    expect(component.state().isConfirmPopupOpen).toBe(false)
  })

  it("handleAgree Click Event", () => {
    const wrapper = component.find(ConfirmActionPopup)
    wrapper.props().handleAgree()
    expect(component.state().isConfirmPopupOpen).toBe(false)
    expect(updateEnvironment).toHaveBeenCalled()
  })

  it("handelResourceUpdate Event with initial false should set updated false", () => {
    const wrapper = component.find(ResourcePaper)
    const systemDetail = { sys: "system" }
    wrapper.props().handleResourceUpdate(systemDetail, true)
    expect(component.state().updated).toBeFalsy()
    expect(JSON.stringify(component.state().systemDetail)).toBe(JSON.stringify(systemDetail))
  })

  it("handelResourceUpdate Event", () => {
    const wrapper = component.find(ResourcePaper)
    const systemDetail = { sys: "system" }
    wrapper.props().handleResourceUpdate(systemDetail)
    expect(component.state().updated).toBe(true)
    expect(JSON.stringify(component.state().systemDetail)).toBe(JSON.stringify(systemDetail))
  })
});
