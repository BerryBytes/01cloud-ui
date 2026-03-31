import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { SearchInput } from "../../../components/addonssearch/AddonsSearch";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(<SearchInput {...initialProps} t={() => ""} {...props} />);
  return comp;
};

describe("AddMember Popup", () => {
  let component = setup();

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should display the search icon without fail", () => {
    const wrapper = findByTestAttr(component, "search-icon");
    expect(wrapper.length).toBe(1);
  });

  it("should display the search input field without fail", () => {
    const wrapper = findByTestAttr(component, "search-input");
    expect(wrapper.length).toBe(1);
  });

  it("simulating input change event for the search input field", () => {
    const mockCallback = jest.fn();
    component = setup({ onChange: mockCallback });
    const wrapper = findByTestAttr(component, "search-input");
    wrapper.simulate("change");
    expect(mockCallback).toHaveBeenCalled();
  });
});
