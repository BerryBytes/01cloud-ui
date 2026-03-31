import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { ProjectsTab } from "../../../../../../pages/project/projectinfo/settingstab/projectstab/ProjectsTab";

configure({ adapter: new Adapter() });

const tags = "javascript, test"
const editProjectApiCallAction = jest.fn()
const updateProjectIcon = jest.fn()
const setup = (props = {}, state = {}) => {
  const initialProps = {
    classes: {},
    t: (string) => string,
    projectRole: {},
    projectDetails: {},
    match: {
      params: {
        id: 2
      }
    },
    fetchRegionsList: jest.fn(),
    editProjectApiCallAction,
    updateProjectIcon,
  };
  let comp = shallow(<ProjectsTab {...initialProps} {...props} />);
  comp.setState({ ...state });
  return comp;
};

describe("ProjectsTab Component", () => {
  let component
  beforeEach(() => {
    component = setup();
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the edit icon if user is not the  owner", () => {
    const wrapper = findByTestAttr(component, "edit-icon");
    expect(wrapper.length).toBe(0);
  });

  it("should render the edit icon if user is the  owner", () => {
    component.setProps({
      projectRole: {
        name: "Admin",
      },
    });
    component.setState({
      editModeEnabled: false,
    });
    const cardHeaderAction = shallow(
      findByTestAttr(component, "card-header").props().action
    );
    const wrapper = findByTestAttr(cardHeaderAction, "edit-icon");
    expect(wrapper.length).toBe(1);
  });

  describe("Project Details Panel", () => {
    beforeEach(() => {
      component.setProps({
        projectDetails: {
          name: "My Project",
          project_code: "112",
          base_domain: "hello.dev",
          description: "This is my new project",
          cluster_scope: "Shared Cluster",
          region: "us-east",
          monitoring: "promethus",
          logging: "log1",
          tags: tags,
          dedicated_lb: true,
          optimize_cost: false,
        },
      });
    })
    it("should show the details panel when not in edit mode", () => {
      const wrapper = findByTestAttr(component, "project-details");
      expect(wrapper.length).toBe(1);
    });











  });

  describe("Project Edit Panel", () => {
    beforeEach(() => {
      component.setProps({
        projectRole: {
          name: "Admin"
        }
      })
      const cardHeaderAction = shallow(
        findByTestAttr(component, "card-header").props().action
      );
      const btn = findByTestAttr(cardHeaderAction, "edit-icon");
      btn.simulate("click");
    })
    it("should show the edit panel edit button clicked", () => {
      const wrapper = findByTestAttr(component, "project-edit");
      expect(wrapper.length).toBe(1);
    });

    it("should render the input to edit project name", () => {
      const wrapper = findByTestAttr(component, "name-input");
      expect(wrapper.length).toBe(1);
    });

    it("name-input field change event", () => {
      const wrapper = findByTestAttr(component, "name-input");
      wrapper.props().onChange({
        target: {
          value: "test"
        }
      })
      expect(component.state().projectName).toBe("test");
    });

    it("name-input field blur event", () => {
      component.setState({
        projectName: ""
      })
      const wrapper = findByTestAttr(component, "name-input");
      wrapper.props().onBlur()
      expect(component.state().isProjectFeildError).toBe(true);
    });

    it("should render the input to edit project code", () => {
      const wrapper = findByTestAttr(component, "code-input");
      expect(wrapper.length).toBe(1);
    });

    it("project-code-input field change event", () => {
      const wrapper = findByTestAttr(component, "code-input");
      wrapper.props().onChange({
        target: {
          name: "project_code",
          value: "test"
        }
      })
      expect(component.state().advanceSettings?.project_code).toBe("test");
    });

    it("should render the input to edit project base domain", () => {
      const wrapper = findByTestAttr(component, "base-domain-input");
      expect(wrapper.length).toBe(1);
    });

    it("should render the input to edit project description", () => {
      const wrapper = findByTestAttr(component, "description-input");
      expect(wrapper.length).toBe(1);
    });

    it("should render the dropdown input to select project cluster scope", () => {
      const wrapper = findByTestAttr(component, "cluster-scope-select");
      expect(wrapper.length).toBe(1);
    });

    it("should render the dropdown input to select project default region", () => {
      const wrapper = findByTestAttr(component, "default-region-select");
      expect(wrapper.length).toBe(1);
    });

    it("should render the dropdown input to select project logging", () => {
      const wrapper = findByTestAttr(component, "logging-select");
      expect(wrapper.length).toBe(1);
    });

    it("should render the dropdown input to select project monitoring", () => {
      const wrapper = findByTestAttr(component, "monitoring-select");
      expect(wrapper.length).toBe(1);
    });

    it("should render the input to edit project tags", () => {
      const wrapper = findByTestAttr(component, "tags-input");
      expect(wrapper.length).toBe(1);
    });

    it("tags-input handleValues event", () => {
      const wrapper = findByTestAttr(component, "tags-input");
      wrapper.props().handleValues(["test", "value"])
      expect(component.state().advanceSettings?.tags).toBe("test,value");
    });

    it("should render the dropdown input to select project dedicated loadbalancer", () => {
      const wrapper = findByTestAttr(component, "dedicated-lb-select");
      expect(wrapper.length).toBe(1);
    });

    it("should render the dropdown input to select project cost optimization", () => {
      const wrapper = findByTestAttr(component, "optimize-cost-select");
      expect(wrapper.length).toBe(1);
    });

    it("should render the cancel button for project details", () => {
      const wrapper = findByTestAttr(component, "cancel-btn");
      expect(wrapper.length).toBe(1);
    });

    it("cancel button click event", () => {
      const wrapper = findByTestAttr(component, "cancel-btn");
      wrapper.props().onClick()
      expect(component.state().editModeEnabled).toBe(false);
    });

    it("should render the submit button for project details", () => {
      const wrapper = findByTestAttr(component, "submit-btn");
      expect(wrapper.length).toBe(1);
    });

    it("Submit button click event", () => {
      const wrapper = findByTestAttr(component, "submit-btn");
      wrapper.props().onClick()
      expect(editProjectApiCallAction).toHaveBeenCalled();
    });
  });

  it("should render the correct project profile imag", () => {
    component.setProps({
      projectDetails: {
        image: "https://api.test.01cloud.dev/uploads/profile-112.jpg",
      },
    });

    const wrapper = findByTestAttr(component, "project-image");
    expect(wrapper.props().style.backgroundImage).toBe(
      "url(https://api.test.01cloud.dev/uploads/profile-112.jpg)"
    );
  });


  it("should not render the image cropper component by default", () => {
    const wrapper = findByTestAttr(component, "image-cropper");
    expect(wrapper.length).toBe(0);
  });



});
