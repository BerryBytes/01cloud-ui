import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { InitContainer } from "../../../pages/initcontainer/InitContainer";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const getCronImages = jest.fn();
const fetchInitContainers = jest.fn();
const handleChange = jest.fn();
const deleteInitContainer = jest.fn();
const createInitContainer = jest.fn();
const updateInitContainer = jest.fn();

const setup = (props = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    initContainers: [{ id: 1 }, { id: 2 }],
  };
  let comp = shallow(<InitContainer {...initialProps} {...props} />);
  return comp;
};

const setupMount = (props = {}) => {
  const initialProps = {
    classes: {},
    t: jest.fn(),
    initContainers: [{ id: 1, name: "test1" }, { id: 2, name: "test2" }],
    getCronImages,
    fetchInitContainers,
    handleChange,
    deleteInitContainer,
    createInitContainer,
    updateInitContainer,
    initImages: [],
  };

  return mount(<InitContainer {...initialProps} {...props} />);
};

describe("InitContainerCreate component", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the initContainerCreate if source is not 1", () => {
    component = setup({ source: 0 });
    const wrapper = findByTestAttr(component, "init-cont-create");
    expect(wrapper.length).toBe(0);
  });

  it("should render the initContainerCreate if source is 1 & in create mode", () => {
    component = setup({ source: 1 });
    const wrapper = findByTestAttr(component, "init-cont-create");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the initContainerList if source is 1", () => {
    component = setup({ source: 1 });
    const wrapper = findByTestAttr(component, "init-cont-list");
    expect(wrapper.length).toBe(0);
  });

  it("should render the initContainerList if source is not 1", () => {
    component = setup({ initContainersPrev: [{}] });
    const wrapper = findByTestAttr(component, "init-cont-list");
    expect(wrapper.length).toBe(1);
  });

  it("when deletingInitContainer is true, deleting loader should be rendered", () => {
    component = setup({ deletingInitContainer: true });

    const deletingLoader = findByTestAttr(component, "deleting-loader");
    expect(deletingLoader).toHaveLength(1);
  });

  it("when updatingInitContainer is true, updating loader should be rendered", () => {
    component = setup({ updatingInitContainer: true });

    const updatingLoader = findByTestAttr(component, "updating-loader");
    expect(updatingLoader).toHaveLength(1);
  });

  it("when creatingInitContainer is true, initializing loader should be rendered", () => {
    component = setup({ creatingInitContainer: true });

    const initializingLoader = findByTestAttr(component, "initializing-loader");
    expect(initializingLoader).toHaveLength(1);
  });

  it("when fetchingInitContainerList is true, fetching loader should be rendered", () => {
    component = setup({ fetchingInitContainerList: true });

    const fetchingLoader = findByTestAttr(component, "fetching-loader");
    expect(fetchingLoader).toHaveLength(1);
  });

  describe("with mount", () => {
    beforeEach(() => {
      component = setupMount({});
    });

    it("on mount, getCronImages should be called", () => {
      expect(getCronImages).toHaveBeenCalled();
    });

    it("on initContainerList's editAction, create state should be true", () => {
      component = setupMount({ source: 2, environmentDetails: { id: 1 } });

      const initContainerList = findByTestAttr(
        component,
        "init-cont-list"
      ).first();

      act(() => {
        initContainerList.props().editAction(1);
      });

      component.update();

      const initContainerCreate = findByTestAttr(component, "init-cont-create");
      expect(initContainerCreate).toHaveLength(1);
    });

    it("on initContainerList's restoreAction, handleChange should be called", () => {
      component = setupMount({
        source: 1,
        initContainersPrev: [{ id: 1 }, { id: 2 }],
      });

      const initContainerList = findByTestAttr(
        component,
        "init-cont-list"
      ).first();

      act(() => {
        initContainerList.props().restoreAction(1);
      });

      expect(handleChange).toHaveBeenCalled();
    });

    it("on initContainerList's addInitContainer, create state should be true", () => {
      const initContainerList = findByTestAttr(
        component,
        "init-cont-list"
      ).first();

      act(() => {
        initContainerList.props().addInitContainer();
      });

      component.update();

      const initContainerCreate = findByTestAttr(component, "init-cont-create");
      expect(initContainerCreate).toHaveLength(1);
    });

    it("on InitContainerCreate's cancel, InitContainerCreate should not be rendered", () => {
      const initContainerList = findByTestAttr(
        component,
        "init-cont-list"
      ).first();

      act(() => {
        initContainerList.props().addInitContainer();
      });

      component.update();

      let initContainerCreate = findByTestAttr(component, "init-cont-create");

      act(() => {
        initContainerCreate.props().onCancel();
      });

      component.update();

      initContainerCreate = findByTestAttr(component, "init-cont-create");
      expect(initContainerCreate).toHaveLength(0);
    });

    describe("when source is 1", () => {
      beforeEach(() => {
        component = setupMount({
          source: 1,
          initContainersPrev: [{ id: 1 }, { id: 2 }],
        });

        const initContainerList = findByTestAttr(
          component,
          "init-cont-list"
        ).first();

        act(() => {
          initContainerList.props().addInitContainer();
        });

        component.update();
      });

      it("on InitContainerCreate save if initContainer is not passed, handleChange should be called", () => {
        const initContainerCreate = findByTestAttr(
          component,
          "init-cont-create"
        );

        act(() => {
          initContainerCreate.props().onSave({});
        });

        expect(handleChange).toHaveBeenCalled();
      });

      it("on InitContainerCreate save if initContainer is passed, handleChange should be called", () => {
        const initContainerCreate = findByTestAttr(
          component,
          "init-cont-create"
        );

        act(() => {
          initContainerCreate.props().onSave({ id: 1 });
        });

        expect(handleChange).toHaveBeenCalled();
      });
    });

    describe("when source is 2", () => {
      beforeEach(() => {
        component = setupMount({ source: 2, environmentDetails: { id: 1 } });

        const initContainerList = findByTestAttr(
          component,
          "init-cont-list"
        ).first();

        act(() => {
          initContainerList.props().addInitContainer();
        });

        component.update();
      });

      it("on InitContainerCreate save if initContainer is not passed, createInitContainer should be called", () => {
        const initContainerCreate = findByTestAttr(
          component,
          "init-cont-create"
        );

        act(() => {
          initContainerCreate.props().onSave({});
        });

        expect(createInitContainer).toHaveBeenCalled();
      });

      it("on InitContainerCreate save if initContainer is passed, updateInitContainer should be called", () => {
        const initContainerCreate = findByTestAttr(
          component,
          "init-cont-create"
        );

        act(() => {
          initContainerCreate.props().onSave({ id: 1 });
        });

        expect(updateInitContainer).toHaveBeenCalled();
      });
    });

    it("when source is 1, on initContainerList's deleteAction, handleChange should be called", () => {
      component = setupMount({
        source: 1,
        initContainersPrev: [{ id: 1 }, { id: 2 }],
      });

      const initContainerList = findByTestAttr(
        component,
        "init-cont-list"
      ).first();

      act(() => {
        initContainerList.props().deleteAction(1);
      });

      expect(handleChange).toHaveBeenCalled();
    });
    it("when source is not 1, on initContainerList's deleteAction, ConfirmDeletePopup should be opened", () => {
      component = setupMount({ source: 2, environmentDetails: { id: 1 } });

      const initContainerList = findByTestAttr(
        component,
        "init-cont-list"
      ).first();

      act(() => {
        initContainerList.props().deleteAction(1);
      });

      component.update();

      const confirmDeletePopup = findByTestAttr(component, "delete-popup");
      expect(confirmDeletePopup.props().open).toBeTruthy();
    });

    describe("when ConfirmDeletePopup is opened", () => {
      beforeEach(() => {
        component = setupMount({ source: 2, environmentDetails: { id: 1 } });

        const initContainerList = findByTestAttr(
          component,
          "init-cont-list"
        ).first();

        act(() => {
          initContainerList.props().deleteAction(1);
        });

        component.update();
      });
      it("on confirm popup's handleAgree, deleteInitContainer should be called", () => {
        const confirmDeletePopup = findByTestAttr(component, "delete-popup");

        act(() => {
          confirmDeletePopup.props().handleAgree();
        });

        expect(deleteInitContainer).toHaveBeenCalled();
      });




    });
  });
});
