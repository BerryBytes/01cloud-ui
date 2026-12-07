import React from "react";
import { mount } from "enzyme";
import { PodInfo } from "../../../pages/pods/PodInfo";
import {
  ContainerOverViewCard,
  ContainerMonitoring,
  ContainerMounts,
  ContainerHealthCheck,
  ContainerWebShell,
  ContainerLogs,
} from "../../../components/pods";
import ActivityLogs from "../../../components/activitylogs/ActivityLogs";
import {
  findByTestAttr,
  removeServiceAccountFromMount,
} from "../../../helpers/utils";
import { MockData } from "../../../constants/mockData";
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";
import { act } from "react-dom/test-utils";

const podInfo = MockData.podsList[0];
const { podEvents } = MockData;
const environmentId = 1;
const restartCount = 5;

const selectedContainer = podInfo.containers[0];

const containerLogsUrl =
  "url: https://terminal.test.01cloud.dev?token=ehbqkzdkmla260wjjc1q";
const containerWebShellUrl =
  "url: https://terminal.test.01cloud.dev?token=a4cah7mt7926ic33aroa";

const handleBack = jest.fn();
const fetchPodEvents = jest.fn();
const fetchContainerLogsUrl = jest.fn();
const fetchContainerWebshellUrl = jest.fn();
const clearContainerLogsUrl = jest.fn();
const clearContainerWebshellUrl = jest.fn();
const clearContainerWebshellUrlExternal = jest.fn();
const clearPodEvents = jest.fn();

const setup = props => {
  const initialProps = {
    podInfo,
    container:podInfo,
    
    handleBack,
    environmentId,
    restartCount,
    podEvents,
    fetchPodEvents,
    fetchContainerLogsUrl,
    fetchContainerWebshellUrl,
    clearContainerLogsUrl,
    clearContainerWebshellUrl,
    clearPodEvents,
    containerLogsUrl,
    containerWebShellUrl,
    clearContainerWebshellUrlExternal,
    ...props,
  };

  const { store } = createStore();

  return mount(
    <Provider store={store}>
      <PodInfo {...initialProps} />
    </Provider>
  );
};

