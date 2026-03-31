import React from "react";
import { RecreatePopup } from "../../../../pages/environment/environmentinfo/RecreatePopup";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import {
  Dialog,
  MenuItem,
  DialogTitle,
  DialogContent,
} from "@material-ui/core";
import { findByTestAttr } from "../../../../helpers/utils";

configure({ adapter: new Adapter() });
const otherVersions = [
  {
    name: "mariadb",
    versions: [
      {
        info: [
          {
            icon: "https://mariadb.com/wp-content/uploads/2019/11/mariadb-logo_blue-transparent-300x75.png",
            name: "mariadb",
            version: "10.1",
          },
        ],
        name: "10.1",
        released: "March 31, 2015",
        repo: "zeronecloud/mariadb",
        tag: "10.1",
      },
      {
        info: [
          {
            icon: "https://mariadb.com/wp-content/uploads/2019/11/mariadb-logo_blue-transparent-300x75.png",
            name: "mariadb",
            version: "10.5",
          },
        ],
        name: "10.5",
        released: "March 31, 2020",
        repo: "zeronecloud/mariadb",
        tag: "10.5",
      },
    ],
  },
];
const versionsList = {
  id: 393,
  createdat: "2021-04-15T11:03:26.032369Z",
  UpdatedAt: "2021-05-17T05:48:39.180594Z",
  DeletedAt: null,
  plugin: {
    id: 27,
    Categories: null,
  },
  plugin_id: 27,
  version: "1.6.21",
  url: "/data/plugin/node/1.6.21",
  change_logs: "- update",
  attributes: "",
  released: "2021-04-15T11:03:25.944936Z",
  active: true,
  versions: [
    {
      name: "main",
      versions: [
        {
          info: [
            {
              icon: "https://jmsliu.com/wp-content/uploads/2015/01/php.jpg",
              name: "php",
              version: "7.2",
            },
            {
              icon: "https://www.ryadel.com/wp-content/uploads/2017/12/nginx-logo.png",
              name: "nginx",
              version: "nginx/1.18.0",
            },
          ],
          name: "5.5",
          released: "March 31, 2020",
          repo: "zeronecloud/wordpress",
          tag: "5.5",
        },
        {
          info: [
            {
              icon: "https://jmsliu.com/wp-content/uploads/2015/01/php.jpg",
              name: "php",
              version: "7.2",
            },
            {
              icon: "https://www.ryadel.com/wp-content/uploads/2017/12/nginx-logo.png",
              name: "nginx",
              version: "nginx/1.18.0",
            },
          ],
          name: "5.4.2",
          released: "March 31, 2020",
          repo: "zeronecloud/wordpress",
          tag: "5.4.2",
        },
        {
          info: [
            {
              icon: "https://jmsliu.com/wp-content/uploads/2015/01/php.jpg",
              name: "php",
              version: "7.2",
            },
            {
              icon: "https://www.ryadel.com/wp-content/uploads/2017/12/nginx-logo.png",
              name: "nginx",
              version: "nginx/1.18.0",
            },
          ],
          name: "5.4.1",
          released: "March 31, 2020",
          repo: "zeronecloud/wordpress",
          tag: "5.4.1",
        },
        {
          info: [
            {
              icon: "https://jmsliu.com/wp-content/uploads/2015/01/php.jpg",
              name: "php",
              version: "7.2",
            },
            {
              icon: "https://www.ryadel.com/wp-content/uploads/2017/12/nginx-logo.png",
              name: "nginx",
              version: "nginx/1.18.0",
            },
          ],
          name: "5.3.4",
          released: "March 31, 2020",
          repo: "zeronecloud/wordpress",
          tag: "5.3.4",
        },
      ],
    },
  ],
};

const currentVersions = { main: "5.5", mariadb: "10.1" };

