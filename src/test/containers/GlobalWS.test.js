import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../helpers/utils";
import { GlobalWS } from "../../containers/GlobalWS"

configure({ adapter: new Adapter() });

Object.assign(window, {
  config: {
    REACT_APP_SOCKET_IO_ENDPOINT: "wss://api.test.01cloud.dev/ws"
  },
});

const setup = props => {
  const initialProps = {
    classes: {},
    ...props
  };

  return shallow(
    <GlobalWS  {...initialProps} />
  )};

describe("GlobalWS Component", () => {
  let component
  beforeEach(() => {
    component = setup()
  })
  it("should render main container", async () => {
    const mainDiv = findByTestAttr(component, "main")
    expect(mainDiv).toHaveLength(1)
    component.unmount()
  });

})