import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../helpers/utils";
import { App } from "../../containers/App"

configure({ adapter: new Adapter() });

const preventDefault = jest.fn()

const setup = props => {
  const initialProps = {
    classes: {},
    preventDefault,
    ...props
  };

  return shallow(
    <App  {...initialProps} />
  )};

describe("App Component", () => {
  let component
  beforeEach(() => {
    component = setup()
  })
  it("should render main container",() => {
    const mainDiv = findByTestAttr(component, "main-container")
    expect(mainDiv).toHaveLength(1)
  });

  it("should render button updated-version if isLatestVersion is false  ",() => {
    const wrapper = findByTestAttr(component, "clearcache")
    const clearCache = shallow(wrapper.props().children({isLatestVersion:false, emptyCacheStorage:() =>{}}))
    const button = findByTestAttr (clearCache, "updated-version")
    button.props().onClick({preventDefault})
  });

})