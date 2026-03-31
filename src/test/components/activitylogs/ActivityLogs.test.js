import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { TableRow } from "@material-ui/core";
import { findByTestAttr, getDiffDays } from "../../../helpers/utils";
import { ActivityLogs, LogRow } from "../../../components/activitylogs/ActivityLogs";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(
    <ActivityLogs {...initialProps} t={() => ""} {...props} />
  );
  return comp;
};

const setupMount = (props) => {
  const initialProps = {
    classes: {},
    ...props
  }
  return mount(<ActivityLogs {...initialProps} t={() => ""} />);
}

describe("Activity Logs Component", () => {
  let component = setup();

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the table container without fail", () => {
    const wrapper = findByTestAttr(component, "table-container");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the log rows if no data is available", () => {
    component.setProps({ realTimeActivityLogs: [], activityLogs: [] });
    const wrapper = findByTestAttr(component, "log-row");
    expect(wrapper.length).toBe(0);
  });

  it("should render correct number of log rows for real-time activity logs", () => {
    component = setupMount({
      realTimeActivityLogs: [
        { message: "created" },
        { message: "container created" },
      ],
      activityLogs: []
    });
    const wrapper = findByTestAttr(component, "log-row");
    expect(wrapper.length).toBe(2);
  });

  it("should render correct number of log rows for previous activity logs", () => {
    component = setupMount({
      activityLogs: [
        { message: "created" },
        { message: "container created" },
        { message: "environment started" },
      ],
      realTimeActivityLogs: [],
    });
    const wrapper = findByTestAttr(component, "log-row");
    expect(wrapper.length).toBe(3);
  });

  describe("LogRow", () => {
    let logrowProps = {
      log: {
        CreationTimestamp: { Time: "2021-04-26T10:44:34.893602Z" },
        Type: "Normal",
        Reason: "SuccessfulCreate",
        InvolvedObject: { Name: "zerone-metadata-3534-python-59bf46ff67" },
        Message: "Environment Created",
      },
    };
    let logRowComp
    beforeEach(() => {
      logRowComp = shallow(<LogRow {...logrowProps} />);
    })

    it("should pass correct class to TableRow for type Normal", () => {
      const wrapper = logRowComp.find(TableRow)
      expect(wrapper.props().className).toBe("normal-log");
    });

    it("should pass correct class to TableRow for type Warning", () => {
      logRowComp.setProps({
        ...logrowProps,
        log: {
          ...logrowProps.log,
          Type: "Warning"
        }
      })
      const wrapper = logRowComp.find(TableRow)
      expect(wrapper.props().className).toBe("warning-log");
    });

    it("should pass correct class to TableRow for type Error", () => {
      logRowComp.setProps({
        ...logrowProps,
        log: {
          ...logrowProps.log,
          Type: "Error"
        }
      })
      const wrapper = logRowComp.find(TableRow)
      expect(wrapper.props().className).toBe("error-log");
    });

    it("should show correct timestamp", () => {
      const wrapper = findByTestAttr(logRowComp, "time-stamp");
      expect(wrapper.text()).toBe(
        getDiffDays(logrowProps.log.CreationTimestamp.Time)
      );
    });

    it("should show correct log type", () => {
      const wrapper = findByTestAttr(logRowComp, "log-type");
      expect(wrapper.text()).toBe(logrowProps.log.Type);
    });


    it("should show correct log message", () => {
      const wrapper = findByTestAttr(logRowComp, "log-message");
      expect(wrapper.text()).toBe(logrowProps.log.Message);
    });
  });
});
