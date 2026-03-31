import { mount, shallow } from "enzyme";
import React from "react";
import OperatorInstanceForm from "../../../pages/operators/OperatorInstanceForm"
import { OperatorInstanceFormBody } from "../../../pages/operators/OperatorInstanceFormBody"
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from "react-dom/test-utils";

const setup = props => {
  const initialProps = {
    classes: {},
    ...props
  };

  return shallow(
    <OperatorInstanceForm {...initialProps} />)
};

describe("OperatorInstanceForm Component", () => {
  let component
  beforeEach(() => {
    component = setup()
  })
  it("handle useEffect", () => {
    const props = {
      match: { params: {} },
      updateValues: jest.fn(),
      selectedResource: { yamlExample:{kind: "AtlasCluster" }},
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
        <OperatorInstanceForm classes={{}} t={() => ""} {...props} />
      </Provider>
    );
  })
  it("should render OperatorInstanceFormBody", () => {
    const wrapper = component.find(OperatorInstanceFormBody)
    expect(wrapper.length).toBe(1)
  })

  it("should call  updateNewValues ", () => {
    const wrapper = component.find(OperatorInstanceFormBody)
    act(() => {
      expect(wrapper.props().updateNewValues())
    })
  })
})