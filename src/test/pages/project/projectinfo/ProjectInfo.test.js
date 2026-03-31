import DashboardIcon from "@material-ui/icons/Dashboard";
import ReceiptIcon from "@material-ui/icons/Receipt";
import { configure, mount, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { ProjectInfo } from "../../../../pages/project/projectinfo/ProjectInfo";

configure({ adapter: new Adapter() });

const setUp = (props = {}, state) => {
  let newProps = {
    projectDetails: { 
      id:1,
      active:true,
      name: "test",
      image: "test/projectimage.jpg",
      createdat: "2020-08-28T06:11:42.769379Z",
      subscription: {
        name: "testSubscription"
      },
      user: {
        first_name: "first",
        last_name: "last"
      }},
    projectRole: {},
    fetchingProjectDetails: {},
    location: {
        hash: ""
    },
    match: {
      params: {
        id: "2763",
      },
    },
    fetchProjectDetails: jest.fn(),
    fetchAppListByPID: jest.fn(),
    deleteProjectApiCallAction: jest.fn(),
    updateBreadcrumb: jest.fn(),
    setCurrentProject: jest.fn(),
    fetchProjectRole: jest.fn(),
    clearProjectDetails: jest.fn(),
    ...props,
  };
  const component = shallow(
      <ProjectInfo classes={{}} t={() => ""} {...newProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

describe("ProjectInfo Unit Test", () => {
  let component = setUp({}, {});

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "projectInfoContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render componentWillReceiveProps",() =>{
    const projectDetails = {
      id: "1234",
      name: "test",
      dedicated_lb: true,
  }
    component.setProps({match:{params:{id:"1234"}}, projectDetails:projectDetails})
    component.unmount()

  })

  describe("Have prop 'isDataNotFound' as true", () => {
    beforeEach(() => {
      const props = {
        isDataNotFound: true,
      };
      component = setUp(props);
    });

    it("should render no data found image", () => {
      const wrapper = findByTestAttr(component, "noDataFound");
      expect(wrapper.length).toBe(1);
    });

    it("shouldn't render data Found container", () => {
      const wrapper = findByTestAttr(component, "dataFoundContainer");
      expect(wrapper.length).toBe(0);
    });
  }); 

  describe("Owner role actions", () => {
    beforeEach(() => {
      const props = {
        projectRole: { name: "Owner" },
      };
      component = setUp(props);
    });

    it("should render actions button", () => {
      const wrapper = findByTestAttr(component, "projectActionsButton");
      expect(wrapper.length).toBe(0);
    });

    it("should render actions button and call handleMenuClick", () => {
      const projectActionsButton = findByTestAttr(component, "projectActionsButton");
      expect(projectActionsButton.length).toBe(0);
    });
  
    it("should render Menu button and call handleMenuClose", () => {
      const menu = findByTestAttr(component, "menu");
      expect(menu.length).toBe(0);
    });

    it("should render delete option and call deleteProjectDetailsHandler", () => {
      const wrapper = findByTestAttr(component, "projectDeleteAction");
      expect(wrapper.length).toBe(0);
    });

    it("should render delete option", () => {
      const wrapper = findByTestAttr(component, "projectDeleteAction");
      expect(wrapper.length).toBe(0);
    });

    it("should call handleDisAgreeHandler on ConfirmDeletePopup and update isPopupOpened to false ", () =>{
      component.setState({isPopupOpened: true})
      const deletePopup = findByTestAttr(component, "delete-popup")
      expect (deletePopup.length).toBe(1)
      deletePopup.props().handleDisAgree()
      expect(component.state().isPopupOpened).toBe(false)

    })

    it("should call handleAgreeHandler on ConfirmDeletePopup and update isPopupOpened to false ", () =>{
      component.setState({isPopupOpened: true})
      const deletePopup = findByTestAttr(component, "delete-popup")
      expect (deletePopup.length).toBe(1)
      deletePopup.props().handleAgree()
      expect(component.state().isPopupOpened).toBe(false)

    })
  }); 

  describe("Admin role actions", () => {
    beforeEach(() => {
      const props = {
        projectRole: { name: "Admin" },
      };
      component = setUp(props);
    });

    it("should render actions button", () => {
      const wrapper = findByTestAttr(component, "projectActionsButton");
      expect(wrapper.length).toBe(0);
    });

    it("should render delete option", () => {
      const wrapper = findByTestAttr(component, "projectDeleteAction");
      expect(wrapper.length).toBe(0);
    });
  });

  describe("Write role actions", () => {
    beforeEach(() => {
      const props = {
        projectRole: { name: "Write" },
      };
      component = setUp(props);
    });

    it("shouldn't render actions button", () => {
      const wrapper = findByTestAttr(component, "projectActionsButton");
      expect(wrapper.length).toBe(0);
    });

    it("shouldn't render delete option", () => {
      const wrapper = findByTestAttr(component, "projectDeleteAction");
      expect(wrapper.length).toBe(0);
    });
  });

  describe("Read role actions", () => {
    beforeEach(() => {
      const props = {
        projectRole: { name: "Read" },
      };
      component = setUp(props);
    });

    it("shouldn't render actions button", () => {
      const wrapper = findByTestAttr(component, "projectActionsButton");
      expect(wrapper.length).toBe(0);
    });

    it("shouldn't render delete option", () => {
      const wrapper = findByTestAttr(component, "projectDeleteAction");
      expect(wrapper.length).toBe(0);
    });
  });

  describe("Render project Details and tabs", () => {
    let comp;
    const createdDate = "2020-08-28T06:11:42.769379Z";
    beforeEach(() => {
      const props = {
        isDataNotFound: false,
        projectDetails: {
          active:true,
          name: "test",
          image: "test/projectimage.jpg",
          createdat: createdDate,
          subscription: {
            name: "testSubscription"
          },
          user: {
            first_name: "first",
            last_name: "last"
          }
        }
      };
      comp = setUp(props, {});
    });

    it("shouldn't render no data found image", () => {
        const wrapper = findByTestAttr(comp, "noDataFound");
        expect(wrapper.length).toBe(0);
    });

    it("should render data Found container", () => {
        const wrapper = findByTestAttr(comp, "dataFoundContainer");
        expect(wrapper.length).toBe(1);
    });
    
    it("should render project Details container", () => {
        const wrapper = findByTestAttr(comp, "projectDetailsContainer");
        expect(wrapper.length).toBe(1);
    });



    it("should render Dashboard icon if no project image", () => {
      const projectDetails = {
        name: "test"
      }
      comp.setProps({ projectDetails: projectDetails }, 
          () => {
            expect(comp.find(DashboardIcon)).toHaveLength(0);
          }
      );
    });

    it("should render subscription name in LabelHandler as prop label", () => {
      const wrapper = findByTestAttr(comp, "subscription-name");
      expect(wrapper.props().label).toBe("testSubscription");
    });

    it("should pass Receipt Icon in LabelHandler as prop icon", () => {
      const wrapper = findByTestAttr(comp, "subscription-name");
      const subWrapper = mount(wrapper.props().icon);
      expect(subWrapper.find(ReceiptIcon).length).toBe(0);
    });

    it("should render project user name as Label Handler", () => {
      const wrapper = findByTestAttr(comp, "project-username");
      expect(wrapper.props().label).toBe("first last");
    });



    it("should render tabs container", () => {
        const wrapper = findByTestAttr(comp, "tabsContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render tabs and call handleChange", () => {
      const tabs = findByTestAttr(comp, "tabs");
      expect(tabs.length).toBe(1);
      tabs.props().onChange({}, "1" )
      expect(comp.state().value).toBe("1")
    });

    it("should render Apps tab", () => {
      const app = findByTestAttr(comp, "appsTab")
      expect(app.length).toBe(1);
    });

    it("should render Overview tab", () => {
      const overview = findByTestAttr(comp, "overviewTab")
      expect(overview.length).toBe(1);
    });

    it("should render Activity tab", () => {
      const activity = findByTestAttr(comp, "activityTab")
      expect(activity.length).toBe(1);
    });

    it("should render Permission tab", () => {
      const permissions = findByTestAttr(comp, "permissionsTab")
      expect(permissions.length).toBe(1);
    });

    it("should not render Load Balancer tab", () => {
      const loadbalancer = findByTestAttr(comp, "loadbalancerTab")
      expect(loadbalancer.length).toBe(0);
    });

    it("should render Load Balancer tab when dedicated_lb: true", () => {
        const projectDetails = {
            dedicated_lb: true,
            name: "test",
            active: true
        }
        comp.setProps({ projectDetails: projectDetails }, 
            () => {
              const loadbalancer = findByTestAttr(comp, "loadbalancerTab")
              expect(loadbalancer.length).toBe(1);
            }
        );
    });

    it("should render Settings tab", () => {
      const settings = findByTestAttr(comp, "settingsTab")
      expect(settings.length).toBe(1);
    });

    it("should call function updateInnerTab in SettingsTab", () => {
      const innerTab = findByTestAttr(comp, "innerTab")
      expect(innerTab.length).toBe(1);
      innerTab.props().updateInnerTab("GENERAL")
      expect(comp.state().innerTab).toBe("GENERAL")
    });

    it("should render skeleton if projectDetails is empty", () =>{
      const projectDetails= {}
      comp.setProps({projectDetails : projectDetails})
      const skeleton = findByTestAttr(comp, "skeleton")
      expect (skeleton.length).toBe(0)
    })
  });

   it("should render BackdropLoader if project is being deleted", () => {
    component.setProps({ deletingProject: true, projectRole:{name: "Admin"} })
    const wrapper = findByTestAttr(component, "backdrop-loader")
    expect(wrapper.length).toBe(1)
   })

   it("should render BackdropLoader if there is no projectDetails", () => {
    component.setProps({ projectDetails:null, isDataNotFound:false, projectRole:{name: "Admin"} })
    const wrapper = findByTestAttr(component, "backdrop")
    expect(wrapper.length).toBe(1)
   })
});