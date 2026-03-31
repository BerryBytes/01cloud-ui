import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { Dashboard } from "../../../../../pages/project/projectinfo/dashboardtab/DashBoardTab";
import ProjectCardDetails from '../../../../../components/projectcarddetails/ProjectCardDetails';
import { Avatar } from "@material-ui/core";

configure({ adapter: new Adapter() });
const createdDate = "2020-08-28T06:11:42.769379Z";
const fetchAppListByPID = jest.fn()
const setUp = (props = {}, state) => {
  let newProps = {
    projectId: 642,
    appList: null,
    isLoading: false,
    projectRole: {},
    fetchingProjectAppList: false,
    projectDetails: {},
    pluginList: [{}, {}],
    regionsList: [{}, {}],
    fetchAppListByPID,
    fetchPlugins: jest.fn(),
    fetchRegionsList: jest.fn(),
    clearAppList: jest.fn(),
    ...props,
  };
  const component = shallow(
    <Dashboard classes={{}} t={() => ""} {...newProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

const setUpAppCard = (props = {}) => {
    const component = shallow(
        <ProjectCardDetails 
            appData = {
                { 
                    id: 1, 
                    name: "App 1",
                    plugin: {
                        image: "/test/image/source"
                    },
                    owner: {
                        first_name: 'first',
                        last_name: 'last'
                    },
                    cluster: {
                        name: "Mumbai"
                    },
                    createdat: createdDate,
                    env: [
                        {
                            id: 1,
                            name: "Env 1"
                        },
                        {
                            id: 2,
                            name: "Env 2"
                        }
                    ]
                }
            }
            {...props}
        />
    );
    return component;
};

describe("Project Info - Apps Tab Unit Test", () => {
    let component 
    let cardComponent 
    beforeEach(() => {
        component = setUp({}, {});
        cardComponent = setUpAppCard();
    })

    it("should render without errors", () => {
      const wrapper = findByTestAttr(component, "appsContainer");
      expect(wrapper.length).toBe(1);
    });

    it("should render apps list container", () => {
        const wrapper = findByTestAttr(component, "appsListContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render refresh button", () => {
        const wrapper = findByTestAttr(component, "refreshButton");
        expect(wrapper.length).toBe(1);
    });

    it("refresh button click event", () => {
        const wrapper = findByTestAttr(component, "refreshButton");
        wrapper.props().onClick()
        expect(fetchAppListByPID).toHaveBeenCalled();
    });

    it("should render expand icon", () => {
        component.setProps( 
            {   
                appList: [ 
                    { id: 1, name: "App 1" },
                    { id: 2, name: "App 2" } 
                ],
                isLoading: false 
            }, 
            () => {
                const wrapper = findByTestAttr(component, "expand-icon");
                expect(wrapper.length).toBe(1);
                component.unmount()
            }
        )
       
    });

    it("expand icon click event", () => {
        component.setProps( 
            {   
                appList: [ 
                    { id: 1, name: "App 1" },
                    { id: 2, name: "App 2" } 
                ],
                isLoading: false 
            }, 
            () => {
                const wrapper = findByTestAttr(component, "expand-icon");
                const initialFilter = component.state().filterExpanded
                wrapper.props().onClick()
                expect(component.state().filterExpanded).toBe(!initialFilter);
            }
        )
        
    });

    it("should render plugin select", () => {
        const wrapper = findByTestAttr(component, "plugin-select")
        expect(wrapper.length).toBe(1)
    })

    it("plugin select change event", () => {
        const wrapper = findByTestAttr(component, "plugin-select")
        wrapper.props().onChange({target: {value: "test"}})
        expect(component.state().selectedPlugin).toBe("test")
    })

    it("should render cluster select", () => {
        const wrapper = findByTestAttr(component, "cluster-select")
        expect(wrapper.length).toBe(1)
    })

    it("cluster select change event", () => {
        const wrapper = findByTestAttr(component, "cluster-select")
        wrapper.props().onChange({target: {value: "test"}})
        expect(component.state().selectedCluster).toBe("test")
    })

    it("should render search field", () => {
        const wrapper = findByTestAttr(component, "search-box")
        expect(wrapper.length).toBe(1)
    })

    it("search field change event", () => {
        const wrapper = findByTestAttr(component, "search-box")
        wrapper.props().handleSearchChange("test")
        expect(component.state().searchText).toBe("test")
    })

    it("Owner role actions - should render create app button", () => {
        component.setProps( 
            { projectRole: { name: "Owner" } }, 
            () => {
                const wrapper = findByTestAttr(component, "createAppAction");
                expect(wrapper.length).toBe(1);
            }
        )
    });

    it("Admin role actions - should render create app button", () => {
        component.setProps( 
            { projectRole: { name: "Admin" } }, 
            () => {
                const wrapper = findByTestAttr(component, "createAppAction");
                expect(wrapper.length).toBe(1);
            }
        )
    });

    it("Write role actions - should render create app button", () => {
        component.setProps( 
            { projectRole: { name: "Write" } }, 
            () => {
                const wrapper = findByTestAttr(component, "createAppAction");
                expect(wrapper.length).toBe(1);
            }
        )
    });
    
    it("Read role actions - should not render create app button", () => {
        component.setProps( 
            { projectRole: { name: "Read" } }, 
            () => {
                const wrapper = findByTestAttr(component, "createAppAction");
                expect(wrapper.length).toBe(0);
            }
        )
    });

    it("render skeleton when fetching data", () => {
        component.setProps( 
            { isLoading: true }, 
            () => {
                const wrapper = findByTestAttr(component, "appSkeleton");
                expect(wrapper.length).toBe(3);
            }
        )
    });

    it("should render no app image when list length is 0", () => {
        component.setProps( 
            {   
                appList: [],
                isLoading: false 
            }, 
            () => {
                const wrapper = findByTestAttr(component, "appListNoImage");
                expect(wrapper.length).toBe(1);
            }
        )
    });
    
    it("should render app card for each item", () => {
        component.setProps( 
            {   
                appList: [ 
                    { id: 1, name: "App 1" },
                    { id: 2, name: "App 2" } 
                ],
                isLoading: false 
            }, 
            () => {
                expect(component.find(ProjectCardDetails)).toHaveLength(2);
            }
        )
    });

    it("should render app card without errors", () => {
        const wrapper = findByTestAttr(cardComponent, "appCardContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render app plugin image", () => {
        const wrapper = findByTestAttr(cardComponent, "appPluginImg");
        expect(wrapper.length).toBe(1);
    });

    it('should render app plugin image src', () => {
        const wrapper = findByTestAttr(cardComponent, "appPluginImg");
        expect(wrapper.props()).toHaveProperty('src');
    })

    it('should render app plugin image src with valid value', () => {
        const wrapper = findByTestAttr(cardComponent, "appPluginImg");
        expect(wrapper.props()).toHaveProperty('src', "/test/image/source");
    })

    it("should render app name correctly", () => {
        const wrapper = findByTestAttr(cardComponent, "appName");
        expect(wrapper.text()).toBe("App 1");
    });

    it("should render app createBy correctly", () => {
        const wrapper = findByTestAttr(cardComponent, "appCreateByName");
        expect(wrapper.length).toBe(0);
    });



    it("should not render repo url for template app", () => {
        const wrapper = findByTestAttr(cardComponent, "appRepoUrl");
        expect(wrapper.length).toBe(0);
    });

    it("should render env section container", () => {
        const wrapper = findByTestAttr(cardComponent, "appEnvContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render env section header", () => {
        const wrapper = findByTestAttr(cardComponent, "appEnvHeader");
        expect(wrapper.text()).toBe("Environments");
    });

    it("should render env avatars", () => {
        expect(cardComponent.find(Avatar)).toHaveLength(2);
    });
});