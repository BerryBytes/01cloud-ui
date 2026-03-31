import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { CreateOrganization } from "../../../../pages/organization/createorganization/CreateOrganization";
import BackdropLoader from "../../../../components/loader/BackdropLoader";

configure({ adapter: new Adapter() });

const getOrgPlansList = jest.fn();
const updateBreadcrumb = jest.fn();
const setCurrentProject = jest.fn();
const createOrganization = jest.fn();

global.URL.createObjectURL = jest.fn();

const organizationInfo = {
  id: 160,
  createdat: "2021-03-02T06:05:24.206921Z",
  updatedat: "2021-09-23T12:01:29.799439Z",
  deletedat: null,
  name: "BB",
  description: "",
  domain: "",
  image:
    "https://api.test.01cloud.dev/uploads/image/png/12ce8903-c20f-4d9f-b354-a914465743d4.png",
  user: null,
  user_id: 197,
  organization_plan_id: 3,
  Plugins: null,
  members: null,
};

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    getOrgPlansList,
    updateBreadcrumb,
    setCurrentProject,
    organizationInfo,
    createOrganization,
  };
  let comp = shallow(
    <CreateOrganization {...initialProps} t={() => ""} {...props} />
  );
  comp.setState({ ...state, currentStep: 0 });
  return comp;
};

