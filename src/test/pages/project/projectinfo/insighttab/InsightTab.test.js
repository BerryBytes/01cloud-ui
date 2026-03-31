import React from "react";
import { Insights } from "../../../../../pages/project/projectinfo/insighttab/InsightTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr, covertResourceUsage } from "../../../../../helpers/utils";

import TasksProgress from "../../../../../components/progresscard/ProgressCard";

configure({ adapter: new Adapter() });

const setup = () => {
  const testProps = {
    projectDetails: null,
    projectUsedResources: { apps: 1 },
    fetchingUsedResources: false,
    fetchProjectUsedResources: jest.fn(),
    clearFetchingUsedResources: jest.fn(),
  };
  let component = shallow(<Insights {...testProps} t={() => ""}/>);
  return component;
};

describe("InsightTab Component", () => {
  let component;
  beforeEach(() => {
    component = setup();

  })
  it("should render the Overview Container without error", () => {
    component.setProps({
      projectId: 4
    })
    const wrapper = findByTestAttr(component, "insightContainer");
    expect(wrapper.length).toBe(1);
    component.unmount()
  });

  it("should render the APPS container", () => {
    const wrapper = findByTestAttr(component, "appsContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render the MEMORY USAGE container", () => {
    const wrapper = findByTestAttr(component, "memoryContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render the CORE USAGE container", () => {
    const wrapper = findByTestAttr(component, "coreContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render the STORAGE USAGE container", () => {
    const wrapper = findByTestAttr(component, "storageContainer");
    expect(wrapper.length).toBe(1);
  });

  describe("APPS progress card", () => {
    it("should render the APPS ProgressCard", () => {
      const wrapper = findByTestAttr(component, "appsProgressCard");
      expect(wrapper.length).toBe(1);
    });

    let taskProgressProps = { total: 2, used: 1 };
    const task = shallow(<TasksProgress {...taskProgressProps} />);
    it("should show data: 1/2 ", () => {
      const wrapper = findByTestAttr(task, "progressCardValue");
      expect(wrapper.text()).toBe("1 /2 ");
    });
  });

  describe("MEMORY USAGE progress card", () => {
    it("should render the MEMORY USAGE ProgressCard", () => {
      const wrapper = findByTestAttr(component, "memoryProgressCard");
      expect(wrapper.length).toBe(1);
    });

    let taskProgressProps = { total: 1024, used: 512 };
    const task = shallow(<TasksProgress {...taskProgressProps} />);
    it("should show data: 512/1024 ", () => {
      const wrapper = findByTestAttr(task, "progressCardValue");
      expect(wrapper.text()).toBe("512 /1024 ");
    });
  });

  describe("CORE USAGE progress card", () => {
    it("should render the CORE USAGE ProgressCard", () => {
      const wrapper = findByTestAttr(component, "coreProgressCard");
      expect(wrapper.length).toBe(1);
    });

    let taskProgressProps = { total: 1000, used: 400 };
    const task = shallow(<TasksProgress {...taskProgressProps} />);
    it("should show data: 400/1000 ", () => {
      const wrapper = findByTestAttr(task, "progressCardValue");
      expect(wrapper.text()).toBe("400 /1000 ");
    });
  });

  describe("STORAGE USAGE progress card", () => {
    it("should render the STORAGE USAGE ProgressCard", () => {
      const wrapper = findByTestAttr(component, "storageProgressCard");
      expect(wrapper.length).toBe(1);
    });

    let taskProgressProps = { total: 1000, used: 400 };
    const task = shallow(<TasksProgress {...taskProgressProps} />);
    it("should show data: 400/1000 ", () => {
      const wrapper = findByTestAttr(task, "progressCardValue");
      expect(wrapper.text()).toBe("400 /1000 ");
    });
  });

  describe("Data Transfer progress card", () => {
    it("should render the Data Transfer ProgressCard", () => {
      const wrapper = findByTestAttr(component, "dataTransferPogressCard");
      expect(wrapper.length).toBe(1);
    });

    let taskProgressProps = covertResourceUsage(102400, 60);
    const task = shallow(<TasksProgress {...taskProgressProps} />);
    it("should show data: 0.06/100 ", () => {
      const wrapper = findByTestAttr(task, "progressCardValue");
      expect(wrapper.text()).toBe("0.06 /100.00 ");
    });
  });
});
