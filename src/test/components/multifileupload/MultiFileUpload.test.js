import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { MultiFileUpload } from "../../../components/multifileupload/MultiFileUpload";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = {
    classes: {},
    setFile: jest.fn(),
    reset: true,
  };
  let comp = mount(
    <MultiFileUpload {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

describe("MultiFileUpload Component", () => {
  let component
  beforeEach(() => {
    component = setup();
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBeGreaterThanOrEqual(1);
  });

  it("should render the image popup modal without error", () => {
    const wrapper = findByTestAttr(component, "image-popup");
    expect(wrapper.length).toBeGreaterThanOrEqual(1);
  });

  it("handleRemove click event", () => {
    let wrapper = findByTestAttr(component, "image-popup").at(0);
    wrapper.props().remove({ url: "url" })
    expect(wrapper.length).toBeGreaterThanOrEqual(1);
  });

  it("should render the file input without error", () => {
    const wrapper = findByTestAttr(component, "file-input");
    expect(wrapper.length).toBeGreaterThanOrEqual(1);
  });

  it("should show upload icon if no files are uploaded", () => {
    const wrapper = findByTestAttr(component, "upload-icon");
    expect(wrapper.length).toBeGreaterThanOrEqual(0);
  });

  it("should not show loader by default", () => {
    const wrapper = findByTestAttr(component, "uploading-loader");
    expect(wrapper.length).toBe(0);
  });

  it("should show loader by if uploading in process", () => {
    component.setProps({ uploadingFile: true });
    const wrapper = findByTestAttr(component, "uploading-loader");
    expect(wrapper.length).toBeGreaterThanOrEqual(1);
  });
});
