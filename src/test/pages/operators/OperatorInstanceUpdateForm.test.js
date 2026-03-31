import {  shallow , mount} from "enzyme";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import OperatorInstanceUpdateForm from "../../../pages/operators/OperatorInstanceUpdateForm"
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from "react-dom/test-utils";
const setup = props => {
    const initialProps = {
      classes: {},
      ...props
     };
    return shallow(
        <OperatorInstanceUpdateForm {...initialProps} />)
  };

  describe("OperatorInstanceUpdateForm Component", () => {
    let component 
    beforeEach(() =>{
       component= setup()
    })

    it("handle useEffect", () =>{
      const props = {
        match: { params: {} },
        updateValues: jest.fn(),
        yamlValues: {kind: "AtlasCluster"},
      }
      const {store} = createStore()
      component = mount(
        <Provider store={store}>
                <OperatorInstanceUpdateForm classes={{}} t={() => ""} {...props} />
        </Provider>
    );
    })
    it("should render OperatorInstanceFormBody", () => {
        let wrapper = findByTestAttr(component, "operator-form");
        expect(wrapper.length).toBe(1)
    })

    it("should call updateNewValues ", () => {
        let wrapper = findByTestAttr(component, "operator-form");
        act(() =>{
          expect( wrapper.props().updateNewValues())
        })
    })
})