import React from "react";
import { HealthCheckCard } from "../../../components/pods/HealthCheckCard";
import { shallow } from "enzyme";
import { findByTestAttr } from "../../../helpers/utils";
import { MockData } from "../../../constants/mockData";

const livenessProbe = MockData.podsList[0].containers[0].livenessProbe;

const setup = props => {
  const initialProps = {
    ...livenessProbe,
    ...props,
  };

  return shallow(<HealthCheckCard {...initialProps} />);
};

describe("HealthCheckCard test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render health check card", () => {
    const container = findByTestAttr(component, "health-check-card");

    expect(container).toHaveLength(1);
  });

  it("should render health check probe data", () => {
    const initialDelayRow = findByTestAttr(component, "initial-delay");
    expect(initialDelayRow.props().rowValue).toBe(
      livenessProbe.initialDelaySeconds.toString()
    );

    const timeout = findByTestAttr(component, "timeout");
    expect(timeout.props().rowValue).toBe(livenessProbe.timeoutSeconds.toString());

    const probePeriodRow = findByTestAttr(component, "probe-period");
    expect(probePeriodRow.props().rowValue).toBe(livenessProbe.periodSeconds.toString());

    const successThresholdRow = findByTestAttr(component, "success-threshold");
    expect(successThresholdRow.props().rowValue).toBe(
      livenessProbe.successThreshold.toString()
    );

    const failureThresholdRow = findByTestAttr(component, "failure-threshold");
    expect(failureThresholdRow.props().rowValue).toBe(
      livenessProbe.failureThreshold.toString()
    );
  });

  it("should render http uri if available", () => {
    component = setup({
      httpGet: { path: "/healthz", port: 8080 },
    });

    const httpUri = findByTestAttr(component, "http-uri");

    expect(httpUri).toHaveLength(1);
  });

  it("should render tcp socket if available", () => {
    component = setup({
      tcpSocket: {
        port: "websocket",
      },
    });

    const tcpSocket = findByTestAttr(component, "tcp-socket");

    expect(tcpSocket).toHaveLength(1);
  });

  it("should render exec commands if available", () => {
    component = setup({
      exec: {
        command: [
          "sh",
          "-c",
          'password_aux="${MARIADB_ROOT_PASSWORD:-}"\nif [ -f "${MARIADB_ROOT_PASSWORD_FILE:-}" ]; then\n    password_aux=$(cat $MARIADB_ROOT_PASSWORD_FILE)\nfi\nmysqladmin status -uroot -p$password_aux\n',
        ],
      },
      tcpSocket: null,
    });

    const execCommand = findByTestAttr(component, "exec-command");

    expect(execCommand).toHaveLength(1);
  });
});
