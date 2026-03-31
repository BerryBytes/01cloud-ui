import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { Plan } from "../../../../../pages/cluster/createcluster/plan/Plan";
import { AppConstants } from "../../../../../constants/appconstants"

configure({ adapter: new Adapter() });

const applyTerraform = jest.fn()
const updateBlockInfo = jest.fn()
const setDisableContinue = jest.fn()
const handleBack = jest.fn()
const cancelWorkflow = jest.fn()

const setup = (props = {}, state = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(<Plan {...initialProps} t={() => ""} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("Plan Component", () => {
  let component;
  beforeEach(() => {
    component = setup({
      applyTerraform,
      updateBlockInfo,
      setDisableContinue,
      cancelWorkflow,
      handleBack,
      currentOrganization: {
        id: 2
      }
    });
    component.setProps({ activeStep: "4" });
    component.setState({ currentStep: "4" });
  })
  it("should not render the main container if currentStep state is not equal to activeStep prop", () => {
    component.setProps({ activeStep: "3" });
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render the main container if currentStep state is equal to activeStep prop", () => {

    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render scroll-to-bottom button", () => {
    const wrapper = findByTestAttr(component, "scroll-btn");
    expect(wrapper.length).toBe(1);
  });

  it("scroll container onScroll event", () => {
    component.instance().container = {
      current: {
        scrollTop: 120,
        offsetHeight: 10,
        scrollHeight: 15,
      }
    }
    const wrapper = findByTestAttr(component, "scroll-container");
    wrapper.props().onScroll()
    expect(wrapper.length).toBe(1);
  });

  it("scroll-to-bottom button click event", () => {
    const scrollIntoView = jest.fn()
    component.instance().logEndRef = {
      current: {
        scrollIntoView
      }
    }
    const wrapper = findByTestAttr(component, "scroll-btn");
    wrapper.props().onClick()
    expect(scrollIntoView).toHaveBeenCalled();
  });

  it("should render the ANSI logs container without fail", () => {
    const wrapper = findByTestAttr(component, "logs-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render 'Back' button without error", () => {
    const wrapper = findByTestAttr(component, "back-btn");
    expect(wrapper.length).toBe(1);
  });

  it("'Back' button click event", () => {
    const wrapper = findByTestAttr(component, "back-btn");
    wrapper.props().onClick()
    expect(setDisableContinue).toHaveBeenCalled();
    expect(handleBack).toHaveBeenCalled();
  });

  it("should disable the 'Back' button if workflow is running and not cancelled", () => {
    component.setProps({ workflowPhase: AppConstants.WorkflowStatus.Running, cancelled: false });
    const wrapper = findByTestAttr(component, "back-btn");
    expect(wrapper.prop("disabled")).toBe(true);
  });

  it("should render 'Apply' button without error", () => {
    const wrapper = findByTestAttr(component, "apply-btn");
    expect(wrapper.length).toBe(1);
  });

  it("'Apply' button click event", () => {
    const wrapper = findByTestAttr(component, "apply-btn");
    wrapper.props().onClick()
    expect(updateBlockInfo).toHaveBeenCalled();
    expect(applyTerraform).toHaveBeenCalled();
  });

  it("should disable the 'Apply' button if workflow is running", () => {
    component.setProps({ workflowPhase: AppConstants.WorkflowStatus.Running });
    const wrapper = findByTestAttr(component, "apply-btn");
    expect(wrapper.prop("disabled")).toBe(true);
  });

  it("should render 'Cancel' button without error", () => {
    const wrapper = findByTestAttr(component, "cancel-btn");
    expect(wrapper.length).toBe(1);
  });

  it("'Cancel' button click event", () => {
    const wrapper = findByTestAttr(component, "cancel-btn");
    wrapper.props().onClick()
    expect(component.state().confirmCancel).toBe(true);
  })

  it("should disable the 'Cancel' button if workflow is not running or cancelled", () => {
    component.setProps({ workflowPhase: AppConstants.WorkflowStatus.Failed, cancelled: true });
    const wrapper = findByTestAttr(component, "cancel-btn");
    expect(wrapper.prop("disabled")).toBe(true);
  });

  it("should render ConfirmActionPopup on cancel button click", () => {
    const wrapper = findByTestAttr(component, "cancel-btn");
    wrapper.props().onClick()
    const confirm = findByTestAttr(component, "cancel-confirm")
    expect(confirm.length).toBe(1)
  })

  it("ConfirmActionPopup agree event", () => {
    const wrapper = findByTestAttr(component, "cancel-btn");
    wrapper.props().onClick()
    const confirm = findByTestAttr(component, "cancel-confirm")
    confirm.props().handleAgree()
    expect(cancelWorkflow).toHaveBeenCalled()
  })

  it("ConfirmActionPopup disagree event", () => {
    const wrapper = findByTestAttr(component, "cancel-btn");
    wrapper.props().onClick()
    const confirm = findByTestAttr(component, "cancel-confirm")
    confirm.props().handleDisAgree()
    expect(component.state().confirmCancel).toBe(false)
  })
});
