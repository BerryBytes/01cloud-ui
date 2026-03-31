import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import { OrganizationSwitch } from "../../../../pages/organization/organizationswitch/OrganizationSwitch";

configure({ adapter: new Adapter() });

const switchOrg = jest.fn()
const setup = (props = {}, state = {}) => {
  const initialProps = { classes: {} };
  let comp = shallow(
    <OrganizationSwitch {...initialProps} t={() => ""} {...props} />
  );
  comp.setState({ ...state });
  return comp;
};

describe("OrganizationSwitch Component", () => {
  let component
  beforeEach(() => {
    component = setup({
      switchOrg,
      userDetails: {
        first_name: "John",
        last_name: "Doe",
      },
      organizationList: [
        {
          id: 1,
          name: "Test Organization",
          image: "/images/org.jpg",
          domain: "test.com",
        },
        {
          id: 2,
          name: "Test Organization 2",
          image: "",
          domain: "test2.com",
        },
      ],
    });
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render the user name if current organization is default", () => {
    component.setProps({
      currentOrganization: {
        id: 0,
      },
    });
    const wrapper = findByTestAttr(component, "current-org");
    expect(wrapper.text()).toBe("John Doe ");
  });

  it("should render the organization name if current organization is not default", () => {
    component.setProps({
      currentOrganization: {
        id: 1,
        name: "Test Organization",
      },
    });
    const wrapper = findByTestAttr(component, "current-org");
    expect(wrapper.text()).toBe("Test Organization ");
  });

  it("should not show the popover by default", () => {
    const wrapper = findByTestAttr(component, "popover");
    expect(wrapper.props().open).toBe(false);
  });

  it("should render the popover once the organization switch button is clicked", () => {
    findByTestAttr(component, "switch-btn").simulate("click", {
      currentTarget: {},
    });
    const wrapper = findByTestAttr(component, "popover");
    expect(wrapper.props().open).toBe(true);
  });

  it("popover handleClose event", () => {
    findByTestAttr(component, "switch-btn").simulate("click", {
      currentTarget: {},
    });
    const wrapper = findByTestAttr(component, "popover");
    wrapper.props().onClose()
    expect(component.state().anchorEl).toBe(null);
  });

  it("should render correct number of organization menuitems if organization list is available", () => {
    const wrapper = findByTestAttr(component, "org-item");
    expect(wrapper.length).toBe(2);
  });

  it("item div click event", () => {
    const wrapper = findByTestAttr(component, "item-div").at(0);
    wrapper.props().onClick({ id: 1 })
    expect(switchOrg).toHaveBeenCalled();
  });

  it("should render the organization image if available", () => {
    const wrapper = findByTestAttr(component, "org-image").at(0);
    expect(wrapper.props().src).toBe("/images/org.jpg");
  });

  it("should render the avatar if organization image not available", () => {
    const wrapper = findByTestAttr(component, "org-avatar").at(0);
    expect(wrapper.length).toBe(1);
  });

  it("should render correct name of the organization", () => {
    const wrapper = findByTestAttr(component, "org-name").at(0);
    expect(wrapper.text()).toBe("Test Organization");
  });

  it("should render the default 'User' organization at last if organization list is available", () => {
    const wrapper = findByTestAttr(component, "default-org");
    expect(wrapper.length).toBe(1);
  });

  it("should render the default logo for default organization", () => {
    const wrapper = findByTestAttr(component, "default-org-image");
    expect(wrapper.props().src).toBe("/images/logos/logo-blue.svg");
  });


  it("should route to '/organization/create' when clicked on 'Create Organization' button", () => {
    const wrapper = findByTestAttr(component, "create-org-link");
    expect(wrapper.props().to).toBe("/organization/create");
  });
});
