import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { CopyIcon } from "../../../components/copyicon/CopyIcon";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(<CopyIcon {...initialProps} t={() => ""} {...props} />);
  return comp;
};

describe("Copy Icon Component", () => {
  let component = setup({});

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should display the tooltip title as 'Copy'", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.prop("title")).toBe("Copy");
  });

  it("should render the icon button without fail", () => {
    const wrapper = findByTestAttr(component, "icon-btn");
    expect(wrapper.length).toBe(1);
  });

  it("should render the icon component without fail", () => {
    const wrapper = findByTestAttr(component, "icon");
    expect(wrapper.length).toBe(1);
  });

  it("should display icon font based on props", () => {
    component = setup({
      fontSize: "14px",
      copyText: "Text to be copied",
    });
    const wrapper = findByTestAttr(component, "icon");
    expect(wrapper.prop("fontSize")).toBe("14px");
  });

  it("should set the tooltip text to \"Couldn't Copy\" when text couldn't be copied to clipboard", () => {
    const wrapper = findByTestAttr(component, "icon");
    wrapper.simulate("click");
    const tooltip = findByTestAttr(component, "main-container");
    expect(tooltip.prop("title")).toBe("Couldn't Copy");
  });

  it('should set the tooltip text to "Copied" if text is copied to clipboard', () => {
    const mockClipboard = jest.spyOn(window, "navigator", "get");
    mockClipboard.mockImplementation(() => ({
      clipboard: {
        writeText: () => true,
      },
    }));
    const wrapper = findByTestAttr(component, "icon");
    wrapper.simulate("click");
    const tooltip = findByTestAttr(component, "main-container");
    expect(tooltip.prop("title")).toBe("Copied");
    mockClipboard.mockRestore();
  });
});
