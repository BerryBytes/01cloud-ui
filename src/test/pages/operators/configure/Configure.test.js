import {  mount, shallow } from "enzyme";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import {Configure} from "../../../../pages/operators/configure/Configure"
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";

const setActiveStep = jest.fn()
const setCompleteData = jest.fn()
const createEnv = jest.fn()

const setup = props => {
    const initialProps = {
      classes: {},
      setActiveStep,
      setCompleteData,
      createEnv,
      ...props
     };
    return shallow(
    <Configure {...initialProps}/>
    )};

const completeData = {
   resource: {id: 1},
    selectedResource:{
      ID: "4f8891fd-f25f-4af2-8535-1ec54025c4e1",
      name: "aiven-operator",
      description: "A Kubernetes operator for provisioning and managing Aiven Databases and other resources",
    }
  }
  const appDetails ={
    ID: "4f8891fd-f25f-4af2-8535-1ec54025c4e1"
  }
  const operatorConfig ={
     values: "yaml data"
  }

  describe("Configure Component", () => {
    let component
    beforeEach(() => {
      component = setup({
          completeData,
          appDetails,
          operatorConfig
      })
    });

    it("handle useEffect", () =>{
      const props = {
        fetchResources: jest.fn(),
        setCompleteData: jest.fn(),
      }
      const {store} = createStore()
      component = mount(
        <Provider store={store}>
                <Configure classes={{}} t={() => ""} {...props} />
        </Provider>
    );
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBeGreaterThanOrEqual(1)
    })

    it("should render name field", () => {
        const wrapper = findByTestAttr(component, "name-field")
        expect(wrapper.length).toBeGreaterThanOrEqual(1)
    })

    it("should render create env button", () => {
        const wrapper = findByTestAttr(component, "create-env-button")
        expect(wrapper.length).toBeGreaterThanOrEqual(1)
    })

    it("should call createEnv on button click", () =>{
      const wrapper = findByTestAttr(component, "create-env-button");
      wrapper.props().onClick()
      expect(createEnv).toHaveBeenCalled()
    })

    it("should render back button", () => {
      const wrapper = findByTestAttr(component, "back-button")
      expect(wrapper.length).toBeGreaterThanOrEqual(1)
    })

    it("should call setActiveStep on back button click", () =>{
      const wrapper = findByTestAttr(component, "back-button");
      wrapper.props().onClick()
      expect(setActiveStep).toHaveBeenCalled()
    })

    it("should render the Operator Resource Paper component wihtout fail", () => {
		const wrapper = findByTestAttr(component, "operator-resource");
		expect(wrapper.length).toBeGreaterThanOrEqual(1);
	});

    it("should render environment-field", () => {
    const wrapper = findByTestAttr(component, "name-field");
    expect(wrapper.length).toBeGreaterThanOrEqual(1);
    });  

    it("should call handleEnvironmentNameChange on button click and test for empty name field", () =>{
      let wrapper = findByTestAttr(component, "name-field");
      wrapper.props().onChange({target :{
        value:""
      }})
      wrapper = findByTestAttr(component, "name-field");

      expect(wrapper.props().error).toBeTruthy()
      expect(wrapper.props().helperText).toContain("Name can't be empty")
    })

    it("should call handleEnvironmentNameChange on button click and test for non empty name field", () =>{
      let wrapper = findByTestAttr(component, "name-field");
      wrapper.props().onChange({target :{
        value:"test"
      }})
      wrapper = findByTestAttr(component, "name-field");
      expect(wrapper.props().error).toBeFalsy()
      expect(wrapper.props().helperText).toBe("")
      expect(wrapper.props().value).toBe("test")
    })

    it("shouldn't render the backdrop loader if environment is not being created", () => {
      const wrapper = findByTestAttr(component, "creating-backdrop");
      expect(wrapper.length).toBe(0);
    });
  
    it("should show backdrop loader if environment is being created", () => {
      component=setup({
        creatingOperatorEnv: true
      })
      const wrapper = findByTestAttr(component, "creating-backdrop");
      expect(wrapper.length).toBe(1);
    });
})