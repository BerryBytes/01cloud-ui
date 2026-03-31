import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../helpers/utils";
import { PrivateRoute } from "../../containers/PrivateRoute"
import mediaQuery from 'css-mediaquery';

function createMatchMedia(width) {
  return (query) => ({
    matches: mediaQuery.match(query, {
      width,
    }),
    addListener: () => { },
    removeListener: () => { },
  });
}

configure({ adapter: new Adapter() });

const setup = props => {
  const initialProps = {
    classes: {},
    hasValidSession:true,
    location: {pathname: ""},
    ...props
  };
  
  return shallow(
    <PrivateRoute  {...initialProps} />
  )};

describe("PrivateRoute Component", () => {
  let component
  
  beforeAll(() => {
    window.matchMedia = createMatchMedia(window.innerWidth);
  });
  
  beforeEach(() => {
    component = setup()
  })

  it("should call handleDrawerOpen ", () => {
    const route = findByTestAttr(component, "main-route")
    const wrapper = shallow(route.props().render({}))
    const header = findByTestAttr(wrapper, "header-component")
    header.props().handleDrawerOpen()
  });

  it("should call handleDrawerClose ", () => {
    const route = findByTestAttr(component, "main-route")
    const wrapper = shallow(route.props().render({}))
    const header = findByTestAttr(wrapper, "header-component")
    header.props().handleDrawerClose()
  });

})