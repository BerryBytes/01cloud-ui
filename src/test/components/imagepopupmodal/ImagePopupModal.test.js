import React from "react";
import ImagePopupModal from "../../../components/imagepopupmodal/ImagePopupModal";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import ImageViewer from "react-simple-image-viewer";

configure({ adapter: new Adapter() });

const setUp = (props) => {
  const newprops = {
    images: [],
    readOnly: false,
    remove: jest.fn(),
    ...props,
  };

  const component = shallow(
    <ImagePopupModal classes={{}} t={() => ""} {...newprops} />
  );

  return component;
};

const images = [
  {
    fileType: "image/png",
    fileValue:
      "https://api.test.01cloud.dev/uploads/image/png/8247a15a-6f35-4afa-9d8f-355b1676df76.png",
    fileName: "aws.png",
  },
  {
    fileType: "image/jpeg",
    fileValue:
      "https://api.test.01cloud.dev/uploads/image/jpeg/218ca3f4-7027-472c-850f-1df661b2afb3.jpg",
    fileName: "Buddha.jpg",
  },
  {
    fileType: "image/jpeg",
    fileValue:
      "https://api.test.01cloud.dev/uploads/image/jpeg/e7082cbb-9046-4893-abe9-8e444a9bc9f5.jpeg",
    fileName: "download.jpeg",
  },
];

describe("ImagePopupModal component", () => {
  let remove = jest.fn();
  let component;
  beforeEach(() => {
    component = setUp({
      images: images,
    });
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render images-container for each image", () => {
    const wrapper = findByTestAttr(component, "images-container");
    expect(wrapper.length).toBe(images.length);
  });

  it("should render bg-image-container for each image", () => {
    const wrapper = findByTestAttr(component, "bg-image-container");
    expect(wrapper.length).toBe(images.length);
  });

  it("should render zoom in icon button for each image", () => {
    const wrapper = findByTestAttr(component, "images-container");
    wrapper.forEach((w) => {
      const i = findByTestAttr(w, "zoomin-icon");
      expect(i.length).toBe(1);
    });
  });

  it("should render delete imagge icon in case of readOnly props set to false", () => {
    const wrapper = findByTestAttr(component, "images-container");
    wrapper.forEach((w) => {
      const i = findByTestAttr(w, "remove-icon");
      expect(i.length).toBe(1);
    });
  });

  it("shouldn't render delete imagge icon in case of readOnly props set to true", () => {
    component = setUp({
      images,
      readOnly: true,
    });
    const wrapper = findByTestAttr(component, "images-container");
    wrapper.forEach((w) => {
      const i = findByTestAttr(w, "remove-icon");
      expect(i.length).toBe(0);
    });
  });

  it("should render ImageViewer component when zoom Icon is clicked", () => {
    component = setUp({
      images,
      readOnly: true,
    });
    const wrapper = findByTestAttr(component, "images-container").first();
    expect(component.find(ImageViewer).length).toBe(0);
    const i = findByTestAttr(wrapper, "zoomin-icon");
    i.props().onClick();
    expect(component.find(ImageViewer).length).toBe(1);
  });

  it("should render one image less on close Icon click", () => {
    component = setUp({
      images,
      remove,
      readOnly: false,
    });
    const wrapper = findByTestAttr(component, "images-container");
    const rem = findByTestAttr(wrapper.first(), "remove-icon");
    expect(wrapper.length).toBe(images.length);
    rem.props().onClick();
    expect(remove).toHaveBeenCalled();
    expect(remove).toHaveBeenCalledWith(images[0]);
  });
});
