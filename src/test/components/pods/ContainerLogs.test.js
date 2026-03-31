import React from "react";
import { ContainerLogs } from "../../../components/pods";
import { shallow } from "enzyme";
import { findByTestAttr } from "../../../helpers/utils";

const url = "url: https://terminal.test.01cloud.dev?token=ehbqkzdkmla260wjjc1q";

const handleLaunchExternalLogs = jest.fn();

const setup = props => {
  const initialProps = { url, handleLaunchExternalLogs, ...props };

  return shallow(<ContainerLogs {...initialProps} />);
};

describe("ContainerLogs test", () => {
  let component;
  beforeEach(() => {
    component = setup();
  });

  describe("when isOpen prop is true", () => {
    beforeEach(() => {
      component = setup({ isOpen: true });
    });

    it("should render logs container if isOpen prop is true", () => {
      const logsContainer = findByTestAttr(component, "logs-container");

      expect(logsContainer).toHaveLength(1);
      expect(logsContainer.props().src).toBe(url);
    });

    it("on clicking launch external logs button, handleLaunchExternalLogs should be called", () => {
      const launchExternalLogsButton = findByTestAttr(
        component,
        "launch-external-logs-button"
      );

      launchExternalLogsButton.props().onClick();

      expect(handleLaunchExternalLogs).toHaveBeenCalled();
    });
  });

  it("should not render logs container if isOpen prop is not true", () => {
    const logsContainer = findByTestAttr(component, "logs-container");

    expect(logsContainer).toHaveLength(0);
  });
});
