import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr, getDiffDays } from "../../../helpers/utils";
import RecipeReviewCard, { InitContainerCard } from "../../../pages/initcontainer/InitContainerList";
import Collapse from "@material-ui/core/Collapse";

configure({ adapter: new Adapter() });

const editAction = jest.fn();
const deleteAction = jest.fn();
const restoreAction = jest.fn();

const setup = (props = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    initContainers: [{ id: 0 }, { id: 1 }],
    editAction,
    deleteAction,
    restoreAction,
  };
  let comp = shallow(<RecipeReviewCard {...initialProps} {...props} />);
  return comp;
};

const setup2 = (props = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    initContainer: {},
    editAction,
    deleteAction,
    restoreAction,
    source: 2,
    envRole: { name: "Admin" },
  };
  let comp = shallow(<InitContainerCard {...initialProps} {...props} />);
  return comp;
};

describe("InitContainerList component", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the 'Add Startup Job' button if not authorized", () => {
    component = setup({ envRole: { name: "Read" } });
    const wrapper = findByTestAttr(component, "add-job-btn");
    expect(wrapper.length).toBe(0);
  });

  it("should render the 'Add Startup Job' button if authorized", () => {
    component = setup({ envRole: { name: "Admin" } });
    const wrapper = findByTestAttr(component, "add-job-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the container cards if no initContainers", () => {
    component = setup({ initContainers: null });
    const wrapper = findByTestAttr(component, "cont-card");
    expect(wrapper.length).toBe(0);
  });

  it("should render correct number of container cards if available", () => {
    const wrapper = findByTestAttr(component, "cont-card");
    expect(wrapper.length).toBe(2);
  });

  it("on container card's delete action, deleteAction should be called", () => {
    const containerCard = findByTestAttr(component, "cont-card").first();
    containerCard.props().deleteAction(0);

    expect(deleteAction).toHaveBeenCalledWith(0);
  });

  it("on container card's edit action, editAction should be called", () => {
    const containerCard = findByTestAttr(component, "cont-card").first();
    containerCard.props().editAction(0);

    expect(editAction).toHaveBeenCalledWith(0);
  });

  it("on container card's restore action, restoreAction should be called", () => {
    const containerCard = findByTestAttr(component, "cont-card").first();
    containerCard.props().restoreAction(0);

    expect(restoreAction).toHaveBeenCalledWith(0);
  });

  it("should render no-containers infographics image if initContainers list is empty", () => {
    component = setup({ initContainers: [], source: 2 });
    const wrapper = findByTestAttr(component, "info-image");
    expect(wrapper.length).toBe(1);
  });

  describe("InitContainerCard component", () => {
    beforeEach(() => {
      component = setup2();
    });

    it("should render the main container without error", () => {
      const wrapper = findByTestAttr(component, "main-container");
      expect(wrapper.length).toBe(1);
    });

    it("should render the correct container name", () => {
      component = setup2({ initContainer: { name: "job-container" } });
      const wrapper = findByTestAttr(component, "cont-name");
      expect(wrapper.text()).toBe("job-container");
    });

    it("should render the correct container creation time", () => {
      component = setup2({
        initContainer: { createdat: "2019-08-24T18:15:00.000Z" },
      });
      const wrapper = findByTestAttr(component, "cont-create");
      expect(wrapper.text()).toBe(
        getDiffDays("2019-08-24T18:15:00.000Z", true)
      );
    });

    it("should render the correct container image name", () => {
      component = setup2({ initContainer: { image: "my-app-image" } });
      const wrapper = findByTestAttr(component, "cont-image");
      expect(wrapper.text()).toBe("my-app-image");
    });

    it("should render the 'expand' button wihtout fail", () => {
      const wrapper = findByTestAttr(component, "expand-btn");
      expect(wrapper.length).toBe(1);
    });

    it("on expand button click, Collapse should be expanded", () => {
      let collapseComp = component.find(Collapse);
      expect(collapseComp.props().in).toBeFalsy();

      const expandButton = findByTestAttr(component, "expand-btn");
      expandButton.props().onClick();

      collapseComp = component.find(Collapse);
      expect(collapseComp.props().in).toBeTruthy();
    });

    it("shouldn't render Edit/Delete/Restore button if not authorized", () => {
      component = setup2({ envRole: { name: "" } });
      const edit = findByTestAttr(component, "edit-btn");
      const del = findByTestAttr(component, "delete-btn");
      const restore = findByTestAttr(component, "restore-btn");
      expect(edit.length).toBe(0);
      expect(del.length).toBe(0);
      expect(restore.length).toBe(0);
    });

    it("should render Edit button if authorized", () => {
      const edit = findByTestAttr(component, "edit-btn");
      expect(edit.length).toBe(1);
    });

    it("on edit button click, editAction should be called", () => {
      const editButton = findByTestAttr(component, "edit-btn");
      editButton.props().onClick();

      expect(editAction).toHaveBeenCalled();
    });

    it("should render Delete button and not render Restore button if container is active", () => {
      component = setup2({
        initContainer: { active: true },
      });
      const edit = findByTestAttr(component, "delete-btn");
      expect(edit.length).toBe(1);
      const restore = findByTestAttr(component, "restore-btn");
      expect(restore.length).toBe(0);
    });

    it("on delete button click, deleteAction should be called", () => {
      component = setup2({
        initContainer: { active: true },
      });

      const deleteButton = findByTestAttr(component, "delete-btn");
      deleteButton.props().onClick();

      expect(deleteAction).toHaveBeenCalled();
    });

    it("when initContainer's active is undefined, on delete button click, deleteAction should be called", () => {
      component = setup2({
        initContainer: { active: undefined },
      });

      const deleteButton = findByTestAttr(component, "not-active-delete");
      deleteButton.props().onClick();

      expect(deleteAction).toHaveBeenCalled();
    });

    it("shouldn't render Delete button but render Restore button if  container is inactive", () => {
      component = setup2({
        initContainer: { active: false },
      });
      const restore = findByTestAttr(component, "restore-btn");
      expect(restore.length).toBe(1);
      const edit = findByTestAttr(component, "delete-btn");
      expect(edit.length).toBe(0);
    });

    it("on restore button click, restoreAction should be called", () => {
      component = setup2({
        initContainer: { active: false },
      });

      const restoreButton = findByTestAttr(component, "restore-btn");
      restoreButton.props().onClick();

      expect(restoreAction).toHaveBeenCalled();
    });

    it("should render the ace editor without fail", () => {
      const wrapper = findByTestAttr(component, "editor");
      expect(wrapper.length).toBe(1);
    });
  });
});

