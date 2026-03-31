import React from "react";
import { ContainerHealthCheck } from "../../../components/pods/ContainerHealthCheck";
import { shallow } from "enzyme";
import { findByTestAttr } from "../../../helpers/utils";
import { MockData } from "../../../constants/mockData";

const livenessProbe = MockData.podsList[0].containers[0].livenessProbe;
const readinessProbe = MockData.podsList[0].containers[0].readinessProbe;
const startupProbe = MockData.podsList[0].containers[0].readinessProbe;

const setup = props => {
  const initialProps = {
    livenessProbe,
    readinessProbe,
    startupProbe,
    ...props,
  };

  return shallow(<ContainerHealthCheck {...initialProps} />);
};

describe("ContainerHealthCheck test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render health check container", () => {
    const container = findByTestAttr(component, "health-check-container");

    expect(container).toHaveLength(1);
  });

  it("should render liveness probe", () => {
    const livenessProbeComp = findByTestAttr(component, "liveness-probe");

    expect(livenessProbeComp).toHaveLength(1);
  });

  it("should render readiness probe", () => {
    const readinessProbeComp = findByTestAttr(component, "readiness-probe");

    expect(readinessProbeComp).toHaveLength(1);
  });

  it("should render startup probe", () => {
    const startupProbeComp = findByTestAttr(component, "startup-probe");

    expect(startupProbeComp).toHaveLength(1);
  });
});
