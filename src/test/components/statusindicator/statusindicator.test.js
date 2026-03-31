import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import {
  StatusIndicator,
  FilledStatusIndicator,
  StepStatusIndicatorPopUp,
  ClusterStatus,
  LoadbalancerStatusIndicator,
  BackupStatusIndicator,
  DeploymentStatusIndicator,
} from "../../../components/statusindicator/statusindicator";
import { AppConstants } from "../../../constants/appconstants";
import { findByTestAttr } from "../../../helpers/utils";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import HourglassEmptyOutlinedIcon from "@material-ui/icons/HourglassEmptyOutlined";
import CheckIcon from "@material-ui/icons/Check";
import ClearOutlinedIcon from "@material-ui/icons/ClearOutlined";

configure({ adapter: new Adapter() });

const setup = (Comp, props) => {
  return shallow(<Comp {...props} />);
};

describe("status indicator test", () => {
  let component;

  describe("StatusIndicator test", () => {
    it("when status is succeeded, it should render succeeded status indicator", () => {
      component = setup(StatusIndicator, {
        status: AppConstants.Status.Succeeded,
      });

      const succeededStatusIndicator = findByTestAttr(
        component,
        "succeeded-statusIndicator"
      );
      expect(succeededStatusIndicator).toHaveLength(1);
    });

    it("when status is running, it should render running status indicator", () => {
      component = setup(StatusIndicator, {
        status: AppConstants.Status.Running,
      });

      const runningStatusIndicator = findByTestAttr(
        component,
        "running-statusIndicator"
      );
      expect(runningStatusIndicator).toHaveLength(1);
    });

    it("when status is pending, it should render pending status indicator", () => {
      component = setup(StatusIndicator, {
        status: AppConstants.Status.Pending,
      });

      const pendingStatusIndicator = findByTestAttr(
        component,
        "pending-statusIndicator"
      );
      expect(pendingStatusIndicator).toHaveLength(1);
    });

    it("when status is failed, it should render failed status indicator", () => {
      component = setup(StatusIndicator, {
        status: AppConstants.Status.Failed,
      });

      const failedStatusIndicator = findByTestAttr(
        component,
        "failed-statusIndicator"
      );
      expect(failedStatusIndicator).toHaveLength(1);
    });

    it("when status is undefined, it should render undefined status indicator", () => {
      component = setup(StatusIndicator, {
        status: AppConstants.Status.Undefined,
      });

      const undefinedStatusIndicator = findByTestAttr(
        component,
        "undefined-statusIndicator"
      );
      expect(undefinedStatusIndicator).toHaveLength(1);
    });

    it("when status is not passed, it should render empty string", () => {
      component = setup(StatusIndicator, {});

      const mainContainer = findByTestAttr(component, "main-container");
      expect(mainContainer.text()).toBe("");
    });
  });

  describe("FilledStatusIndicator test", () => {
    it("when status is succeeded, it should render succeeded status indicator", () => {
      component = setup(FilledStatusIndicator, {
        status: AppConstants.Status.Succeeded,
      });

      const succeededStatusIndicator = findByTestAttr(
        component,
        "succeeded-statusIndicator"
      );
      expect(succeededStatusIndicator).toHaveLength(1);
    });

    it("when status is running, it should render running status indicator", () => {
      component = setup(FilledStatusIndicator, {
        status: AppConstants.Status.Running,
      });

      const runningStatusIndicator = findByTestAttr(
        component,
        "running-statusIndicator"
      );
      expect(runningStatusIndicator).toHaveLength(1);
    });

    it("when status is pending, it should render pending status indicator", () => {
      component = setup(FilledStatusIndicator, {
        status: AppConstants.Status.Pending,
      });

      const pendingStatusIndicator = findByTestAttr(
        component,
        "pending-statusIndicator"
      );
      expect(pendingStatusIndicator).toHaveLength(1);
    });

    it("when status is failed, it should render failed status indicator", () => {
      component = setup(FilledStatusIndicator, {
        status: AppConstants.Status.Failed,
      });

      const failedStatusIndicator = findByTestAttr(
        component,
        "failed-statusIndicator"
      );
      expect(failedStatusIndicator).toHaveLength(1);
    });

    it("when status is undefined, it should render undefined status indicator", () => {
      component = setup(FilledStatusIndicator, {
        status: AppConstants.Status.Undefined,
      });

      const undefinedStatusIndicator = findByTestAttr(
        component,
        "undefined-statusIndicator"
      );
      expect(undefinedStatusIndicator).toHaveLength(1);
    });

    it("when status is not passed, it should render empty string", () => {
      component = setup(FilledStatusIndicator, {});

      const mainContainer = findByTestAttr(component, "main-container");
      expect(mainContainer.text()).toBe("");
    });
  });

  describe("StepStatusIndicatorPopUp test", () => {
    it("when status is succeeded, it should render succeeded status indicator", () => {
      component = setup(StepStatusIndicatorPopUp, {
        status: AppConstants.Status.Succeeded,
      });

      const succeededStatusIndicator = findByTestAttr(
        component,
        "succeeded-statusIndicator"
      );
      expect(succeededStatusIndicator).toHaveLength(1);
    });

    it("when status is running, it should render running status indicator", () => {
      component = setup(StepStatusIndicatorPopUp, {
        status: AppConstants.Status.Running,
      });

      const runningStatusIndicator = findByTestAttr(
        component,
        "running-statusIndicator"
      );
      expect(runningStatusIndicator).toHaveLength(1);
    });

    it("when status is pending, it should render pending status indicator", () => {
      component = setup(StepStatusIndicatorPopUp, {
        status: AppConstants.Status.Pending,
      });

      const pendingStatusIndicator = findByTestAttr(
        component,
        "pending-statusIndicator"
      );
      expect(pendingStatusIndicator).toHaveLength(1);
    });

    it("when status is failed, it should render failed status indicator", () => {
      component = setup(StepStatusIndicatorPopUp, {
        status: AppConstants.Status.Failed,
      });

      const failedStatusIndicator = findByTestAttr(
        component,
        "failed-statusIndicator"
      );
      expect(failedStatusIndicator).toHaveLength(1);
    });

    it("when status is not passed, it should render empty string", () => {
      component = setup(StepStatusIndicatorPopUp, {});

      const mainContainer = findByTestAttr(component, "main-container");
      expect(mainContainer.text()).toBe("");
    });
  });

  describe("ClusterStatus test", () => {
    it("when cluster status is drafted, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.Drafted,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Drafted");
      expect(statusText.props().style.color).toBe("sandybrown");
    });

    it("when cluster status is planning, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.Planning,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Planning");
      expect(statusText.props().style.color).toBe("orange");
    });

    it("when cluster status is planned, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.Planned,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Planned");
      expect(statusText.props().style.color).toBe("orange");
    });

    it("when cluster status is applying, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.Applying,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Applying");
      expect(statusText.props().style.color).toBe("orange");
    });

    it("when cluster status is applied, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.Applied,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Active");
      expect(statusText.props().style.color).toBe("green");
    });

    it("when cluster status is destroyed, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.Destroyed,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Destroyed");
      expect(statusText.props().style.color).toBe("red");
    });

    it("when cluster status is imported, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.Imported,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Active");
      expect(statusText.props().style.color).toBe("#22C55E");
    });

    it("when cluster status is PackageInstalling, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.PackageInstalling,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Package Installing");
      expect(statusText.props().style.color).toBe("orange");
    });

    it("when cluster status is PackageInstalled, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.PackageInstalled,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Active");
      expect(statusText.props().style.color).toBe("green");
    });

    it("when cluster status is Failed, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {
        status: AppConstants.ClusterStatus.Failed,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" Failed");
      expect(statusText.props().style.color).toBe("red");
    });

    it("when cluster status is not available, it should render status text with correct text", () => {
      component = setup(ClusterStatus, {});

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe(" ");
      expect(statusText.props().style.color).toBe("");
    });
  });

  describe("LoadbalancerStatusIndicator test", () => {
    it("when loadbalancer status is succeeded, it should render loadbalancer status with correct props", () => {
      component = setup(LoadbalancerStatusIndicator, {
        status: AppConstants.Status.Succeeded,
      });

      const lbStatus = findByTestAttr(component, "lb-status");
      expect(lbStatus.props().style.color).toBe("#5b4");

      const statusText = findByTestAttr(lbStatus, "status-text");
      expect(statusText.text()).toBe("Active");

      const checkCircleIcon = lbStatus.find(CheckCircleIcon);
      expect(checkCircleIcon).toHaveLength(1);
    });

    it("when loadbalancer status is pending, it should render loadbalancer status with correct props", () => {
      component = setup(LoadbalancerStatusIndicator, {
        status: AppConstants.Status.Pending,
      });

      const lbStatus = findByTestAttr(component, "lb-status");
      expect(lbStatus.props().style.color).toBe("orange");

      const statusText = findByTestAttr(lbStatus, "status-text");
      expect(statusText.text()).toBe("In Progress");

      const hourglassEmptyOutlinedIcon = lbStatus.find(
        HourglassEmptyOutlinedIcon
      );
      expect(hourglassEmptyOutlinedIcon).toHaveLength(1);
    });

    it("when loadbalancer status is not passed, it should render loadbalancer status with correct props", () => {
      component = setup(LoadbalancerStatusIndicator, {});

      const lbStatus = findByTestAttr(component, "lb-status");
      expect(lbStatus.props().style.color).toBe(undefined);
    });
  });

  describe("BackupStatusIndicator test", () => {
    it("when backup status is new, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {
        status: AppConstants.BackupStatus.New,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("New");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("blue");
    });

    it("when backup status is Completed, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {
        status: AppConstants.BackupStatus.Completed,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("Completed");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("green");
    });

    it("when backup status is PartiallyDone, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {
        status: AppConstants.BackupStatus.PartiallyDone,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("InProgress");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("orange");
    });

    it("when backup status is InProgress, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {
        status: AppConstants.BackupStatus.InProgress,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("InProgress");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("orange");
    });

    it("when backup status is Failed, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {
        status: AppConstants.BackupStatus.Failed,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("Failed");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("red");
    });

    it("when backup status is FailedValidation, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {
        status: AppConstants.BackupStatus.FailedValidation,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("Failed");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("red");
    });

    it("when backup status is PartiallyFailed, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {
        status: AppConstants.BackupStatus.PartiallyFailed,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("Failed");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("red");
    });

    it("when backup status is Deleting, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {
        status: AppConstants.BackupStatus.Deleting,
      });

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("Deleting");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("sandybrown");
    });

    it("when backup status is not passed, it should render status with correct icon and text", () => {
      component = setup(BackupStatusIndicator, {});

      const statusText = findByTestAttr(component, "status-text");
      expect(statusText.text()).toBe("Pending");

      const statusIcon = findByTestAttr(component, "status-icon");
      expect(statusIcon.props().style.color).toBe("black");
    });
  });

  describe("DeploymentStatusIndicator test", () => {
    it("when deployment status is Unknown, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Unknown,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const hourglassEmptyOutlinedIcon = deploymentStatus.find(
        HourglassEmptyOutlinedIcon
      );
      expect(hourglassEmptyOutlinedIcon).toHaveLength(1);
    });

    it("when deployment status is Deployed, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Deployed,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const checkIcon = deploymentStatus.find(CheckIcon);
      expect(checkIcon).toHaveLength(1);
    });

    it("when deployment status is Superseded, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Superseded,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const checkIcon = deploymentStatus.find(CheckIcon);
      expect(checkIcon).toHaveLength(1);
    });

    it("when deployment status is Uninstalled, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Uninstalled,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const checkIcon = deploymentStatus.find(CheckIcon);
      expect(checkIcon).toHaveLength(1);
    });

    it("when deployment status is Uninstalling, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Uninstalling,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const runningIcon = findByTestAttr(deploymentStatus, "running-icon");
      expect(runningIcon).toHaveLength(1);
    });

    it("when deployment status is Pending_Install, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Pending_Install,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const runningIcon = findByTestAttr(deploymentStatus, "running-icon");
      expect(runningIcon).toHaveLength(1);
    });

    it("when deployment status is Pending_Upgrade, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Pending_Upgrade,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const runningIcon = findByTestAttr(deploymentStatus, "running-icon");
      expect(runningIcon).toHaveLength(1);
    });

    it("when deployment status is Pending_Rollback, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Pending_Rollback,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const runningIcon = findByTestAttr(deploymentStatus, "running-icon");
      expect(runningIcon).toHaveLength(1);
    });

    it("when deployment status is Failed, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, {
        status: AppConstants.DeploymentStatus.Failed,
      });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const clearOutlinedIcon = deploymentStatus.find(ClearOutlinedIcon);
      expect(clearOutlinedIcon).toHaveLength(1);
    });

    it("when deployment status is not among the list, it should render status with correct icon", () => {
      component = setup(DeploymentStatusIndicator, { status: "test" });

      const deploymentStatus = findByTestAttr(component, "deployment-status");

      const hourglassEmptyOutlinedIcon = deploymentStatus.find(
        HourglassEmptyOutlinedIcon
      );
      expect(hourglassEmptyOutlinedIcon).toHaveLength(1);
    });
  });
});
