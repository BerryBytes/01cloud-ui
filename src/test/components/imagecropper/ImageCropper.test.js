import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { ImageCropper } from "../../../components/imagecropper/ImageCropper";

configure({ adapter: new Adapter() });

const uploadFile = jest.fn();
const onSuccess = jest.fn()

const setup = (props = {}) => {
  const initialProps = { uploadFile, onSuccess, classes: {} };
  let comp = shallow(
    <ImageCropper {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

const file = new File(['img1'], ' img1.jpeg', {type: 'image/jpeg' });

describe("Add DNS Popup Component", () => {
  let component
  beforeEach(() =>{
    component= setup()
  })

  it("should render main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should display correct dialog box title as provided in props", () => {
    component.setProps({ title: "User Profile Picture" });
    const wrapper = findByTestAttr(component, "popup-title");
    expect(wrapper.text()).toBe("User Profile Picture");
  });

  it("should display popup close icon without fail", () => {
    const wrapper = findByTestAttr(component, "close-icon");
    expect(wrapper.length).toBe(1);
  });

  it("should display file upload button without fail", () => {
    let wrapper = findByTestAttr(component, "choose-btn");
    expect(wrapper.length).toBe(0);
    wrapper = findByTestAttr(component, "input");
    wrapper.props().onChange({target:{ files: [file] }})
    component.setState({fileName: "img1", fileType: "image/jpeg"})
  });

  it("shouldn't render the react cropper component if no file is chosen", () => {});

  it("should render the cropper component if related state is available", () => {
    component.setState({ src: {} });
    const wrapper = findByTestAttr(component, "react-crop");
    expect(wrapper.length).toBe(1);
    wrapper.props().onImageLoaded(document.createElement('img'))
    wrapper.props().onComplete( {
      unit: '%',
      width: 50,
      height: 50
    })
    wrapper.props().onChange()
    
  });

  it("should render the 'Upload' button without fail", () => {
    const wrapper = findByTestAttr(component, "upload-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should call function handleUploadClick on upload button click when dontUPload is false ", () => {
    component.setState({finalFile: {}})
    component.setProps({dontUpload:false})
    const upload = findByTestAttr(component, "upload-btn");
    expect(upload.length).toBe(1);
    upload.props().onClick()
  });

  it("should call function handleUploadClick on upload button click when dontUPload is true ", () => {
    component.setState({finalFile: {}})
    component.setProps({dontUpload:true})
    const upload = findByTestAttr(component, "upload-btn");
    expect(upload.length).toBe(1);
    upload.props().onClick()
  });
});
