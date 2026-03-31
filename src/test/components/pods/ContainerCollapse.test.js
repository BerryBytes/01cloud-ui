import React from "react";
import { ContainerCollapse } from "../../../components/pods/ContainerCollapse";
import { Collapse, CardHeader } from "@material-ui/core";
import { shallow } from "enzyme";
import { findByTestAttr } from "../../../helpers/utils";

const setup = props => {
  const initialProps = {
    children: React.Fragment,
    ...props,
  };

  return shallow(<ContainerCollapse {...initialProps} />);
};

describe("ContainerCollapse test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render collapse container", () => {
    const collapseCard = findByTestAttr(component, "collapse-card-container");

    expect(collapseCard).toHaveLength(1);
  });

  it("on clicking expand button, Collapse should be expanded", () => {
    const cardHeaderAvatar = shallow(component.find(CardHeader).props().avatar);
    const expandButton = findByTestAttr(cardHeaderAvatar, "expand-button");

    expandButton.props().onClick();

    const collapseComp = component.find(Collapse);

    expect(collapseComp.props().in).toBeTruthy();
  });

  it("if defaultExpand props is passed, Collapse should be expanded by default", () => {
    component = setup({ defaultExpand: true });

    const collapseComp = component.find(Collapse);

    expect(collapseComp.props().in).toBeTruthy();
  });
});
