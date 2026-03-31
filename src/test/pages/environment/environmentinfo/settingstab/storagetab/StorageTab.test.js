import React from "react";
import { Storage } from "../../../../../../pages/environment/environmentinfo/settingstab/storagetab/StorageTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { MenuItem } from "@material-ui/core";
import { act } from "react-dom/test-utils";

configure({ adapter: new Adapter() });

const createStorage = jest.fn();
const editStorage = jest.fn();
const deleteStorage = jest.fn();
const getStorage = jest.fn();
const clearStorageData = jest.fn();

var testProps = {
};
const setup = () => {
  const initialProps = {
    getStorage:jest.fn(),
    clearStorageData,
    environmentDetails:{
      id:1,
    }
  }
  const main = shallow(<Storage t={() => ""} {...testProps} {...initialProps} />);
  return main;
};

describe("Storage tab main container", () => {
    const component = setup();

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "storageMainContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render the No Storage grid if no storage has been created", () => {
    const wrapper = findByTestAttr(component, "noStorageGrid");
    expect(wrapper.length).toBe(1);
  });

  it("ADD STORAGE button should not render without the git_url", () => {
    const wrapper = findByTestAttr(component, "addStorageButton");
    expect(wrapper.length).toBe(0);
  });

  it("should render the ADD STORAGE button if git_url is available & service type is 1", () => {
    component.setProps({
      envRole:{name:"Admin"},
      environmentDetails: {
        git_url: "https://git.test.com",
        service_type: 1,
      },
      getStorage,
    });
    const wrapper = findByTestAttr(component, "addStorageButton");
    expect(wrapper.length).toBe(1);
  });
  
  it("simulating ADD STORAGE button click", () => {
    component.setProps({
      environmentDetails: {
        git_url: "https://git.test.com",
        service_type: 1,
      },
    });
    const btn = findByTestAttr(component, "addStorageButton");
    act(() => {
      btn.props().onClick({ target: { value: false } })
       });
       expect(component.state().isAddStoragePopupOpened).toBe(true);

  });

  describe("Storage cards", () => {
    beforeEach(()=>{
      component.setProps({
        envStorage: {
          storage: [
            {
              id: 264,
              createdat: "2020-12-30T08:25:34.602514Z",
              UpdatedAt: "2020-12-30T08:25:34.602514Z",
              DeletedAt: null,
              environment_id: 267,
              name: "test-storage",
              volume_name: null,
              access_modes: null,
              mount_path: "/data",
              storage_type: "default",
              attached_to: "default",
              capacity: 2048,
              used_storage: null,
              active: false,
              user_id: 673,
            },
            {
              id: 265,
              createdat: "2020-12-30T08:25:34.602514Z",
              UpdatedAt: "2020-12-30T08:25:34.602514Z",
              DeletedAt: null,
              environment_id: 267,
              name: "test-storage",
              volume_name: null,
              access_modes: null,
              mount_path: "/data",
              storage_type: "default",
              attached_to: "default",
              capacity: 2048,
              used_storage: null,
              active: false,
              user_id: 673,
            },
          ],
          manifest:[
            {
              ID: 1045,
              Message: "Fetched",
              Namespace: "zerone-3060-5176",
              Success: true,
            },
            {
              ID: 1046,
              Message: "Fetched",
              Namespace: "zerone-3060-5176",
              Success: true,
            },
          ]
        },
      });
    })

    it("should render all storage cards", () => {
      const wrapper = findByTestAttr(component, "storageGrid");
      expect(wrapper.length).toBe(2);
    });



    it("Only 1 menu option (Edit) should show for template environment", () => {
      component.setProps({
        environmentDetails: null,
        envStorage: {
          storage: [
            {
              id: 264,
              createdat: "2020-12-30T08:25:34.602514Z",
              UpdatedAt: "2020-12-30T08:25:34.602514Z",
              DeletedAt: null,
              environment_id: 267,
              name: "test-storage",
              volume_name: null,
              access_modes: null,
              mount_path: "/data",
              storage_type: "default",
              attached_to: "default",
              capacity: 2048,
              used_storage: null,
              active: false,
              user_id: 673,
            },
          ],
        },
      });
      const menuIcon = findByTestAttr(component, "storageMenuOption").at(0);
      act(() => {
        menuIcon.props().onClose({ target: { value: null } })
        });
      expect(component.state().anchorEl).toBe(null);
    });

    it("edit-label on click", ()=>{
      const editLabel = findByTestAttr(component, "edit-label").first();
      act(() => {
        editLabel.props().onClick({ target: { value: false } })
        });
      expect(component.state().isEditStoragePopUpOpen).toBe(true);
    })  

    it("Both options (Edit & Delete) should show for non-template environment", () => {
      component.setProps({
        environmentDetails: { git_url: "https://git.test.com", service_type: 1 },
        envStorage: {
          storage: [
            {
              id: 264,
              createdat: "2020-12-30T08:25:34.602514Z",
              UpdatedAt: "2020-12-30T08:25:34.602514Z",
              DeletedAt: null,
              environment_id: 267,
              name: "test-storage",
              volume_name: null,
              access_modes: null,
              mount_path: "/data",
              storage_type: "default",
              attached_to: "default",
              capacity: 2048,
              used_storage: null,
              active: false,
              user_id: 673,
            },
          ],
        },
      });
      const menuIcon = findByTestAttr(component, "storageMenuOption").at(0);
      const wrapper = menuIcon.find(MenuItem);
      expect(wrapper.length).toBe(2);
    });

    it("delete-label on click", ()=>{
      const delLabel = findByTestAttr(component, "delete-label").first();
      act(() => {
        delLabel.props().onClick({ target: { value: false } })
        });
      expect(component.state().isDeleteStoragePopUpOpen).toBe(true);
    })

    it("addStorage-popup on handle agree", () =>{
      component.setProps({
        createStorage,
      })
      const wrapper = findByTestAttr(component, "addStorage-popup");
      act(() => {
        wrapper.props().handleAgree({target:{value:true}});
      })
      expect(component.state().isAddStoragePopupOpened).toBe(false)
    });

    it("addStorage-popup on handle disagree", () =>{
      component.setProps({
        createStorage,
      })

      component.setState({isAddStoragePopupOpened:true})

      const wrapper = findByTestAttr(component, "addStorage-popup");
      act(() => {
        wrapper.props().handleDisagree({target:{value:true}});
      })
      expect(component.state().isAddStoragePopupOpened).toBe(false)
    });

    it("editStorage-popup on handle agree", () =>{
            component.setProps({
              editStorage,
      })
      component.setState({ currentStorage:  { id: 264 }})

      const wrapper = findByTestAttr(component, "editStorage-popup");
      wrapper.props().handleAgree();
      expect(editStorage).toHaveBeenCalled();
    });
    
    it("editStorage-popup on handle disagree", () => {
      component.setState({ isEditStoragePopUpOpen: true ,currentStorage: { id: 264 } })
      const _editStorage = findByTestAttr(component, "editStorage-popup");
      act(() => {
        _editStorage.props().handleDisagree({ target: { value: true } });
      })
      expect(component.state().isEditStoragePopUpOpen).toBe(false)
    });

    it("delStorage-popupon handle agree", () =>{
      component.setState({ currentStorage: { id: 264 } })
      component.setProps({
        deleteStorage,
    })
    const wrapper = findByTestAttr(component, "delStorage-popup");
    wrapper.props().handleAgree();
    expect(deleteStorage).toHaveBeenCalled();
    });

    it("delStorage-popupon on handle disagree", () =>{
      component.setState({
        isDeleteStoragePopUpOpen: true, currentStorage: {
          id: 264
        }
      })
    const delStorage = findByTestAttr(component, "delStorage-popup");
    act(() => {
      delStorage.props().handleDisAgree({target:{value:true}});
    })
      expect(component.state().isDeleteStoragePopUpOpen).toBe(false)
    });
    
    it("fetching-storage should render without error", () => {
      component.setProps({
        fetchingStorage:true,
      })
      const wrapper = findByTestAttr(component, "fetching-storage");
      expect(wrapper.length).toBe(1);
    })
  
    it("fetching-storage should render without error", () => {
      component.setProps({
        editingStorage:true,
      })
      const wrapper = findByTestAttr(component, "editing-storage");
      expect(wrapper.length).toBe(1);
    })

    it("deleting-storage should render without error", () => {
      component.setProps({
        deletingStorage:true,
      })
      const wrapper = findByTestAttr(component, "deleting-storage");
      expect(wrapper.length).toBe(1);
    })

    it("creating-storage should render without error", () => {
      component.setProps({
        creatingStorage:true,
        environmentDetails:{
          id:2,
        }
      })
      const wrapper = findByTestAttr(component, "creating-storage");
      expect(wrapper.length).toBe(1);
    })

    it("main container when unmounting", () => {
      const wrapper = findByTestAttr(component, "storageMainContainer");
      wrapper.unmount();
    });

  });
});
