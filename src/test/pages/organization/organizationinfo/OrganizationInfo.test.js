import React from "react";
import { OrganizationInfo } from "../../../../pages/organization/organizationinfo/OrganizationInfo";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import DashboardIcon from "@material-ui/icons/Dashboard";
import ConfirmDeletePopup from "../../../../components/confirmdeletepopup/ConfirmDeletePopup";
import ConfirmActionPopup from "../../../../components/confirmactionpopup/ConfirmActionPopup";
import { findByTestAttr } from "../../../../helpers/utils";
import Skeleton from "react-loading-skeleton";
import { MockData } from "../../../../constants/mockData"
import { Provider } from "react-redux";
import mockStore from "../../../../redux/createStore";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const organizationInfo = MockData.organizationInfo;

const getOrgInfo = jest.fn();
const clearOrgInfo = jest.fn();
const deleteOrg = jest.fn();
const deleteMember = jest.fn();
const push = jest.fn();

const setUp = (props = {}) => {
  const newProps = {
    match: {
      params: {},
    },
    organizationInfo,
    deletingOrganization: false,
    fetchingOrgInfo: false,
    deletingMember: false,
    validSessionId: null,
    currentOrgRole: 1,
    userDetails: { id: 111 },
    getOrgInfo,
    clearOrgInfo,
    deleteOrg,
    deleteMember,
    ...props,
  };
  const component = shallow(
    <OrganizationInfo classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

const setupMount = (props = {}) => {
  const newProps = {
    match: {
      params: {},
    },
    organizationInfo,
    deletingOrganization: false,
    fetchingOrgInfo: false,
    deletingMember: false,
    validSessionId: null,
    currentOrgRole: null,
    userDetails: null,
    getOrgInfo,
    clearOrgInfo,
    deleteOrg,
    deleteMember,
    location: { hash: "#admin_cluster" },
    history: { push },
    ...props,
  };

  const { store } = mockStore();

  return mount(
    <Provider store={store}>
      <OrganizationInfo classes={{}} t={() => ""} {...newProps} />
    </Provider>,
    { attachTo: document.getElementById("container") }
  );
};

describe("OrganizationInfo", () => {
  let component;

  beforeEach(() => {
    component = setUp({});
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "organizationInfoContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render Info container", () => {
    const wrapper = findByTestAttr(component, "infoContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render tabs container", () => {
    const wrapper = findByTestAttr(component, "tabsContainer");
    expect(wrapper.length).toBe(1);
  });

  it("when organizationInfo is not available, organizationInfo loader should be rendered", () => {
    component.setProps({ organizationInfo: null, userDetails: null });

    const organizationInfoLoader = findByTestAttr(component, "organizationInfo-loader");
    expect(organizationInfoLoader).toHaveLength(1);
  });

  describe("Info Container", () => {
    beforeEach(() => {
      const props = {
        organizationInfo,
      };
      component = setUp(props, {});
    });

    it("should render Skeleton in place of org image if no name", () => {
      const props = {
        organizationInfo: {
          ...organizationInfo,
          name: null,
        },
      };
      component = setUp(props, {});
      const wrapper = findByTestAttr(component, "imageContainer").first();
      const ske = findByTestAttr(wrapper, "noimage_skeleton");
      expect(ske.length).toBeGreaterThanOrEqual(1);
      const orgImage = findByTestAttr(wrapper, "orgImage");
      expect(orgImage.length).toBe(0);
    });

    it("should render Dashboard in place of org image if valid name but no Image", () => {
      const props = {
        organizationInfo: {
          ...organizationInfo,
          image: null,
        },
      };
      component = setUp(props, {});
      const wrapper = findByTestAttr(component, "imageContainer").first();
      const ske = wrapper.find(Skeleton);
      const orgImage = findByTestAttr(wrapper, "orgImage");
      const dashImage = wrapper.find(DashboardIcon);
      expect(ske.length).toBe(0);
      expect(orgImage.length).toBe(0);
      expect(dashImage.length).toBeGreaterThanOrEqual(1);
    });

    it("should render Organization Image in place of org image if valid name and valid Image", () => {
      // The shared mock organization has no image, so give it one here.
      component = setUp({
        organizationInfo: { ...organizationInfo, image: "https://example.com/org.png" },
      });
      const wrapper = findByTestAttr(component, "imageContainer").first();
      const ske = wrapper.find(Skeleton);
      const orgImage = findByTestAttr(wrapper, "orgImage");
      const dashImage = wrapper.find(DashboardIcon);
      expect(ske.length).toBe(0);
      expect(orgImage.length).toBe(1);
      expect(dashImage.length).toBe(0);
      expect(orgImage.props().src).toBe("https://example.com/org.png");
    });

    it("should render Skeleton if organization Name null/undefined", () => {
      const props = {
        organizationInfo: {
          ...organizationInfo,
          name: null,
        },
      };
      component = setUp(props, {});
      const wrapper = findByTestAttr(component, "nameContainer").first();
      const ske = findByTestAttr(wrapper, "noname_skeleton");
      expect(ske.length).toBe(1);
    });

    it("should render organization name if valid organization Name", () => {
      const wrapper = findByTestAttr(component, "nameContainer").first();
      const ske = wrapper.find(Skeleton);
      expect(ske.length).toBe(0);
      expect(wrapper.text()).toBe(organizationInfo.name);
    });

    it("should render organization domain if valid organization domain", () => {
      const wrapper = findByTestAttr(component, "domainContainer").first();
      const ske = wrapper.find(Skeleton);
      expect(ske.length).toBe(0);
      expect(wrapper.text()).toBe(organizationInfo.domain);
    });

    it("should render actionButton", () => {
      const wrapper = findByTestAttr(component, "actionButton");
      expect(wrapper.length).toBe(1);
    });

    it("should render menu", () => {
      const wrapper = findByTestAttr(component, "organizationMenu");
      expect(wrapper.length).toBe(1);
    });

    it("should render Delete MenuItem for Member i.e. currentOrgRole 2", () => {
      const props = {
        currentOrgRole: 2,
      };
      component = setUp(props, {});
      const del = findByTestAttr(component, 'delete')
      expect(del.length).toBe(0);
    });

    it("should render Delete MenuItem for Admin i.e. currentOrgRole 1", () => {
      const props = {
        currentOrgRole: 1,
      };
      component = setUp(props, {});
      const del = findByTestAttr(component, 'delete')
      expect(del.length).toBeGreaterThanOrEqual(1);
    });

    it("should render Delete MenuItem for Owner i.e. currentOrgRole 0", () => {
      const props = {
        currentOrgRole: 0,
      };
      component = setUp(props, {});
      const del = findByTestAttr(component, 'delete')
      expect(del.length).toBeGreaterThanOrEqual(1);
    });

    it("should render Leave option for the current User if the user is not the owner", () => {
      const props = {
        organizationInfo,
        userDetails: {
          id: 70,
        },
      };
      component = setUp(props, {});
      const del = findByTestAttr(component, 'leave')
      expect(del.length).toBeGreaterThanOrEqual(1);
    });

    it("on action button click, anchorEl should be updated", () => {
      const actionButton = findByTestAttr(component, "actionButton");
      actionButton.props().onClick({ currentTarget: { type: "button" } });

      const organizationMenu = findByTestAttr(component, "organizationMenu");
      expect(organizationMenu.props().anchorEl).toMatchObject({ type: "button" });
    });

    it("on organization menu close anchorEl shoule be set null", () => {
      let organizationMenu = findByTestAttr(component, "organizationMenu");
      organizationMenu.props().onClose();

      organizationMenu = findByTestAttr(component, "organizationMenu");
      expect(organizationMenu.props().anchorEl).toBe(null);
    });

    it("when delete button is clicked, ConfirmDeletePopup should be opened", () => {
      const deleteButton = findByTestAttr(component, "delete");

      deleteButton.props().onClick();

      const confirmDeletePopup = component.find(ConfirmDeletePopup);
      expect(confirmDeletePopup.props().open).toBeTruthy();
    });

    it("on ConfirmDeletePopup agree, deleteOrg should be called", () => {
      const confirmDeletePopup = component.find(ConfirmDeletePopup);
      confirmDeletePopup.props().handleAgree();

      expect(deleteOrg).toHaveBeenCalled();
    });

    it("on ConfirmDeletePopup disagree, popup should be closed", () => {
      let confirmDeletePopup = component.find(ConfirmDeletePopup);
      confirmDeletePopup.props().handleDisAgree();

      confirmDeletePopup = component.find(ConfirmDeletePopup);
      expect(confirmDeletePopup.props().open).toBeFalsy();
    });

    it("when deletingOrganization prop is true, deleting organization loader should be rendered", () => {
      component.setProps({ deletingOrganization: true });

      const deletingOrgnizationLoader = findByTestAttr(component, "deleting-organization-loader");
      expect(deletingOrgnizationLoader).toHaveLength(1); 
    });

    it("when leave organization button is clicked, ConfirmActionPopup should be opened", () => {
      // The leave button is only shown to members who don't own the organization.
      component.setProps({ userDetails: { id: organizationInfo.user_id + 1 } });
      const leaveButton = findByTestAttr(component, "leave");

      leaveButton.props().onClick();

      const confirmActionPopup = component.find(ConfirmActionPopup);
      expect(confirmActionPopup.props().open).toBeTruthy();
    });

    it("on ConfirmActionPopup agree, deleteMember should be called", () => {
      const confirmActionPopup = component.find(ConfirmActionPopup);
      confirmActionPopup.props().handleAgree();

      expect(deleteMember).toHaveBeenCalled();
    });

    it("on ConfirmActionPopup disagree, popup should be closed", () => {
      let confirmActionPopup = component.find(ConfirmActionPopup);
      confirmActionPopup.props().handleDisAgree();

      confirmActionPopup = component.find(ConfirmActionPopup);
      expect(confirmActionPopup.props().open).toBeFalsy();
    });

    it("when deletingOrganization prop is true, deleting organization loader should be rendered", () => {
      component.setProps({ deletingOrganization: true });

      const deletingOrgnizationLoader = findByTestAttr(component, "deleting-organization-loader");
      expect(deletingOrgnizationLoader).toHaveLength(1); 
    });
  });

  describe("Tabs Container", () => {
    beforeEach(() => {
      const props = {};
      component = setUp(props, {});
    });

    it("should render Projects tab for all member,owner and admin", () => {
      const tab = findByTestAttr(component, 'projects')
      expect(tab.length).toBe(1);
    });

    it("should render Members tab all member,owner and admin", () => {
      const tab = findByTestAttr(component, 'members')
      expect(tab.length).toBe(1);
    });

    it("should render Groups tab all member,owner and admin", () => {
      const tab = findByTestAttr(component, 'groups')
      expect(tab.length).toBe(1);
    });

    it("shouldn't render Admin tab for member", () => {
      const props = {
        currentOrgRole: 2,
      };
      component = setUp(props, {});
      const tab = findByTestAttr(component, 'admin')
      expect(tab.length).toBe(0);
    });

    it("shouldn't render Settings tab for member", () => {
      const props = {
        currentOrgRole: 2,
      };
      component = setUp(props, {});
      const tab = findByTestAttr(component, 'settings')
      expect(tab.length).toBe(0);
    });

    it("shouldn render Admin tab for owner/admin", () => {
      const props = {
        currentOrgRole: 0,
      };
      component = setUp(props, {});
      const tab = findByTestAttr(component, 'admin')
      expect(tab.length).toBe(1);
    });

    it("shouldn render Settings tab for owner/admin", () => {
      const props = {
        currentOrgRole: 0,
      };
      component = setUp(props, {});
      const tab = findByTestAttr(component, 'cluster')
      expect(tab.length).toBe(1);
    });
  });

  describe("with mount", () => {
    beforeEach(() => {
      const div = document.createElement("div");
      div.setAttribute("id", "container");
      document.body.appendChild(div);

      component = setupMount();
    });

    afterEach(() => {
      const div = document.getElementById("container");

      if(div){
        document.body.removeChild(div);
      }
    });

    it("on mount if path is available in location's state, push should be called", () => {
      component = setupMount({ location: { state: { path: "test" } } });

      expect(push).toHaveBeenCalledWith("test");
    });

    it("tabs-list", () => {
      let tabsList = findByTestAttr(component, "tabs-list").first();

      act(() => {
        tabsList.props().onChange({}, 0);
      });

      component.update();

      tabsList = findByTestAttr(component, "tabs-list").first();
      expect(tabsList.props().value).toBe(0);
    });
  });
  
});
