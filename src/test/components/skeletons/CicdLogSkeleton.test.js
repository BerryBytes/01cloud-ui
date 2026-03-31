import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import CicdLogSkeleton from "../../../components/skeletons/CicdLogSkeleton";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

describe("CicdLogSkeleton test", () => {
  let component;

  beforeEach(() => {
    component = shallow(<CicdLogSkeleton />);
  });

  it("it should render cicdlog skeleton container", () => {
    const skeletonContainer = findByTestAttr(
      component,
      "cicdlog-skeleton-container"
    );
    expect(skeletonContainer).toHaveLength(1);
  });
});
