import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import {
  findByTestAttr,
  getDiffBetweenDates,
  getDiffDays,
} from "../../../helpers/utils";
import {
  CICDCard,
  StatusIndicator,
  StepStatusIndicator,
  StepComponent,
} from "../../../components/cicdcard/CicdCard";
import { AppConstants } from "../../../constants/appconstants";

configure({ adapter: new Adapter() });

const handleShowLog = jest.fn();
const handleReRun = jest.fn();
const handleStop = jest.fn();
const fetchWorkflowLogs = jest.fn();

const ci_request = {
  repository_image: { tag: "2625450f286e0d1fae7eaa5eee9b99e118ca5364" },
  git_url: "",
  commit_message: "added new feature",
  author: "James Smith",
  git_branch: "master",
};

const workflow = {
  status: {
    started_at: "2021-05-03T15:00:50Z",
    finished_at: "2021-05-03T15:01:22Z",
    message: "workflow-message",
  },
  object_meta: {
    name: "test",
    creationTimestamp: "2021-05-03T15:00:50Z"
  }
};
const pipeline = {
  creation_time: "2021-05-03T15:00:50Z",
  runner: "test",
  message: "workflow-message",
  completion_time: "2021-05-03T15:01:22Z"
}

const clusterDetails = {
  cluster_version: "1.0",
  region: "asia-east",
};

const setup = (props = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    data: {
      ci_request,
      workflow,
      pipeline
    },
    index: 0,
    source: "1",
    projectRole: { name: "Admin" },
    handleReRun,
    handleStop,
    fetchWorkflowLogs,
  };
  let comp = shallow(<CICDCard {...initialProps} {...props} />);
  return comp;
};

const setupIndicator = (Comp, props) => {
  return shallow(<Comp {...props} />);
};

