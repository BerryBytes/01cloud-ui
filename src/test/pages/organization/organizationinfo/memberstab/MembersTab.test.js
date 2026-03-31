import {
  Button,
  TableBody,
  TableContainer,
  TableHead,
} from "@material-ui/core";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import CustomButton from "../../../../../components/custombutton/CustomButton";
import { findByTestAttr } from "../../../../../helpers/utils";
import { MembersTab} from "../../../../../pages/organization/organizationinfo/memberstab/MembersTab";
import { StyledTableCell, StyledTableRow } from '../../../../../components/styledtabelcell/StyledTabelCell';
import { MockData } from "../../../../../constants/mockData"

configure({ adapter: new Adapter() });

const setUp = (props = {}) => {
  const newProps = {
    match: {
      params: {},
    },
    organizationInfo: null,
    fetchingOrgInfo: false,
    addingMember: false,
    editingMember: false,
    deletingMember: false,
    currentOrgRole: null,
    userDetails: null,
    getOrgInfo: jest.fn(),
    addMemberToOrg: jest.fn(),
    editMemberToOrg: jest.fn(),
    deleteMember: jest.fn(),
    ...props,
  };
  const component = shallow(
    <MembersTab classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

const organizationInfo = MockData.organizationInfo;

const userDetails = {
  createdat: "2020-05-22T06:17:41.391137Z",
  deletedat: null,
  id: 90,
  apdatedat: "2020-12-31T07:44:35.744747Z",
  active: true,

  company: "Berrybytes",
  designation: "Jr Software Developer",
  email: "sanjeev.roka@nepallink.net",
  email_verified: true,

  first_name: "Sanjeev",
  image:
    "https://api.test.01cloud.dev/uploads/image/jpeg/363d6731-16f0-49c0-b19e-39a6175556ed.jpeg",
  is_admin: true,

  last_name: "Roka",
};

describe("OrganizationInfo", () => {
  let component = setUp({});

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "membersTabContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render members table without errors", () => {
    const wrapper = component.find(TableContainer);
    expect(wrapper.length).toBe(1);
  });

  it("should render members table with 1 TableHead", () => {
    const wrapper = component.find(TableContainer);
    const head = wrapper.find(TableHead);
    expect(head.length).toBe(1);
  });

  it("should render members table with atleast 4 StyledTableRow for member", () => {
    const wrapper = component.find(TableContainer);
    const head = wrapper.find(TableHead);
    const rows = head.find(StyledTableRow);
    const row = rows.find(StyledTableCell);
    expect(row.length).toBe(4);
  });

  it("should render actions column for Owner/Admin role", () => {
    const props = {
      currentOrgRole: 1,
    };
    component = setUp(props, {});
    const action = findByTestAttr(component,'action');
    expect(action.length).toBeGreaterThanOrEqual(1);
  });

  it("should render Add Member Button for Admin/Owner", () => {
    const props = {
      currentOrgRole: 1,
    };
    component = setUp(props, {});
    const wrapper = component.find(Button);
    expect(wrapper.length).toBe(1);
  });

  it("shouldn't render Add Member Button for Member", () => {
    const props = {
      currentOrgRole: 2,
    };
    component = setUp(props, {});
    const wrapper = component.find(CustomButton);
    expect(wrapper.length).toBe(0);
  });

  describe("Wih organization Info as props", () => {
    let comp;
    beforeEach(() => {
      const props = {
        organizationInfo,
      };
      comp = setUp(props, {});
    });

    it("should render rows for each member and the owner", () => {
      const body = comp.find(TableBody);
      const rows = body.find(StyledTableRow);
      expect(rows.length).toBe(organizationInfo.members?.length + 1);
    });
  });

  it("should render BackdropLoader if member is being added", () => {
    component.setProps({ addingMember: true})
    const wrapper = findByTestAttr(component, "adding-backdrop")
    expect(wrapper.length).toBe(1)
   })

   it("should render BackdropLoader if member is being edited", () => {
    component.setProps({ editingMember: true})
    const wrapper = findByTestAttr(component, "editing-backdrop")
    expect(wrapper.length).toBe(1)
   })

   it("should render BackdropLoader if member is being deleted", () => {
    component.setProps({ deletingMember: true})
    const wrapper = findByTestAttr(component, "delete-backdrop")
    expect(wrapper.length).toBe(1)
   })

   it("should render BackdropLoader if organization info is being fetched", () => {
    component.setProps({ fetchingOrgInfo: true})
    const wrapper = findByTestAttr(component, "fetch-backdrop") 
    expect(wrapper.length).toBe(1)
   })

   it("should call addMemberAgreeHandler on AddMemberPopup", () =>{
    component.setProps({currentOrgRole: 1, userDetails:userDetails, organizationInfo:organizationInfo})
    const addMember = findByTestAttr(component, "add-member")
    addMember.props().onClick()

    let addMemberPopup = findByTestAttr(component, "member-popup")
    addMemberPopup.props().handleAgree("test@gmail.com", "admin")

    const rows = findByTestAttr(component, "rows")
    rows.forEach((r) => {
        const editMember = findByTestAttr(r, "edit-user")
        expect(editMember.length).toBe(1)
        editMember.props().onClick()
        addMemberPopup = findByTestAttr(component, "member-popup")
        addMemberPopup.props().handleAgree("test@gmail.com", "admin")
    })
   })

   it("should call addMemberDisagreeHandler on AddMemberPopup", () =>{
    component.setProps({currentOrgRole: 1})
    const addMember = findByTestAttr(component, "add-member")
    addMember.props().onClick()

    const addMemberPopup = findByTestAttr(component, "member-popup")
    addMemberPopup.props().handleDisagree()
   })

  it("should call handleAddMember on Add member button click", () =>{
    component.setProps({currentOrgRole: 1})
    const addMember = findByTestAttr(component, "add-member")
    addMember.props().onClick()
    
  })
  it("should call handleEditUser on Edit member button click", () =>{
    component.setProps({currentOrgRole: 1, userDetails:userDetails, organizationInfo:organizationInfo})
    const rows = findByTestAttr(component, "rows")
    rows.forEach((r) => {
        const editMember = findByTestAttr(r, "edit-user")
        expect(editMember.length).toBe(1)
        editMember.props().onClick()
    })
    
  })
  it("should call handleDeleteUser on Delete member button click", () =>{
    component.setProps({currentOrgRole: 1, userDetails:userDetails, organizationInfo:organizationInfo})
    const rows = findByTestAttr(component, "rows")
    rows.forEach((r) => {
        const deleteMember = findByTestAttr(r, "delete-user")
        expect(deleteMember.length).toBe(1)
        deleteMember.props().onClick()
    })
    
  })

  it("should call handleLeave on Leave org click", () =>{
    component.setProps({ userDetails:{...userDetails, id: 3}, organizationInfo:organizationInfo})
    const rows = findByTestAttr(component, "rows")
    rows.forEach((r,i) => {
       if(organizationInfo.members[i].user.id === 3){
        const leaveButton = findByTestAttr(r, "leave-button")
        expect(leaveButton.length).toBe(1)
        leaveButton.props().onClick()
       }
    })
    
  })
  it("should call deleteMemberDisagreeHandler on ConfirmActionPopup", () =>{
    const confirmPopup = findByTestAttr(component, "confirm-popup")
    confirmPopup.props().handleDisAgree()
   })

   it("should call deleteMemberAgreeHandler on ConfirmActionPopup", () =>{
    const confirmPopup = findByTestAttr(component, "confirm-popup")
    confirmPopup.props().handleAgree()
   })

   it("should call leaveAgreeHandler on ConfirmActionPopup", () =>{
    const confirmPopup = findByTestAttr(component, "leavePopup")
    confirmPopup.props().handleAgree()
   })
   
});
