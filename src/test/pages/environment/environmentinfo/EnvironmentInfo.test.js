import React from "react";
import { EnvironmentInfo } from "../../../../pages/environment/environmentinfo/EnvironmentInfo";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import WebsocketConnection from "../../../../containers/WebsocketConnection";
import { MenuItem, Menu, Tab } from "@material-ui/core";
import {
  findByTestAttr,
  coreConversion,
  spaceCoversion,
} from "../../../../helpers/utils";
import { AppConstants } from "../../../../constants/appconstants";
import { CreateApp_TemplateTypes } from "../../../../constants/enums";
import { Provider } from "react-redux";
import { BrowserRouter as Router } from "react-router-dom";
import createStore from "../../../../redux/createStore";

configure({ adapter: new Adapter() });

const envRole = {
  id: 1,
  createdat: "2020-05-01T13:01:55.722511Z",
  updatedat: "2020-05-01T13:01:55.722511Z",
  DeletedAt: null,
  name: "Admin",
  code: 1,
  description: "Admin role",
  active: true,
};

const resource = {
  id: 360,
  createdat: "2022-04-08T05:27:37.311379Z",
  UpdatedAt: "2022-04-25T10:21:46.809941Z",
  DeletedAt: null,
  name: "Default",
  cores: 100,
  memory: 128,
  active: true,
  weight: 12,
  attributes: "",
  organization_id: 160,
};

const initiateFetchPackageStatus = jest.fn();
const clearEnvironmentdetails = jest.fn();
const clearPlugInVersions = jest.fn();
const clearPluginDetails = jest.fn();
const startEnvironment = jest.fn();
const stopEnvironment = jest.fn();
const fetchPluginVersions = jest.fn();
const fetchPluginDetailsById = jest.fn();
const reCreateEnvironment = jest.fn();
const push = jest.fn();
const rollbackEnv = jest.fn();
const deleteEnvironment = jest.fn();
const changeEnvTabValue = jest.fn();
const updateBreadcrumb = jest.fn();
const setCurrentProject = jest.fn();
const setCurrentEnvironment = jest.fn();
const switchOrg = jest.fn();

