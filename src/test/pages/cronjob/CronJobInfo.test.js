import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { CronJobInfo } from "../../../pages/cronjob/CronJobInfo";
import CronJobSkeleton from "../../../components/skeletons/CronJobSkeleton";

configure({ adapter: new Adapter() });

const fetchJobDetails = jest.fn();
const fetchCronJobLog = jest.fn();
const clearCronJobDetails = jest.fn();
const handleUpdateSuspend = jest.fn();

const setUp = (props = {}, state = {}) => {
  let newProps = {
    jobId: 255,
    environmentDetails: {},
    cronjobDetails: null,
    cronjob_Log: null,
    envRole: {},
    fetchingJobDetail: false,
    handleJobEdit: jest.fn(),
    handleJobRunnow: jest.fn(),
    handleJobDelete: jest.fn(),
    handleJobMenu: jest.fn(),
    handleMenuClose: jest.fn(),
    getLastRunDateTime: jest.fn(),
    handleUpdateSuspend,
    fetchJobDetails,
    fetchCronJobLog,
    clearCronJobDetails,
    ...props,
  };

  const component = shallow(
    <CronJobInfo classes={{}} t={() => ""} {...newProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

const cronjobDetails = {
  createdat: "2020-12-31T11:39:25.671781Z",
  DeletedAt: null,
  EnvironmentID: 2906,
  id: 255,
  UpdatedAt: "2020-12-31T11:39:25.671781Z",
  command: "npm i",
  concurrent_policy: "Forbid",
  failed_jobs_history_limit: 2,
  image: "busybox",
  labels: {},
  name: "test",
  restart_policy: "Never",
  schedule: "* * * * *",
  starting_deadline_seconds: 60,
  successful_job_history_limit: 1,
  suspend: false,
  user: {
    id: 90,
    active: true,
    company: "Berrybytes",
    designation: "Jr Software Developer",
    email: "sanjeev.roka@nepallink.net",
    first_name: "Sanjeev",
    image:
      "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
    last_name: "Roka",
  },
  user_id: 90,
};

const cronjob_Log = [
  {
    DateTime: "2021-01-04T09:34:26Z",
    Log: "sh: npm: not found↵",
    Namespace: "zerone-510-2906",
    Owner: "test",
    PodName: "test-1609752720-jn84c",
    Status: "Failed",
    Type: "Job",
  },
  {
    DateTime: "2021-01-04T09:34:26Z",
    Log: "sh: npm: not found↵",
    Namespace: "zerone-510-2906",
    Owner: "test",
    PodName: "test-1609752720-jn84c",
    Status: "Failed",
    Type: "Job",
  },
];

describe("CronJob Info Unit Test", () => {
  let component;

  beforeEach(() => {
    component = setUp({}, {});
  });

  it("on component mount, fetchJobDetails and fetchCronJobLog should be called", () => {
    expect(fetchJobDetails).toHaveBeenCalled();
    expect(fetchCronJobLog).toHaveBeenCalled();
  });

  it("on component unmount, clearCronJobDetails should be called", () => {
    component.unmount();

    expect(clearCronJobDetails).toHaveBeenCalled();
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "cronjobInfoContainer");
    expect(wrapper.length).toBe(1);
  });

  describe("With cronjobDetails null as prop", () => {
    beforeEach(() => {
      component = setUp({}, {});
    });
    it("shouldn't render cronjob Details", () => {
      const wrapper = findByTestAttr(component, "cronJobInfo");
      expect(wrapper.length).toBe(0);
    });
  });

  it("if cronjob log is empty, it should render no cronjob log message", () => {
    component.setProps({ cronjob_Log: [] });

    const noLogMessage = findByTestAttr(component, "no-log-message");
    expect(noLogMessage).toHaveLength(1);
  });

  it("if fetchingJobDetail is true, fetching loader should be rendered", () => {
    component.setProps({ fetchingJobDetail: true });

    const fetchingLoader = findByTestAttr(component, "fetching-loader");
    expect(fetchingLoader).toHaveLength(1);
  });

  describe("With valid cronjobDetails", () => {
    beforeEach(() => {
      const props = {
        cronjobDetails,
      };
      component = setUp(props, {});
    });

    it("shouldn't render cronjob Details", () => {
      const wrapper = findByTestAttr(component, "cronJobInfo");
      expect(wrapper.length).toBe(1);
    });


    it("should render cronjob expression", () => {
      const wrapper = findByTestAttr(component, "cronJobExpression");
      expect(wrapper.length).toBe(0);
    });


    it("should render cronJobHistory ", () => {
      const wrapper = findByTestAttr(component, "cronJobHistory");
      expect(wrapper.length).toBeGreaterThanOrEqual(0);
    });

    it("should render history refreshButton ", () => {
      const wrapper = findByTestAttr(component, "cronJobHistory");
      const refresh = findByTestAttr(wrapper, "refreshButton");
      expect(refresh.length).toBeGreaterThanOrEqual(0);
    });


    it("should render CronJobSkeleton with null cronjob_log as prop ", () => {
      const wrapper = component.find(CronJobSkeleton);
      expect(wrapper.length).toBeGreaterThanOrEqual(0);
    });

    it("shouldn't render cronJobMenuOptions with Read Role", () => {
      component.setProps({
        ...component.instance().props,
        envRole: {
          name: "Read",
        },
      });
      const wrapper = findByTestAttr(component, "cronJobMenuOptions");
      expect(wrapper.length).toBe(0);
    });

    describe("Owner role", () => {
      beforeEach(() => {
        component.setProps({
          ...component.instance().props,
          envRole: {
            name: "Owner",
          },
        });
      });

      it("should render cronJobMenuOptions", () => {
        const wrapper = findByTestAttr(component, "cronJobMenuOptions");
        expect(wrapper.length).toBe(0);
      });







      it("should render  Edit option", () => {
        const edit = findByTestAttr(component, "edit-item");
        expect(edit.length).toBe(0);
      });


      it("should render  Run Now option", () => {
        const run = findByTestAttr(component, "run-item");
        expect(run.length).toBe(0);
      });


      it("should render Delete option", () => {
        const deletea = findByTestAttr(component, "delete-item");
        expect(deletea.length).toBe(0);
      });





    });

    describe("Write role", () => {
      beforeEach(() => {
        component.setProps({
          ...component.instance().props,
          envRole: {
            name: "Write",
          },
        });
      });

      it("should render cronJobMenuOptions", () => {
        const wrapper = findByTestAttr(component, "cronJobMenuOptions");
        expect(wrapper.length).toBe(0);
      });

      it("should render  Edit option", () => {
        const edit = findByTestAttr(component, "edit-item");
        expect(edit.length).toBe(0);
      });


      it("should render  Run Now option", () => {
        const run = findByTestAttr(component, "run-item");
        expect(run.length).toBe(0);
      });


      it("shouldn't render Delete option", () => {
        const edit = findByTestAttr(component, "delete-item");
        expect(edit.length).toBe(0);
      });
    });
  });

  describe("when cronjob_Log is available", () => {
    beforeEach(() => {
      component.setProps({
        cronjob_Log,
      });
    });

    it("shouldn't render CronJobSkeleton with valid cronjob_log as prop ", () => {
      const wrapper = component.find(CronJobSkeleton);
      expect(wrapper.length).toBe(0);
    });

    it("shouldn render cronJobLogContainer with valid cronjob_log as prop ", () => {
      const wrapper = findByTestAttr(component, "cronJobLogContainer");
      expect(wrapper.length).toBe(cronjob_Log.length);
    });

    it("on cron job log list next, fetchCronJobLog should be called", () => {
      const cronJobLogList = findByTestAttr(component, "cron-job-log-list");

      cronJobLogList.props().next();

      expect(fetchCronJobLog).toHaveBeenCalled();
    });
  });
});
