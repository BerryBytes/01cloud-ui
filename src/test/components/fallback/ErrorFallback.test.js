import React from "react";
import { ErrorFallback } from "../../../components/fallback/ErrorFallback";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const setup = (props) => {
  let _props = {
    ...props,
  };
  return shallow(<ErrorFallback {..._props} />);
};

describe("Error Fall Back", () => {
  let component = setup();

  it('should render main container without error', () => {
    const wrapper = findByTestAttr(component, 'main-container')
    expect(wrapper.length).toBe(1)
  })

  it('should render the image for fallback', () => {
    const wrapper = findByTestAttr(component, 'image')
    expect(wrapper.props().src).toBe("/images/infographics/search.svg")
  })

  it('should render error text', () => {
    const wrapper = findByTestAttr(component, 'error-text')
    expect(wrapper.text()).toBe("Oops! Seems like some error occured. We'll fix it asap.")
  })

  it('should render reload button', () => {
    const wrapper = findByTestAttr(component, 'reload-button')
    expect(wrapper.length).toBe(1)
  })

  it('reload button click event ', () => {
    const wrapper = findByTestAttr(component, 'reload-button')
    wrapper.props().onClick(0)
  })

  it('should render text in the reload button', () => {
    const wrapper = findByTestAttr(component, 'reload-button')
    expect(wrapper.text()).toBe("Reload the page")
  })

  it('should render home button', () => {
    const wrapper = findByTestAttr(component, 'home-button')
    expect(wrapper.length).toBe(1)
  })

  it('home button click event', () => {
    const wrapper = findByTestAttr(component, 'home-button')
    wrapper.props().onClick(1)
    expect(wrapper.length).toBe(1)
  })

  it('should render text in the home button', () => {
    const wrapper = findByTestAttr(component, 'home-button')
    expect(wrapper.text()).toBe(" Go to Home ")
  })
});
