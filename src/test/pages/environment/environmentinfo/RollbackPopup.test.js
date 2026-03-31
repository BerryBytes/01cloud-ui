import React from "react";
import { RollbackPopup } from "../../../../pages/environment/environmentinfo/RollbackPopup";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import {
  Dialog,
  FormControl,
  Select,
  MenuItem
} from "@material-ui/core";
import { findByTestAttr } from "../../../../helpers/utils";
import { act } from "react-dom/test-utils";

configure({ adapter: new Adapter() });

const fetchBuildImages = jest.fn();
const clearRollbackPopupInfo = jest.fn();
const handleDisAgree = jest.fn();
const handleImageChange = jest.fn();
const handleAgree = jest.fn();

const setUp = (props = {}, state) => {

  const initialProps = {
    envId:"1",
    open:true,
    fetchingBuildImages: true,
    fetchBuildImages,
    clearRollbackPopupInfo,
    handleDisAgree,
    handleImageChange,
    handleAgree,
    ...props
  }

  const component = shallow( <RollbackPopup classes={{}} t={() => ""} {...initialProps}/>);
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

describe("RollbackPopup", () => {

  let component;
  beforeEach(() => {
      component = setUp();
  })

  it("for component will receive props",()=>{
    component = setUp({envId:null})
    component.setProps({open:true, envId:"1"})
  })

  it("for component will unmount",()=>{
    component.unmount();
    expect(clearRollbackPopupInfo).toHaveBeenCalled();
  })

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "rollbackPopupContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render Dialog", () => {
    const wrapper = component.find(Dialog);
    expect(wrapper.length).toBe(1);
  });

  it("rendering icon button ", () => {
    const iconBtn = findByTestAttr(component, "icon-button");
    expect(iconBtn.length).toBe(1);
  })

  it("iconButton onClick ", ()=>{
    const iconBtn = findByTestAttr(component, "icon-button");
    iconBtn.props().onClick();
    expect(handleDisAgree).toHaveBeenCalled();
  })

  it("should disable Rollback button in case of invalid option", () => {
    const state = {
      selectedImage: "Select Image",
    };
    component = setUp({}, state);
    const wrapper = findByTestAttr(component, "rollbackButton");
    const disabled = wrapper.props().disabled;
    expect(disabled).toBe(true);
  });

  describe("Have Props", () => {
    const buildImages = {data: [
      {
        "author": "Laxmikanth Kande",
        "created_at": "2020-11-24T06:09:16Z",
        "repository_name": "gcr.io/zerone-devops-labs/zerone-949-2611",
        "repository_tag": "8b675f2186399f6b95d04dcdda16bd96de95a65c"
      },
      {
        "author": "Laxmikanth Kande",
        "created_at": "2020-11-24T06:09:08Z",
        "repository_name": "gcr.io/zerone-devops-labs/zerone-949-2611",
        "repository_tag": "8b675f2186399f6b95d04dcdda16bd96de95a65b"
      }
    ]};
    beforeEach(() => {
      const props = {
        buildImages,
      };
      component = setUp(props);
    });

    it("should render FormControl Options ", () => {
      const wrapper = component.find(FormControl);
      expect(wrapper.length).toBe(1);
    });

    it("should render Select", () => {
      const wrapper = component.find(Select);
      expect(wrapper.length).toBe(1);
    });

    it("select component onChange ", () =>{
      const wrapper = component.find(Select);
      act(() => {
        wrapper.props().onChange({ target: { value: 'Select Image' } })
         })   
         expect(component.state().selectedImage).toBe('Select Image');
    })

    it("select component onChange ", () =>{
      const wrapper = component.find(Select);
      act(() => {
        wrapper.props().onChange({ target: { value: '' } })
         })   
         expect(component.state().selectedImage).toBe('');
    })

    it("should render Select menu items", () => {
      const wrapper = component.find(MenuItem);
      expect(wrapper.length).toBe(buildImages.data.length + 1);
    });

    describe("Have current repository_image as prop", () => {
      beforeEach(() => {
        const props = {
          buildImages: buildImages,
          repository_image: { Tag: "8b675f2186399f6b95d04dcdda16bd96de95a65c" },
        };
        component = setUp(props);
      });
      it("should render one MenuItem disabled ", () => {
        const wrapper = component.find(MenuItem);
        let counter = 0;
        wrapper.map(item => {
          if(item.props().disabled)
            counter += 1
        })
        
        expect(counter).toBe(1);
      });
    });

    describe("Button Click", () => {
      it("should call onClick when 'Rollback' button is clicked", () => {
        const wrapper = findByTestAttr(component, "rollbackButton");
        act(() => {
          wrapper.props().onClick();
           });
           expect(component.state().confirmPopup).toBe(true);
      });
      
      it("confirmAction-popup should render",()=>{
        component.setState({confirmPopup:true});
        const confirmAction = findByTestAttr(component, "confirmAction-popup");
        expect(confirmAction.length).toBe(1);
      });

      it("confirmAction-popup should render",()=>{
        component.setState({confirmPopup:true});
        const confirmAction = findByTestAttr(component, "confirmAction-popup");
        confirmAction.props().handleAgree();
        component.state({confirmPopup:false});
      });

      it("confirmAction-popup should render",()=>{
        component.setState({confirmPopup:true});
        const confirmAction = findByTestAttr(component, "confirmAction-popup");
        confirmAction.props().handleDisAgree();
        component.state({confirmPopup:false})
      });
    });
  });
});
