import {
  Button,
  TableBody,
  TableContainer,
  TableHead,
} from "@material-ui/core";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import AddGroupPopup from "../../../../../components/addgrouppopup/AddGroupPopup";
import ConfirmActionPopup from "../../../../../components/confirmactionpopup/ConfirmActionPopup";
import { findByTestAttr } from "../../../../../helpers/utils";
import { GroupInfo } from "../../../../../pages/organization/organizationinfo/groupstab/GroupInfo";
import { TableCellStyled as StyledTableCell, StyledTableRow } from '../../../../../components/styledtabelcell/StyledTabelCell';
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../../../i18n";
import createStore from "../../../../../redux/createStore";
import { Provider } from "react-redux";
configure({ adapter: new Adapter() });

const deleteMemberFromGroup = jest.fn()

const setUp = (props = {}) => {
  const newProps = {
    match: {
      params: {},
    },
    group: {},
    organizationInfo: {},
    groupInfo: {},
    currentOrgRole: null,
    fetchingOrgInfo: false,
    addingMember: false,
    deletingMember: false,
    gettingGroupInfo: false,
    handleBack: jest.fn(),
    getOrgInfo: jest.fn(),
    addMemberToGroup: jest.fn(),
    deleteMemberFromGroup,
    getGroupInfo: jest.fn(),
    ...props,
  };
  const component = shallow(
    <GroupInfo classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

const groupInfo = {
  createdat: "2020-09-17T08:25:12.291746Z",
  DeletedAt: null,
  Description: "",
  id: 9,
  members: [
    {
      createdat: "2021-02-02T11:02:37.319422Z",
      DeletedAt: null,
      id: 195,
      UpdatedAt: "2021-02-02T11:02:37.319422Z",
      active: true,
      company: "berryBytes",
      designation: "Developer",
      email: "pP972276@gmail.com",
      email_verified: true,
      first_name: "Sanjeev",
      last_name: "Roka",
    },
    {
      createdat: "2020-05-09T09:44:34.143166Z",
      DeletedAt: null,
      id: 69,
      UpdatedAt: "2021-01-22T11:27:09.547497Z",
      active: true,
      company: "BerryBytes",
      email: "mesanjeevroka@gmail.com",
      email_verified: true,
      first_name: "Sanzv",
      is_admin: true,
      last_name: "Roka",
    },
  ],
  Name: "g5",
  UpdatedAt: "2020-09-17T08:25:12.291746Z",
  organization_id: 25,
};

const addMemberToGroup = jest.fn()

describe("GroupInfo", () => {
  let component
  beforeEach(() => {
    component = setUp({
      addMemberToGroup,
      deleteMemberFromGroup
    });
  })

  it("mount event", () => {
    const props = {
      groupInfo: {
        Name: "name"
      },
      currentOrgRole: {
        name: "Admin"
      },
      getGroupInfo: jest.fn(),
      clearGroupInfo: jest.fn(),
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>
          <GroupInfo classes={{}} t={() => ""} {...props} />
        </I18nextProvider>
      </Provider>
    );
  })

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "group-info-container");
    expect(wrapper.length).toBe(1);
  });

  it("should render group Name", () => {
    const wrapper = findByTestAttr(component, "group-name");
    expect(wrapper.length).toBe(1);
  });

  it("should render member list container", () => {
    const wrapper = findByTestAttr(component, "member-list-container");
    expect(wrapper.length).toBe(1);
  });

  it("shouldn't render add-mmber button without enough role ", () => {
    const wrapper = findByTestAttr(component, "add-member-button");
    expect(wrapper.length).toBe(0);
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

  it("should render groups table with atleast 4 TableRow", () => {
    const wrapper = component.find(TableContainer);
    const head = wrapper.find(TableHead);
    const rows = head.find(StyledTableRow);
    const row = rows.find(StyledTableCell);
    expect(row.length).toBe(3);
  });

  it("should render Add Member Button for Admin/Owner", () => {
    const props = {
      currentOrgRole: 1,
    };
    component = setUp(props, {});
    const wrapper = findByTestAttr(component, "add-member-button");
    expect(wrapper.length).toBe(1);
  });

  it("should render Add Member Button click", () => {
    const props = {
      currentOrgRole: 1,
    };
    component.setProps(props)
    const wrapper = findByTestAttr(component, "add-member-button");
    const btn = wrapper.find(Button)
    btn.props().onClick()
    const addGroup = component.find(AddGroupPopup)
    expect(addGroup.props().open).toBe(true);
  });

  it("should open pop up on Add Member Click", () => {
    const props = {
      currentOrgRole: 1,
    };
    component.setProps(props)
    const addMember = findByTestAttr(component, "add-member-button");
    addMember.simulate("click");
    const addComp = component.find(AddGroupPopup);
    expect(addComp.length).toBe(1);
    expect(addComp.props().member).toBe(true);
  });

  it("AddGroup Popup handleAgree", () => {
    const props = {
      currentOrgRole: 1,
    };
    component.setProps(props);
    const addMember = findByTestAttr(component, "add-member-button");
    addMember.simulate("click");
    const addComp = component.find(AddGroupPopup);
    addComp.props().handleAgree()
    expect(addMemberToGroup).toHaveBeenCalled();
  });

  it("AddGroup Popup handleDisAgree", () => {
    const props = {
      currentOrgRole: 1,
    };
    component.setProps(props);
    const addMember = findByTestAttr(component, "add-member-button");
    addMember.simulate("click");
    let addComp = component.find(AddGroupPopup);
    addComp.props().handleDisagree()
    addComp = component.find(AddGroupPopup);
    expect(addComp.props().open).toBe(false);
  });

  it("shouldn't render Add Group Button for Member", () => {
    const props = {
      currentOrgRole: 2,
    };
    component = setUp(props, {});
    const wrapper = findByTestAttr(component, "add-member-button");
    expect(wrapper.length).toBe(0);
  });

  describe("With groupInfo as props", () => {
    beforeEach(() => {
      const props = {
        groupInfo: groupInfo,
        deleteMemberFromGroup
      };
      component = setUp(props, {});
    });

    it("should render rows for each members in a group", () => {
      const body = component.find(TableBody).first();
      const rows = body.find(StyledTableRow);
      expect(rows.length).toBe(groupInfo?.members?.length);
    });

    it("shouldn't render Delete Icon for the row if current user is not authorized", () => {
      const props = {
        currentOrgRole: 2,
        groupInfo: groupInfo,
      };
      component = setUp(props, {});
      const body = component.find(TableBody);
      const rows = body.find(StyledTableRow);
      rows.forEach((r) => {
        const del = findByTestAttr(r, "delete-icon");
        expect(del.length).toBe(0);
      });
    });

    it("should render Delete Icon for the row if current user is  authorized", () => {
      const props = {
        currentOrgRole: 0,
        groupInfo,
      };
      component = setUp(props, {});
      const body = component.find(TableBody);
      const rows = body.find(StyledTableRow);
      rows.forEach((r) => {
        const del = findByTestAttr(r, "delete-icon");
        expect(del.length).toBeGreaterThanOrEqual(1);
      });
    });

    it("it should open Confirm Action pop up on Delete icon Click", () => {
      const props = {
        currentOrgRole: 0,
        groupInfo,
      };
      component = setUp(props, {});
      const body = component.find(TableBody);
      const row = body.find(StyledTableRow).first();
      const del = findByTestAttr(row, "delete-icon").first();
      del.props().onClick();
      expect(component.find(ConfirmActionPopup).length).toBe(1);
    });

    it("confirmActionPopup handleAgree event", () => {
      const props = {
        currentOrgRole: 0,
        groupInfo,
      };
      component = setUp(props, {});
      const body = component.find(TableBody);
      const row = body.find(StyledTableRow).first();
      const del = findByTestAttr(row, "delete-icon").first();
      del.props().onClick();
      const action = component.find(ConfirmActionPopup)
      action.props().handleAgree()
      expect(deleteMemberFromGroup).toHaveBeenCalled();
    });

    it("confirmActionPopup handleDisAgree event", () => {
      const props = {
        currentOrgRole: 0,
        groupInfo,
      };
      component = setUp(props, {});
      const body = component.find(TableBody);
      const row = body.find(StyledTableRow).first();
      const del = findByTestAttr(row, "delete-icon").first();
      del.props().onClick();
      let action = component.find(ConfirmActionPopup)
      action.props().handleDisAgree()
      action = component.find(ConfirmActionPopup)
      expect(action.props().open).toBe(false);
    });
  });
});
