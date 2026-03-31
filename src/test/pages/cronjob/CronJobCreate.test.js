import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { CronJobCreate } from "../../../pages/cronjob/CronJobCreate";

configure({ adapter: new Adapter() });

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

const fetchJobDetails = jest.fn();
const getCronImages = jest.fn();
const createSuccessHandler = jest.fn();
const clearCreateCronJob = jest.fn();
const clearCronJobDetails = jest.fn();
const handleBlockingStatus = jest.fn();
const createCronJob = jest.fn();
const updateCronJob = jest.fn();

const setup = props => {
  let initialProps = {
    classes: {},
    environmentDetails: {},
    getCronImages,
    fetchJobDetails,
    createSuccessHandler,
    clearCreateCronJob,
    clearCronJobDetails,
    handleBlockingStatus,
    createCronJob,
    updateCronJob,
    ...props,
  };
  return shallow(<CronJobCreate t={() => ""} {...initialProps} />);
};

describe("CronJobCreate component", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render the main component without fail", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the cron job name input without fail", () => {
    const wrapper = findByTestAttr(component, "job-name-input");
    expect(wrapper.length).toBe(1);
  });

  it("on cron job name input onChange, its value should be updated in component state", () => {
    const jobNameInput = findByTestAttr(component, "job-name-input");

    jobNameInput
      .props()
      .onChange({ target: { name: "job_name", value: "test" } });

    expect(component.state().job_name).toBe("test");

    jobNameInput.props().onChange({ target: { name: "job_name", value: "" } });
    expect(component.state().job_name).toBe("");

    jobNameInput
      .props()
      .onChange({ target: { name: "job_name", value: "ab" } });
    expect(component.state().job_name).toBe("ab");

    jobNameInput
      .props()
      .onChange({ target: { name: "job_name", value: "@abc" } });
    expect(component.state().job_name).toBe("@abc");

    jobNameInput
      .props()
      .onChange({ target: { name: "job_name", value: "a".repeat(101) } });
    expect(component.state().job_name).toBe("a".repeat(101));
  });

  it("should render the cron job image select dropdown without fail", () => {
    const wrapper = findByTestAttr(component, "job-image-select");
    expect(wrapper.length).toBe(1);
  });

  it("on job image select onChange, image state should be updated", () => {
    component.setProps({
      environmentDetails: { application: { name: "dev" } },
      cronImages: [{ image_name: "test", name: "test" }],
    });
    const jobImageSelect = findByTestAttr(component, "job-image-select");

    jobImageSelect
      .props()
      .onChange({ target: { name: "image", value: "test" } });

    expect(component.state().image).toBe("test");
  });

  it("should render the cron selection component without fail", () => {
    const wrapper = findByTestAttr(component, "cron-component");
    expect(wrapper.length).toBe(1);
  });

  it("on cron selection component onError, cronError state should be updated", () => {
    const cronComponent = findByTestAttr(component, "cron-component");

    cronComponent
      .props()
      .onError({ type: "invalid_cron", description: "error" });

    expect(component.state().cronError).toBeTruthy();

    cronComponent.props().onError({ type: "error", description: "error" });

    expect(component.state().cronError).toBeFalsy();
  });

  it("should render the cron expression input field without fail", () => {
    const wrapper = findByTestAttr(component, "cron-input");
    expect(wrapper.length).toBe(1);
  });

  it("on cron input onChange and onBlur, its value should be updated", () => {
    const cronInput = findByTestAttr(component, "cron-input");

    cronInput.props().onChange({ target: { value: "* * * * *" } });

    expect(component.state().cronExpression).toBe("* * * * *");

    cronInput.props().onBlur({ target: { value: "1 * * * *" } });

    expect(component.state().cronExpression).toBe("1 * * * *");
  });

  it("on cron input onChange, if expression is not changed, changed state should be false", () => {
    component = setup({ jobId: 255, cronjobDetails });

    const cronInput = findByTestAttr(component, "cron-input");

    cronInput.props().onChange({ target: { value: "* * * * *" } });

    expect(component.state().changed).toBeFalsy();
  });

  it("on cron input onChange, if expression is changed, changed state should be true", () => {
    component = setup({ jobId: 255, cronjobDetails });

    const cronInput = findByTestAttr(component, "cron-input");

    cronInput.props().onChange({ target: { value: "1 1 * * *" } });

    expect(component.state().changed).toBeTruthy();
  });

  it("should render the cron job editor/terminal without fail", () => {
    const wrapper = findByTestAttr(component, "editor");
    expect(wrapper.length).toBe(1);
  });

  it("on editor field onChange, its value should be updated", () => {
    const editor = findByTestAttr(component, "editor");

    editor.props().onChange("test");

    expect(component.state().command).toBe("test");
    expect(component.state().isJonNameButtonDisabled).toBeFalsy();

    editor.props().onChange("");

    expect(component.state().command).toBe("");
    expect(component.state().isJonNameButtonDisabled).toBeTruthy();
  });

  it("should render the 'Active' switch without fail", () => {
    const wrapper = findByTestAttr(component, "active-switch");
    expect(wrapper.length).toBe(0);
  });





  it("should render the cron job 'Create' button without fail", () => {
    const wrapper = findByTestAttr(component, "create-btn");
    
    expect(wrapper.length).toBe(1);
  });

  it("on create button click, if source is 1 createCronJob should be called", () => {
    const createButton = findByTestAttr(component, "create-btn");

    createButton.props().onClick();

    expect(createCronJob).toHaveBeenCalled();

    component.setState({ image: "Select" });

    createButton.props().onClick();
  });

  it("on create button click, if source is 2 updateCronJob should be called", () => {
    component = setup({ jobId: 255 });
    component.setState({ source: 2 });

    const createButton = findByTestAttr(component, "create-btn");

    createButton.props().onClick();

    expect(updateCronJob).toHaveBeenCalled();
  });

  it("on mount, fetchJobDetails and getCronImages should be called", () => {
    component = setup({ jobId: 1, environmentDetails: { id: 1 } });

    expect(getCronImages).toHaveBeenCalled();
    expect(fetchJobDetails).toHaveBeenCalledWith(1, 1);
  });

  it("on props update, if new cronjob_createdId value is not -1, createSuccessHandler should be called", () => {
    component = setup({ cronjob_createdId: -1 });

    component.setProps({ cronjob_createdId: 1 });

    expect(createSuccessHandler).toHaveBeenCalled();
  });

  it("on props update, if new cron job details is available, component state should be updated", () => {
    component.setProps({ cronjobDetails });

    expect(component.state().job_name).toBe(cronjobDetails.name);
  });

  it("on component unmount, clearCreateCronJob and clearCreateCronJob should be called", () => {
    component.unmount();

    expect(clearCreateCronJob).toHaveBeenCalled();
    expect(clearCronJobDetails).toHaveBeenCalled();
  });





  it("if source is 2 and cronJobDetails not available, fetching-loader should be rendered", () => {
    component.setState({ source: 2 });

    const fetchingLoader = findByTestAttr(component, "fetching-loader");

    expect(fetchingLoader).toHaveLength(1);
  });

  it("if isSavingCronJob is true, saving-loader should be rendered", () => {
    component.setProps({ isSavingCronJob: true });

    const savingLoader = findByTestAttr(component, "saving-loader");

    expect(savingLoader).toHaveLength(1);

    component.setState({ source: 2 });

    expect(savingLoader).toHaveLength(1);
  });
});
