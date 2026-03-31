import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../helpers/utils";
import { NoMatchPage } from "../../containers/NoMatchPage"

configure({ adapter: new Adapter() });

const setup = props => {
  const initialProps = {
    classes: {},
    ...props
  };

  return shallow(
    <NoMatchPage  {...initialProps} />
  )};

describe("NoMatchPage Component", () => {
  let component
  beforeEach(() => {
    component = setup()
  })
  it("should render main container",() => {
    const mainDiv = findByTestAttr(component, "main-container")
    expect(mainDiv).toHaveLength(1)
  });

  it("should render NoContentImage if resource not found",() => {
    const mainDiv = findByTestAttr(component, "noContentImage")
    expect(mainDiv).toHaveLength(1)
  });

})