import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import TabsSkeleton from "../../../components/skeletons/TabsSkeleton";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

describe("TabsSkeleton test", () => {
  let component;

  beforeEach(() => {
    component = shallow(<TabsSkeleton />);
  });

  it("it should render tabs skeleton container", () => {
    const skeletonContainer = findByTestAttr(
      component,
      "tabs-skeleton-container"
    );
    expect(skeletonContainer).toHaveLength(1);
  });
});
