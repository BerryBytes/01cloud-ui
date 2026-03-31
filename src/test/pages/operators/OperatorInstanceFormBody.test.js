import {  mount, shallow } from "enzyme";
import React from "react";
import {OperatorInstanceFormBody} from "../../../pages/operators/OperatorInstanceFormBody"
import AdvancedDeploymentForm from "../../../components/deploymentformbody/AdvancedDeploymentForm";
import ResourceDetail from "../../../pages/operators/operatorsinfo/ResourceDetail"
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";

const updateNewValues = jest.fn()

const setup = props => {
    const initialProps = {
      classes: {},
      updateNewValues,
      ...props
     };

    return shallow(
    <OperatorInstanceFormBody {...initialProps}/>)
  };
 
  describe("OperatorInstanceFormBody Component", () => {
    let component 
    beforeEach(() =>{
       component= setup()
    })

    it("handle useEffect", () =>{
      const props = {

      }
      const {store} = createStore()
      component = mount(
        <Provider store={store}>
                <OperatorInstanceFormBody classes={{}} t={() => ""} {...props} />
        </Provider>
    );
    })

    it("should render AdvancedDeploymentForm", () => {
        const wrapper = component.find(AdvancedDeploymentForm)
        expect(wrapper.length).toBe(1)
    })

    it("should render ResourceDetail", () => {
        const wrapper = component.find(ResourceDetail)
        expect(wrapper.length).toBe(1)
    })

    it("should call  handleValuesChange ", () => {
        const wrapper = component.find(AdvancedDeploymentForm)
        wrapper.props().handleValuesChange()
        expect(updateNewValues).toHaveBeenCalled()
    })
})