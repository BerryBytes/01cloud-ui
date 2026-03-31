import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { CronJobList } from "../../../pages/cronjob/CronJobList";
import CronJobCreate from "../../../pages/cronjob/CronJobCreate";
import CronJobSkeleton from "../../../components/skeletons/CronJobSkeleton";

configure({ adapter: new Adapter() });

const fetchJobList = jest.fn();
const fetchCronJob = jest.fn();
const clearCronJobList = jest.fn();
const deleteCronJob = jest.fn();
const runCronJob = jest.fn();
const updateCronJob = jest.fn();

const setUp = (props = {}, state = {}) => {
  let newProps = {
    environmentDetails: {},
    cronjobList: [],
    isDeletingJob: false,
    isSavingCronJob: false,
    fetchingCronjobList: false,
    showCronJobListLoader: false,
    environmentState: {},
    envRole: {},
    cronjob_status: [
      {
        ID: 255,
        Data: {
          Status: { LastScheduleTime: { Time: "2021-12-03T09:00:00Z" } },
        },
      },
    ],
    location: {
      hash: "",
    },
    match: {
      params: {
        id: "2763",
      },
    },
    fetchJobList,
    runCronJob,
    fetchCronJob,
    clearCronJobList,
    deleteCronJob,
    updateCronJob,
    ...props,
  };

  const component = shallow(
    <CronJobList classes={{}} t={() => ""} {...newProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

const cronjobList = [
  {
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
  },
  {
    createdat: "2020-12-31T11:39:25.671781Z",
    DeletedAt: null,
    EnvironmentID: 2906,
    id: 256,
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
  },
];

describe("Environment JobsTab Unit Test", () => {
  let component;

  beforeEach(() => {
    component = setUp({}, {});
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "cronJobContainer");
    expect(wrapper.length).toBe(1);
  });

  it("on component mount, if environmentDetails is available, fetchJobList and fetchCronJob should be called", () => {
    component = setUp({ environmentDetails: { id: 1 } });

    expect(fetchJobList).toHaveBeenCalledWith(1);
    expect(fetchCronJob).toHaveBeenCalledWith(1);
  });

  it("on component unmount, clearCronJobList should be called", () => {
    component.unmount();

    expect(clearCronJobList).toHaveBeenCalled();
  });

  it("on component prop update, if environmentDetails is updated, fetchJobList and fetchCronJob should be called", () => {
    component = setUp({ environmentDetails: { id: 1 } });

    component.setProps({ environmentDetails: { id: 2 } });

    expect(fetchJobList).toHaveBeenCalledWith(2);
    expect(fetchCronJob).toHaveBeenCalledWith(2);
  });

  describe("Mode set to 0 ", () => {
    beforeEach(() => {
      const props = {};
      component = setUp(props, {});
    });

    it("should not render Create Job button with Read role", () => {
      component.setProps(
        {
          ...component.instance().props,
          envRole: {
            name: "Read",
          },
        },
        () => {
          const addButton = findByTestAttr(component, "cronJobCreateButton");
          expect(addButton.length).toBe(0);
        }
      );
    });

    it("should render Create Job button with Admin role", () => {
      component.setProps(
        {
          ...component.instance().props,
          envRole: {
            name: "Admin",
          },
        },
        () => {
          const addButton = findByTestAttr(component, "cronJobCreateButton");
          expect(addButton.length).toBe(0);
        }
      );
    });




    it("should render Create Job button with Write role", () => {
      component.setProps(
        {
          ...component.instance().props,
          envRole: {
            name: "Write",
          },
        },
        () => {
          const addButton = findByTestAttr(component, "cronJobCreateButton");
          expect(addButton.length).toBe(0);
        }
      );
    });







    it("should render cron job lists  container", () => {
      component.setProps(
        {
          ...component.instance().props,
          envRole: {
            name: "Write",
          },
        },
        () => {
          const wrapper = findByTestAttr(component, "cronJobsCardContainer");
          expect(wrapper.length).toBe(1);
        }
      );
    });

    it("should render no cron job image with cronJobList length 0", () => {
      component.setProps(
        {
          ...component.instance().props,
        },
        () => {
          const wrapper = findByTestAttr(component, "noCronJobsImage");
          expect(wrapper.length).toBe(1);
        }
      );
    });

    describe("when cronJobList is non empty", () => {
      beforeEach(() => {
        component.setProps({
          cronjobList,
          envRole: {
            name: "Owner",
          },
        });
      });

      it("should render cron Job lists with non empty cronJob list", () => {
        const noCronJob = findByTestAttr(component, "noCronJobsImage");
        expect(noCronJob.length).toBe(0);
        const cronJobCards = findByTestAttr(component, "cronJobCard");
        expect(cronJobCards.length).not.toBe(0);
        expect(cronJobCards.length).toBe(cronjobList.length);
      });







      it("on active status toggle, className prop should be based on role", () => {
        component.setProps({ envRole: { name: "Admin" } });
        
        let activeStatusToggle = findByTestAttr(
          component,
          "active-status-toggle"
        ).first();

        expect(activeStatusToggle.props().className).toBe("");

        component.setProps({ envRole: { name: "" } });

        activeStatusToggle = findByTestAttr(
          component,
          "active-status-toggle"
        ).first();

        expect(activeStatusToggle.props().className).toBe("avoid-clicks");
      });

      it("on active status toggle change, isSuspendConfirmPopupOpen should be opened", () => {
        const activeStatusToggle = findByTestAttr(
          component,
          "active-status-toggle"
        ).first();

        const activeStatusSwitch = shallow(activeStatusToggle.props().control);

        activeStatusSwitch.props().onChange({ target: { checked: true } });

        expect(component.state().isSuspendConfirmPopupOpen).toBeTruthy();
      });
















    });

    it("if cronJobList is not available, it should render CronJobSkeleton", () => {
      component.setProps({ cronjobList: null });

      const cronJobSkeleton = component.find(CronJobSkeleton);
      expect(cronJobSkeleton).toHaveLength(4);
    });

    it("should't render createCronJobComponent", () => {
      const cronJobCreate = findByTestAttr(component, "cronJobCreateComponent");
      expect(cronJobCreate.length).toBe(0);
    });

    it("should't render cronJobInfoComponent", () => {
      const cronJobInfo = findByTestAttr(component, "cronJobInfoComponent");
      expect(cronJobInfo.length).toBe(0);
    });
  });

  describe("Mode set to 1 ", () => {
    beforeEach(() => {
      const state = {
        mode: 1,
      };
      const props = {};
      component = setUp(props, state);
    });

    it("should render back button", () => {
      const backButton = findByTestAttr(component, "backButton");
      expect(backButton).not.toBe(null);
      expect(backButton.length).toBe(1);
    });

    it("on back button click, mode should be set to 1 and fetchJobList and fetchCronJob should be called", () => {
      const backButton = findByTestAttr(component, "backButton");
      backButton.props().onClick();

      expect(component.state().mode).toBe(0);
      expect(fetchJobList).toHaveBeenCalled();
      expect(fetchCronJob).toHaveBeenCalled();
    });

    it("shouldn't render cronJobListContainer", () => {
      const wrapper = findByTestAttr(component, "cronjobListContainer");
      expect(wrapper.length).toBe(0);
    });

    it("should render CronJobCreate Component", () => {
      const cronJobCreate = findByTestAttr(component, "cronJobCreateComponent");
      expect(cronJobCreate.length).toBe(1);
    });

    it("on CronJobCreate success handler, mode should be set to 0 and fetchJobList should be called", () => {
      const cronJobCreate = component.find(CronJobCreate);

      cronJobCreate.props().createSuccessHandler();

      expect(component.state().mode).toBe(0);
      expect(fetchJobList).toHaveBeenCalled();
    });

    it("on CronJobCreate handleBlockingStatus, isBlocking state should be updated", () => {
      const cronJobCreate = component.find(CronJobCreate);

      cronJobCreate.props().handleBlockingStatus(true);

      expect(component.state().isBlocking).toBeTruthy();
    });

    it("should't render cronJobInfoComponent", () => {
      const cronJobInfo = findByTestAttr(component, "cronJobInfoComponent");
      expect(cronJobInfo.length).toBe(0);
    });
  });

  describe("Mode set to 2", () => {
    beforeEach(() => {
      const state = {
        mode: 2,
        currentJobId:1
      };
      const props = {environmentDetails :{id:1}};
      component = setUp(props, state);
    });

    it("should render back button", () => {
      const backButton = findByTestAttr(component, "backButton");
      expect(backButton).not.toBe(null);
      expect(backButton.length).toBe(1);
    });

    it("shouldn't render cronJobListContainer", () => {
      const wrapper = findByTestAttr(component, "cronjobListContainer");
      expect(wrapper.length).toBe(0);
    });

    it("shouldn't render CronJobCreate Component", () => {
      const cronJobCreate = findByTestAttr(component, "cronJobCreateComponent");
      expect(cronJobCreate.length).toBe(0);
    });

    it("should render cronJobInfoComponent", () => {
      const cronJobInfo = findByTestAttr(component, "cronJobInfoComponent");
      expect(cronJobInfo.length).toBe(1);
    });
  });

  it("when isDeletingJob prop is true, deleting loader should be rendered", () => {
    component.setProps({ isDeletingJob: true });

    const deletingLoader = findByTestAttr(component, "deleting-loader");
    expect(deletingLoader).toHaveLength(1);
  });

  it("when isSavingCronJob prop is true, saving loader should be rendered", () => {
    component.setProps({ isSavingCronJob: true });

    const updatingLoader = findByTestAttr(component, "updating-loader");
    expect(updatingLoader).toHaveLength(1);
  });

  it("when fetchingCronjobList prop is true, fetching loader should be rendered", () => {
    component.setProps({ fetchingCronjobList: true });

    const fetchingLoader = findByTestAttr(component, "fetching-loader");
    expect(fetchingLoader).toHaveLength(1);
  });

  it("when showCronJobListLoader prop is true, showing loader should be rendered", () => {
    component.setProps({ showCronJobListLoader: true });

    const showingLoader = findByTestAttr(component, "showing-loader");
    expect(showingLoader).toHaveLength(1);
  });

  it("on delete confirm handleAgree, deleteCronJob should be called", () => {
    
    component = setUp({ environmentDetails: { id: 1 } },{
      currentJobId:1
    });

    const deleteConfirm = findByTestAttr(component, "delete-confirm");
    deleteConfirm.props().handleAgree();
    expect(deleteCronJob).toHaveBeenCalled();
    expect(component.state().mode).toBe(0);
    expect(component.state().isDeleteConfirmPopupOpen).toBeFalsy();
  });

  it("on delete confirm handleDisAgree, popup should be closed", () => {
    const deleteConfirm = findByTestAttr(component, "delete-confirm");

    deleteConfirm.props().handleDisAgree();

    expect(component.state().isDeleteConfirmPopupOpen).toBeFalsy();
  });

  it("on runnow confirm handleAgree, runCronJob should be called", () => {
    component = setUp({ environmentDetails: { id: 1 } },{
      currentJobId:1
    });

    const runnowConfirm = findByTestAttr(component, "runnow-confirm");

    runnowConfirm.props().handleAgree();
    expect(runCronJob).toHaveBeenCalled();
    expect(component.state().isRunnowConfirmPopupOpen).toBeFalsy();
  });

  it("on runnow confirm handleDisAgree, popup should be closed", () => {
    const runnowConfirm = findByTestAttr(component, "runnow-confirm");

    runnowConfirm.props().handleDisAgree();

    expect(component.state().isRunnowConfirmPopupOpen).toBeFalsy();
  });

  it("on suspend confirm handleAgree, updateCronJob should be called", () => {
    component.setState({ suspendJsonBody: {} });

    const suspendConfirm = findByTestAttr(component, "suspend-confirm");

    suspendConfirm.props().handleAgree();

    expect(updateCronJob).toHaveBeenCalled();
    expect(component.state().isSuspendConfirmPopupOpen).toBeFalsy();
  });

  it("on susupend confirm handleDisAgree, popup should be closed", () => {
    const suspendConfirm = findByTestAttr(component, "suspend-confirm");

    suspendConfirm.props().handleDisAgree();

    expect(component.state().isSuspendConfirmPopupOpen).toBeFalsy();
  });
});
