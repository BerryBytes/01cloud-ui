import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { BrowserRouter as Router} from 'react-router-dom'
import React from "react";
import { MainRouter } from "../../containers/MainRouter"

configure({ adapter: new Adapter() });

const setup = props => {
  const initialProps = {
    classes: {},
    ...props
  };

  return shallow(
    <MainRouter  {...initialProps} />
  )};

describe("MainRouter Component", () => {
  let component
  beforeEach(() => {
    component = setup()
  })
  it("should render main Router component",() => {
    let route = component.find(Router)
    expect(route).toHaveLength(1)
  })

})