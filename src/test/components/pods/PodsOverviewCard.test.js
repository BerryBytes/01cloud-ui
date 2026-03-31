import React from "react";
import { PodsOverviewCard } from "../../../components/pods";
import { shallow } from "enzyme";
import {
  findByTestAttr,
  getPodStatusColor,
  getDiffDays,
} from "../../../helpers/utils";
import { MockData } from "../../../constants/mockData";

const podDetail = MockData.podsList[0];

const restartCount = 1;

const handleClick = jest.fn();

const setup = props => {
  const initialProps = { podDetail, restartCount, handleClick, ...props };

  return shallow(<PodsOverviewCard {...initialProps} />);
};

describe("PodsOverviewCard test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render pods overview container", () => {
    const container = findByTestAttr(component, "pods-overview-container");

    expect(container).toHaveLength(1);
  });

  it("should render pod status", () => {
    const podStatusTooltip = findByTestAttr(component, "pod-status-tooltip");
    expect(podStatusTooltip.props().title).toBe(podDetail.status.phase);

    const podStatusIndicator = findByTestAttr(component, "pod-status-color");
    expect(podStatusIndicator.props().style.backgroundColor).toBe(
      getPodStatusColor(podDetail.status.phase)
    );
  });

  it("should render pod name", () => {
    const podName = findByTestAttr(component, "pod-name");
    expect(podName.props().title).toBe(podDetail.name);
  });

  it("should render pod namespace", () => {
    const podNamespace = findByTestAttr(component, "pod-namespace");
    expect(podNamespace.props().label).toBe(podDetail.namespace);
  });

  it("should render pod age", () => {
    const podAge = findByTestAttr(component, "pod-age");
    expect(podAge.props().label).toBe(getDiffDays(podDetail.created_at, true));
  });

  it("should render pod restarts", () => {
    const podRestarts = findByTestAttr(component, "pod-restarts");
    expect(podRestarts.props().label).toBe(String(restartCount));
  });

  it("on clicking pods overview card, handleClick should be called", () => {
    const overviewCard = findByTestAttr(component, "pods-overview-container");

    overviewCard.props().onClick();

    expect(handleClick).toHaveBeenCalledWith(podDetail);
  });
});
