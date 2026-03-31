import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../helpers/utils";
import { WebSocketConnection } from "../../containers/WebsocketConnection"

configure({ adapter: new Adapter() });

const getInstalledAddons = jest.fn()

Object.assign(window, {
  config: {
    REACT_APP_SOCKET_IO_ENDPOINT: "wss://api.test.01cloud.dev/ws"
  },
});

const setup = props => {
  const initialProps = {
    classes: {},
    envId:0,
    getInstalledAddons,
    environmentDetails:{
      id:0,
    },
    ...props
  };

  return shallow(
    <WebSocketConnection  {...initialProps} />
  )};

describe("WebSocketConnection Component", () => {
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