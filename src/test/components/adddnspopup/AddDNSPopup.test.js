import { configure, mount, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { AddDNSPopup } from "../../../components/adddnspopup/AddDNSPopup";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";
import { act } from "@testing-library/react";
import {AppConstants} from "../../../constants/appconstants"

configure({ adapter: new Adapter() });

const getProviderConfig = jest.fn()
const handleClosePopup = jest.fn()
const clearDnsValidation = jest.fn()
const deleteDns = jest.fn()
const validateDnsPermission = jest.fn()
const createDns = jest.fn()
const updateDns = jest.fn()

const providerConfig = { properties: {region: "us-east", zone: {items: [{region: "us-east", startsWith: ()=>true}]}} }

const jsn = JSON.stringify({ serviceKey: "test" });
const blob = new Blob([jsn], { type: "application/json" });
const file = new File([blob], "serviceAccount.json");
 
const editData = {
  id:12,
  provider: AppConstants.ClusterProvider.CLOUDFLARE,
  name: "test",
  region: "us-east"
}

const cluster = {
  cluster: {
    zone: {region: "us-east", startsWith: ()=>true}
  }
}

const currentOrganization = {
  id:12,
  name:"test-org"
}

const validationDnsData = {
  has_permission: true,
}

const setup = (props = {}) => {
  const initialProps = { classes: {}, pluginDetails: {}, activeStep: 0 , handleClosePopup};
  let comp = shallow(<AddDNSPopup {...initialProps} t={() => ""} {...props} />);
  return comp;
};

const setupMount = (props) =>{
  const initialProps = {
    classes: {},
    getProviderConfig,
    handleClosePopup,
    deleteDns,
    updateDns,
    editData,
    edit:true,
    validationDnsData,
    currentOrganization,
    providerConfig,
    clearDnsValidation,
    validateDnsPermission,
    createDns,
    cluster,
    ...props
  }
  const {store} = createStore()
  return mount(<Provider store={store}><AddDNSPopup {...initialProps} t={() => ""} /> </Provider>);
  
}

describe("Add DNS Popup Component", () => {
  let component
  beforeEach(() =>{
     component = setup();
  })

  it("should the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
    wrapper.props().onClose()
  });

  it("should render the popup close icon without fail", () => {
    const wrapper = findByTestAttr(component, "close-icon")
    expect(wrapper.length).toBe(1);
    wrapper.props().onClick()
  });

  it("should render the provider selection dropdown", () => {
    const wrapper = findByTestAttr(component, "provider-select");
    expect(wrapper.length).toBe(1);
  });

  it("shouldn't render other input fields if no provider is selected", () => {
    const regionField = findByTestAttr(component, "region-select");
    const apiKeyField = findByTestAttr(component, "api-key");
    const emailField = findByTestAttr(component, "cf-email");
    const accessKeyField = findByTestAttr(component, "access-key");
    const secretKeyField = findByTestAttr(component, "secret-key");
    const credFileField = findByTestAttr(component, "cred-file");
    expect(regionField.length).toBe(0);
    expect(apiKeyField.length).toBe(0);
    expect(emailField.length).toBe(0);
    expect(accessKeyField.length).toBe(0);
    expect(secretKeyField.length).toBe(0);
    expect(credFileField.length).toBe(0);
  });

  it("changing the provider to GKE to render related fields", () => {
    const wrapper = findByTestAttr(component, "provider-select");
    wrapper.simulate("change", { target: { value: "gcp" } });
    const credFileField = findByTestAttr(component, "cred-file");
    expect(credFileField.length).toBe(1);
    credFileField.props().onChange({ target: { files: [file] } })
  });

  it("changing the provider to AWS to render related fields", () => {
    const wrapper = findByTestAttr(component, "provider-select");
    wrapper.simulate("change", { target: { value: "aws" } });
    const regionField = findByTestAttr(component, "region-select");
    const accessKeyField = findByTestAttr(component, "access-key");
    const secretKeyField = findByTestAttr(component, "secret-key");
    expect(regionField.length).toBe(1);
    expect(accessKeyField.length).toBe(1);
    expect(secretKeyField.length).toBe(1);
    accessKeyField.props().onChange({target: {value: "test-access-key"}})
    secretKeyField.props().onChange({target: {value: "test-secret-key"}})
  });

  it("changing the provider to Cloudflare to render related fields", () => {
    const wrapper = findByTestAttr(component, "provider-select");
    wrapper.simulate("change", { target: { value: "cloudflare" } });
    const emailField = findByTestAttr(component, "cf-email");
    const apiKeyField = findByTestAttr(component, "api-key");
    expect(emailField.length).toBe(1);
    expect(apiKeyField.length).toBe(1);
    apiKeyField.props().onChange({target: {value: "test-api-key"}})
    emailField.props().onChange({target: {value: "test@gmail.com"}})
  });

  it("should render the 'Validate' button and not 'Add' button if not validated", () => {
    const validateBtn = findByTestAttr(component, "validate-btn");
    expect(validateBtn.length).toBe(1);
    const addeBtn = findByTestAttr(component, "add-btn");
    expect(addeBtn.length).toBe(0);
  });

  it("shouldn't render the 'Delete' button if not in edit mode", () => {
    const wrapper = findByTestAttr(component, "delete-btn");
    expect(wrapper.length).toBe(0);
  });

  it("should render the 'Delete' button if popup is in edit mode", () => {
    component = setup({ editMode: true });
    const wrapper = findByTestAttr(component, "delete-btn");
    expect(wrapper.length).toBe(1);
    wrapper.props().onClick()
  });

  it("shouldn't render the delete popup if no deleteObject set", () => {
    const wrapper = findByTestAttr(component, "delete-popup");
    expect(wrapper.length).toBe(0);
  });

  it("should render BackdropLoader while isValidatingDnsPermission is true", () =>{
   component.setProps({isValidatingDnsPermission:true})
   const loader= findByTestAttr(component, "loader")
   expect(loader).toHaveLength(1)
  })

  describe("mount event", () =>{
    beforeEach(() =>{
      component = setupMount()
    })
    it("should call getProviderConfig if provider is not  Select, Other, and Cloudflare", () =>{
      component = setupMount({edit:false, editData : {
        provider: "gcp",
        name: "test",
        region: "us-east"
      }})
      expect(getProviderConfig).toHaveBeenCalled()
    })

    it("should call deleteDns if there is deleteObject set ", () =>{
      component = setupMount({ editMode: true });
      const wrapper = findByTestAttr(component, "delete-btn").first()
      act(() =>{
        wrapper.props().onClick(editData)
      })
      component.update()
      const delete_popup = findByTestAttr(component, "delete-popup")
      delete_popup.props().handleAgree()
      expect(deleteDns).toHaveBeenCalled()
    })

    it("should call handleClosePopup if there is deleteObject set ", () =>{
      component = setupMount({ editMode: true });
      const wrapper = findByTestAttr(component, "delete-btn").first()
      act(() =>{
        wrapper.props().onClick(editData)
      })
      component.update()
      const delete_popup = findByTestAttr(component, "delete-popup")
      delete_popup.props().handleDisAgree(editData)
      expect(handleClosePopup).toHaveBeenCalled()
    })

    describe("should call handleValidate on clusterDNS validate button click", () =>{

      it("when ClusterProvider is AWS", () =>{
        component = setupMount({editData : {
          provider: AppConstants.ClusterProvider.EKS,
          name: "test",
          region: "us-east"
        }})
        const validateBtn = findByTestAttr(component, "validate-btn").first()
        validateBtn.props().onClick()
      })
  
      it("when ClusterProvider is GCP", () =>{
        component = setupMount({editData : {
          provider: AppConstants.ClusterProvider.GCP,
          name: "test",
          region: "us-east"
        }})
        const credFileField = findByTestAttr(component, "cred-file").first()
        act(() =>{
          credFileField.props().onChange({ target: { files: [file] } })
        })
        component.update()
        const validateBtn = findByTestAttr(component, "validate-btn").first()
        validateBtn.props().onClick()
      })

      it("when ClusterProvider is Cloudflare", () =>{
        component = setupMount({editData : {
          provider: AppConstants.ClusterProvider.CLOUDFLARE,
          name: "test",
          region: "us-east"
        }})
        const validateBtn = findByTestAttr(component, "validate-btn").first()
        validateBtn.props().onClick()
      })

    })

    describe("should call handlesubmit", () =>{
      beforeEach(() =>{
        const setCredentialValidated = jest.fn();
        const useStateSpy = jest.spyOn(React, 'useState')
        useStateSpy.mockImplementation(() => [true, setCredentialValidated]);
        component= setupMount({validationDnsData})
      })

      it("when ClusterProvider is AWS", () =>{
        component= setupMount({editData: {...editData, provider: AppConstants.ClusterProvider.EKS}})
        const addButton = findByTestAttr(component, "add-btn").first()
        addButton.props().onClick()
      })

      it("when ClusterProvider is gcp", () =>{
        component= setupMount({editData: {...editData, provider: AppConstants.ClusterProvider.GCP}})
        const credFileField = findByTestAttr(component, "cred-file").first()
        act(() =>{
          credFileField.props().onChange({ target: { files: [file] } })
        })
        component.update()
        
        const addButton = findByTestAttr(component, "add-btn").first()
        addButton.props().onClick()
      })

      it("when ClusterProvider is Cloudflare", () =>{
        component= setupMount({editData: {...editData, provider: AppConstants.ClusterProvider.CLOUDFLARE}})
        const addButton = findByTestAttr(component, "add-btn").first()
        addButton.props().onClick()
      })
     
      it("should call updateDns when editMode is true", () =>{
        component= setupMount({editData: {...editData, provider: AppConstants.ClusterProvider.EKS}, editMode:true})
        const addButton = findByTestAttr(component, "add-btn").first()
        addButton.props().onClick()
        expect(updateDns).toHaveBeenCalled()
      })
    })

    it("should call handleNameChange", () =>{
      const setCredentialValidated = jest.fn();
      const useStateSpy = jest.spyOn(React, 'useState')
      useStateSpy.mockImplementation(() => [true, setCredentialValidated]);
      component= setupMount({validationDnsData})

      const dnsName= findByTestAttr(component, "dns-name").first()
      dnsName.props().onChange({target:{value: "test"}})
    })

    it("should call clearDnsValidation on component unmount", () =>{
      component.unmount()
      expect(clearDnsValidation).toHaveBeenCalled()
    })

  })
});