describe("CicdCard test", () => {
  let component;

  describe("CICDCard test", () => {
    beforeEach(() => {
      component = setup();
    });

    it("should render the main container without error", () => {
      const wrapper = findByTestAttr(component, "main-container");
      expect(wrapper.length).toBe(1);
    });




    it("should show correct author name in the card", () => {
      const wrapper = findByTestAttr(component, "author-name");
      expect(wrapper.text()).toBe("James Smith");
    });

    it("should show correct git branch name in the card", () => {
      const wrapper = findByTestAttr(component, "branch-name");
      expect(wrapper.text()).toBe("master");
    });

    it("should show correct creation date difference in the card", () => {
      const wrapper = findByTestAttr(component, "time-diff");
      expect(wrapper.text()).toBe(getDiffDays("2021-05-03T15:00:50Z", true));
    });

    it("should show correct build running time in the card", () => {
      const wrapper = findByTestAttr(component, "started-time");
      expect(wrapper.text()).toBe(
        getDiffBetweenDates("2021-05-03T15:00:50Z", "2021-05-03T15:01:22Z")
      );
    });

    it("should not render the Re-Run button if build status isn't 'Failed'", () => {
      const reBtn = findByTestAttr(component, "rerun-btn");
      expect(reBtn.length).toBe(0);
    });

    it("shouldn't render the Stop button if build status is not 'running' or 'pending", () => {
      const stopBtn = findByTestAttr(component, "stop-btn");
      expect(stopBtn.length).toBe(0);
    });

    it("should render Re-Run button if status is 'Failed'", () => {
      component = setup({
        data: {
          workflow: {
            status: {
              phase: AppConstants.WorkflowStatus.Failed,
              started_at: "",
            },
            object_meta: {
              creationTimestamp: ""
            }
          },
          ci_request: {},
          pipeline: {
            status: AppConstants.WorkflowStatus.Failed
          }
        },
      });
      const stopBtn = findByTestAttr(component, "rerun-btn");
      expect(stopBtn.length).toBe(1);
    });

    it("on clicking rerun button, handleReRun should be called", () => {
      component = setup({
        data: {
          workflow: {
            status: {
              phase: AppConstants.WorkflowStatus.Failed,
              started_at: "",
            },
            object_meta: {
              creationTimestamp: "",
              name: "test",
            }
          },
          ci_request: {},
          pipeline: {
            status: AppConstants.WorkflowStatus.Failed,
            runner: "test"
          }
        },
      });

      const rerunButton = findByTestAttr(component, "rerun-btn");
      rerunButton.props().onClick();

      expect(handleReRun).toHaveBeenCalledWith("test");
    });

    it("should render the Stop button if build status is 'running' or 'pending", () => {
      component = setup({
        data: {
          workflow: {
            status: {
              phase: AppConstants.WorkflowStatus.Pending,
              started_at: "",
            },
            object_meta: {
              creationTimestamp: "",
            }
          },
          ci_request: {},
          pipeline: {
            status: AppConstants.WorkflowStatus.Pending
          }
        },
      });
      const stopBtn = findByTestAttr(component, "stop-btn");
      expect(stopBtn.length).toBe(1);
    });

    it("on clicking stop button, handleStop should be called", () => {
      component = setup({
        data: {
          workflow: {
            status: {
              phase: AppConstants.WorkflowStatus.Pending,
              started_at: "",
            },
            object_meta: {
              creationTimestamp: "",
              name: "test",
            }
          },
          ci_request: {},
          pipeline: {
            status: AppConstants.WorkflowStatus.Pending,
            runner: "test"
          }
        },
      });
      const stopBtn = findByTestAttr(component, "stop-btn");
      stopBtn.props().onClick();
      expect(handleStop).toHaveBeenCalledWith("test");
    });

    it("should render expand icon without fail", () => {
      const wrapper = findByTestAttr(component, "expand-icon");
      expect(wrapper.length).toBe(0);
    });







    






    describe("when source is 2", () => {
      beforeEach(() => {
        component = setup({
          source: "2",
          data: {
            ci_request,
            workflow,
            type: "test",
            pipeline
          },
          clusterDetails,
        });
      });

      it("it should not render build link", () => {
        const repoTag = findByTestAttr(component, "repo-tag");
        expect(repoTag).toHaveLength(0);
      });



      it("should render cluster version and region", () => {
        const clusterVerion = findByTestAttr(component, "cluster-version");

        expect(clusterVerion.text()).toBe(clusterDetails.cluster_version);

        const clusterRegion = findByTestAttr(component, "cluster-region");

        expect(clusterRegion.text()).toBe(clusterDetails.region);
      });
    });
  });

  describe("StatusIndicator test", () => {
    it("when status is succeeded, it should render succeeded status indicator", () => {
      component = setupIndicator(StatusIndicator, {
        status: { phase: AppConstants.WorkflowStatus.Succeeded },
        pipeline: { status: AppConstants.WorkflowStatus.Succeeded}
      });

      const succeededStatusIndicator = findByTestAttr(
        component,
        "succeeded-statusIndicator"
      );
      expect(succeededStatusIndicator).toHaveLength(1);
    });

    it("when status is running and isStale is true, it should render stale status indicator", () => {
      component = setupIndicator(StatusIndicator, {
        status: { phase: AppConstants.WorkflowStatus.Running },
        pipeline: { status: AppConstants.WorkflowStatus.Running},
        isStale: true,
      });

      const staleStatusIndicator = findByTestAttr(
        component,
        "stale-statusIndicator"
      );
      expect(staleStatusIndicator).toHaveLength(1);
    });

    it("when status is running and isStale is false, it should render running status indicator", () => {
      component = setupIndicator(StatusIndicator, {
        status: { phase: AppConstants.WorkflowStatus.Running },
        pipeline: { status: AppConstants.WorkflowStatus.Running },
        isStale: false,
      });

      const runningStatusIndicator = findByTestAttr(
        component,
        "running-statusIndicator"
      );
      expect(runningStatusIndicator).toHaveLength(1);
    });

    it("when status is pending, it should render pending status indicator", () => {
      component = setupIndicator(StatusIndicator, {
        status: { phase: AppConstants.WorkflowStatus.Pending },
        pipeline: { status: AppConstants.WorkflowStatus.Pending }
      });

      const pendingStatusIndicator = findByTestAttr(
        component,
        "pending-statusIndicator"
      );
      expect(pendingStatusIndicator).toHaveLength(1);
    });

    it("when status is failed, it should render failed status indicator", () => {
      component = setupIndicator(StatusIndicator, {
        status: { phase: AppConstants.WorkflowStatus.Failed },
        pipeline: { status: AppConstants.WorkflowStatus.Failed}
      });

      const failedStatusIndicator = findByTestAttr(
        component,
        "failed-statusIndicator"
      );
      expect(failedStatusIndicator).toHaveLength(1);
    });

    it("when status is error, it should render error status indicator", () => {
      component = setupIndicator(StatusIndicator, {
        status: { phase: AppConstants.WorkflowStatus.Error },
        pipeline: { status: AppConstants.WorkflowStatus.Error }
      });

      const errorStatusIndicator = findByTestAttr(
        component,
        "error-statusIndicator"
      );
      expect(errorStatusIndicator).toHaveLength(1);
    });

    it("when phase status is empty string, it should render no phase status indicator", () => {
      component = setupIndicator(StatusIndicator, {
        status: { phase: "" },
        pipeline: { status: "" },
      });

      const noPhaseStatusIndicator = findByTestAttr(
        component,
        "noPhase-statusIndicator"
      );
      expect(noPhaseStatusIndicator).toHaveLength(1);
    });

    it("when phase status is not passed and status is finished, it should render finished status indicator", () => {
      component = setupIndicator(StatusIndicator, {
        status: { phase: null, finished_at: "2021-05-03T15:01:22Z" },
        pipeline: { status: null, completion_time: "2021-05-03T15:01:22Z" }
      });

      const finishedStatusIndicator = findByTestAttr(
        component,
        "finished-statusIndicator"
      );
      expect(finishedStatusIndicator).toHaveLength(1);
    });

    it("when nothing is passed, it should render default status indicator", () => {
      component = setupIndicator(StatusIndicator, { status: { phase: null }, pipeline: { status: null } });

      const defaultStatusIndicator = findByTestAttr(
        component,
        "default-statusIndicator"
      );
      expect(defaultStatusIndicator).toHaveLength(1);
    });
  });

  describe("StepStatusIndicator test", () => {
    it("when status is succeeded, it should render succeeded status indicator", () => {
      component = setupIndicator(StepStatusIndicator, {
        status: AppConstants.WorkflowStatus.Succeeded,
      });

      const succeededStatusIndicator = findByTestAttr(
        component,
        "succeeded-statusIndicator"
      );
      expect(succeededStatusIndicator).toHaveLength(1);
    });

    it("when status is running, it should render running status indicator", () => {
      component = setupIndicator(StepStatusIndicator, {
        status: AppConstants.WorkflowStatus.Running,
      });

      const runningStatusIndicator = findByTestAttr(
        component,
        "running-statusIndicator"
      );
      expect(runningStatusIndicator).toHaveLength(1);
    });

    it("when status is pending, it should render pending status indicator", () => {
      component = setupIndicator(StepStatusIndicator, {
        status: AppConstants.WorkflowStatus.Pending,
      });

      const pendingStatusIndicator = findByTestAttr(
        component,
        "pending-statusIndicator"
      );
      expect(pendingStatusIndicator).toHaveLength(1);
    });

    it("when status is failed, it should render failed status indicator", () => {
      component = setupIndicator(StepStatusIndicator, {
        status: AppConstants.WorkflowStatus.Failed,
      });

      const failedStatusIndicator = findByTestAttr(
        component,
        "failed-statusIndicator"
      );
      expect(failedStatusIndicator).toHaveLength(1);
    });

    it("when status is error, it should render error status indicator", () => {
      component = setupIndicator(StepStatusIndicator, {
        status: AppConstants.WorkflowStatus.Error,
      });

      const errorStatusIndicator = findByTestAttr(
        component,
        "error-statusIndicator"
      );
      expect(errorStatusIndicator).toHaveLength(1);
    });

    it("when status is not passed, it should render empty string", () => {
      component = setupIndicator(StepStatusIndicator, {});

      const mainContainer = findByTestAttr(component, "main-container");
      expect(mainContainer.text()).toBe("");
    });
  });

  describe("StepComponent test", () => {
    beforeEach(() => {
      component = setupIndicator(StepComponent, { data: { pipeline: {}}});
    });

    it("if log data is not provided and workflow phase status is provided, workflow phase status should be passed to status indicator", () => {
      component = setupIndicator(StepComponent, {
        workflow: { status: { phase: AppConstants.WorkflowStatus.Succeeded } },
        data: { pipeline: { status: AppConstants.WorkflowStatus.Succeeded }}
      });

      const statusIndicator = findByTestAttr(component, "status-indicator");
      expect(statusIndicator.props().children.props.status).toBe(
        AppConstants.WorkflowStatus.Succeeded
      );
    });

    it("if log data is provided and source is 1 but workflow status is pending, current step log data workflow phase status should be passed to status indicator", () => {
      component = setupIndicator(StepComponent, {
        logData: {
          logs: [
            {
              step: 1,
              log: '\n2021-11-30T06:11:26.999825974Z time="2021-11-30T06:11:27.532Z" level=info msg="Checking out revision master"',
            },
          ],
        },
        source: "1",
        logStep: { step: 1 },
        workflow: { status: { phase: AppConstants.WorkflowStatus.Pending } },
        data: { pipeline: { status: AppConstants.WorkflowStatus.Pending }}
      });

      const statusIndicator = findByTestAttr(component, "status-indicator");
      expect(statusIndicator.props().children.props.status).toBe(
        AppConstants.WorkflowStatus.Pending
      );
    });

    it("if log data is provided, source is 1 and workflow status is running and next step log is also provided then, succeeded status should be passed to status indicator", () => {
      component = setupIndicator(StepComponent, {
        logData: {
          logs: [
            {
              step: 1,
              log: '\n2021-11-30T06:11:26.999825974Z time="2021-11-30T06:11:27.532Z" level=info msg="Checking out revision master"',
            },
            {
              step: 2,
              log: '\n2021-11-30T06:11:26.999825974Z time="2021-11-30T06:11:27.532Z" level=info msg="Checking out revision master"',
            },
          ],
        },
        source: "1",
        logStep: { step: 1 },
        workflow: { status: { phase: AppConstants.WorkflowStatus.Running } },
        data: { pipeline: { status: AppConstants.WorkflowStatus.Running }}
      });

      const statusIndicator = findByTestAttr(component, "status-indicator");
      expect(statusIndicator.props().children.props.status).toBe(
        AppConstants.WorkflowStatus.Succeeded
      );
    });

    it("if log data is provided, source is 1 and workflow status is running but next step log is not provided then, status should be passed to status indicator based on isStale prop", () => {
      component = setupIndicator(StepComponent, {
        logData: {
          logs: [
            {
              step: 1,
              log: '\n2021-11-30T06:11:26.999825974Z time="2021-11-30T06:11:27.532Z" level=info msg="Checking out revision master"',
            },
          ],
        },
        source: "1",
        logStep: { step: 1 },
        workflow: { status: { phase: AppConstants.WorkflowStatus.Running } },
        data: { pipeline: { status: AppConstants.WorkflowStatus.Running } },
        isStale: false,
      });

      let statusIndicator = findByTestAttr(component, "status-indicator");
      expect(statusIndicator.props().children.props.status).toBe(
        AppConstants.WorkflowStatus.Running
      );

      component = setupIndicator(StepComponent, {
        logData: {
          logs: [
            {
              step: 1,
              log: '\n2021-11-30T06:11:26.999825974Z time="2021-11-30T06:11:27.532Z" level=info msg="Checking out revision master"',
            },
          ],
        },
        source: "1",
        logStep: { step: 1 },
        workflow: { status: { phase: AppConstants.WorkflowStatus.Running } },
        data: { pipeline: { status: AppConstants.WorkflowStatus.Running } },
        isStale: true,
      });

      statusIndicator = findByTestAttr(component, "status-indicator");
      expect(statusIndicator.props().children.props.status).toBe(
        AppConstants.WorkflowStatus.Failed
      );
    });

    it("if log data is provided and source is 2 and isStale is false, workflow phase status should be passed to status indicator", () => {
      component = setupIndicator(StepComponent, {
        logData: {
          logs: [
            {
              step: 1,
              log: '\n2021-11-30T06:11:26.999825974Z time="2021-11-30T06:11:27.532Z" level=info msg="Checking out revision master"',
            },
          ],
        },
        source: "2",
        isStale: false,
        workflow: { status: { phase: AppConstants.WorkflowStatus.Succeeded } },
        data: { pipeline: { status: AppConstants.WorkflowStatus.Succeeded } }
      });

      const statusIndicator = findByTestAttr(component, "status-indicator");
      expect(statusIndicator.props().children.props.status).toBe(
        AppConstants.WorkflowStatus.Succeeded
      );
    });

    it("if log data is provided and source is 2 and isStale is true, failed status should be passed to status indicator", () => {
      component = setupIndicator(StepComponent, {
        logData: {
          logs: [
            {
              step: 1,
              log: '\n2021-11-30T06:11:26.999825974Z time="2021-11-30T06:11:27.532Z" level=info msg="Checking out revision master"',
            },
          ],
        },
        source: "2",
        isStale: true,
        data: { pipeline : {}}
      });

      const statusIndicator = findByTestAttr(component, "status-indicator");
      expect(statusIndicator.props().children.props.status).toBe(
        AppConstants.WorkflowStatus.Failed
      );
    });

    it("it should render title based on source props", () => {
      let title;
      component = setupIndicator(StepComponent, {
        source: "1",
        logStep: { type: "source_1" },
        data: { pipeline : {}}
      });

      title = findByTestAttr(component, "title");
      expect(title.text()).toBe("source_1");

      component = setupIndicator(StepComponent, {
        source: "2",
        logData: { type: "source_2" },
        data: { pipeline : {}}
      });

      title = findByTestAttr(component, "title");
      expect(title.text()).toBe("source_2");

      component = setupIndicator(StepComponent, {
        data: { type: "test", pipeline : {} },
        source: null
      });

      title = findByTestAttr(component, "title");
      expect(title.text()).toBe("test");
    });

    it("on clicking show log button, handleShowLog should be called", () => {
      component = setupIndicator(StepComponent, {
        logData: {
          logs: [
            {
              step: 1,
              log: '\n2021-11-30T06:11:26.999825974Z time="2021-11-30T06:11:27.532Z" level=info msg="Checking out revision master"',
            },
          ],
        },
        source: "2",
        isStale: false,
        workflow: {
          status: {
            phase: AppConstants.WorkflowStatus.Succeeded,
          },
          object_meta: {
            name: "test",
          }
        },
        handleShowLog,
        logStep: { step: 1 },
        data: { pipeline: { status: AppConstants.WorkflowStatus.Succeeded, runner: "test" }}
      });

      const showLogButton = findByTestAttr(component, "showLog-button");
      showLogButton.props().onClick();
      expect(handleShowLog).toHaveBeenCalledWith("test", false, { step: 1 });
    });
  });
});
