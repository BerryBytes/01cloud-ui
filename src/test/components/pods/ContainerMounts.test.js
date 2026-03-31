import React from "react";
import { ContainerMounts } from "../../../components/pods";
import { shallow } from "enzyme";
import { findByTestAttr } from "../../../helpers/utils";
import { MockData } from "../../../constants/mockData";

const mounts = MockData.podsList[0].containers[0].volumeMounts;

const setup = props => {
  const initialProps = { mounts, ...props };

  return shallow(<ContainerMounts {...initialProps} />);
};

describe("ContainerMounts test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render mounts container", () => {
    const container = findByTestAttr(component, "mounts-container");

    expect(container).toHaveLength(1);
  });

  it("should render mount items", () => {
    const mountItems = findByTestAttr(component, "mount-item");

    expect(mountItems).toHaveLength(mounts.length);
  });

  it("should render mount item data", () => {
    const mountItemName = findByTestAttr(component, "mount-item-name").first();
    expect(mountItemName.props().children).toBe(mounts[0].name);

    const mountItemMountPath = findByTestAttr(
      component,
      "mount-item-mountPath"
    ).first();
    expect(mountItemMountPath.props().children).toBe(mounts[0].mountPath);

    const mountItemSubPath = findByTestAttr(
      component,
      "mount-item-subPath"
    ).first();
    expect(mountItemSubPath.props().children).toBe(mounts[0].subPath);

    const mountItemReadOnly = findByTestAttr(
      component,
      "mount-item-readOnly"
    ).first();
    expect(mountItemReadOnly.props().children).toBe(
      String(mounts[0].readOnly || "")
    );

    const mountItemSourceType = findByTestAttr(
      component,
      "mount-item-sourceType"
    ).first();
    expect(mountItemSourceType.props().children).toBe(mounts[0].sourceType);

    const mountItemSourceName = findByTestAttr(
      component,
      "mount-item-sourceType"
    ).first();
    expect(mountItemSourceName.props().children).toBe(mounts[0].sourceName);
  });

  it("when mounts prop is empty, it should render no data message", () => {
    component = setup({ mounts: [] });

    const noData = findByTestAttr(component, "no-data");

    expect(noData).toHaveLength(1);
  });
});
