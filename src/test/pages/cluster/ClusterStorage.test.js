import React from "react";
import { configure, shallow, mount} from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { ClusterStorage } from "../../../pages/cluster/ClusterStorage";
import { CardHeader } from "@material-ui/core";
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const setup = (props) => {
  const testProps = {
    classes: {},
    settingClusterStorage: false,
    packagesInstalled: false,
    destroyed: false,
    clusterDetails: {},
    ...props,
  };
  return shallow(<ClusterStorage t={() => ""} {...testProps} />);
};

let clusterDetails = {
  cluster: {
    cloud_storage: {
      provider: "gcp",
    },
  },
};

describe("ClusterStorage component", () => {
  let component = setup();

  it("should render card-commponent", () => {
    const wrapper = findByTestAttr(component, "card-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render card-header", () => {
    const wrapper = findByTestAttr(component, "card-header");
    const header = component.find(CardHeader)
    expect(wrapper.length).toBe(1);
    expect(header.length).toBe(1);
  });

  it("should render BackdropLoader while settingClusterStorage is true", () =>{
    component.setProps({settingClusterStorage:true})
    const loader= findByTestAttr(component, "loader")
    expect(loader).toHaveLength(1)
  })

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

    it("shouldn't render green check icon if no cloud_storage", () => {
      component = setup({
        clusterDetails: {},
      });
      const checkIcon = findByTestAttr(component, "checked-icon");
      expect(checkIcon.length).toBe(0);
    });

    it("should render green check icon if cloud_storage", () => {
      component = setup({
        clusterDetails: clusterDetails,
      });
      const header = component.find(CardHeader);
      const title = shallow(header.props().title);
      const checkIcon = findByTestAttr(title, "checked-icon");
      expect(checkIcon.length).toBe(1);
    });
  });

  describe("Card Action", () => {
    it("should render empty action if cluster destroyed or no cloud_storage", () => {
      const header = component.find(CardHeader);
      expect(header.props().action).toBeFalsy;
    });

    it("shouldn't render empty action if cluser not destroyed and there is cloud_storage", () => {
      component = setup({
        clusterDetails: clusterDetails,
        destroyed: false,
      });
      const header = component.find(CardHeader);
      expect(header.props().action).toBeTruthy;
    });

    it("shouldn't render edit action if card not expanded", () => {
      component = setup({
        clusterDetails: clusterDetails,
        destroyed: false,
      });
      const header = component.find(CardHeader);
      expect(header.props().action).toBeFalsy;
    });


  });

  describe("Card Content", () => {








  });

  it("mount event", () => {
    const props = {
     
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
          <ClusterStorage classes={{}} t={() => ""} {...props} />
      </Provider>
    );
    component.unmount()
  })
});
