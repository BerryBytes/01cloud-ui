import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { Template } from "../../../../../pages/environment/createenvironment/template/Template";

configure({ adapter: new Adapter() });

const handleChange = jest.fn();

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
    {
      name: "main2",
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

const setup = (props = {}, state = {}) => {
  const initialProps = {classes: {}, pluginDetails: {}, activeStep: 0, versionsList, handleChange};
  let comp = shallow(<Template {...initialProps} t={() => ""} {...props} />)
  comp.setState({...state, currentStep: 0});
  return comp;
}

describe("Create Environment: Template", () => {
  let component = setup();

  it("should the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1)
  });

  it("on version list update",()=>{
    component.setProps({versionsList:{...versionsList, id:111}})
    expect(component.state().selectedVersion).toBe(versionsList.versions[0].versions[0].name)
  })

  it("should render the skeletons if the pluginDetails hasn't been fetched yet", () => {
    const wrapper = findByTestAttr(component, "skeleton");
    expect(wrapper.length).toBe(1);
  });

  it("should not render the environment plugin's image according to pluginDetails", () => {
    const wrapper = findByTestAttr(component, "env-image");
    expect(wrapper.length).toBe(0);
  });

  it("should not render the skeletons if the pluginDetails has been fetched yet", () => {
    component.setProps({pluginDetails:"test"})
    const wrapper = findByTestAttr(component, "skeleton");
    expect(wrapper.length).toBe(0);
  });

  it("should render the environment plugin's image according to pluginDetails", () => {
    component.setProps({pluginDetails: {image: ""}})
    const wrapper = findByTestAttr(component, "env-image");
    expect(wrapper.length).toBe(1);
  });
  
  it("should display correct environment plugin's name according to pluginDetails", () => {
    component.setProps({pluginDetails: {name: "node-01", description: "This is a dummy description data."}})
    const wrapper = findByTestAttr(component, "env-name").at(0);
    expect(wrapper.text()).toBe("node-01");
  });
  
  it("should display correct environment plugin's description according to pluginDetails", () => {
    const wrapper = findByTestAttr(component, "env-desc").at(0);
    expect(wrapper.text()).toBe("This is a dummy description data.");
  });
  
  it("should render the environment plugin's version selecting input", () => {
    const wrapper = findByTestAttr(component, "env-version-select");
    expect(wrapper.length).toBe(1);
  });
  
  it("simulating environment plugin's version change event", () => {
    const wrapper = findByTestAttr(component, "version-select");
    wrapper.props().onChange({ target: { value: "test" } });
  });

  it("should render correct name of other environments if available", () => {
    component = setup({}, {otherVersions: [{name: "other-env"}]})
    const wrapper = findByTestAttr(component, "other-env-name").at(0);
    expect(wrapper.text()).toBe("other-env");
  });
  
  it("should render version selection field for other environments if available", () => {
    const wrapper = findByTestAttr(component, "other-env-version").at(0);
    expect(wrapper.length).toBe(1);
  });

  it("simulate other version change event", () => {
    const wrapper = findByTestAttr(component, "select-otherVersion");
    wrapper.props().onChange({ target: { value: "test" } });
  });
  
  it("should render the 'Continue' button without fail", () => {
    const wrapper = findByTestAttr(component, "continue-btn");
    expect(wrapper.length).toBe(1);
  });
  
  it("simulating click event for 'Continue' button", () => {
    component.setProps({versionsList:{...versionsList, id:111}})
    const wrapper = findByTestAttr(component, "continue-btn");
    wrapper.props().onClick();
    expect(handleChange).toHaveBeenCalled();
  });  
})