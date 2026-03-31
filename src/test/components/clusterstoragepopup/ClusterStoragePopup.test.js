import React from "react";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { act } from "@testing-library/react";
import { findByTestAttr } from "../../../helpers/utils";
import { ClusterStoragePopup } from "../../../components/clusterstoragepopup/ClusterStoragePopup";
import { ClusterProviders } from "../../../constants/clusterconstants";
import { MenuItem } from "@material-ui/core";
import { AppConstants } from "../../../constants/appconstants";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";

configure({ adapter: new Adapter() });

const providerConfig = {properties:{region:"us-east"}}
const editData = {provider:"gcp", region:"us-east", project_id:12}
const getProviderConfig = jest.fn()
const setClusterStorage = jest.fn()
const handleClosePopup = jest.fn()
const file = new File(['img1'], ' img1.jpeg', {type: 'image/jpeg' });

const setup = (props) => {
  const testProps = {
    classes: {},
    editMode: false,
    openPopup: true,
    clusterDetails: {},
    handleClosePopup: jest.fn(),
    providerConfig: {},
    ...props,
  };
  return shallow(<ClusterStoragePopup t={() => ""} {...testProps} />);
};

const setupMount = (props) => {
  const testProps = {
    classes: {},
    providerConfig,
    getProviderConfig,
    setClusterStorage,
    handleClosePopup,
    editData,
    ...props,
  };
  const {store} = createStore()
  return mount(<Provider store= {store}><ClusterStoragePopup t={() => ""} {...testProps} /> </Provider>);
};

describe("ClusterStoragePopup component", () => {
  let component
  beforeEach(() =>{
    component = setup();
  })

  it("should render storage popup and call handleClosePopup on closing Dialog box", () => {
    const wrapper = findByTestAttr(component, "storage-popup");
    expect(wrapper.length).toBe(1);
    wrapper.props().onClose()
  });

  it("Should pass open as false if openpopup is false", () => {
    component = setup({
      openPopup: false,
    });
    const wrapper = findByTestAttr(component, "storage-popup");
    expect(wrapper.props().open).toBe(false);
  });

  it("should render dialog title text", () => {
    const wrapper = findByTestAttr(component, "title-text");
    expect(wrapper.length).toBe(1);
  });

  it("Should render close button", () => {
    const wrapper = findByTestAttr(component, "close-button");
    expect(wrapper.length).toBe(1);
  });

  it("close button click simulate", () => {
    const handleClose = jest.fn();
    component = setup({
      handleClosePopup: handleClose,
    });
    const closeButton = findByTestAttr(component, "close-button");
    closeButton.simulate("click");
    expect(handleClose).toHaveBeenCalled();
  });

  it("Should render content container", () => {
    const wrapper = findByTestAttr(component, "content-container");
    expect(wrapper.length).toBe(1);
  });

  it("Should render provider select", () => {
    const wrapper = findByTestAttr(component, "provider-select");
    expect(wrapper.length).toBe(1);
  });

  it("Should render provider select", () => {
    const wrapper = findByTestAttr(component, "provider-select");
    const providers = wrapper.find(MenuItem);
    expect(providers.length).toBe(ClusterProviders.length + 1); //  One for default Select option
  });

  it("Should render region select if Provider value is EKS ", () => {
    const provider = findByTestAttr(component, "provider-select");
    let region = findByTestAttr(component, "region-select");
    expect(region.length).toBe(0);
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.EKS } });
    region = findByTestAttr(component, "region-select");
    expect(region.length).toBe(1);
    region.props().onChange({target:{value:"us-east"}})
  });

  it("Shouldn't render region select if Provider value is GCP ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.GCP } });
    let region = findByTestAttr(component, "region-select");
    expect(region.length).toBe(0);
  });

  it("Should render access key field if Provider value is EKS ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider.props().onChange({ target: { value: AppConstants.ClusterProvider.EKS } });
    let access_key = findByTestAttr(component, "access-key");
    expect(access_key.length).toBe(1);
    access_key.props().onChange({target:{value:"key-test"}})
    const endAdornment = shallow(access_key.props().InputProps.endAdornment)
    const access_key_visibility = findByTestAttr(endAdornment, "access-key-visibility")
    const visibility_icon = findByTestAttr(access_key_visibility, "visibility-icon")
    visibility_icon.props().onClick()
  });

  it("Shouldn't render access key field if Provider value is GCP ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.GCP } });
    let access_key = findByTestAttr(component, "access-key");
    expect(access_key.length).toBe(0);
  });

  it("Should render secret key field if Provider value is EKS ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.EKS } });
    let secretKey = findByTestAttr(component, "secret-key");
    expect(secretKey.length).toBe(1);
    secretKey.props().onChange({target:{value:"secretkey"}})
    const endAdornment = shallow(secretKey.props().InputProps.endAdornment)
    const secret_key_visibility = findByTestAttr(endAdornment, "secret-key-visibility")
    const visibility_icon = findByTestAttr(secret_key_visibility, "visibility-button")
    visibility_icon.props().onClick()
  });

  it("Shouldn't render secret access key field if Provider value is GCP ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.GCP } });
    let secretKey = findByTestAttr(component, "secret-key");
    expect(secretKey.length).toBe(0);
  });

  it("Shouldn't render project id key field if Provider value is EKS ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.EKS } });
    let pId = findByTestAttr(component, "project-id");
    expect(pId.length).toBe(0);
  });

  it("Should render project id key field if Provider value is GCP ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.GCP } });
    let pId = findByTestAttr(component, "project-id");
    expect(pId.length).toBe(1);
    pId.props().onChange({target:{value:1}})
  });

  it("Shouldn't render file field if Provider value is EKS ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.EKS } });
    let fileField = findByTestAttr(component, "file-field");
    expect(fileField.length).toBe(0);
  });

  it("Should render file field if Provider value is GCP ", () => {
    const provider = findByTestAttr(component, "provider-select");
    provider
      .props()
      .onChange({ target: { value: AppConstants.ClusterProvider.GCP } });
    let fileField = findByTestAttr(component, "file-field");
    expect(fileField.length).toBe(1);
    act(() =>{
      fileField.props().onChange({target:{ files: [file] }})
    })
  });

  describe("mount event", () =>{
      beforeEach(() =>{
        component= setupMount()
      })

      it("should call getProviderConfig if provider is not select and other",() =>{
       expect(getProviderConfig).toHaveBeenCalled()
      })

      it("Should render submit button and check for if provider is EKS ", () => {
        const provider = findByTestAttr(component, "provider-select").first()
        act(() =>{
          provider.props().onChange({ target: { value: AppConstants.ClusterProvider.EKS } });
        })
        let fileField = findByTestAttr(component, "file-field").first()
        act(() =>{
          fileField.props().onChange({target:{ files: [file] }})
        })
        component.update()
        const submit = findByTestAttr(component, "submit-button").first()
        act(() =>{
          submit.props().onClick()
        })
      });

      it("Should render submit button and check for if provider is GCP ", () => {
        const provider = findByTestAttr(component, "provider-select").first()
        act(() =>{
          provider.props().onChange({ target: { value: AppConstants.ClusterProvider.GCP } });
        })
        let fileField = findByTestAttr(component, "file-field").first()
        act(() =>{
          fileField.props().onChange({target:{ files: [file] }})
        })
        component.update()
        const submit = findByTestAttr(component, "submit-button").first()
        act(() =>{
          submit.props().onClick()
        })
      });
    
  })
});
