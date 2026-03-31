import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import CronJobSkeleton from "../../../components/skeletons/CronJobSkeleton";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

describe("CronJobSkeleton test", () => {
  let component;

  beforeEach(() => {
    component = shallow(<CronJobSkeleton />);
  });

  it("it should render cronjob skeleton container", () => {
    const skeletonContainer = findByTestAttr(
      component,
      "cronjob-skeleton-container"
    );
    expect(skeletonContainer).toHaveLength(1);
  });
});