const handleDisAgree = jest.fn();
const handleAgree = jest.fn();
const setUp = (props = {}, state) => {
  const testProps = {
    handleDisAgree,
    handleAgree,
    ...props,
  };
  const component = shallow(
    <RecreatePopup classes={{}} t={() => ""} {...testProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

describe("RollbackPopup", () => {
  let component = setUp({
    versionsList,
    currentVersions,
  });

  it("should render Dialog", () => {
    const wrapper = component.find(Dialog);
    expect(wrapper.length).toBe(1);
  });

  it("should pass open false to Dialog initially", () => {
    const wrapper = component.find(Dialog);
    expect(wrapper.props().open).toBeFalsy();
  });

  it("Dialog onClose event", () => {
    const wrapper = component.find(Dialog);
    wrapper.props().onClose();
    expect(handleDisAgree).toHaveBeenCalled();
  });

  it("version list render ", () => {
    const versionList = findByTestAttr(component, "versionList");
    expect(versionList.length).toBe(1);
  })

  it("should render dialog title", () => {
    const wrapper = component.find(DialogTitle);
    const title = findByTestAttr(wrapper, "dialog-title");
    expect(title.length).toBe(1);
  });

  it("should render close icon", () => {
    const wrapper = component.find(DialogTitle);
    const close = findByTestAttr(wrapper, "close-icon");
    expect(close.length).toBe(1);
  });

  it("Close icon click", () => {
    const wrapper = component.find(DialogTitle);
    const close = findByTestAttr(wrapper, "close-icon");
    close.props().onClick();
    expect(handleDisAgree).toHaveBeenCalled();
  });

  it("should render DialogContent", () => {
    const wrapper = component.find(DialogContent);
    expect(wrapper.length).toBe(1);
  });

  it("should render main version select field", () => {
    const wrapper = findByTestAttr(component, "main-version-select");
    expect(wrapper.length).toBe(1);
  });

  it("main version select passed change event", () => {
    const wrapper = findByTestAttr(component, "main-version-select");
    wrapper.props().onChange({target: {value: "Select version"}})
  })

  it("main version select field Change event", () => {
    const wrapper = findByTestAttr(component, "main-version-select");
    wrapper.props().onChange({ target: { value: "test" } });
  });

  it("should render main version select field with correct MenuItems", () => {
    const wrapper = findByTestAttr(component, "main-version-select");
    const items = wrapper.find(MenuItem);
    expect(items.length).toBe(versionsList?.versions[0]?.versions?.length + 1);
  });

  it("shouldn't render other version if only main version", () => {
    const wrapper = findByTestAttr(component, "other-version");
    expect(wrapper.length).toBe(0);
  });

  it("should render other version if other than main version", () => {
    component.setProps({
      versionsList: {
        ...versionsList,
        versions: [...versionsList.versions, ...otherVersions],
      },
    });
    const wrapper = findByTestAttr(component, "other-version");
    expect(wrapper.length).toBe(otherVersions.length);
  });

  it("select statement in other verion shloud render", () => {
    const otherVersionSelect = findByTestAttr(component, "demo-sample-otherVersion");
    expect(otherVersionSelect.length).toBe(1);
  })

  it("other version select field Change event", () => {
    const wrapper = findByTestAttr(component, "demo-sample-otherVersion");
    wrapper.props().onChange({ target: { value: "test" } });
  });

  it("should render info-message", () => {
    const wrapper = findByTestAttr(component, "info-message");
    expect(wrapper.length).toBe(1);
  });

  it("should render action button", () => {
    const wrapper = findByTestAttr(component, "action-button");
    expect(wrapper.length).toBe(1);
  });

  it("shouldn't call handleagree if on action button click", () => {
    component.setState({
      selectedVersion: "Select version",
    });
    const wrapper = findByTestAttr(component, "action-button");
    wrapper.props().onClick();
    expect(handleAgree).toHaveBeenCalledTimes(0);
  });

  it("should call handleagree on action-button click", () => {
    component.setState({
      selectedVersion: "5.4.2",
    });
    const wrapper = findByTestAttr(component, "action-button");
    wrapper.props().onClick();
    expect(handleAgree).toHaveBeenCalled();
  });

  it("action button should be disabled if selectedVersion is invalid", () => {
    component.setState(
      {
        selectedVersion: "Select version",
      },
      () => {
        const wrapper = findByTestAttr(component, "action-button");
        expect(wrapper.props().disabled).toBeTruthy();
      }
    );
  });

  it("action button should be disabled if changed false", () => {
    component.setState({
      changed: false,
    });
    const wrapper = findByTestAttr(component, "action-button");
    expect(wrapper.props().disabled).toBeTruthy();
  });

  it("action button should be enabled if changed true and selectedVersion is Valid", () => {
    component.setState({
      changed: true,
      selectedVersion: "test",
    });
    const wrapper = findByTestAttr(component, "action-button");
    expect(wrapper.props().disabled).toBeFalsy();
  });
});
