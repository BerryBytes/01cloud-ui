import React from "react";
import { EnvironmentCard } from "../../../components/environmentcard/EnvironmentCard";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr, getDiffDays } from "../../../helpers/utils";
import { CreateApp_TemplateTypes } from '../../../constants/enums';
import { AppConstants } from "../../../constants/appconstants";

configure({ adapter: new Adapter() });

const setup = () => {
	let props = {
    details: {id: 123, version: {name: '1.0.0'}, status: AppConstants.EnvironmentStatus.Running}
  };
	return shallow(<EnvironmentCard t={() => ""} {...props} />);
};

describe("EnvironmentCard", () => {
	let component
  beforeEach(() => {
    component = setup();
  })

	it("should render the main component without any error", () => {
		const wrapper = findByTestAttr(component, "main-component");
		expect(wrapper.length).toBe(1);
  });
  
  it("should render correct environment name", () => {
    component.setProps({details: {id: 21, name: "environment"}})
    const wrapper = findByTestAttr(component, "env-name");
    expect(wrapper.text()).toBe("environment")
  })

  it("should render the environment version", () => {
    component.setProps({ details: { id: 21, version: { name: "1.0.0" } } });
    const wrapper = findByTestAttr(component, "env-version");
    expect(wrapper.text()).toBe(" <DateHandler /><LabelHandler /><LabelHandler />")
  })

  it("should show the environment created information", () => {
    const wrapper = findByTestAttr(component, "created-info");
    expect(wrapper.length).toBe(1);
  })

  it("should show the environment core information", () => {
    const wrapper = findByTestAttr(component, "core-info");
    expect(wrapper.length).toBe(1);
  })

  it("should show the environment RAM information", () => {
    const wrapper = findByTestAttr(component, "ram-info");
    expect(wrapper.length).toBe(1);
  })

  it("should show icon to add addons in environment", () => {
    const wrapper = findByTestAttr(component, "addon-add-icon");
    expect(wrapper.length).toBe(1);
  })

  it("should show all the installed addons icons in environment", () => {
    component.setProps({ details: { id: 21, addons: [{ id: 544 }, { id: 765 }] } });
    const wrapper = findByTestAttr(component, "addon-icon");
    expect(wrapper.length).toBe(2);
  })

  it("should show the last build time of the environment", () => {
    const details = { id: 21, git_branch: "master", git_url: "test.git", last_deployed: "2020-12-31T07:51:15.97563Z", CronJob: [], service_type: CreateApp_TemplateTypes.git, status: AppConstants.EnvironmentStatus.Stopped }
    component.setProps({
		details,
	});
    const wrapper = findByTestAttr(component, "build-time");
    expect(wrapper.text()).toBe(getDiffDays(details.last_deployed, true));
  })

  it("should show the correct git branch for the environment", () => {
    const details = { id: 21, git_branch: "master", git_url: "test.git", last_deployed: "2020-12-31T07:51:15.97563Z", CronJob: [], service_type: CreateApp_TemplateTypes.git, status: AppConstants.EnvironmentStatus.Failed }
    component.setProps({
		details,
	});
    const wrapper = findByTestAttr(component, "branch-info");
    expect(wrapper.text()).toBe("master ");
  })

  it("should show the no. of cron jobs in the environment", () => {
    const details = { id: 21, git_branch: "master", git_url: "test.git", last_deployed: "2020-12-31T07:51:15.97563Z", CronJob: [], service_type: CreateApp_TemplateTypes.git, status: AppConstants.EnvironmentStatus.Pending }
    component.setProps({
		details,
	});
    const wrapper = findByTestAttr(component, "jobs-info");
    expect(wrapper.text()).toBe("0");
  })

  it("should show the Autoscaling information of the environment", () => {
    component.setProps({ details: { id: 21, auto_scaler: {enabled: true}}})
    const wrapper = findByTestAttr(component, "autoscale-info");
    expect(wrapper.length).toBe(1);
  })
});
