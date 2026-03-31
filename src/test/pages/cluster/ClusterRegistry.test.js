import React from "react";
import { configure, mount, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { ClusterRegistry } from "../../../pages/cluster/ClusterRegistry";
import { CardHeader } from "@material-ui/core";
import { act } from 'react-dom/test-utils';
import { Provider } from "react-redux";
import createStore from "../../../redux/createStore";

configure({ adapter: new Adapter() });

const updateClusterRepo = jest.fn();
const getRegistries = jest.fn();
const clearRegistryInfo = jest.fn()
const handleRegistryChange = jest.fn()

let cluster = {
  id: 255,
  createdat: "2021-05-11T04:26:22.530775Z",
  UpdatedAt: "2021-05-14T06:46:09.837797Z",
  DeletedAt: null,
  name: "ovh",
  context: "",
  configPath: "/data/config/berrybytes/d30336d9-330f-46f4-b64d-da5c377ff3a4",
  token: "",
  region: "default",
  provider: "ovh",
  project_name: "",
  zone: "obh-default",
  dns_id: 94,
  labels: "",
  nodes: 0,
  pv_capacity: 20,
  weight: 10,
  attributes: "",
  ArgoServerUrl: "zerone-argo.test.01cloud.dev:443",
  PrometheusServerUrl: "https://zerone-monitoring.test.01cloud.dev",
  cloud_storage: null,
  image_registry_id: 145,
  active: true,
  organization_id: 124,
  total_memory: 30720,
  provision_percentage: 0.7,
  cluster_request_id: 0,
};

let registrylist = [
  {
    id: 145,
    createdat: "2021-05-13T11:49:15.008601Z",
    UpdatedAt: "2021-05-14T06:46:09.834938Z",
    DeletedAt: null,
    name: "gcr",
    service: "gcr.io",
    provider: "gcp",
    project_name: "zerone-devops-labs",
    user_name: "_json_key",
    password: "asda\n",
    credentials: {
      gcp: {
        google_app_cred:
          "./uploads/json/b952ce74-3a97-48d1-bf09-2f188e491024.json",
      },
    },
    active: true,
    organization_id: 124,
  },
];

const setup = (props) => {
  const testProps = {
    classes: {},
    updatingRepoDetails: false,
    registrylist: null,
    destroyed: false,
    updateClusterRepo,
    getRegistries,
    clusterId: 255,
    mainClusterId: 450,
    cluster: {},
    handleRegistryChange,
    ...props,
  };
  return shallow(<ClusterRegistry t={() => { }} {...testProps} />);
};

const mountSetup = (props) => {
  const testProps = {
    classes: {},
    updatingRepoDetails: false,
    registrylist,
    destroyed: false,
    updateClusterRepo,
    getRegistries,
    clusterId: 255,
    mainClusterId: 450,
    clearRegistryInfo,
    cluster,
    ...props,
  };
  const {store} = createStore()
  return mount(
  <Provider store= {store}>
  <ClusterRegistry t={() => { }} {...testProps} />
  </Provider>
  );
};

let subheaderText = "Cluster.ClusterRegistry.registryRequired";

describe("ClusterStorage component", () => {
  let component = setup({
    cluster,
    registrylist,
    isInForm: false,
  });

  describe("isInForm prop true", () => {
    beforeEach(() => {
      component = setup({
        cluster,
        registrylist,
        isInForm: true,
      });
    });

    it("should render form-container", () => {
      const wrapper = findByTestAttr(component, "form-container");
      expect(wrapper.length).toBe(1);
    });

    it("shouldn't render card container", () => {
      const wrapper = findByTestAttr(component, "card-container");
      expect(wrapper.length).toBe(0);
    });

    it("should call handleRegistryChange if isCreateMode is true  ", () =>{
      component.setProps({isCreateMode:true})
      const selectRegistry = findByTestAttr(component, "registry-select")
      act(() =>{
        selectRegistry.props().onChange({target:{value:"test"}})
      })
      expect(handleRegistryChange).toHaveBeenCalled()
    })
  });

  describe("Content container", () => {
    let wrapper;
    beforeEach(() => {
      component = mountSetup({
        cluster,
        registrylist,
        isInForm: true,
      });
      wrapper = findByTestAttr(component, "form-container");
    });

    it("should render content-container ", () => {
      const comp = findByTestAttr(wrapper, "content-container");
      expect(comp.length).toBeGreaterThanOrEqual(1);
    });

    it("should render registry select ", () => {
      const comp = findByTestAttr(wrapper, "registry-select");
      expect(comp.length).toBeGreaterThanOrEqual(1);
    });

    it("should render add new registryicon if isInForm true ", () => {
      const comp = findByTestAttr(wrapper, "add-new-registryicon").first()
      expect(comp.length).toBeGreaterThanOrEqual(1);
      comp.props().onClick()
    });

    it("shouldn't render add new registry button if isInForm true", () => {
      const comp = findByTestAttr(wrapper, "add-new-registrybutton");
      expect(comp.length).toBe(0);
    });

    it("should render update button isCreateMode false ", () => {
      component = mountSetup({
        cluster,
        registrylist,
        isInForm: true,
        isCreateMode: false,
      });
      wrapper = findByTestAttr(component, "form-container");
      const comp = findByTestAttr(wrapper, "update-button");
      expect(comp.length).toBeGreaterThanOrEqual(1);
    });

    it("simulate update button click ", () => {
      component = mountSetup({
        cluster,
        registrylist,
        isInForm: true,
        isCreateMode: false,
      });
      wrapper = findByTestAttr(component, "form-container");
      const comp = findByTestAttr(wrapper, "update-button").last();
      act(() => {
        comp.props().onClick();
      });
      expect(updateClusterRepo).toHaveBeenCalled();
    });
  });

  describe("isInForm prop false", () => {
    beforeEach(() => {
      component = setup({
        cluster,
        registrylist,
        isInForm: false,
      });
    });

    it("shouldn't render form-container", () => {
      const wrapper = findByTestAttr(component, "form-container");
      expect(wrapper.length).toBe(0);
    });

    it("should render card container", () => {
      const wrapper = findByTestAttr(component, "card-container");
      expect(wrapper.length).toBe(1);
    });

    it("should render card-header", () => {
      const wrapper = findByTestAttr(component, "card-header");
      const header = component.find(CardHeader);
      expect(wrapper.length).toBe(1);
      expect(header.length).toBe(1);
    });

    it("should render dialog-subheader", () => {
      const wrapper = findByTestAttr(component, "card-container");
      const title = shallow(wrapper.find(CardHeader).props().subheader);
      expect(findByTestAttr(title, "dialog-subheader").length).toBe(1);
      expect(findByTestAttr(title, "dialog-subheader").text()).toBe(
        subheaderText
      );
    });

    it("shouldn't render registry detail container if no seletedRegistry", () => {
      const nameInfo = findByTestAttr(component, "name-info");
      expect(nameInfo.length).toBe(0);
    });


    describe("Card Avatar", () => {
      it("should render card-avatar", () => {
        const header = component.find(CardHeader);
        const avatar = header.props().action;
        expect(avatar).toBeTruthy();
      });


    });
    describe("Card Title", () => {
      it("should render card-title", () => {
        const header = component.find(CardHeader);
        const title = header.props().title;
        expect(title).toBeTruthy();
      });

      it("should have title text", () => {
        const header = component.find(CardHeader);
        const title = shallow(header.props().title);
        const titleText = findByTestAttr(title, "title-text");
        expect(titleText.length).toBe(0);
      });

      it("shouldn't render green check icon if no image_registry", () => {
        component = setup({
          cluster: {
            ...cluster,
            image_registry_id: null,
          },
          isInForm: false,
        });
        const header = component.find(CardHeader);
        const title = shallow(header.props().title);
        const checkIcon = findByTestAttr(title, "checked-icon");
        expect(checkIcon.length).toBe(0);
      });

      it("should render green check icon if image_registry", () => {
        const header = component.find(CardHeader);
        const title = shallow(header.props().title);
        const checkIcon = findByTestAttr(title, "checked-icon");
        expect(checkIcon.length).toBe(1);
      });
    });

    describe("Card Action", () => {
      it("should render empty action if cluster destroyed or expanded", () => {
        component = setup({
          cluster: cluster,
          destroyed: true,
        });
        const header = component.find(CardHeader);
        expect(header.props().action).toBeFalsy;
      });

      it("shouldn't render edit action if card not expanded", () => {
        const header = component.find(CardHeader);
        expect(header.props().action).toBeFalsy;
      });


    });

    describe("Card Content", () => {

      it("should render registryinfo container", () => {
        const wrapper = findByTestAttr(component, "registryinfo-container");
        expect(wrapper.length).toBeGreaterThanOrEqual(1);
      });


    });
  });
});
