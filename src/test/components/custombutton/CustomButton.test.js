import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import CustomButton from "../../../components/custombutton/CustomButton";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(
    <CustomButton {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

describe("CustomButton Component", () => {
  let component = setup();

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-button");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct label for the button", () => {
    component = setup({
      label: "Submit",
    });
    const wrapper = findByTestAttr(component, "main-button");
    expect(wrapper.text()).toBe("Submit");
  });


});