describe("Create Organization component unit test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the prompt component for unsaved data without fail", () => {
    const wrapper = findByTestAttr(component, "unsave-prompt");
    expect(wrapper.length).toBe(1);

    wrapper.props().message();
  });

  it("should render the 'Create Organization' label if not in organization edit mode", () => {
    const wrapper = findByTestAttr(component, "create-org-label");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the 'Create Organization' label if edit mode enabled", () => {
    component.setProps({ source: 2, organizationInfo: {} });
    const wrapper = findByTestAttr(component, "create-org-label");
    expect(wrapper.length).toBe(0);
  });

  it("should render the organization name input fiels without fail", () => {
    const wrapper = findByTestAttr(component, "org-name-input");
    expect(wrapper.length).toBe(1);
  });

  it("organization name input - simulating input change event", () => {
    const mockCallBack = jest.fn();
    component.instance().handleOrgNameOnChange = mockCallBack;
    const wrapper = findByTestAttr(component, "org-name-input");
    wrapper.simulate("change");
    expect(mockCallBack).toHaveBeenCalled();
  });

  it("should render the organization domain input field without fail", () => {
    const wrapper = findByTestAttr(component, "org-domain-input");
    expect(wrapper.length).toBe(1);
  });

  it("organization domain input - simulating input change event", () => {
    const mockCallBack = jest.fn();
    component.instance().handleDomainOnChange = mockCallBack;
    const wrapper = findByTestAttr(component, "org-domain-input");
    wrapper.simulate("change");
    expect(mockCallBack).toHaveBeenCalled();
  });

  it("should render the organization icon container", () => {
    const wrapper = findByTestAttr(component, "img-container");
    expect(wrapper.length).toBe(1);
  });

  it("should show no-image infographics image if icon not uploaded", () => {
    const wrapper = findByTestAttr(component, "org-icon");
    expect(wrapper.props().style.backgroundImage).toBe(
      "url(/images/infographics/no_img.jpg)"
    );
  });

  it("should show the organization icon without fail if available", () => {
    component.setState({ imagePreview: "org-icon.jpg" });
    const wrapper = findByTestAttr(component, "org-icon");
    expect(wrapper.props().style.backgroundImage).toBe("url(org-icon.jpg)");
  });

  it("should show button to upload organization icon", () => {
    const wrapper = findByTestAttr(component, "upload-icon");
    expect(wrapper.length).toBe(0);
  });


  it("should show skeletons for subscriptions card if organization plan list isn't fetched", () => {
    component.setProps({ orgPlansList: undefined });
    const wrapper = findByTestAttr(component, "skeleton-card");
    expect(wrapper.length).toBe(8);
  });

  it("should render the subscription list component without fail", () => {
    const wrapper = findByTestAttr(component, "sub-list");
    expect(wrapper.length).toBe(1);
  });

  it("should render the organization create button", () => {
    const wrapper = findByTestAttr(component, "create-btn");
    expect(wrapper.length).toBe(1);
  });

  it("simulating click event on the 'Create Organization' button", () => {
    const mockCallBack = jest.fn();
    component.instance().handleCreateOrg = mockCallBack;
    const wrapper = findByTestAttr(component, "create-btn");
    wrapper.simulate("click");
    expect(mockCallBack).toHaveBeenCalled();
  });

  it("should not render the image cropper component if image upload mode not enabled", () => {
    const wrapper = findByTestAttr(component, "image-cropper");
    expect(wrapper.length).toBe(0);
  });

  it("should render the image cropper component if image upload mode enabled", () => {
    component.setState({ imgUploadeditModeEnabled: true });
    const wrapper = findByTestAttr(component, "image-cropper");
    expect(wrapper.length).toBe(1);
  });

  it("on mount, when source is not provided, updateBreadcrumb and setCurrentProject should be called", () => {
    expect(updateBreadcrumb).toHaveBeenCalledWith([]);
    expect(setCurrentProject).toHaveBeenCalledWith(0);
  });

  it("on mount, when source provided is 2, organization info should be updated in component state", () => {
    component = setup({ source: 2 });

    expect(component.state().name).toBe(organizationInfo.name);
    expect(component.state().domain).toBe(organizationInfo.domain);
    expect(component.state().imagePreview).toBe(organizationInfo.image);
    expect(component.state().selectedSubscriptionId).toBe(
      organizationInfo.organization_plan_id
    );
  });

  it("on component's props update, when source is not 2 and orgsPlanList updated, selectedSubscriptionId should be updated in component's state", () => {
    component.setProps({ orgPlansList: [{ id: 111 }] });

    expect(component.state().selectedSubscriptionId).toBe(111);
  });

  it("on component's props update, when source is 2 and organizationInfo provided, organization info should be updated in component state", () => {
    component = setup({ source: 2, organizationInfo });

    component.setProps({ organizationInfo: { ...organizationInfo, id: 999 } });

    expect(component.state().name).toBe(organizationInfo.name);
    expect(component.state().domain).toBe(organizationInfo.domain);
    expect(component.state().imagePreview).toBe(organizationInfo.image);
    expect(component.state().selectedSubscriptionId).toBe(
      organizationInfo.organization_plan_id
    );
  });

  it("when selectedFile is not available in state, on create organization button click createOrgnaization should be called without iconPayload", () => {
    component.setProps({ source: 2, organizationInfo });
    component.setState({
      name: "test org",
      domain: "test domain",
      selectedSubscriptionId: 999,
    });

    const createButton = findByTestAttr(component, "create-btn");
    createButton.props().onClick();

    expect(createOrganization).toHaveBeenCalledWith(
      {
        id: organizationInfo.id,
        image: organizationInfo.image,
        name: "test org",
        organization_plan_id: 999,
        description: "",
        domain: "test domain",
      },
      null,
      undefined
    );
  });

  it("when selectedFile is available in state, on create organization button click createOrgnaization should be called with iconPayload", () => {
    component.setProps({ source: 2, organizationInfo });
    component.setState({
      name: "test org",
      domain: "test domain",
      selectedSubscriptionId: 999,
      selectedFile: { name: "file_name", type: "file_type" },
    });

    const createButton = findByTestAttr(component, "create-btn");
    createButton.props().onClick();

    expect(createOrganization).toHaveBeenCalled();
  });

  it("on org name field on change, its value should be updated", () => {
    let orgNameField = findByTestAttr(component, "org-name-input");
    orgNameField.props().onChange({ target: { value: "test" } });

    orgNameField = findByTestAttr(component, "org-name-input");

    expect(component.state().name).toBe("test");
    expect(component.state().isOrgFeildError).toBeFalsy();
    expect(component.state().orgFeildErrorMessage).toBe("");
    expect(orgNameField.props().value).toBe("test");

    orgNameField.props().onChange({ target: { value: "" } });

    orgNameField = findByTestAttr(component, "org-name-input");

    expect(component.state().name).toBe("");
    expect(component.state().isOrgFeildError).toBeTruthy();
    expect(component.state().orgFeildErrorMessage).toBe("");
    expect(orgNameField.props().value).toBe("");
  });

  it("if name field is emppty, on org name field on blur, isOrgFeildError should be true", () => {
    let orgNameField = findByTestAttr(component, "org-name-input");

    orgNameField.props().onBlur();

    orgNameField = findByTestAttr(component, "org-name-input");

    expect(component.state().isOrgFeildError).toBeTruthy();
  });

  it("on org domain field on change, its value should be updated", () => {
    let orgDomainField = findByTestAttr(component, "org-domain-input");
    orgDomainField.props().onChange({ target: { value: "test" } });

    orgDomainField = findByTestAttr(component, "org-domain-input");

    expect(component.state().domain).toBe("test");
    expect(component.state().isOrgFeildError).toBeFalsy();
    expect(component.state().orgFeildErrorMessage).toBe("");
    expect(orgDomainField.props().value).toBe("test");

    orgDomainField.props().onChange({ target: { value: "" } });

    orgDomainField = findByTestAttr(component, "org-domain-input");

    expect(orgDomainField.props().value).toBe("");
  });

  it("on subscription click in subscription list, selectedSubscriptionId should be updated", () => {
    let subscriptionList = findByTestAttr(component, "sub-list");

    subscriptionList.props().handleSubscriptionClick({ id: 999 });

    subscriptionList = findByTestAttr(component, "sub-list");

    expect(subscriptionList.props().selectedSubscriptionId).toBe(999);
    expect(component.state().selectedSubscriptionId).toBe(999);
  });





  it("on image cropper on success, imgUploadeditModeEnabled should be false", () => {
    component.setState({ imgUploadeditModeEnabled: true });

    let imageCropper = findByTestAttr(component, "image-cropper");

    imageCropper.props().onSuccess({});

    expect(component.state().imgUploadeditModeEnabled).toBeFalsy();
  });

  it("when creatingOrganization is true, BackdropLoader should be rendered", () => {
    let backdropLoader = component.find(BackdropLoader);
    expect(backdropLoader).toHaveLength(0);

    component.setProps({ creatingOrganization: true });

    backdropLoader = component.find(BackdropLoader);
    expect(backdropLoader).toHaveLength(1);

    component.setProps({ creatingOrganization: true, source: 2 });

    backdropLoader = component.find(BackdropLoader);
    expect(backdropLoader).toHaveLength(1);
  });
});
