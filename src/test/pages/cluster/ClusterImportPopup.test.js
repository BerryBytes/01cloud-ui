import { Dialog, DialogTitle } from "@material-ui/core";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import MultiValueChipInput from "../../../components/emailinput/MultiValueChipInput";
import { AppConstants } from "../../../constants/appconstants";
import { findByTestAttr } from "../../../helpers/utils";
import { ClusterImportPopup } from "../../../pages/cluster/ClusterImportPopup";
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const closeHandler = jest.fn();
const getProviderConfig = jest.fn();
const importCluster = jest.fn();
const updateCluster = jest.fn();

const providerConfig= {properties:{region: "asia-east", zone:{items:["us-east"]}}}
const cluster = {
  cluster_version: "1.0",
  region: "asia-east",
  cluster_name:"test-cluster",
  cluster:{labels:"test,test-1", zone:"us-east"},
};
const edit= true

const setup = (props = {}) => {
  const initialProps = {
    classes: {},
    closeHandler,
    getProviderConfig,
    importCluster,
    updateCluster,
  };
  let comp = shallow(
    <ClusterImportPopup {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

const setupMount = (props = {}) => {
  const initialProps = {
    classes: {},
    providerConfig,
    getProviderConfig,
    cluster,
    edit
  };
  const { store }= createStore()
  return mount(
    <Provider store={store}>
    <ClusterImportPopup {...initialProps} t={() => ""} {...props} />
    </Provider>
  );
};

describe("Cluster Import Popup Component", () => {
  let component
  beforeEach(() =>{
     component = setup();
  })

  it("should render Dialog", () => {
    const wrapper = component.find(Dialog);
    expect(wrapper.length).toBe(1);
  });

  it("simulate onClose of Dialog", () => {
    const wrapper = component.find(Dialog);
    wrapper.props().onClose();
    expect(closeHandler).toHaveBeenCalled();
  });

  describe("Open false", () => {
    beforeEach(() => {
      component = setup({
        open: false,
      });
    });

    it("should pass open prop as false to Dialog", () => {
      const wrapper = component.find(Dialog);
      expect(wrapper.props().open).toBe(false);
    });
  });

  describe("Open true", () => {
    beforeEach(() => {
      component = setup({
        open: true,
      });
    });

    it("should pass open prop as true to Dialog", () => {
      const wrapper = component.find(Dialog);
      expect(wrapper.props().open).toBe(true);
    });

    it("should render DialogTitle", () => {
      const wrapper = component.find(DialogTitle);
      expect(wrapper.length).toBe(1);
    });

    it("should render title text inside DialogTitle", () => {
      const wrapper = component.find(DialogTitle);
      const title = findByTestAttr(wrapper, "dialog-title");
      expect(title.length).toBe(1);
    });

    it("should render close icon inside DialogTitle", () => {
      const wrapper = component.find(DialogTitle);
      const title = findByTestAttr(wrapper, "close-icon");
      expect(title.length).toBe(1);
    });

    it("simulate close Icon click", () => {
      const wrapper = component.find(DialogTitle);
      const title = findByTestAttr(wrapper, "close-icon");
      title.props().onClick();
      expect(closeHandler).toHaveBeenCalled();
    });

    it("should render the provider selection dropdown", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      expect(wrapper.length).toBe(1);
    });

    it("shouldn't render other input fields if no provider is selected", () => {
      const nameField = findByTestAttr(component, "name-field");
      const regionField = findByTestAttr(component, "region-field");
      const otherRegionField = findByTestAttr(component, "other-region-field");
      const otherZoneField = findByTestAttr(component, "other-zone-field");
      const zoneField = findByTestAttr(component, "zone-field");
      const fileField = findByTestAttr(component, "file-field");

      expect(nameField.length).toBe(0);
      expect(regionField.length).toBe(0);
      expect(otherRegionField.length).toBe(0);
      expect(otherZoneField.length).toBe(0);
      expect(zoneField.length).toBe(0);
      expect(fileField.length).toBe(0);
    });

    it("changing the provider to any other to render name field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.GCP },
      });
      const nameField = findByTestAttr(component, "name-field");
      expect(nameField.length).toBe(1);
      act(() =>{
        nameField.props().onChange({target:{value:"test"}})
      })
    });

    it("changing the provider to any other to not render provider name field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.GCP },
      });
      const nameField = findByTestAttr(component, "provider-name-field");
      expect(nameField.length).toBe(0);
    });

    it("changing the provider to Other to render provider-name field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.Other },
      });
      const nameField = findByTestAttr(component, "provider-name-field");
      expect(nameField.length).toBe(1);
      nameField.props().onChange({target:{value:"test"}})
    });

    it("changing the provider to gcp to  render zone field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.GCP },
      });
      const field = findByTestAttr(component, "zone-field");
      expect(field.length).toBe(1);
    });

    it("changing the provider to Other to  not render zone field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.Other },
      });
      const field = findByTestAttr(component, "zone-field");
      expect(field.length).toBe(0);
    });

    it("changing the provider to gcp to  render region field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.GCP },
      });
      const field = findByTestAttr(component, "region-field");
      expect(field.length).toBe(1);
      field.props().onChange({target:{value:"us-east"}})
    });

    it("changing the provider to Other to not render region field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.Other },
      });
      const field = findByTestAttr(component, "region-field");
      expect(field.length).toBe(0);
    });

    it("changing the provider to gcp to not render other zone field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.GCP },
      });
      const field = findByTestAttr(component, "other-zone-field");
      expect(field.length).toBe(0);
    });

    it("changing the provider to Other to render other-zone field", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.Other },
      });
      const field = findByTestAttr(component, "other-zone-field");
      expect(field.length).toBe(1);
    });



    it("changing the provider other than select must render MultiValueChipInput ", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.Other },
      });
      const field = component.find(MultiValueChipInput);
      expect(field.length).toBe(1);
    });

    it("changing the provider other than select must render file field ", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.Other },
      });
      const file = findByTestAttr(component, "file-field");
      expect(file.length).toBe(1);
    });

    it("should set seletedFile on file field change event ", () => {
      const wrapper = findByTestAttr(component, "provider-select");
      wrapper.simulate("change", {
        target: { value: AppConstants.ClusterProvider.Other },
      });
      const file = findByTestAttr(component, "file-field");
      file.props().onChange({ target: { files: [1] } });
    });

    it("should render submit-button", () => {
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.length).toBe(1);
    });

    it("should call importCluster on submit-button click if prop has edit false", () => {
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.length).toBe(1);
      wrapper.props().onClick();
      expect(importCluster).toHaveBeenCalled();
    });

    it("should call updateCluster on submit-button click if prop has edit true", () => {
      component = setup({
        edit: true,
      });
      const wrapper = findByTestAttr(component, "submit-button");
      expect(wrapper.length).toBe(1);
      wrapper.props().onClick();
      expect(updateCluster).toHaveBeenCalled();
    });
  });

  describe("mount event", () =>{
   beforeEach(() =>{
    component = setupMount()
   })

   it("should call getProviderConfig if provider is not Select", () =>{
     component= setupMount({cluster:{...cluster, provider:"other"}})
     expect(getProviderConfig).toHaveBeenCalled()
   })

   it("should call handleLabelsChange on MultiValueChipInput", () =>{
     const wrapper= findByTestAttr(component, "multivalue-chip-field").first()
     act(() =>{
       wrapper.props().handleValues(['test','test-1'])
     })
   })

   it("should call setRegion and update state to us-east" , () =>{
    component= setupMount({cluster:{...cluster, provider:"other"}})
    const otherRegionField = findByTestAttr(component, "other-region-field").first()
    act(() =>{
      otherRegionField.props().onChange({target:{value:"us-east"}})
    })

   })

   it("should call setZone and update state to us-east-2 while provider is gcp" , () =>{
    component= setupMount({cluster:{...cluster, provider:"gcp"}})
    const zoneField = findByTestAttr(component, "zone-field").first()
    act(() =>{
      zoneField.props().onChange({target:{value:"us-east-2"}})
    })

   })

   it("should call setZone and update state to us-east-2 while provider is other" , () =>{
    component= setupMount({cluster:{...cluster, provider:"other"}})
    const otherZoneField = findByTestAttr(component, "other-zone-field").first()
    act(() =>{
      otherZoneField.props().onChange({target:{value:"us-east-2"}})
    })

   })

  })
});