describe("PodInfo test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render pods overview container", () => {
    const container = findByTestAttr(component, "pod-info-container");

    expect(container).toHaveLength(1);
  });

  it("on mount, should call fetchContainerInsights and fetchPodEvents", () => {
    expect(fetchPodEvents).toHaveBeenCalled();
  });

  it("should render pod info title", () => {
    const podInfoTitle = findByTestAttr(component, "pod-info-title").first();

    expect(podInfoTitle.props().children).toBe("Pods.overview");
  });

  it("should render ContainerOverviewCard with correct props", () => {
    const containerOverViewCard = component.find(ContainerOverViewCard);
    expect(containerOverViewCard).toHaveLength(1);
    expect(containerOverViewCard.props().type).toBe("pod");
    expect(containerOverViewCard.props().pod).toBe(podInfo);
    expect(containerOverViewCard.props().restartCount).toBe(restartCount);
  });

  it("should render ActivityLogs with correct props", () => {
    const activityLogs = component.find(ActivityLogs);

    expect(activityLogs).toHaveLength(1);
  });

  it("should render pod label button", () => {
    const podLabelButtons = findByTestAttr(component, "pod-label-button");

    expect(podLabelButtons.length).toBeGreaterThanOrEqual(1);
  });

  it("on clicking tab label button, pod should be active", () => {
    let podLabelButton = findByTestAttr(component, "pod-label-button").first();

    act(() => {
      podLabelButton.props().onClick();
    });

    component.update();

    podLabelButton = findByTestAttr(component, "pod-label-button").first();

    expect(podLabelButton.props().className).toEqual(
      expect.stringContaining("active")
    );
  });

  it("should render container label buttons", () => {
    const containerLabelButtons = findByTestAttr(
      component,
      "container-label-button"
    );

    expect(containerLabelButtons.length).toBeGreaterThanOrEqual(
      podInfo.containers.length
    );
  });

  it("on clicking container label button, container should be selected", () => {
    let containerLabelButton = findByTestAttr(
      component,
      "container-label-button"
    ).first();

    act(() => {
      containerLabelButton.props().onClick();
    });

    component.update();

    containerLabelButton = findByTestAttr(
      component,
      "container-label-button"
    ).first();

    expect(containerLabelButton.props().className).toEqual(
      expect.stringContaining("active")
    );
  });

  describe("when container is selected", () => {
    beforeEach(() => {
      const containerLabelButton = findByTestAttr(
        component,
        "container-label-button"
      ).first();

      act(() => {
        containerLabelButton.props().onClick();
      });

      component.update();
    });

    it("should render view logs button and web shell button", () => {
      const viewLogsButton = findByTestAttr(component, "view-logs-button");

      expect(viewLogsButton.length).toBeGreaterThanOrEqual(1);

      const webShellButton = findByTestAttr(component, "web-shell-button");

      expect(webShellButton.length).toBeGreaterThanOrEqual(1);
    });

    it("should render container name in pod info title", () => {
      const podInfoTitle = findByTestAttr(component, "pod-info-title").first();

      expect(podInfoTitle.props().children).toBe(selectedContainer.name);
    });

    it("should render ContainerOverviewCard with correct props", () => {
      const containerOverViewCard = component.find(ContainerOverViewCard);

      expect(containerOverViewCard).toHaveLength(1);
      expect(containerOverViewCard.props().container).toBe(selectedContainer);
      expect(containerOverViewCard.props().type).toBe("container");
      expect(containerOverViewCard.props().restartCount).toBe(0);
    });

    it("should render ContainerMounts with correct props", () => {
      const containerMounts = component.find(ContainerMounts);

      expect(containerMounts).toHaveLength(1);
      expect(containerMounts.props().mounts).toStrictEqual(
        removeServiceAccountFromMount(selectedContainer.volumeMounts)
      );
    });

    it("should render ContainerMonitoring with correct props", () => {
      const containerMonitoring = component.find(ContainerMonitoring);

      expect(containerMonitoring).toHaveLength(1);
      expect(containerMonitoring.props().environmentId).toBe(environmentId);
      expect(containerMonitoring.props().containerName).toBe(
        selectedContainer.name
      );
      expect(containerMonitoring.props().type).toBe("container");
    });

    it("should render ContainerHealthCheck with correct props", () => {
      const containerHealthCheck = component.find(ContainerHealthCheck);

      expect(containerHealthCheck).toHaveLength(1);
      expect(containerHealthCheck.props().readinessProbe).toBe(
        selectedContainer.readinessProbe
      );
      expect(containerHealthCheck.props().livenessProbe).toBe(
        selectedContainer.livenessProbe
      );
      expect(containerHealthCheck.props().startupProbe).toBe(
        selectedContainer.startupProbe
      );
    });

    describe("when view logs button is clicked", () => {
      beforeEach(() => {
        const viewLogsButton = findByTestAttr(
          component,
          "view-logs-button"
        ).first();

        act(() => {
          viewLogsButton.props().onClick();
        });

        component.update();
      });

      it("should call fetchContainerLogsUrl", () => {
        expect(fetchContainerLogsUrl).toHaveBeenCalledWith(
          {
            env_id: environmentId,
            pod_name: podInfo.name,
            type: "logs",
            container_name: selectedContainer.name,
            lines: 50,
          },
          undefined
        );
      });

      it("pod info title should be updated", () => {
        const podInfoTitle = findByTestAttr(
          component,
          "pod-info-title"
        ).first();

        expect(podInfoTitle.props().children).toBe(
          `${selectedContainer.name} - Environment.EnvironmentInfo.logs`
        );
      });

      it("logs container should be rendered with correct props", () => {
        const logsContainer = component.find(ContainerLogs);

        expect(logsContainer).toHaveLength(1);
        expect(logsContainer.props().url).toBe(containerLogsUrl);
        expect(logsContainer.props().isOpen).toBeTruthy();
      });

      it("on logs handleLaunchExternalLogs, fetchContainerLogsUrl should be called", () => {
        const containerLogs = component.find(ContainerLogs);

        containerLogs.props().handleLaunchExternalLogs();

        expect(fetchContainerLogsUrl).toHaveBeenCalledWith(
          {
            env_id: environmentId,
            pod_name: podInfo.name,
            type: "logs",
            container_name: selectedContainer.name,
            lines: 50,
          },
          undefined
        );
      });

      it("pod info components should be hidden", () => {
        const podInfoComponents = findByTestAttr(
          component,
          "pod-info-components"
        );

        expect(podInfoComponents.props().className).toBe("d-none");
      });

      it("on log lines select change, fetchContainerLogsUrl should be called", () => {
        const logLinesSelect = findByTestAttr(
          component,
          "log-lines-select"
        ).first();

        act(() => {
          logLinesSelect.props().onChange({ target: { value: "100" } });
        });

        expect(fetchContainerLogsUrl).toHaveBeenCalledWith(
          {
            env_id: environmentId,
            pod_name: podInfo.name,
            type: "logs",
            container_name: selectedContainer.name,
            lines: 100,
          },
          undefined
        );
      });

      it("on clicking close logs button, confirm action should be opened", () => {
        const closeLogsButton = findByTestAttr(
          component,
          "close-logs-button"
        ).first();

        act(() => {
          closeLogsButton.props().onClick();
        });

        component.update();

        const logsConfirmAction = findByTestAttr(
          component,
          "logs-confirm-action"
        );
        expect(logsConfirmAction.props().open).toBeTruthy();
      });

      describe("when logs confirm action is open", () => {
        beforeEach(() => {
          const closeLogsButton = findByTestAttr(
            component,
            "close-logs-button"
          ).first();

          act(() => {
            closeLogsButton.props().onClick();
          });

          component.update();
        });

        it("on agree, logs and confirm action should be closed and clearContainerLogsUrl should be called", () => {
          let logsConfirmAction = findByTestAttr(
            component,
            "logs-confirm-action"
          );

          act(() => {
            logsConfirmAction.props().handleAgree();
          });

          component.update();

          logsConfirmAction = findByTestAttr(component, "logs-confirm-action");

          expect(logsConfirmAction.props().open).toBeFalsy();

          expect(clearContainerLogsUrl).toHaveBeenCalled();

          const logsContainer = component.find(ContainerLogs);

          expect(logsContainer.props().isOpen).toBeFalsy();
        });

        it("on disagree, confirm action should be closed", () => {
          let logsConfirmAction = findByTestAttr(
            component,
            "logs-confirm-action"
          );

          act(() => {
            logsConfirmAction.props().handleDisAgree();
          });

          component.update();

          logsConfirmAction = findByTestAttr(component, "logs-confirm-action");

          expect(logsConfirmAction.props().open).toBeFalsy();
        });
      });
    });

    describe("when web shell button is clicked", () => {
      beforeEach(() => {
        const webShellButton = findByTestAttr(
          component,
          "web-shell-button"
        ).first();

        act(() => {
          webShellButton.props().onClick();
        });

        component.update();
      });

      it("should call fetchContainerWebshellUrl", () => {
        expect(fetchContainerWebshellUrl).toHaveBeenCalledWith(
          {
            env_id: environmentId,
            pod_name: podInfo.name,
            type: "exec",
            container_name: selectedContainer.name,
          },
          undefined
        );
      });

      it("pod info title should be updated", () => {
        const podInfoTitle = findByTestAttr(
          component,
          "pod-info-title"
        ).first();

        expect(podInfoTitle.props().children).toBe(
          `${selectedContainer.name} - Pods.shell`
        );
      });

      it("webshell container should be rendered with correct props", () => {
        const webShellContainer = component.find(ContainerWebShell);

        expect(webShellContainer).toHaveLength(1);
        expect(webShellContainer.props().url).toBe(containerWebShellUrl);
        expect(webShellContainer.props().isOpen).toBeTruthy();
      });

      it("pod info components should be hidden", () => {
        const podInfoComponents = findByTestAttr(
          component,
          "pod-info-components"
        );

        expect(podInfoComponents.props().className).toBe("d-none");
      });

      it("on webshell handleLaunchExternalShell, fetchContainerWebshellUrl should be called", () => {
        const containerWebShell = component.find(ContainerWebShell);

        containerWebShell.props().handleLaunchExternalShell();

        expect(fetchContainerWebshellUrl).toHaveBeenCalledWith(
          {
            env_id: environmentId,
            pod_name: podInfo.name,
            type: "exec",
            container_name: selectedContainer.name,
          },
          undefined
        );
      });

      it("on clicking exit webshell button, webshell confirm action should be opened", () => {
        const exitWebShellButton = findByTestAttr(
          component,
          "exit-webshell-button"
        ).first();

        act(() => {
          exitWebShellButton.props().onClick();
        });

        component.update();

        const webShellConfirmAction = findByTestAttr(
          component,
          "web-shell-confirm-action"
        );

        expect(webShellConfirmAction.props().open).toBeTruthy();
      });

      describe("when web shell confirm action is open", () => {
        beforeEach(() => {
          const exitWebShellButton = findByTestAttr(
            component,
            "exit-webshell-button"
          ).first();

          act(() => {
            exitWebShellButton.props().onClick();
          });

          component.update();
        });

        it("on agree, webshell and confirm action should be closed and clearContainerWebshellUrl should be called", () => {
          let webShellConfirmAction = findByTestAttr(
            component,
            "web-shell-confirm-action"
          );

          act(() => {
            webShellConfirmAction.props().handleAgree();
          });

          component.update();

          webShellConfirmAction = findByTestAttr(
            component,
            "web-shell-confirm-action"
          );

          expect(webShellConfirmAction.props().open).toBeFalsy();

          expect(clearContainerWebshellUrl).toHaveBeenCalled();

          const webShellContainer = component.find(ContainerWebShell);

          expect(webShellContainer.props().isOpen).toBeFalsy();
        });

        it("on disagree, confirm action should be closed", () => {
          let webShellConfirmAction = findByTestAttr(
            component,
            "web-shell-confirm-action"
          );

          act(() => {
            webShellConfirmAction.props().handleDisAgree();
          });

          component.update();

          webShellConfirmAction = findByTestAttr(
            component,
            "web-shell-confirm-action"
          );

          expect(webShellConfirmAction.props().open).toBeFalsy();
        });
      });
    });
  });

  it("when fetchingContainerLogsUrl prop is true, fetching logs loader should be rendered", () => {
    component = setup({ fetchingContainerLogsUrl: true });

    const fetchingLogsLoader = findByTestAttr(
      component,
      "fetching-logs-loader"
    );

    expect(fetchingLogsLoader).toHaveLength(1);
  });

  it("when fetchingContainerWebShellUrl prop is true, fetching webshell loader should be rendered", () => {
    component = setup({ fetchingContainerWebShellUrl: true });

    const fetchingWebShellLoader = findByTestAttr(
      component,
      "fetching-webshell-loader"
    );

    expect(fetchingWebShellLoader).toHaveLength(1);
  });

  it("on component unmount, clearing functions should be called", () => {
    component.unmount();

    expect(clearContainerLogsUrl).toHaveBeenCalled();
    expect(clearContainerWebshellUrl).toHaveBeenCalled();
    expect(clearPodEvents).toHaveBeenCalled();
  });
});
