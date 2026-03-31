import React from "react";
import { MuiNumberCounter } from "../../../components/textfield/MuiNumberCounter";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { act } from "react-dom/test-utils";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";

configure({ adapter: new Adapter() });

const updateValueChange = jest.fn();

const {store} = createStore();

const setup = (props) => {
  let _props = {
    t: jest.fn(),
    classes: {},
    updateValueChange,
    initialValue:1,
    defaultValue:1,
    maxValue:5,
    updateIncomingValue:1,
    additionalData1:true,
    unit:1,
    ...props,
  };
 
  const component = mount(<Provider store={store}><MuiNumberCounter {..._props}/></Provider>)
return component;
};

describe("Mui Number Counter ", () => {
    let component 
    beforeEach(() => {
      component = setup();
    })

    it('should render the text field container', () => {
        const wrapper = findByTestAttr(component, "text-field-container").first();
        expect(wrapper.length).toBe(1)
    })

    it("text filed container on change", () => {
      const wrapper = findByTestAttr(component, "text-field-container").first();
      act(() => {
        wrapper.props().onChange({target:{value:1}})
      })
    })

    it("icon button onclick", ()=>{
      const iconBtn = findByTestAttr(component, "icon-btn").first();
      act(() => {
        iconBtn.props().onClick({target:{value:1}})
      })
    })

    it("end icon button onclick", ()=>{
      const iconBtnEnd = findByTestAttr(component, "icon-btn-end").first();
      act(() => {
        iconBtnEnd.props().onClick({target:{value:1}})
      })
    })

    it('checking testcase for empty unit and intitialValue props',() => {
      component = setup({unit:"",initialValue:""});
    })

    it("test filed container on unmounting",()=>{
      component.unmount();
    })
});
