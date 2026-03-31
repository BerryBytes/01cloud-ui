import React from "react";
import { ContainerWebShell } from "../../../components/pods";
import { shallow } from "enzyme";
import { findByTestAttr } from "../../../helpers/utils";

const url = "url: https://terminal.test.01cloud.dev?token=ehbqkzdkmla260wjjc1q";

const handleLaunchExternalShell = jest.fn();

const setup = props => {
  const initialProps = { url, handleLaunchExternalShell, ...props };

  return shallow(<ContainerWebShell {...initialProps} />);
};

describe("ContainerWebShell test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  describe("when isOpen prop is true", () => {
    beforeEach(() => {
      component = setup({ isOpen: true });
    });

    it("should render webshell container", () => {
      const webShellContainer = findByTestAttr(component, "webshell-container");

      expect(webShellContainer).toHaveLength(1);
      expect(webShellContainer.props().src).toBe(url);
    });

    it("on clicking launch external webshell button, handleLaunchExternalShell should be called", () => {
      const launchExternalShellButton = findByTestAttr(
        component,
        "launch-external-shell-button"
      );

      launchExternalShellButton.props().onClick();

      expect(handleLaunchExternalShell).toHaveBeenCalled();
    });
  });

  it("should not render webshell container if isOpen prop is not true", () => {
    const webShellContainer = findByTestAttr(component, "webshell-container");

    expect(webShellContainer).toHaveLength(0);
  });
});
