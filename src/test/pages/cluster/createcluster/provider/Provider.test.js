import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { ClusterProviders } from "../../../../../constants/clusterconstants";
import { findByTestAttr } from "../../../../../helpers/utils";
import { Provider } from "../../../../../pages/cluster/createcluster/provider/Provider";
import { MockData } from "../../../../../constants/mockData";
import { AppConstants } from "../../../../../constants/appconstants";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";
import BackdropLoader from "../../../../../components/loader/BackdropLoader";

configure({ adapter: new Adapter() });

const jsn = JSON.stringify({ serviceKey: "test" });
const blob = new Blob([jsn], { type: "application/json" });
const file = new File([blob], "serviceAccount.json");

const getProviderConfig = jest.fn();
const validatePermission = jest.fn();
const handleChange = jest.fn();

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    getProviderConfig,
    validatePermission,
    handleChange,
  };
  let comp = shallow(<Provider {...initialProps} t={() => ""} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("Create Cluster-Provider Component", () => {
  let component;

  beforeEach(() => {
    component = setup({ activeStep: 0 }, { currentStep: 0 });
  });

  it("should not render the main container if activeStep prop is not same as currentStep", () => {
    component.setProps({ activeStep: 0 });
    component.setState({ currentStep: 1 });
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(0);
  });

  it("should render the main container if activeStep prop is equal to currentStep", () => {
    component.setProps({ activeStep: 0 });
    component.setState({ currentStep: 0 });
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("if validation data is updated in props, state should be permission state should be updated", () => {
    component.setProps({ validationData: {} });

    expect(component.state().permissionCount).toStrictEqual({
      hasPermission: 0,
      noPermission: 0,
    });
    expect(component.state().permissionStatus).toBeTruthy();
  });

  it("should render correct number of cluster provider buttons", () => {
    const wrapper = findByTestAttr(component, "provider-btn");
    expect(wrapper.length).toBe(ClusterProviders.length);
  });

  it("should show correct image of cluster provider", () => {
    const wrapper = findByTestAttr(component, "provider-img").at(0);
    expect(wrapper.length).toBe(1);
    expect(wrapper.props().src).toBe(ClusterProviders[0].image);
  });

  it("should show correct name of cluster provider", () => {
    const wrapper = findByTestAttr(component, "provider-name").at(0);
    expect(wrapper.text()).toBe(ClusterProviders[0].name);
  });

  it("should not show the checked icon in the provider by default", () => {
    const wrapper = findByTestAttr(component, "check-icon");
    expect(wrapper.length).toBe(0);
  });

  describe("when a provider is selected", () => {
    beforeEach(() => {
      const btn = findByTestAttr(component, "provider-btn").at(0);
      btn.simulate("click");

      component.setProps({
        providerConfig: {
          properties: MockData.gcpProperties,
        },
      });
    });

    it("should show the checked icon once a provider is clicked", () => {
      const wrapper = findByTestAttr(component, "check-icon").at(0);
      expect(wrapper.length).toBe(1);
    });

    it("should render the provider region select input", () => {
      const wrapper = findByTestAttr(component, "provider-region-select");
      expect(wrapper.length).toBe(1);
    });

    it("on provider region select, region state should be updated", () => {
      const providerRegionSelect = findByTestAttr(
        component,
        "provider-region-select"
      );

      providerRegionSelect.props().onChange({}, "test");

      expect(component.state().region).toBe("test");
    });

    it("should render the correct region input selector helper text", () => {
      const wrapper = findByTestAttr(component, "provider-region-helper");
      expect(wrapper.text()).toBe("Region where GKE Cluster is provisioned");
    });
  });


  describe("Provider as gcp", () => {
    beforeEach(() => {
      component.setState({ provider: AppConstants.ClusterProvider.GCP });
      component.setProps({
        providerConfig: {
          properties: MockData.awsProperties,
        },
      });
    });

    it("should show the input field to upload service acount file for GCP", () => {
      const wrapper = findByTestAttr(component, "service-account-file");
      expect(wrapper.length).toBe(1);
    });

    it("on service account file change, selectedFile state should be updated", () => {
      const serviceAccountFile = findByTestAttr(
        component,
        "service-account-file"
      );

      serviceAccountFile.props().onChange({ target: { files: [file] } });

      expect(component.state().selectedFile).toBe(file);
    });

    it("on clicking validate button, validatePermission should be called", () => {
      component.setState({
        permissionStatus: false,
        provider: AppConstants.ClusterProvider.GCP,
      });

      const serviceAccountFile = findByTestAttr(
        component,
        "service-account-file"
      );

      serviceAccountFile.props().onChange({ target: { files: [file] } });

      const providerRegionSelect = findByTestAttr(
        component,
        "provider-region-select"
      );

      providerRegionSelect.props().onChange({}, "test");

      const validateBtn = findByTestAttr(component, "validate-btn");

      validateBtn.props().onClick();

      expect(validatePermission).toHaveBeenCalled();
    });
  });

  describe("Provider as aws", () => {
    beforeEach(() => {
      component.setState({ provider: AppConstants.ClusterProvider.EKS });

      component.setProps({
        providerConfig: {
          properties: MockData.awsProperties,
        },
      });
    });

    it("should show the input field to enter access key for AWS", () => {
      const wrapper = findByTestAttr(component, "access-key-input");
      expect(wrapper.length).toBe(1);
    });

    it("on access key input change, access key state should be updated", () => {
      const accessKeyInput = findByTestAttr(component, "access-key-input");

      accessKeyInput.props().onChange({ target: { value: "test" } });

      expect(component.state().access_key).toBe("test");
    });

    it("on access key visibility toggle, input adornment icon should be changed", () => {
      let accessKeyInputAdornment = shallow(
        findByTestAttr(component, "access-key-input").props().InputProps
          .endAdornment
      );

      const visibilityOffIcon = accessKeyInputAdornment.find(VisibilityOff);
      expect(visibilityOffIcon).toHaveLength(1);

      const toggleVisibility = findByTestAttr(
        accessKeyInputAdornment,
        "toggle-accessKey-visibility"
      );

      toggleVisibility.props().onClick();

      accessKeyInputAdornment = shallow(
        findByTestAttr(component, "access-key-input").props().InputProps
          .endAdornment
      );

      const visibilityIcon = accessKeyInputAdornment.find(Visibility);
      expect(visibilityIcon).toHaveLength(1);
    });

    it("should show the input field to enter secret key for AWS", () => {
      const wrapper = findByTestAttr(component, "secret-key-input");
      expect(wrapper.length).toBe(1);
    });

    it("on secret key input change, secret key state should be updated", () => {
      const secretKeyInput = findByTestAttr(component, "secret-key-input");

      secretKeyInput.props().onChange({ target: { value: "test" } });

      expect(component.state().secret_key).toBe("test");
    });

    it("on secret key visibility toggle, input adornment icon should be changed", () => {
      let secretKeyInputAdornment = shallow(
        findByTestAttr(component, "secret-key-input").props().InputProps
          .endAdornment
      );

      const visibilityOffIcon = secretKeyInputAdornment.find(VisibilityOff);
      expect(visibilityOffIcon).toHaveLength(1);

      const toggleVisibility = findByTestAttr(
        secretKeyInputAdornment,
        "toggle-secretKey-visibility"
      );

      toggleVisibility.props().onClick();

      secretKeyInputAdornment = shallow(
        findByTestAttr(component, "secret-key-input").props().InputProps
          .endAdornment
      );
      
      const visibilityIcon = secretKeyInputAdornment.find(Visibility);
      expect(visibilityIcon).toHaveLength(1);
    });

    it("on clicking validate button, validatePermission should be called", () => {
      component.setState({
        permissionStatus: false,
        provider: AppConstants.ClusterProvider.EKS,
      });

      const accessKeyInput = findByTestAttr(component, "access-key-input");

      accessKeyInput.props().onChange({ target: { value: "test" } });

      const secretKeyInput = findByTestAttr(component, "secret-key-input");

      secretKeyInput.props().onChange({ target: { value: "test" } });

      const providerRegionSelect = findByTestAttr(
        component,
        "provider-region-select"
      );

      providerRegionSelect.props().onChange({}, "test");

      const validateBtn = findByTestAttr(component, "validate-btn");

      validateBtn.props().onClick();

      expect(validatePermission).toHaveBeenCalled();
    });
  });

  it("should render the provider permission component", () => {
    const wrapper = findByTestAttr(component, "provider-permission");
    expect(wrapper.length).toBe(1);
  });

  it("should render the validate button if permission status is false", () => {
    component.setState({
      permissionStatus: false,
      provider: AppConstants.ClusterProvider.GCP,
    });
    const wrapper = findByTestAttr(component, "validate-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should render the continue button if permission status is true", () => {
    component.setState({
      permissionStatus: true,
    });
    const wrapper = findByTestAttr(component, "continue-btn");
    expect(wrapper.length).toBe(1);
  });

  it("on clicking continue button, handleChange shoule be called", () => {
    component.setState({
      permissionStatus: true,
    });

    const continueBtn = findByTestAttr(component, "continue-btn");

    continueBtn.props().onClick();

    expect(handleChange).toHaveBeenCalled();
  });

  it("when isValidatingPermission is true, backdrop loader should be rendered", () => {
    component.setProps({ isValidatingPermission: true });

    const backdropLoader = component.find(BackdropLoader);

    expect(backdropLoader).toHaveLength(1);
  });
});
