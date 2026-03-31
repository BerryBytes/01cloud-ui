import React from "react";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { RepoName } from "../../../components/reponame/RepoName";
import { CreateApp_TemplateTypes } from "../../../constants/enums";

configure({ adapter: new Adapter() });

const setUp = (props) => {
  const newprops = {
    appDetails: {},
    source: "",
    ...props,
  };

  const component = mount(<RepoName classes={{}} t={() => ""} {...newprops} />);

  return component;
};

let appDetails = {
  service_type: CreateApp_TemplateTypes.git,
};

const getUrlText = (value) => {
  let repoName = "";
  if (value) {
    const res = /^(https|git)(:\/\/|@)([^/:]+)[/:]([^/:]+)\/(.+).git$/.exec(
      value
    );
    if (res) repoName = res[res.length - 1];
    return repoName;
  }
};

const git_image = "/images/icons/git_blue.svg";
const regisry_image = "/images/icons/containerregistry_blue.svg";
const html_url = "html_url";
const name = "name";
const image_namespace = "ns";
const image_repo = "repo";
const image_url = "image_url";
const git_repo_url = "git://github.com/BerryBytes/01cloud.git";

describe("RepoName component", () => {
  let component = setUp();

  describe("Source 1", () => {
    let props = {
      appDetails: {
        ...appDetails,
      },
      source: 1,
    };
    beforeEach(() => {
      component = setUp({
        ...props,
      });
    });


    it("Shouldn't render project card container", () => {
      const wrapper = findByTestAttr(component, "projectCardContainer");
      expect(wrapper.length).toBe(0);
    });

    it("Shouldn't render repo image if no git repo info", () => {
      const wrapper = findByTestAttr(component, "repoImage");
      expect(wrapper.length).toBe(0);
    });

    it("Should render repo image if git repo info has name", () => {
      component = setUp({
        ...props,
        appDetails: {
          ...appDetails,
          git_repository_info: {
            name: "git_repo",
            html_url: "repo_url",
          },
        },
      });
      const wrapper = findByTestAttr(component, "repoImage");
      expect(wrapper.length).toBe(1);
    });

    describe("Service Type Git", () => {
      beforeEach(() => {
        component = setUp({
          ...props,
          appDetails: {
            ...appDetails,
            git_repository_info: {
              name,
              html_url,
            },
          },
        });
      });
      it("Should render image with correct src", () => {
        const wrapper = findByTestAttr(component, "repoImage");
        expect(wrapper.length).toBe(1);
        expect(wrapper.props().src).toBe(git_image);
      });

      it("Should render Link with correct href", () => {
        const wrapper = findByTestAttr(component, "url");
        expect(wrapper.length).toBeTruthy();
        expect(wrapper.first().props().href).toBe(html_url);
      });

      it("Should render Link with correct text", () => {
        const wrapper = findByTestAttr(component, "url");
        expect(wrapper.length).toBeTruthy();
        expect(wrapper.first().text()).toBe(name);
      });
    });

    describe("Service Type Container Registry", () => {
      beforeEach(() => {
        component = setUp({
          ...props,
          appDetails: {
            ...appDetails,
            service_type: CreateApp_TemplateTypes.cr,
            image_namespace,
            image_repo,
            image_url,
          },
        });
      });
      it("Should render image with correct src", () => {
        const wrapper = findByTestAttr(component, "repoImage");
        expect(wrapper.length).toBe(1);
        expect(wrapper.props().src).toBe(regisry_image);
      });

      it("Should render Link with correct href", () => {
        const wrapper = findByTestAttr(component, "url");
        expect(wrapper.length).toBeTruthy();
        expect(wrapper.first().props().href).toBe(image_url);
      });

      it("Should render Link with correct text", () => {
        const wrapper = findByTestAttr(component, "url");
        expect(wrapper.length).toBeTruthy();
        expect(wrapper.first().text()).toBe(`https://${image_namespace}/${image_repo}`);
      });
    });
  });

  describe("Source 2", () => {
    let props = {
      appDetails: {
        ...appDetails,
        git_repo_url,
        service_type: CreateApp_TemplateTypes.cr,
      },
      source: 2,
    };
    beforeEach(() => {
      component = setUp({
        ...props,
      });
    });

    it("Shouldn't render appInfo page container", () => {
      const wrapper = findByTestAttr(component, "appInfoPageContainer");
      expect(wrapper.length).toBe(0);
    });

    it("Should render project card container", () => {
      const wrapper = findByTestAttr(component, "projectCardContainer");
      expect(wrapper.length).toBeTruthy();
    });

    it("Shouldn't render repo image if no git repo url", () => {
      const wrapper = findByTestAttr(component, "repoImageCotainer");
      expect(wrapper.length).toBe(0);
    });

    it("Should render repo image if git repo url", () => {
      component = setUp({
        ...props,
        appDetails: {
          ...appDetails,
          git_repo_url,
          git_repository_info: {
            name: "git_repo",
            html_url: "repo_url",
          },
        },
      });
      const wrapper = findByTestAttr(component, "repoImageContainer");
      expect(wrapper.length).toBe(4);
    });

    describe("Service Type Git", () => {
      beforeEach(() => {
        component = setUp({
          ...props,
          appDetails: {
            ...appDetails,
            git_repo_url,
            git_repository_info: {
              name,
              html_url,
            },
          },
        });
      });

      it("Should render Link with correct text", () => {
        const wrapper = findByTestAttr(component, "urlContainer");
        expect(wrapper.length).toBeTruthy();
        expect(wrapper.first().text()).toBe(getUrlText(git_repo_url));
      });
    });

    describe("Service Type Container Registry", () => {
      beforeEach(() => {
        component = setUp({
          ...props,
          appDetails: {
            ...appDetails,
            service_type: CreateApp_TemplateTypes.cr,
            image_namespace,
            image_repo,
            image_url,
          },
        });
      });

      it("Should render Link with correct text", () => {
        const wrapper = findByTestAttr(component, "urlContainer");
        expect(wrapper.length).toBeTruthy();
        expect(wrapper.first().text()).toBe(`https://${image_namespace}/${image_repo}`);
      });
    });
  });
});
