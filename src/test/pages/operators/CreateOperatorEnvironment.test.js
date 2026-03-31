import {  mount, shallow } from "enzyme";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import {CreateOperatorEnvironment} from "../../../pages/operators/CreateOperatorEnvironment"
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";
import BackdropLoader from "../../../components/loader/BackdropLoader";

const history = {goBack: jest.fn()}

const setup = props => {
    const initialProps = {
      classes: {},
      history,
      match: { params: {} },
      ...props
     };

    return shallow(
    <CreateOperatorEnvironment {...initialProps}/>)
  };

  const data=
    {
    selectedResources:{
      name:"avein-operator"
    }
  }
  const appDetails = {
    operator_package_name: "agro-cd"
  }
  
  describe("CreateOperatorEnvironment Component", () => {
    let component 
    beforeEach(() =>{
       component= setup()
    })

    it("handle useEffect", () =>{
      const clearOperatorDetails = jest.fn();
      const props = {
        fetchAppDetails: jest.fn(),
        fetchAppAvailableResource: jest.fn(),
        fetchOperatorDetails : jest.fn(),
        clearOperatorDetails,
        appDetails,
        match: { params: {} },
      }
      const {store} = createStore()
      component = mount(
        <Provider store={store}>
                <CreateOperatorEnvironment classes={{}} t={() => ""} {...props} />
        </Provider>
    );

    component.unmount();
    expect(clearOperatorDetails).toHaveBeenCalled();
    })

    it("should render the main container without error", () => {
      const wrapper = findByTestAttr(component, "main-container");
      expect(wrapper.length).toBeGreaterThanOrEqual(1);
    });
    it("should render two steps in the stepper ", () => {
        const wrapper = findByTestAttr(component, "step");
        expect(wrapper.length).toBeGreaterThanOrEqual(2);
    });
    
    it("should display 'Resource' label in first stepper button ", () => {
        const wrapper = findByTestAttr(component, "step-btn-0").first();
        expect(wrapper.text()).toContain("Resource");
    });
    
    it("should display 'Configure' label in second stepper button ", () => {
        const wrapper = findByTestAttr(component, "step-btn-1").first();
        expect(wrapper.text()).toContain("Configure");
    });  
  
    it("should render 'Resource' step and have correct active step", () => {
    const resource = findByTestAttr(component, "resource-step").first();
    expect(resource.length).toBeGreaterThanOrEqual(1);
    expect(resource.props().activeStep).toBe(0);
    });

   it("should render 'Configure' step and have correct active step", () => {
    const wrapper = findByTestAttr(component, "step-btn-1").first();
    wrapper.props().onClick(1);
    const configure = findByTestAttr(component, "configure-step").first();
    expect(configure.length).toBe(1);
    expect(configure.props().activeStep).toBe(1);
   });

  it("should render goBack", () =>{
    const wrapper = findByTestAttr(component, "backButton");
    wrapper.props().onClick()
    expect(history.goBack).toHaveBeenCalled()
  })
  it("should call handleStepChange with activeStep 0", () => {
    let resource = findByTestAttr(component, "resource-step");
    resource.props().handleStepChange(0, {})
    resource = findByTestAttr(component, "resource-step")
    expect(resource).toHaveLength(1)
  
  });
  it("should call handleStepChange with activeStep 1", () => {
    let resource = findByTestAttr(component, "resource-step");
    resource.props().handleStepChange(1, {})
    const configure = findByTestAttr(component, "configure-step");
    expect(configure).toHaveLength(1)
  
  });

  it("should call handleStepChange with completeData ", () => {
    let resource = findByTestAttr(component, "resource-step");
    resource.props().handleStepChange(1, data)
    const configure = findByTestAttr(component, "configure-step");
    expect(configure).toHaveLength(1)
    expect(configure.props().completeData).toMatchObject(data)
  
  });

  it("when creatingEnv is true, BackdropLoader should be rendered",() => {
    component.setProps({creatingEnv: true});

    const backdropLoader = component.find(BackdropLoader);
    expect(backdropLoader).toHaveLength(1)
  });
  
  });