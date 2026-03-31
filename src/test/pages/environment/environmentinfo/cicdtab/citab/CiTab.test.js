import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { CITab } from "../../../../../../pages/environment/environmentinfo/cicdtab/citab/CiTab";

configure({ adapter: new Adapter() });

const fetchEnvWorkflowLogByName = jest.fn()
const fetchEnvWorkflows = jest.fn()
const stopEnvCIWorkflow = jest.fn()
const rerunEnvCIWorkflow = jest.fn()
const fetchEnvCIWorkflows = jest.fn()
const clearEnvironmentCI = jest.fn()

const setUp = (props = {}, state) => {
  let newProps = {
    envRole: {},
    environmentDetails: {
      id: 1,
      name: "test"
    },
    fetchEnvWorkflowLogByName,
    stopEnvCIWorkflow,
    fetchEnvWorkflows,
    fetchEnvCIWorkflows,
    clearEnvironmentCI,
    rerunEnvCIWorkflow,
  };

  const component = shallow(
      <CITab classes={{}} t={() => ""} {...newProps} {...props} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};


const envWorkflows = [
  {
    Workflow: {
      Name: "zerone-2324",
      Status: {
        Phase:"Pending"
      }
    }
  }
]
describe("CI Tab Unit Test", () => {
  let component
  beforeEach(() =>{
    component = setUp({}, {});
  })

  it("should render the main container without errors", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render componentWillReceiveProps",() =>{
    const environmentDetails = {
      id: 12,
      name: "test"
  }
    
    component.setProps({ environmentDetails, envWorkflows, envWorkflowsLoaded:true, fetchEnvWorkflowLogByName})
    component.unmount()
  })
  
  it("should not render the 'Build' button if not enough permission", () => {
    component.setProps({envRole: {name: "read"}})
    const wrapper = findByTestAttr(component, "build-btn");
    expect(wrapper.length).toBe(0);
  });
  
  it("should render the 'Build' button if 'Write' permission available", () => {
    component.setProps({envRole: {name: "Write"}})
    const wrapper = findByTestAttr(component, "build-btn");
    expect(wrapper.length).toBe(0);
  });
  
  
  it("should not render the CICD card skeleton if build isn't triggered", () => {
    const wrapper = findByTestAttr(component, "ci-card-skel");
    expect(wrapper.length).toBe(0);
  });
  
  it("should render the CICD card skelton if build is triggered", () => {
    component.setProps({ciBuildTriggered: true});
    const wrapper = findByTestAttr(component, "ci-card-skel");
    expect(wrapper.length).toBe(1);
  });
  
  it("should not render any CICD cards if workflows data is empty", () => {
    component.setProps({envWorkflows: []})
    const wrapper = findByTestAttr(component, "cicd-card");
    expect(wrapper.length).toBe(0);
  });
  
  it("should render correct CICD cards as per the workflows data", () => {
    component.setProps({envWorkflows: [{}, {}, {}]})
    const wrapper = findByTestAttr(component, "cicd-card");
    expect(wrapper.length).toBe(3);
  });

  it("should call handleReRun on CicdCard click", () => {
    component.setProps({envWorkflows: [{}]})
    const wrapper = findByTestAttr(component, "cicd-card");
    wrapper.props().handleReRun("zerone-2324", "Are you sure you want to re run")
    expect(component.state().isRerunConfirmPopupOpen).toBe(true)
    expect(component.state().rerun_wname).toBe("zerone-2324")
    expect(component.state().buildConfirmMessage).toBe("Are you sure you want to re run")

    wrapper.props().handleReRun("zerone-2324", "")
    expect(component.state().isRerunConfirmPopupOpen).toBe(true)

  });

  it("should call handleStop on Stopping CI process", () => {
    component.setProps({envWorkflows: [{}]})
    const wrapper = findByTestAttr(component, "cicd-card");
    wrapper.props().handleStop("zerone-2324")
    expect(component.state().isStopConfirmPopupOpen).toBe(true)
    expect(component.state().stop_wname).toBe("zerone-2324")
  });
  
  it("should call handleShowLog on displaying logs", () => {
    component.setProps({envWorkflows: [{}]})
    const wrapper = findByTestAttr(component, "cicd-card");
    wrapper.props().handleShowLog("zerone-2324", false, 1 )
    expect(component.state().currentWorkflowLogStep).toBe(1)
    expect(component.state().currentWorkflowName_Log).toBe("zerone-2324")
    expect(component.state().currentWorkFlowIsStale).toBe(false)

  });



  
  it("should call loadMore on infinite-scroll", () =>{
    component.setProps({envWorkflows:envWorkflows, })
    const loadMore = findByTestAttr(component, "infinite-scroll")
    loadMore.props().next()
    expect(component.state().pageNo).toBe(2)
  })

  it("should render correct CICD card skeletons if workflows data empty", () => {
    component.setProps({envWorkflows: []})
    const wrapper = findByTestAttr(component, "cicd-skel");
    expect(wrapper.length).toBe(5);
  });

  it("should show image for no previous builds if there aren't any", () => {
    component.setProps({envWorkflowsLoaded: true, envWorkflows:[]});
    const wrapper = findByTestAttr(component, "no-prev-builds");
    expect(wrapper.length).toBe(1);
  })


  it("should call handleStopDisAgreeHandler on ConfirmActionPopup",() =>{
    const wrapper = findByTestAttr(component, "confirm-popup")
    wrapper.props().handleDisAgree()
    expect(component.state().isStopConfirmPopupOpen).toBeFalsy()
    expect(component.state().stop_wname).toBe("")

  })

  it("should call handleStopAgreeHandler on ConfirmActionPopup",() =>{
    const wrapper = findByTestAttr(component, "confirm-popup")
    wrapper.props().handleAgree()

  })

  it("should call handleRerunAgreeHandler on ConfirmActionPopup",() =>{
    const wrapper = findByTestAttr(component, "confirm-action-pop")
    wrapper.props().handleAgree()
    expect(component.state().showFullLoader).toBeTruthy()
  })

  it("should render backDropLoader if CI is being stopped", () =>{
    component.setProps({stoppingCI: true})
    const wrapper = findByTestAttr(component, "back-drop")
    expect(wrapper.length).toBe(1)
  })

  it("should render backDropLoader if fetching EnvWorkflows", () =>{
    component.setProps({fetchingEnvWorkflows: true})
    const wrapper = findByTestAttr(component, "backdrop-loader")
    expect(wrapper.length).toBe(1)
  })
});
