import React from "react";
import { InfoCard } from "../../../components/organizationinfo/InfoCard";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const setup = (props) => {
  let _props = {
    t: jest.fn(),
    classes: {},
    ...props
  };
  return shallow(<InfoCard {..._props} />);
};

describe("Info Card Test", () => {
  let component = setup();

  it('should render main component without error', () => {
    const wrapper = findByTestAttr(component, "main-container")
    expect(wrapper.length).toBe(1)
  })

  it('should render card content without error', () => {
    const wrapper = findByTestAttr(component, "card-content")
    expect(wrapper.length).toBe(1)
  })

  it('should render card title without error', () => {
    component.setProps({ title : "Test"})
    const wrapper = findByTestAttr(component, "title")
    expect(wrapper.text()).toBe("Test")
  })

  it('should render card count without error', () => {
    component.setProps({ count : 7})
    const wrapper = findByTestAttr(component, "count")
    expect(wrapper.text()).toBe(" 7")
  })

  it('should render card avatar without error', () => {
    const wrapper = findByTestAttr(component, "avatar")
    expect(wrapper.length).toBe(1)
  })

  it('should render card avatar icon without error', () => {
    component.setProps({ CardIcon : "images/puppy.jpg"})
    const wrapper = findByTestAttr(component, "avatar")
    expect(wrapper.text()).toBe("images/puppy.jpg")
  })
});
