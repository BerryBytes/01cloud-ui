import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { CreateProject } from "../../../../pages/project/createproject/CreateProject";

configure({ adapter: new Adapter() });

const createProjectApiCall = jest.fn();
const resetCreateProjectCallError = jest.fn();

global.URL = { createObjectURL: jest.fn() }

const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    regionsList: [{ id: 1, name: "ovh" }],
    createProjectApiCall,
    resetCreateProjectCallError,
    updateBreadcrumb: jest.fn(),
    getSubscriptions: jest.fn(),
    setCurrentProject: jest.fn(),
    fetchRegionsList: jest.fn(),
    t: jest.fn(),
  };
  let comp = shallow(<CreateProject {...initialProps} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("Create Project Component", () => {
  let component;
  beforeEach(() => {
    component = setup()
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the project name field without fail", () => {
    const wrapper = findByTestAttr(component, "project-name-field");
    expect(wrapper.length).toBe(1);
  });

  it("should call handleProjectNameOnBlur if projectName is empty", () => {
    const wrapper = findByTestAttr(component, "project-name-field");
    wrapper.props().onBlur()
    expect(component.state().isProjectFeildError).toBe(true)
  })
  it("should call handleProjectNameOnChange and update state", () => {
    const wrapper = findByTestAttr(component, "project-name-field");
    wrapper.props().onChange({ target: { value: "test" } })
    expect(component.state().projectName).toBe("test")

    wrapper.props().onChange({ target: { value: "" } })
    expect(component.state().isProjectFeildError).toBe(true)

    wrapper.props().onChange({ target: { value: "" } })
    expect(component.state().isSubmitButtonDisabled).toBe(true)
  })
  it("should display error message on same project name ", () =>{
    component.setProps({createProjectCallError:"error: field = name desc = Name already exists"})
    const wrapper = findByTestAttr(component, "project-name-field");
    wrapper.props().onChange({ target: { value: "test" } })
    expect(component.state().projectName).toBe("test")
    expect(wrapper.props().helperText).toBe("Name already exists")
    expect(wrapper.props().error).toBe(true)
  })

  it("should not render the image preview if no image selected", () => {
    const wrapper = findByTestAttr(component, "img-preview");
    expect(wrapper.length).toBe(0);
  });

  it("should render the image preview if image data available", () => {
    component.setState({ imagePreview: {} });
    const wrapper = findByTestAttr(component, "img-preview");
    expect(wrapper.length).toBe(1);
  });

  it("should render the 'Add Icon Button' without fail", () => {
    const wrapper = findByTestAttr(component, "add-icon-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should call handle ImageUploadCancle onClose", () => {
    const button = findByTestAttr(component, "add-icon-btn");
    button.simulate("click");
    const wrapper = findByTestAttr(component, "image-crop");
    expect(wrapper.length).toBe(1);
    wrapper.props().onClose()
    expect(component.state().imgUploadeditModeEnabled).toBe(false)
  })

  it("should not render the image cropper component by default", () => {
    const wrapper = findByTestAttr(component, "image-crop");
    expect(wrapper.length).toBe(0);
  });

  it("should render the image cropper component once 'Add Icon' button clicked", () => {
    const button = findByTestAttr(component, "add-icon-btn");
    button.simulate("click");
    const wrapper = findByTestAttr(component, "image-crop");
    expect(wrapper.length).toBe(1);
  });

  it("should call handleIconSelection onSuccess", () => {
    const data = { name: "image" }
    const button = findByTestAttr(component, "add-icon-btn");
    button.simulate("click");
    const wrapper = findByTestAttr(component, "image-crop");
    expect(wrapper.length).toBe(1);
    wrapper.props().onSuccess(data)
    expect(component.state().selectedFile).toBe(data)
    expect(component.state().isBlocking).toBe(true)
    expect(component.state().imgUploadeditModeEnabled).toBeFalsy()

  })

  it("should show the skeleton grid if no subscription list is available", () => {
    component.setProps({ subscriptionList: null });
    const wrapper = findByTestAttr(component, "sub-skel-grid");
    expect(wrapper.length >= 1).toBe(true);
  });

  it("should show the no-subscriptions card if subscription list is empty", () => {
    component.setProps({ subscriptionList: [] });
    const wrapper = findByTestAttr(component, "no-sub-card");
    expect(wrapper.length).toBe(1);
  });

  describe("subscriptions list not empty", () => {
    beforeEach(() => {
      component.setProps({ subscriptionList: [{}, {}] });
    })

    it("should show subscriptions card if subscriptions list not empty", () => {

      const wrapper = findByTestAttr(component, "subs-list-card");
      expect(wrapper.length).toBe(1);
    });

    it("should call handleSubscription when subscription card is selected", () => {
      const subscription = { id: 1, price: 10, name: "starter" }
      const wrapper = findByTestAttr(component, "subs-list-card");
      wrapper.props().handleSubscriptionClick(subscription)
      expect(component.state().selectedSubscriptionId).toBe(subscription.id)
      expect(component.state().selectedSubscriptionAmount).toBe(subscription.price)
      expect(component.state().selectedSubscriptionName).toBe(subscription.name)
      expect(component.state().isBlocking).toBe(true)
    })

  })

  it("should expand more icon without fail", () => {
    const wrapper = findByTestAttr(component, "expand-more");
    expect(wrapper.length).toBe(1);
  });

  it("should call handleShowSettings on IconButton click", () => {
    const showSettings = component.state().showSettings
    const wrapper = findByTestAttr(component, "expand-more");
    wrapper.props().onClick()
    expect(component.state().showSettings).toBe(!showSettings)
  })

  it("should render the project code field without fail", () => {
    const wrapper = findByTestAttr(component, "project-code-field");
    expect(wrapper.length).toBe(1);
  });
  it("should call handleAdvanceSettings on onChange event", () => {
    const wrapper = findByTestAttr(component, "project-code-field");

    wrapper.props().onChange({ target: { name: "optimize_cost", checked: true } })
    expect(component.state().advanceSettings.optimize_cost).toBeTruthy()

    wrapper.props().onChange({ target: { name: "dedicated_lb", checked: true } })
    expect(component.state().advanceSettings.dedicated_lb).toBeTruthy()

    wrapper.props().onChange({ target: { name: "project_code", value: "project_code" } })
    expect(component.state().advanceSettings.project_code).toBe("project_code")

    wrapper.props().onChange({ target: { name: "project_code", value: "abcdef" } })
    expect(component.state().isSubmitButtonDisabled).toBeTruthy()

    expect(component.state().advanceSettings.isProjectCodeError).toBeTruthy()

    wrapper.props().onChange({ target: { name: "project_code", value: "abcde" } })
    expect(component.state().advanceSettings.isProjectCodeError).toBeFalsy()
    expect(component.state().advanceSettings.projectCodeErrorMessage).toBe("")
    wrapper.props().onChange({ target: { name: "base_domain", value: "abcdef" } })
    expect(component.state().advanceSettings.base_domain).toBe("abcdef")
    expect(component.state().isBlocking).toBeTruthy()

  });

  it("should render the base domain field without fail", () => {
    const wrapper = findByTestAttr(component, "base-domain-field");
    expect(wrapper.length).toBe(1);
  });

  it("should render the cluster scope selection input without fail", () => {
    const wrapper = findByTestAttr(component, "cluster-scope-select");
    expect(wrapper.length).toBe(1);
  });

  it("should render the default region selection input without fail", () => {
    const wrapper = findByTestAttr(component, "default-region-select");
    expect(wrapper.length).toBe(1);
  });

  it("should render menuItem on non empty regionList", () => {
    const wrapper = findByTestAttr(component, "default-region-select");
    expect(wrapper.length).toBe(1)
  })

  it("should render the project logging selection input without fail", () => {
    const wrapper = findByTestAttr(component, "logging-select");
    expect(wrapper.length).toBe(1);
  });

  it("should render the project monitoring selection input without fail", () => {
    const wrapper = findByTestAttr(component, "monitoring-select");
    expect(wrapper.length).toBe(1);
  });

  it("should render the project tags input field without fail", () => {
    const wrapper = findByTestAttr(component, "project-tags-field");
    expect(wrapper.length).toBe(1);
  });

  it("should call handleTags and update state", () => {
    const wrapper = findByTestAttr(component, "project-tags-field");
    wrapper.props().handleValues(['j', 'k'])
    expect(component.state().advanceSettings.tags).toBe("j,k")

  })

  it("should render the project description input field without fail", () => {
    const wrapper = findByTestAttr(component, "project-desc-field");
    expect(wrapper.length).toBe(1);
  });

  it("should render the project loadbalancer switch without fail", () => {
    const wrapper = findByTestAttr(component, "project-lb-switch");
    expect(wrapper.length).toBe(1);
  });

  it("should render the project cost optimization switch without fail", () => {
    const wrapper = findByTestAttr(component, "project-cost-switch");
    expect(wrapper.length).toBe(1);
  });

  it("should render the 'Create Project' button without fail", () => {
    const wrapper = findByTestAttr(component, "create-project-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should disable the 'Create Project' button by default", () => {
    const wrapper = findByTestAttr(component, "create-project-btn");
    expect(wrapper.props().disabled).toBe(true);
  });

  it("should enable the 'Create Project' button if project name is entered & subscription id available", () => {
    const wrapper = findByTestAttr(component, "project-name-field");
    wrapper.simulate("change", { target: { value: "New Project" } });
    component.setState({ selectedSubscriptionId: {} });
    const button = findByTestAttr(component, "create-project-btn");
    expect(button.props().disabled).toBe(false);
  });

  it("should call handleCreateProject on 'Create Project' button click", () => {
    const wrapper = findByTestAttr(component, "create-project-btn");
    component.setState({ selectedFile: { name: "CreateProject", type: "project" } })
    wrapper.props().onClick()
    expect(component.state().isBlocking).toBe(false)
    expect(createProjectApiCall).toHaveBeenCalled()
  })

  it("should render BackdropLoader if project is being created", () => {
    component.setProps({ creatingProject: true })
    const wrapper = findByTestAttr(component, "backdrop-loader")
    expect(wrapper.length).toBe(1)
  })

  it("should render prompt", () => {
    const wrapper = findByTestAttr(component, "prompt")
    expect(wrapper.length).toBe(1)
    wrapper.props().message()
  })

});
