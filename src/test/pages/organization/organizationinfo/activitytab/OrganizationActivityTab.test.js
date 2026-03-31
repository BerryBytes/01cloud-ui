import React from "react";
import { mount } from "enzyme";
import { BrowserRouter as Router } from "react-router-dom";
import { OrganizationActivityTab } from "../../../../../pages/organization/organizationinfo/activitytab/OrganizationActivityTab";
import {
  findByTestAttr,
  getDateInStandardFormat,
} from "../../../../../helpers/utils";
import { MockData } from "../../../../../constants/mockData";
import { act } from "react-dom/test-utils";

const { orgActivities } = MockData;

const fetchOrgActivities = jest.fn();
const clearOrgActivities = jest.fn();

const setup = props => {
  const initialProps = {
    classes: {},
    history: {},
    orgActivities,
    fetchOrgActivities,
    clearOrgActivities,
    ...props,
  };

  return mount(
    <Router>
      <OrganizationActivityTab {...initialProps} />
    </Router>
  );
};

describe("Activity Tab Testing", () => {
  let component;
  beforeEach(() => {
    component = setup();
  });

  it("should render main component without error", () => {
    const activityTab = findByTestAttr(component, "main-component");
    expect(activityTab.length).toBe(1);
  });

  it("on mount, fetchOrgActivities should be called", () => {
    expect(fetchOrgActivities).toHaveBeenCalled();
  });

  it("initially it should not render reset button", () => {
    const resetButton = findByTestAttr(component, "reset-button");
    expect(resetButton).toHaveLength(0);
  });

  it("should render action selector select which can select actions", () => {
    const actionSelector = findByTestAttr(component, "action-selector");
    expect(actionSelector.length).toBeGreaterThanOrEqual(1);
  });

  it('on value change of action selector the action should be changed and value should be "create"', () => {
    let actionSelector = findByTestAttr(component, "action-selector").first();

    act(() => {
      actionSelector.props().onChange({
        target: {
          value: "create",
        },
      });
    });

    component.update();

    actionSelector = findByTestAttr(component, "action-selector").first();
    expect(actionSelector.props().value).toBe("create");
  });

  it("on value change of module selector, the module should be changed", () => {
    let moduleSelector = findByTestAttr(component, "module-selector").first();

    act(() => {
      moduleSelector.props().onChange({
        target: {
          value: "organization",
        },
      });
    });

    component.update();

    moduleSelector = findByTestAttr(component, "module-selector").first();
    expect(moduleSelector.props().value).toBe("organization");
  });

  it("should render toDate text field", () => {
    const toDateField = findByTestAttr(component, "toDate-textField");
    expect(toDateField.length).toBeGreaterThanOrEqual(1);
  });

  it("on value change of toDate the date should be changed and handle date change should be called", () => {
    let toDateField = findByTestAttr(component, "toDate-textField").first();

    act(() => {
      toDateField.props().onChange({
        target: {
          value: "22/04/2022",
          name: "toDate",
        },
      });
    });

    component.update();

    toDateField = findByTestAttr(component, "toDate-textField").first();
    expect(toDateField.props().value).toBe("22/04/2022");
  });

  it("should render from Date text field", () => {
    const fromDateField = findByTestAttr(component, "fromDate-textField");
    expect(fromDateField.length).toBeGreaterThanOrEqual(1);
  });

  it("on value change of fromDate the date should be changed and handle data change should be called", () => {
    let fromDateField = findByTestAttr(component, "fromDate-textField").first();

    act(() => {
      fromDateField.props().onChange({
        target: {
          value: "22/04/2022",
          name: "fromDate",
        },
      });
    });

    component.update();

    fromDateField = findByTestAttr(component, "fromDate-textField").first();
    expect(fromDateField.props().value).toBe("22/04/2022");
  });

  it("if from date is greater than to date, error should be rendered", () => {
    let toDateField = findByTestAttr(component, "toDate-textField").first();
    let fromDateField = findByTestAttr(component, "fromDate-textField").first();

    act(() => {
      fromDateField.props().onChange({
        target: {
          value: "24/04/2022",
          name: "fromDate",
        },
      });
      toDateField.props().onChange({
        target: {
          value: "22/04/2022",
          name: "toDate",
        },
      });
    });

    component.update();

    toDateField = findByTestAttr(component, "toDate-textField").first();
    expect(toDateField.props().error).toBeTruthy();

    fromDateField = findByTestAttr(component, "fromDate-textField").first();
    expect(fromDateField.props().error).toBeTruthy();
  });

  it("on clicking reset button, all filter fields' value should be reset", () => {
    let actionSelector = findByTestAttr(component, "action-selector").first();
    let moduleSelector = findByTestAttr(component, "module-selector").first();
    let fromDateField = findByTestAttr(component, "fromDate-textField").first();
    let toDateField = findByTestAttr(component, "toDate-textField").first();

    act(() => {
      actionSelector.props().onChange({
        target: {
          value: "create",
        },
      });

      moduleSelector.props().onChange({
        target: {
          value: "organization",
        },
      });

      fromDateField.props().onChange({
        target: {
          value: "22/04/2022",
          name: "fromDate",
        },
      });

      toDateField.props().onChange({
        target: {
          value: "22/04/2022",
          name: "toDate",
        },
      });
    });

    component.update();

    const resetButton = findByTestAttr(component, "reset-button").first();
    resetButton.props().onClick();

    component.update();

    actionSelector = findByTestAttr(component, "action-selector").first();
    expect(actionSelector.props().value).toBe("all");

    moduleSelector = findByTestAttr(component, "module-selector").first();
    expect(moduleSelector.props().value).toBe("all");

    fromDateField = findByTestAttr(component, "fromDate-textField").first();
    expect(fromDateField.props().value).toBe("");

    toDateField = findByTestAttr(component, "toDate-textField").first();
    expect(toDateField.props().value).toBe("");
  });

  it("if org activities is empty, no activity message should be rendered", () => {
    component = setup({ orgActivities: [] });

    const noOrgActivities = findByTestAttr(component, "noOrgActivities");
    expect(noOrgActivities.length).toBeGreaterThanOrEqual(1);
  });

  describe("with some org activities", () => {
    beforeEach(() => {
      component = setup({ orgActivities });
    });

    it("should render inifinte scroll component", () => {
      const wrapper = findByTestAttr(component, "infiniteScroll-component");
      expect(wrapper.length).toBe(1);
    });

    it("on inifinte scroll component next function call, fetchOrgActivities should be called", () => {
      const infiniteScrollComp = findByTestAttr(
        component,
        "infiniteScroll-component"
      );
      infiniteScrollComp.props().next();
      expect(fetchOrgActivities).toHaveBeenCalled();
    });

    it("should pass correct props to InfiniteScroll", () => {
      const infiniteScroll = findByTestAttr(
        component,
        "infiniteScroll-component"
      );
      expect(infiniteScroll.props().dataLength).toBe(orgActivities.length);
    });

    it("should not render no org Activities component", () => {
      const noOrgActivities = findByTestAttr(component, "noOrgActivities");
      expect(noOrgActivities.length).toBe(0);
    });

    it("if org activitites is empty, no project Activities component should be rendered", () => {
      component = setup({ orgActivities: [] });

      const noOrgActivities = findByTestAttr(component, "noOrgActivities");
      expect(noOrgActivities.length).toBeGreaterThanOrEqual(1);
    });

    it("should render card data component", () => {
      const orgActivityCards = findByTestAttr(component, "card-data");
      expect(orgActivityCards.length).toBeGreaterThanOrEqual(
        orgActivities.length
      );
    });

    it("should render date component with value", () => {
      const orgActivityDate = findByTestAttr(component, "date-component").at(0);
      expect(orgActivityDate.text()).toBe(
        getDateInStandardFormat(orgActivities[0].createdat) + " UTC"
      );
    });

    it("should render user component with value", () => {
      const orgActivityUsername = findByTestAttr(component, "username").at(0);
      expect(orgActivityUsername.text()).toBe(
        orgActivities[0].user.first_name + " " + orgActivities[0].user.last_name
      );
    });

    it("should render message component with value", () => {
      const orgActivityMessage = findByTestAttr(component, "message").at(0);
      expect(orgActivityMessage.text()).toBe(
        "Opened cluster cluster01 export script "
      );
    });
  });

  describe("when fetchingOrgActivities props is true", () => {
    beforeEach(() => {
      component = setup({ fetchingOrgActivities: true });
    });

    it("should render activity loader", () => {
      const activityLoader = findByTestAttr(component, "activity-loader");

      expect(activityLoader.length).toBeGreaterThanOrEqual(1);
    });

    it("should render activity skeleton", () => {
      const activitySkeleton = findByTestAttr(component, "skeleton");

      expect(activitySkeleton.length).toBeGreaterThanOrEqual(12);
    });
  });

  it("on umount, clearOrgActivities should be called", () => {
    component.unmount();

    expect(clearOrgActivities).toHaveBeenCalled();
  });
});
