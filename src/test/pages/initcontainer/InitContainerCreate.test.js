import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import RecipeReviewCard from "../../../pages/initcontainer/InitContainerCreate";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const onSave = jest.fn();

const setup = (props = {}) => {
  const initialProps = {
    classes: {},
    initImages: [{ name: "alpine" }, { name: "busybox" }],
    t: jest.fn(),
    environmentDetails: {
      application: { name: "python" },
      name: "server",
    },
    onSave,
  };
  let comp = shallow(<RecipeReviewCard {...initialProps} {...props} />);
  return comp;
};

const setupMount = (props = {}) => {
  const initialProps = {
    classes: {},
    initImages: [{ name: "alpine" }, { name: "busybox" }],
    t: jest.fn(),
    environmentDetails: {
      application: { name: "python" },
      name: "server",
    },
    source: 2,
    onSave,
  };

  return mount(<RecipeReviewCard {...initialProps} {...props} />);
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

  it("should render the name input textfield", () => {
    const wrapper = findByTestAttr(component, "name-input");
    expect(wrapper.length).toBe(1);
  });

  it("on name input change, its value should be updated", () => {
    let nameInput = findByTestAttr(component, "name-input");

    act(() => {
      nameInput.props().onChange({ target: { name: "name", value: "test" } });
    });

    nameInput = findByTestAttr(component, "name-input");
    expect(nameInput.props().value).toBe("test");
  });

  it("should render the image selection dropdown without error", () => {
    const wrapper = findByTestAttr(component, "image-select");
    expect(wrapper.length).toBe(1);
  });

  it("on image select change, its value should be updated", () => {
    let imageSelect = findByTestAttr(component, "image-select");

    act(() => {
      imageSelect
        .props()
        .onChange({ target: { name: "image", value: "test" } });
    });

    imageSelect = findByTestAttr(component, "image-select");
    expect(imageSelect.props().value).toBe("test");
  });

  it("should not render app image in dropdown if source is not 2", () => {
    component.setProps({
      source: 1,
    });
    const wrapper = findByTestAttr(component, "app-image");
    expect(wrapper.length).toBe(0);
  });

  it("should render app image dropdown correctly", () => {
    component.setProps({
      source: 2,
    });
    const wrapper = findByTestAttr(component, "app-image");
    expect(wrapper.length).toBe(1);
  });

  it("should render correct name of app image in dropdowns", () => {
    component.setProps({
      source: 2,
    });
    const wrapper = findByTestAttr(component, "app-image");
    expect(wrapper.text()).toBe("python server image");
  });

  it("should render correct no. of dropdowns for default image", () => {
    const wrapper = findByTestAttr(component, "init-image");
    expect(wrapper.length).toBe(2);
  });

  it("should render correct name of default images in dropdowns", () => {
    const wrapper = findByTestAttr(component, "init-image");
    expect(wrapper.at(0).text()).toBe("alpine");
    expect(wrapper.at(1).text()).toBe("busybox");
  });

  it("should render the ace editor without any fail", () => {
    const wrapper = findByTestAttr(component, "editor");
    expect(wrapper.length).toBe(1);
  });

  it("on editor change, its value should be updated", () => {
    let editorField = findByTestAttr(component, "editor");

    act(() => {
      editorField.props().onChange("test");
    });

    editorField = findByTestAttr(component, "editor");
    expect(editorField.props().value).toBe("test");
  });

  it("should render the 'SAVE' button without any error", () => {
    const wrapper = findByTestAttr(component, "save-btn");
    expect(wrapper.length).toBe(1);
  });

  it("on clicking save button, onSave should be called", () => {
    const saveButton = findByTestAttr(component, "save-btn");
    saveButton.props().onClick();

    expect(onSave).toHaveBeenCalled();
  });

  it("should render the 'CANCEL' button without any error", () => {
    const wrapper = findByTestAttr(component, "cancel-btn");
    expect(wrapper.length).toBe(1);
  });

  describe("with mount", () => {
    beforeEach(() => {
      component = setupMount({
        initContainer: {
          name: "",
          command: "",
          image: "MyImage",
        },
      });
    });

    it("when initContainer is provided initially, edit mode should be enabled", () => {
      const nameField = findByTestAttr(component, "name-input").first();

      expect(nameField.props().disabled).toBeTruthy();

      component.unmount();
    });

    it("when initContainer is not provided initially, edit mode should not be enabled", () => {
      component = setupMount();
      const nameField = findByTestAttr(component, "name-input").first();

      expect(nameField.props().disabled).toBeFalsy();
    });

    it("when currentInitContainer is not correct, error state should be true", () => {
      component = setupMount({
        initContainer: {
          image: "Select",
          name: "",
          command: "",
        },
      });

      const saveButton = findByTestAttr(component, "save-btn").first();
      expect(saveButton.props().disabled).toBeTruthy();
    });

    it("when currentInitContainer is correct, error state should be false", () => {
      component = setupMount({
        initContainer: {
          image: "MyImage",
          name: "test",
          command: "test",
        },
      });

      const nameInput = findByTestAttr(component, "name-input").first();

      act(() => {
        nameInput.props().onChange({ target: { name: "name", value: "test" } });
      });

      component.update();

      const saveButton = findByTestAttr(component, "save-btn").first();
      expect(saveButton.props().disabled).toBeFalsy();
    });
  });
});
