import React from "react";
import { GroupsTab } from "../../../../../pages/organization/organizationinfo/groupstab/GroupsTab";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import {
  MenuItem,
  TableBody,
  TableContainer,
  TableHead,
  Menu,
  Button,
} from "@material-ui/core";

import { findByTestAttr } from "../../../../../helpers/utils";
import CustomButton from "../../../../../components/custombutton/CustomButton";
import GroupInfo from "../../../../../pages/organization/organizationinfo/groupstab/GroupInfo";
import AddGroupPopup from "../../../../../components/addgrouppopup/AddGroupPopup";
import ConfirmDeletePopup from "../../../../../components/confirmdeletepopup/ConfirmDeletePopup";
import { StyledTableCell, StyledTableRow } from '../../../../../components/styledtabelcell/StyledTabelCell';
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../../../i18n";
import createStore from "../../../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });
const addOrgGroup = jest.fn()
const deleteOrgGroup = jest.fn()
const updateOrgGroup = jest.fn()

const setUp = (props = {}) => {
  const newProps = {
    match: {
      params: {},
    },
    organizationGroups: [],
    fetchingGroups: false,
    addingGroup: false,
    deletingGroup: false,
    updatingGroup: false,
    validSessionId: null,
    currentOrgRole: null,
    getOrgGroups: jest.fn(),
    addOrgGroup,
    updateOrgGroup,
    deleteOrgGroup,
    ...props,
  };
  const component = shallow(
    <GroupsTab classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

const organizationGroups = [
  {
    createdat: "2020-09-17T08:25:12.291746Z",
    DeletedAt: null,
    Description: "",
    id: 9,
    members: [
      {
        id: 69,
        createdat: "2020-05-09T09:44:34.143166Z",
        UpdatedAt: "2020-12-24T06:11:37.112467Z",
        active: true,
        company: "BerryBytes",
        email: "mesanjeevroka@gmail.com",
        email_verified: true,
        first_name: "Sanzv",
        is_admin: true,
        last_name: "Roka",
        password:
          "$2a$10$s8x8ufF8.vvyMpvpOzwE1.lXJFSefpSlT/4Z3pUVAyYMClYKZPwjG",
      },
    ],
    Name: "g5",
    UpdatedAt: "2020-09-17T08:25:12.291746Z",
    organization_id: 25,
  },
];

describe("GroupsTab", () => {
  let component
  beforeEach(() => {
    component = setUp({});
  })

  it("mount event", () => {
    const props = {
      getOrgGroups: jest.fn(),
      clearOrgGroups: jest.fn(),
      validSessionId: 1
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>
          <GroupsTab classes={{}} t={() => ""} {...props} />
        </I18nextProvider>
      </Provider>
    );
  })

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "groups-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render group list container", () => {
    const wrapper = findByTestAttr(component, "group-list-container");
    expect(wrapper.length).toBe(1);
  });

  it("shouldn't render GroupInfo Component", () => {
    expect(component.find(GroupInfo).length).toBe(0);
  });

  it("should render groups table without errors", () => {
    const wrapper = component.find(TableContainer);
    expect(wrapper.length).toBe(1);
  });

  it("should render groups table with 1 TableHead", () => {
    const wrapper = component.find(TableContainer);
    const head = wrapper.find(TableHead);
    expect(head.length).toBe(1);
  });

  it("should render groups table with atleast 4 StyledTableRow", () => {
    const wrapper = component.find(TableContainer);
    const head = wrapper.find(TableHead);
    const rows = head.find(StyledTableRow);
    const row = rows.find(StyledTableCell);
    expect(row.length).toBe(3);
  });

  it("should render Add Group Button for Admin/Owner", () => {
    const props = {
      currentOrgRole: 1,
    };
    component = setUp(props, {});
    const wrapper = component.find(Button);
    expect(wrapper.length).toBe(1);
  });

  it("should open pop up on Add Group Click", () => {
    const props = {
      currentOrgRole: 1,
    };
    component = setUp(props, {});
    const addMember = component.find(Button);
    addMember.simulate("click");
    expect(component.find(AddGroupPopup).length).toBe(1);
  });

  it(" Add Group Popup handleAgree call", () => {
    const props = {
      currentOrgRole: 1,
    };
    component = setUp(props, {});
    const addMember = component.find(Button);
    addMember.simulate("click");
    const add = component.find(AddGroupPopup)
    add.props().handleAgree()
    expect(addOrgGroup).toHaveBeenCalled();
  });

  it(" Add Group Popup handleDiaAgree call", () => {
    const props = {
      currentOrgRole: 1,
    };
    component = setUp(props, {});
    const addMember = component.find(Button);
    addMember.simulate("click");
    let add = component.find(AddGroupPopup)
    add.props().handleDisagree()
    add = component.find(AddGroupPopup)
    expect(add.length).toBe(0);
  });

  it("shouldn't render Add Group Button for Member", () => {
    const props = {
      currentOrgRole: 2,
    };
    component = setUp(props, {});
    const wrapper = component.find(CustomButton);
    expect(wrapper.length).toBe(0);
  });

  describe("With organizationGroups as props", () => {
    beforeEach(() => {
      const props = {
        organizationGroups,
      };
      component = setUp(props, {});
    });

    it("should render rows for each group", () => {
      const body = component.find(TableBody);
      const rows = body.find(StyledTableRow);
      expect(rows.length).toBe(organizationGroups?.length);
    });

    it("should render Menu for each row", () => {
      const body = component.find(TableBody);
      const rows = body.find(StyledTableRow);
      rows.forEach((r) => {
        const menu = r.find(Menu);
        expect(menu.length).toBe(1);
      });
    });

    it("should render View Detail MenuItems for each row if current user is authorized", () => {
      const body = component.find(TableBody);
      const rows = body.find(StyledTableRow);
      rows.forEach(() => {
        const detail = findByTestAttr(component, 'viewDetail')
        expect(detail.length).toBeGreaterThanOrEqual(1);
      });
    });

    it("shouldn't render Rename and Delete MenuItems for each row if current user is not authorized i.e. Member", () => {
      const props = {
        currentOrgRole: 2,
      };
      component = setUp(props, {});
      const body = component.find(TableBody);
      const rows = body.find(StyledTableRow);
      rows.forEach((r) => {
        const menu = r.find(Menu);
        const menuItems = menu.find(MenuItem);
        const rename = menuItems.findWhere((i) => i.text() === "Rename");
        expect(rename.length).toBe(0);
        const del = menuItems.findWhere((i) => i.text() === "Delete");
        expect(del.length).toBe(0);
      });
    });

    describe("View Detail Button Click", () => {
      let detail;
      beforeEach(() => {
        const props = {
          organizationGroups,
        };
        component = setUp(props, {});
        detail = findByTestAttr(component, 'viewDetail').first();
      });

      it("shouldn't render Group-list-container", () => {
        detail.props().onClick();
        expect(findByTestAttr(component, "group-list-container").length).toBe(
          0
        );
      });

      it("should render GroupInfo Component", () => {
        detail.props().onClick();
        expect(component.find(GroupInfo).length).toBe(1);
      });

      it("GroupInfo Component handleBack event", () => {
        detail.props().onClick();
        let gf = component.find(GroupInfo)
        gf.props().handleBack()
        gf = component.find(GroupInfo)
        expect(gf.length).toBe(0);
      });
    });
    describe("Job Menu Click Event", () => {
      let detail;
      beforeEach(() => {
        const props = {
          organizationGroups,
        };
        component = setUp(props, {});
        detail = findByTestAttr(component, 'job-menu').first();
      });

      it("should render GroupInfo Component", () => {
        detail.props().onClick({ currentTarget: "test" });
      });
    });

    it("it should open Add membr pop up with edit set true as prop on Rename Button Click", () => {
      const props = {
        currentOrgRole: 0,
        organizationGroups,
      };
      component = setUp(props, {});
      const rename = findByTestAttr(component, 'rename').first();
      rename.props().onClick();
      const addGroupPopup = component.find(AddGroupPopup);
      expect(addGroupPopup.length).toBe(1);
    });

    it("Add member pop up handleAgree call with edit true", () => {
      const props = {
        currentOrgRole: 0,
        organizationGroups,
      };
      component = setUp(props, {});
      const rename = findByTestAttr(component, 'rename').first();
      rename.props().onClick();
      const addGroupPopup = component.find(AddGroupPopup);
      addGroupPopup.props().handleAgree()
      expect(updateOrgGroup).toHaveBeenCalled();
    });

    it("Add member pop up handleDisAgree call with edit false", () => {
      const props = {
        currentOrgRole: 0,
        organizationGroups,
      };
      component = setUp(props, {});
      const rename = findByTestAttr(component, 'rename').first();
      rename.props().onClick();
      const addGroupPopup = component.find(AddGroupPopup);
      addGroupPopup.props().handleDisagree()
    });

    it("it should open delete pop up on Delete Button Click", () => {
      const props = {
        currentOrgRole: 0,
        organizationGroups,
      };
      component = setUp(props, {});
      const del = findByTestAttr(component, 'delete').first();
      del.props().onClick();
      expect(component.find(ConfirmDeletePopup).length).toBe(1);
    });

    it("ConfirDeletButtonPopup handleAgree click", () => {
      const props = {
        currentOrgRole: 0,
        organizationGroups,
      };
      component = setUp(props, {});
      const del = findByTestAttr(component, 'delete').first();
      del.props().onClick();
      const confirm = component.find(ConfirmDeletePopup)
      confirm.props().handleAgree()
      expect(deleteOrgGroup).toHaveBeenCalled();
    });

    it("ConfirDeletButtonPopup handleDisagree click", () => {
      const props = {
        currentOrgRole: 0,
        organizationGroups,
      };
      component = setUp(props, {});
      const del = findByTestAttr(component, 'delete').first();
      del.props().onClick();
      let confirm = component.find(ConfirmDeletePopup)
      confirm.props().handleDisAgree()
      confirm = component.find(ConfirmDeletePopup)
      expect(confirm.length).toBe(0);
    });

    it("should render Rename and Delete MenuItems for each row if current user is authorized i.e. Admin/Owner", () => {
      const props = {
        currentOrgRole: 0,
      };
      component = setUp(props, {});
      const body = component.find(TableBody);
      const rows = body.find(StyledTableRow);
      rows.forEach((r) => {
        const menu = r.find(Menu);
        const menuItems = menu.find(MenuItem);
        const rename = menuItems.findWhere((i) => i.text() === "Rename");
        expect(rename.length).toBeGreaterThanOrEqual(1);
        const del = menuItems.findWhere((i) => i.text() === "Delete");
        expect(del.length).toBeGreaterThanOrEqual(1);
      });
    });
  });
});