const setUp = (props = {}, state) => {
  let newProps = {
    environmentDetails: {},
    envRole,
    environmentState: {},
    match: {
      params: {
        eId: "2763",
      },
    },
    fetchRolesAction: jest.fn(),
    fetchEnvDetails: jest.fn(),
    fetchEnvironmentStateInitiate: jest.fn(),
    fetchEnvRole: jest.fn(),
    initiateFetchPackageStatus,
    clearEnvironmentdetails,
    clearPlugInVersions,
    clearPluginDetails,
    startEnvironment,
    stopEnvironment,
    fetchPluginVersions,
    fetchPluginDetailsById,
    reCreateEnvironment,
    history: { push },
    rollbackEnv,
    deleteEnvironment,
    changeEnvTabValue,
    updateBreadcrumb,
    setCurrentProject,
    setCurrentEnvironment,
    switchOrg,
    ...props,
  };
  const component = shallow(
    <EnvironmentInfo classes={{}} t={() => ""} {...newProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

const setupMount = (props = {}) => {
  let newProps = {
    environmentDetails: {},
    envRole,
    environmentState: {},
    match: {
      params: {
        eId: "2763",
      },
    },
    fetchRolesAction: jest.fn(),
    fetchEnvDetails: jest.fn(),
    fetchEnvironmentStateInitiate: jest.fn(),
    setCurrentEnvironment: jest.fn(),
    fetchEnvRole: jest.fn(),
    initiateFetchPackageStatus,
    clearEnvironmentdetails,
    clearPlugInVersions,
    clearPluginDetails,
    startEnvironment,
    stopEnvironment,
    fetchPluginVersions,
    fetchPluginDetailsById,
    reCreateEnvironment,
    history: { push },
    rollbackEnv,
    deleteEnvironment,
    changeEnvTabValue,
    ...props,
  };

  const { store } = createStore();

  return mount(
    <Provider store={store}>
      <Router>
        <EnvironmentInfo classes={{}} t={() => ""} {...newProps} />
      </Router>
    </Provider>,
    {
      attachTo: document.getElementById("container"),
    }
  );
};

describe("EnvironmentInfo Unit Test", () => {
  let component = setUp({}, {});

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "environmentInfoContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render WebsocketConnection", () => {
    const wrapper = component.find(WebsocketConnection);
    expect(wrapper.length).toBe(1);
  });

  it("currentVersion state should include environment version and other versions", () => {
    component = setUp({
      environmentDetails: {
        version: {
          tag: "5.9.2",
          info: [
            {
              icon: "https://jmsliu.com/wp-content/uploads/2015/01/php.jpg",
              name: "php",
              version: "7.2",
            },
            {
              icon: "https://www.ryadel.com/wp-content/uploads/2017/12/nginx-logo.png",
              name: "nginx",
              version: "nginx/1.18.0",
            },
          ],
          name: "5.9.2",
          repo: "zeronecloud/wordpress",
          released: "March 31, 2020",
        },
        other_version: [
          {
            tag: "10.1",
            info: [
              {
                icon: "https://mariadb.com/wp-content/uploads/2019/11/mariadb-logo_blue-transparent-300x75.png",
                name: "mariadb",
                version: "10.1",
              },
            ],
            name: "10.1",
            repo: "zeronecloud/mariadb",
            released: "March 31, 2015",
            deployment_name: "mariadb",
          },
        ],
      },
    });

    expect(component.state().currentVersions).toStrictEqual({
      main: "5.9.2",
      mariadb: "10.1",
    });
  });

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

    it("should't render data Found container", () => {
      const wrapper = findByTestAttr(component, "dataFoundContainer");
      expect(wrapper.length).toBe(0);
    });
  });

  describe("Have prop 'isDataNotFound' as false", () => {
    beforeEach(() => {
      const props = {
        isDataNotFound: false,
      };
      component = setUp(props);
    });

    it("shouldn't render no data found image", () => {
      const wrapper = findByTestAttr(component, "noDataFound");
      expect(wrapper.length).toBe(0);
    });

    it("should render data Found container", () => {
      const wrapper = findByTestAttr(component, "dataFoundContainer");
      expect(wrapper.length).toBe(1);
    });

    it("should render environment Details container", () => {
      const wrapper = findByTestAttr(component, "environmentDetailsContainer");
      expect(wrapper.length).toBe(1);
    });

    it("should render tabs container", () => {
      const wrapper = findByTestAttr(component, "tabsContainer");
      expect(wrapper.length).toBe(1);
    });

    it("should render resource labels", () => {
      component = setUp({
        environmentDetails: {
          id: 1,
          service_type: 0,
          resource,
        },
      });

      const ramResourceLabel = findByTestAttr(component, "ram-resource-label");
      expect(ramResourceLabel.props().label).toBe(
        spaceCoversion(resource.memory)
      );

      const coreResourceLabel = findByTestAttr(
        component,
        "core-resource-label"
      );
      expect(coreResourceLabel.props().label).toBe(
        coreConversion(resource.cores)
      );
    });

    describe("Render environment Details and tabs as per environmentValue", () => {
      beforeEach(() => {
        const props = {
          isDataNotFound: false,
          environmentDetails: {
            name: "test",
            application: {
              plugin: {
                image: "test/path",
              },
            },
          },
        };
        component = setUp(props, {});
      });


      it("should render correct environment plugin image", () => {
        const parrent = findByTestAttr(component, "title-handler")
        const titleImage = shallow(parrent.props().image)
        const wrapper = findByTestAttr(titleImage, "environmentPluginImage");
        expect(wrapper.props().src).toBe("test/path");
      });
    });

    it("should render environmentActionsButton", () => {
      const parrent = findByTestAttr(component, "title-handler")
      const titleAction = mount(parrent.props().actionItem)
      const wrapper = findByTestAttr(titleAction, "environmentActionsButton");
      expect(wrapper.length).toBe(5);
    });

    it("should render Menu", () => {
      const parrent = findByTestAttr(component, "title-handler")
      const titleAction = mount(parrent.props().actionItem)
      const wrapper = titleAction.find(Menu);
      expect(wrapper.length).toBe(1);
    });

    describe("on clicking action button", () => {
      it("actions menu should be opened", () => {
        const parrent = findByTestAttr(component, "title-handler");
        const titleAction = mount(parrent.props().actionItem);


        const actionsMenu = titleAction.find(Menu);
        expect(actionsMenu.length).toBe(1);
      });

      it("on clicking actions menu close button, actions menu should be closed", () => {
        const parrent = findByTestAttr(component, "title-handler");
        const titleAction = mount(parrent.props().actionItem);
        let actionsMenu = titleAction.find(Menu);

        actionsMenu.props().onClose();

        expect(actionsMenu.props().open).toBeFalsy();
      });
    });

    describe("Tabs render on template/non-template environment", () => {
      beforeEach(() => {
        const props = {
          isDataNotFound: false,
          environmentDetails: {
            name: "test",
          },
        };
        component = setUp(props, {});
      });

      it("should render Overview tab on both template/non-template env", () => {
        const overview = findByTestAttr(component, "overview");
        expect(overview.length).toBe(1);
      });

      it("should render Insight tab on both template/non-template env", () => {
        const tab = findByTestAttr(component, "insight");
        expect(tab.length).toBe(1);
      });


      it("should render Addons tab on both template/non-template env", () => {
        const tab = findByTestAttr(component, "addons");
        expect(tab.length).toBe(1);
      });

      it("should render Settings tab on both template/non-template env", () => {
        const tab = findByTestAttr(component, "settings");
        expect(tab.length).toBe(1);
      });

      describe("Template Environment", () => {
        beforeEach(() => {
          const props = {
            environmentDetails: {
              git_url: "https://github.com/Basanta-Kc/purano-kitab.git",
              name: "test",
              service_type: 0,
            },
          };
          component = setUp(props, {});
        });

        it("should not render Ci/CD tab on template env", () => {
          const tab = findByTestAttr(component, "ci/cd");
          expect(tab.length).toBe(0);
        });

        it("should not render Jobs tab on template env", () => {
          const tab = findByTestAttr(component, "jobs");
          expect(tab.length).toBe(0);
        });
      });

      describe("Non Template Environment", () => {
        beforeEach(() => {
          const props = {
            environmentDetails: {
              git_url: "",
              name: "test",
              service_type:0
            },
          };
          component = setUp(props, {});
        });

        it("shouldn't render Ci/CD tab on both template/non-template env", () => {
          const tab = findByTestAttr(component, "ci/cd");
          expect(tab.length).toBe(0);
        });

        it("shouldn't render Jobs tab on both template/non-template env", () => {
          const tab = findByTestAttr(component, "jobs");
          expect(tab.length).toBe(0);
        });
      });
    });

    describe("Different EnvironmentState", () => {
      describe("EnvironmentState Running", () => {
        let menuItems;
        let tabs;
        beforeEach(() => {
          const props = {
            isDataNotFound: false,
            environmentState: {
              state: AppConstants.EnvironmentStatus.Running,
            },
            environmentDetails: {
              name: "test",
            },
          };
          component = setUp(props, {});
          menuItems = component.find(MenuItem);
          tabs = component.find(Tab);
        });
        it("shouldn't disable any tab", () => {
          const disabledTabs = tabs.findWhere(t => {
            return t.props().disabled === true;
          });
          expect(disabledTabs.length).toBe(0);
        });

        describe("Owner role", () => {
          beforeEach(() => {
            const props = {
              isDataNotFound: false,
              environmentState: {
                state: AppConstants.EnvironmentStatus.Running,
              },
              envRole: {
                name: "Owner",
              },
            };
            component = setUp(props, {});
            menuItems = component.find(MenuItem);
          });
          it("should have 'Stop' option in MenuItem", () => {
            const parrent = findByTestAttr(component, "title-handler")
            const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
            const stopOption = findByTestAttr(actionItem, "stopOption");
            expect(stopOption.length).toBe(1);
          });

          it("should have 'Recreate' option in MenuItem", () => {
            const parrent = findByTestAttr(component, "title-handler")
            const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
            const reacreateOption = findByTestAttr(actionItem, "recreateOption");
            expect(reacreateOption.length).toBe(1);
          });

          it("shouldn't have 'Start' option in MenuItem", () => {
            const startOption = findByTestAttr(menuItems, "startOption");
            expect(startOption.length).toBe(0);
          });

          describe("Valid git_url as prop(Template Environment)", () => {
            beforeEach(() => {
              const props = {
                isDataNotFound: false,
                environmentState: {
                  state: AppConstants.EnvironmentStatus.Running,
                },
                environmentDetails: {
                  git_url: "https://github.com/Basanta-Kc/purano-kitab.git",
                  service_type: 1,
                },
                envRole: {
                  name: "Owner",
                },
              };
              component = setUp(props, {});
              menuItems = component.find(MenuItem);
            });

            it("should have 'Rollback' option in MenuItem", () => {
              const parrent = findByTestAttr(component, "title-handler")
              const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
              const rollbackOption = findByTestAttr(actionItem,"rollbackOption");
              expect(rollbackOption.length).toBe(1);
            });
          });

          describe("Invalid git_url as prop(Non-template Environment)", () => {
            beforeEach(() => {
              const props = {
                isDataNotFound: false,
                environmentState: {
                  state: AppConstants.EnvironmentStatus.Running,
                },
                environmentDetails: {
                  git_url: "",
                },
                envRole: {
                  name: "Owner",
                },
              };
              component = setUp(props, {});
              menuItems = component.find(MenuItem);
            });
            it("shouldn't have 'Rollback' option in MenuItem", () => {
              const rollbackOption = findByTestAttr(
                menuItems,
                "rollbackOption"
              );
              expect(rollbackOption.length).toBe(0);
            });
          });
        });
        describe("Read role", () => {
          beforeEach(() => {
            const props = {
              isDataNotFound: false,
              environmentState: {
                state: AppConstants.EnvironmentStatus.Running,
              },
              environmentDetails: {
                git_url: "https://github.com/Basanta-Kc/purano-kitab.git",
              },
              envRole: {
                name: "Read",
              },
            };
            component = setUp(props, {});
            menuItems = component.find(MenuItem);
          });
          it("shouldn't have 'Rollback' option in MenuItem", () => {
            const rollbackOption = findByTestAttr(menuItems, "rollbackOption");
            expect(rollbackOption.length).toBe(0);
          });

          it("shouldn't have 'Delete' option in MenuItem", () => {
            const deleteOption = findByTestAttr(menuItems, "deleteOption");
            expect(deleteOption.length).toBe(0);
          });

          it("shouldn't have 'Start' option in MenuItem", () => {
            const startOption = findByTestAttr(menuItems, "startOption");
            expect(startOption.length).toBe(0);
          });

          it("shouldn't have 'Recreate' option in MenuItem", () => {
            const stopOption = findByTestAttr(menuItems, "stopOption");
            expect(stopOption.length).toBe(0);
          });
        });
      });
      describe("EnvironmentState Stopped", () => {
        let menuItems;
        let tabs;
        beforeEach(() => {
          const props = {
            isDataNotFound: false,
            environmentState: {
              state: AppConstants.EnvironmentStatus.Stopped,
            },
            environmentDetails: {
              name: "test",
            },
          };
          component = setUp(props, {});
          menuItems = component.find(MenuItem);
          tabs = component.find(Tab);
        });

        it("should  disable all tabs except overview", () => {
          const disabledTabs = tabs.findWhere(t => {
            return t.props().disabled === true;
          });
          expect(disabledTabs.length).toBe(tabs.length - 1);
        });

        it("shouldn't  disable Overview tab", () => {
          const overviewTab = findByTestAttr(component, "overview");
          expect(overviewTab.length).toBe(1);
        });

        describe("Owner role", () => {
          beforeEach(() => {
            const props = {
              isDataNotFound: false,
              environmentState: {
                state: AppConstants.EnvironmentStatus.Stopped,
              },
              envRole: {
                name: "Owner",
              },
            };
            component = setUp(props, {});
            menuItems = component.find(MenuItem);
          });
          it("shouldn't have 'Stop' option in MenuItem", () => {
            const stopOption = findByTestAttr(menuItems, "stopOption");
            expect(stopOption.length).toBe(0);
          });

          it("shouldn't have 'Recreate' option in MenuItem", () => {
            const recreateOption = findByTestAttr(menuItems, "recreateOption");
            expect(recreateOption.length).toBe(0);
          });

          it("should have 'Start' option in MenuItem", () => {
            const parrent = findByTestAttr(component, "title-handler")
            const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
            const startOption = findByTestAttr(actionItem, "startOption");
            expect(startOption.length).toBe(1);
          });

          describe("Valid git_url as prop(Template Environment)", () => {
            beforeEach(() => {
              const props = {
                isDataNotFound: false,
                environmentState: {
                  state: AppConstants.EnvironmentStatus.Stopped,
                },
                environmentDetails: {
                  git_url: "https://github.com/Basanta-Kc/purano-kitab.git",
                },
                envRole: {
                  name: "Owner",
                },
              };
              component = setUp(props, {});
              menuItems = component.find(MenuItem);
            });

            it("shouldn't have 'Rollback' option in MenuItem", () => {
              const rollbackOption = findByTestAttr(
                menuItems,
                "rollbackOption"
              );
              expect(rollbackOption.length).toBe(0);
            });
          });

          describe("Invalid git_url as prop(Non-template Environment)", () => {
            beforeEach(() => {
              const props = {
                isDataNotFound: false,
                environmentState: {
                  state: AppConstants.EnvironmentStatus.Stopped,
                },
                environmentDetails: {
                  git_url: "",
                },
                envRole: {
                  name: "Owner",
                },
              };
              component = setUp(props, {});
              menuItems = component.find(MenuItem);
            });
            it("shouldn't have 'Rollback' option in MenuItem", () => {
              const rollbackOption = findByTestAttr(
                menuItems,
                "rollbackOption"
              );
              expect(rollbackOption.length).toBe(0);
            });
          });
        });
        describe("Read role", () => {
          beforeEach(() => {
            const props = {
              isDataNotFound: false,
              environmentState: {
                state: AppConstants.EnvironmentStatus.Running,
              },
              environmentDetails: {
                git_url: "https://github.com/Basanta-Kc/purano-kitab.git",
              },
              envRole: {
                name: "Read",
              },
            };
            component = setUp(props, {});
            menuItems = component.find(MenuItem);
          });
          it("shouldn't have 'Rollback' option in MenuItem", () => {
            const rollbackOption = findByTestAttr(menuItems, "rollbackOption");
            expect(rollbackOption.length).toBe(0);
          });

          it("shouldn't have 'Delete' option in MenuItem", () => {
            const deleteOption = findByTestAttr(menuItems, "deleteOption");
            expect(deleteOption.length).toBe(0);
          });

          it("shouldn't have 'Start' option in MenuItem", () => {
            const startOption = findByTestAttr(menuItems, "startOption");
            expect(startOption.length).toBe(0);
          });
        });
      });
    });
  });

  describe("if environment is associated to an organization", () => {
    beforeEach(() => {
      const packageStatus = {};
      packageStatus[AppConstants.packages.VELERO] =
        AppConstants.PackageStatus.NotInstalled;
      packageStatus[AppConstants.packages.SECRET_PATCHER] =
        AppConstants.PackageStatus.Installed;
      packageStatus[AppConstants.packages.TEKTON] =
        AppConstants.PackageStatus.NotInstalled;

      component = setUp({
        environmentDetails: {
          application: { project: { organization_id: 1 } },
          service_type: 1,
          name: "dev",
        },
        packageStatus,
      });
    });

    it("initiateFetchPackageStatus should be called", () => {
      component = setUp({
        environmentDetails: {
          application: { project: { organization_id: 1 } },
          service_type: 1,
        },
      });

      expect(initiateFetchPackageStatus).toHaveBeenCalled();
    });



    it("if secret patcher and argo package is installed, cicd tab should not rendered", () => {
      const packageStatus = {};
      packageStatus[AppConstants.packages.VELERO] =
        AppConstants.PackageStatus.NotInstalled;
      packageStatus[AppConstants.packages.SECRET_PATCHER] =
        AppConstants.PackageStatus.Installed;
      packageStatus[AppConstants.packages.TEKTON] =
        AppConstants.PackageStatus.Installed;

      component = setUp({
        environmentDetails: {
          application: { project: { organization_id: 1 } },
          service_type: 1,
          name: "dev",
        },
        packageStatus,
      });

      const cicdTab = findByTestAttr(component, "ci/cd");
      expect(cicdTab).toHaveLength(1);
    });
  });

  describe("when start menu option is clicked", () => {

    beforeEach(() => {
      const props = {
        isDataNotFound: false,
        environmentState: {
          state: AppConstants.EnvironmentStatus.Stopped,
        },
        envRole: {
          name: "Owner",
        },
      };
      component = setUp(props, {});
      const parrent = findByTestAttr(component, "title-handler")
      const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
      const startOption = findByTestAttr(actionItem, "startOption");
      startOption.props().onClick();
    });

    it("start env confirm popup should be opened", () => {
      const startEnvConfirm = findByTestAttr(component, "start-env-confirm");
      expect(startEnvConfirm.props().open).toBeTruthy();
    });

    it("on start env confirm popup agree, stopEnvironment should be called and popup should be closed", () => {
      let startEnvConfirm = findByTestAttr(component, "start-env-confirm");

      startEnvConfirm.props().handleAgree();

      expect(startEnvironment).toHaveBeenCalled();

      startEnvConfirm = findByTestAttr(component, "start-env-confirm");
      expect(startEnvConfirm).toHaveLength(0);
    });

    it("on start env confirm popup disagree, popup should be closed", () => {
      let startEnvConfirm = findByTestAttr(component, "start-env-confirm");

      startEnvConfirm.props().handleDisAgree();

      startEnvConfirm = findByTestAttr(component, "start-env-confirm");
      expect(startEnvConfirm).toHaveLength(0);
    });
  });

  describe("when recreate menu option is clicked", () => {

    beforeEach(() => {
      const props = {
        isDataNotFound: false,
        environmentDetails: { application: { plugin_id: 111 }, version: 1 },
        environmentState: {
          state: AppConstants.EnvironmentStatus.Running,
        },
        envRole: {
          name: "Owner",
        },
      };
      component = setUp(props, {});

      const parrent = findByTestAttr(component, "title-handler")
      const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
      const recreateOption = findByTestAttr(actionItem, "recreateOption");
      recreateOption.props().onClick();
    });

    it("fetchPluginVersions and fetchPluginDetailsById should be called and recreate env confirm popup should be opened", () => {
      const recreateEnvConfirm = findByTestAttr(component,"recreate-env-confirm");

      expect(fetchPluginVersions).toHaveBeenCalledWith(111);
      expect(fetchPluginDetailsById).toHaveBeenCalledWith(111);

      expect(recreateEnvConfirm.props().open).toBeTruthy();
    });

    it("on recreate env confirm popup agree, reCreateEnvironment should be called and popup should be closed", () => {
      let recreateEnvConfirm = findByTestAttr(
        component,
        "recreate-env-confirm"
      );

      recreateEnvConfirm.props().handleAgree();

      expect(reCreateEnvironment).toHaveBeenCalled();

      recreateEnvConfirm = findByTestAttr(component, "recreate-env-confirm");
      expect(recreateEnvConfirm).toHaveLength(0);
    });

    it("on recreate env confirm popup disagree, popup should be closed", () => {
      let recreateEnvConfirm = findByTestAttr(
        component,
        "recreate-env-confirm"
      );

      recreateEnvConfirm.props().handleDisAgree();

      recreateEnvConfirm = findByTestAttr(component, "recreate-env-confirm");
      expect(recreateEnvConfirm).toHaveLength(0);
    });
  });

  it("when redeploy menu option is clicked, history push should be called", () => {

    const props = {
      isDataNotFound: false,
      environmentDetails: { service_type: CreateApp_TemplateTypes.op },
      environmentState: {
        state: AppConstants.EnvironmentStatus.Running,
      },
    };

    component = setUp(props, {});

    const parrent = findByTestAttr(component, "title-handler")
    const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
    const redeployOption = findByTestAttr(actionItem, "redeployOption");
    redeployOption.props().onClick();

    expect(push).toHaveBeenCalled();
  });

  describe("on clicking rollback menu option", () => {

    beforeEach(() => {
      const props = {
        isDataNotFound: false,
        environmentState: {
          state: AppConstants.EnvironmentStatus.Running,
        },
        environmentDetails: {
          git_url: "https://github.com/Basanta-Kc/purano-kitab.git",
          service_type: 1,
        },
        envRole: {
          name: "Owner",
        },
      };
      component = setUp(props, {});

      const parrent = findByTestAttr(component, "title-handler")
      const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
      const rollbackOption = findByTestAttr(actionItem, "rollbackOption");
      rollbackOption.props().onClick();
    });

    it("rollback env confirm popup should be opened", () => {
      const rollbackEnvConfirm = findByTestAttr(component,"rollback-env-confirm");

      expect(rollbackEnvConfirm).toHaveLength(1);
    });

    it("on rollback env confirm popup agree, rollbackEnvironment should be called and popup should be closed", () => {
      let rollbackEnvConfirm = findByTestAttr(
        component,
        "rollback-env-confirm"
      );

      rollbackEnvConfirm.props().handleAgree();

      expect(rollbackEnv).toHaveBeenCalled();

      rollbackEnvConfirm = findByTestAttr(component, "rollback-env-confirm");
      expect(rollbackEnvConfirm).toHaveLength(0);
    });

    it("on rollback env confirm popup disagree, popup should be closed", () => {
      let rollbackEnvConfirm = findByTestAttr(
        component,
        "rollback-env-confirm"
      );

      rollbackEnvConfirm.props().handleDisAgree();

      rollbackEnvConfirm = findByTestAttr(component, "rollback-env-confirm");
      expect(rollbackEnvConfirm).toHaveLength(0);
    });
  });

  describe("when stop menu option is clicked", () => {

    beforeEach(() => {
      const props = {
        isDataNotFound: false,
        environmentState: {
          state: AppConstants.EnvironmentStatus.Running,
        },
        envRole: {
          name: "Owner",
        },
      };
      component = setUp(props, {});

      const parrent = findByTestAttr(component, "title-handler")
      const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
      const stopOption = findByTestAttr(actionItem, "stopOption");
      stopOption.props().onClick();
    });

    it("stop env confirm popup should be opened", () => {
      const stopEnvConfirm = findByTestAttr(component, "stop-env-confirm");
      expect(stopEnvConfirm.props().open).toBeTruthy();
    });

    it("on stop env confirm popup agree, stopEnvironment should be called and popup should be closed", () => {
      let stopEnvConfirm = findByTestAttr(component, "stop-env-confirm");

      stopEnvConfirm.props().handleAgree();

      expect(stopEnvironment).toHaveBeenCalled();

      stopEnvConfirm = findByTestAttr(component, "stop-env-confirm");
      expect(stopEnvConfirm).toHaveLength(0);
    });

    it("on stop env confirm popup disagree, popup should be closed", () => {
      let stopEnvConfirm = findByTestAttr(component, "stop-env-confirm");

      stopEnvConfirm.props().handleDisAgree();

      stopEnvConfirm = findByTestAttr(component, "stop-env-confirm");
      expect(stopEnvConfirm).toHaveLength(0);
    });
  });

  describe("when delete menu option is clicked", () => {

    beforeEach(() => {
      const props = {
        isDataNotFound: false,
        environmentState: {
          state: AppConstants.EnvironmentStatus.Running,
        },
        envRole: {
          name: "Owner",
        },
      };
      component = setUp(props, {});

      const parrent = findByTestAttr(component, "title-handler")
      const actionItem = shallow(<div>{parrent.props().actionItem}</div>);
      const deleteOption = findByTestAttr(actionItem, "deleteOption");
      deleteOption.props().onClick();
    });

    it("delete env confirm popup should be opened", () => {
      const deleteEnvConfirm = findByTestAttr(component, "delete-env-confirm");
      expect(deleteEnvConfirm.props().open).toBeTruthy();
    });

    it("on delete env confirm popup agree, deleteEnvironment should be called and popup should be closed", () => {
      let deleteEnvConfirm = findByTestAttr(component, "delete-env-confirm");

      deleteEnvConfirm.props().handleAgree();

      expect(deleteEnvironment).toHaveBeenCalled();

      deleteEnvConfirm = findByTestAttr(component, "delete-env-confirm");
      expect(deleteEnvConfirm).toHaveLength(0);
    });

    it("on delete env confirm popup disagree, popup should be closed", () => {
      let deleteEnvConfirm = findByTestAttr(component, "delete-env-confirm");
      deleteEnvConfirm.props().handleDisAgree();
      deleteEnvConfirm = findByTestAttr(component, "delete-env-confirm");
      expect(deleteEnvConfirm).toHaveLength(0);
    });
  });

  it("deleting loader should be rendered if deletingEnv prop is true", () => {
    component.setProps({ deletingEnv: true });

    const deletingLoader = findByTestAttr(component, "deleting-loader");
    expect(deletingLoader).toHaveLength(1);
  });

  it("recreating loader should be rendered if reCreationTriggered prop is true", () => {
    component.setProps({ reCreationTriggered: true });

    const recreatingLoader = findByTestAttr(component, "recreating-loader");
    expect(recreatingLoader).toHaveLength(1);
  });

  it("stopping loader should be rendered if stoppingEnv prop is true", () => {
    component.setProps({ stoppingEnv: true });

    const stoppingLoader = findByTestAttr(component, "stopping-loader");
    expect(stoppingLoader).toHaveLength(1);
  });

  it("starting loader should be rendered if startingEnv prop is true", () => {
    component.setProps({ startingEnv: true });

    const startingLoader = findByTestAttr(component, "starting-loader");
    expect(startingLoader).toHaveLength(1);
  });

  it("initiating loader should be rendered if rollingBack prop is true", () => {
    component.setProps({ rollingBack: true });

    const initiatingLoader = findByTestAttr(component, "initiating-loader");
    expect(initiatingLoader).toHaveLength(1);
  });

  it("if environment id is updated, new environment should be set up", () => {
    component = setUp({ match: { params: { eId: "1" } } });

    component.setProps({ match: { params: { eId: "2" } } });

    expect(component.state().environmentId).toBe("2");
  });

  it("if environment version is updated, currentVersion state should be updated", () => {
    component.setProps({
      environmentDetails: {
        version: {
          tag: "5.9.2",
          info: [
            {
              icon: "https://jmsliu.com/wp-content/uploads/2015/01/php.jpg",
              name: "php",
              version: "7.2",
            },
            {
              icon: "https://www.ryadel.com/wp-content/uploads/2017/12/nginx-logo.png",
              name: "nginx",
              version: "nginx/1.18.0",
            },
          ],
          name: "5.9.2",
          repo: "zeronecloud/wordpress",
          released: "March 31, 2020",
        },
        other_version: [
          {
            tag: "10.1",
            info: [
              {
                icon: "https://mariadb.com/wp-content/uploads/2019/11/mariadb-logo_blue-transparent-300x75.png",
                name: "mariadb",
                version: "10.1",
              },
            ],
            name: "10.1",
            repo: "zeronecloud/mariadb",
            released: "March 31, 2015",
            deployment_name: "mariadb",
          },
        ],
      },
    });

    expect(component.state().currentVersions).toStrictEqual({
      main: "5.9.2",
      mariadb: "10.1",
    });
  });

  it("if environment id is updated, new environment should be set up", () => {
    jest.useFakeTimers();

    component = setUp({
      environmentDetails: {
        id: 1,
      },
      currentOrganization: { id: 101 },
    });

    component.setProps({
      environmentDetails: {
        id: 2,
        application: {
          name: "test",
          project: { name: "test", organization_id: 111 },
        },
        service_type: 1,
      },
      location: { hash: "settings" },
    });

    jest.runAllTimers();

    expect(updateBreadcrumb).toHaveBeenCalled();
    expect(setCurrentProject).toHaveBeenCalled();
    expect(setCurrentEnvironment).toHaveBeenCalled();
    expect(initiateFetchPackageStatus).toHaveBeenCalled();
    expect(switchOrg).toHaveBeenCalled();
  });

  describe("with mount", () => {
    beforeEach(() => {
      const div = document.createElement("div");
      div.setAttribute("id", "container");
      document.body.appendChild(div);

      component = setupMount({
        isDataNotFound: false,
        environmentDetails: {
          name: "test",
          application: {
            plugin: {
              image: "test/path",
            },
          },
        },
      });
    });

    afterEach(() => {
      const div = document.getElementById("container");

      if (div) {
        document.body.removeChild(div);
      }
    });

    it("on tabs change, changeEnvTabValue and history push should be called should be called", () => {
      const environmentDetailsTabs = findByTestAttr(
        component,
        "environment-details-tabs"
      ).first();

      environmentDetailsTabs.props().onChange({}, 1);

      expect(changeEnvTabValue).toHaveBeenCalled();
      expect(push).toHaveBeenCalled();
    });

    it("on tab panel changeHash, changeEnvTabValue and history push should be called", () => {
      const overviewTabPanel = findByTestAttr(
        component,
        "overview-tabpanel"
      ).first();

      overviewTabPanel.props().children.props.changeHash("settings", 4);

      expect(changeEnvTabValue).toHaveBeenCalled();
      expect(push).toHaveBeenCalled();
    });

    it("if tab hash is updated, tab should be switched", () => {
      component = setUp({ match: { params: { eId: "1#overview" } } });

      component.setProps({ match: { params: { eId: "1#settings" } } });
    });
  });

  it("on unmount, clearing functions should be called", () => {
    component.unmount();

    expect(clearEnvironmentdetails).toHaveBeenCalled();
    expect(clearPlugInVersions).toHaveBeenCalled();
    expect(clearPluginDetails).toHaveBeenCalled();
  });
});
