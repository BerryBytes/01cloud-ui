import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import AddonSkeleton from "../../../components/skeletons/AddonSkeleton";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

describe("AddonSkeleton test", () => {
  let component;

  beforeEach(() => {
    component = shallow(<AddonSkeleton />);
  });

  it("it should render skeleton container", () => {
    const skeletonMainContainer = findByTestAttr(
      component,
      "skeleton-main-container"
    );
    expect(skeletonMainContainer).toHaveLength(1);
  });
});
