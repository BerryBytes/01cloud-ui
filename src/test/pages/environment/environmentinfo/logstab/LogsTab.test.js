import React from "react";
import { LogsTab } from "../../../../../pages/environment/environmentinfo/logstab/LogsTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../../helpers/utils";

configure({ adapter: new Adapter() });

const environmentStatus = [
  {
    Log: "test logs",
    PodName: "test",
  },
  {
    Log: "test log message",
    PodName: "test1",
  },
  {
    Log: "",
    PodName: "test2",
  },
]

const environmentPods = [
  {
    Label: "test",
  },
]

const startFetchLogs = {
  message: "test message"
}
const fetchPods = jest.fn()
const fetchEnvLogsStatus = jest.fn()
const fetchEnvLogs = jest.fn()
const clearEnvLogsStatus = jest.fn()

const setUp = (props = {}, state) => {
  let newProps = {
    environmentDetails: {},
    environmentPods,
    environmentStatus,
    startFetchLogs,
    fetchingEnvLogs: false,
    fetchingPods: false,
    match: {
      params: {
        eId: "2763",
      },
    },
    fetchPods,
    fetchEnvLogs,
    clearEnvLogsStatus,
    fetchEnvLogsStatus,
    ...props,
  };
  const component = shallow(
    <LogsTab classes={{}} t={() => ""} {...newProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

describe("Environment LogsTab unit testing", () => {
  let component;
  beforeEach(() => {
    component = setUp();
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "logsTabContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render Logs component", () => {
    const logComponent = findByTestAttr (component, "logs")
    expect(logComponent.length).toBe(1)
  })

  describe('Correct props to Log component', () => {
    let logComponent
    beforeEach(() => {
    logComponent = findByTestAttr (component, "logs")
      
    })

    it("should pass environmentStatus as 'logs' props", () => {
      expect(JSON.stringify(logComponent.props().logs)).toBe(JSON.stringify(environmentStatus))
    })

    it("should pass environmentPods as 'pods' props", () => {
      expect(JSON.stringify(logComponent.props().pods)).toBe(JSON.stringify(environmentPods))
    })

    it("should pass startFetchLogs as 'logsInitiate' props", () => {
      expect(JSON.stringify(logComponent.props().logsInitiate)).toBe(JSON.stringify(startFetchLogs))
    })

    describe("mock fetchLogsData call", () => {
      let logs
      beforeEach(() => {
        logs = findByTestAttr (component, "logs")
        
      })

      it("should call 'fetchPods  if pods option is false or not passed", () => {
        logs.props().fetchLogsData({})
        expect(fetchPods).toHaveBeenCalledTimes(0)
      })

      it("should call 'fetchPods  if pods option is true", () => {
        logs.props().fetchLogsData({
          pods: true
        })
        expect(fetchPods).toHaveBeenCalled()
      })

      it("should call 'fetchEnvLogs  if logs option is false or not passed", () => {
        logs.props().fetchLogsData({})
        expect(fetchEnvLogs).toHaveBeenCalledTimes(0)
      })

      it("should call 'fetchEnvLogs  if logs option is true", () => {
        logs.props().fetchLogsData({
          logs: true
        })
        expect(fetchEnvLogs).toHaveBeenCalled()
      })

      it("should call 'fetchEnvLogsStatus  if status option is false or not passed", () => {
        logs.props().fetchLogsData({})
        expect(fetchEnvLogsStatus).toHaveBeenCalledTimes(0)
      })

      it("should call 'fetchEnvLogsStatus  if status option is true", () => {
        logs.props().fetchLogsData({
          status: true
        })
        expect(fetchEnvLogsStatus).toHaveBeenCalled()
      })
    })
  })
});
