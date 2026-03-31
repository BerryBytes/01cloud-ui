import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import CicdCardSkeleton from "../../../components/skeletons/CicdCardSkeleton";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

describe("CicdCardSkeleton test", () => {
  let component;

  beforeEach(() => {
    component = shallow(<CicdCardSkeleton />);
  });

  it("it should render cicd skeleton container", () => {
    const skeletonContainer = findByTestAttr(
      component,
      "cicd-skeleton-container"
    );
    expect(skeletonContainer).toHaveLength(1);
  });
});
