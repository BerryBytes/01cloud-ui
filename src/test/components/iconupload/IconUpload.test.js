import React from "react";
import { shallow } from "enzyme";
import { IconUpload } from "../../../components/iconupload/IconUpload";
import { findByTestAttr } from "../../../helpers/utils";

const jsn = JSON.stringify({ serviceKey: "test" });
const blob = new Blob([jsn], { type: "application/json" });
const file = new File([blob], "serviceAccount.json");

global.URL.createObjectURL = jest.fn();

const handleIconSelection = jest.fn();

const setup = props => {
  const initialProps = {
    t: key => key,
    handleIconSelection,
    isShowPreview: true,
    ...props,
  };

  return shallow(<IconUpload {...initialProps} />);
};

describe("IconUpload test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render upload icon container", () => {
    const uploadIconContainer = findByTestAttr(
      component,
      "uploadIcon-container"
    );

    expect(uploadIconContainer).toHaveLength(1);
  });

  it("should render file field", () => {
    const fileField = findByTestAttr(component, "file-field");
    expect(fileField).toHaveLength(1);
  });

  it("on file select", () => {
    const fileField = findByTestAttr(component, "file-field");

    fileField.props().onChange({ target: { files: [file] } });

    expect(component.state().errorMsg).toBe("");
  });

  it("when imagePreview is available, preview image should be rendered", () => {
    component.setState({ imagePreview: "test" });

    const previewImage = findByTestAttr(component, "preview-image");
    expect(previewImage).toHaveLength(1);
  });
});
