import React from "react";
import {PluginConfigForm, PropertyItem} from "../../../components/pluginconfigform/PluginConfigForm";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import createStore from "../../../redux/createStore";
import { act } from "react-dom/test-utils";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const {store} = createStore();

const setUp = (props = {}, state) => {
    const initialProps = {
        pluginVersionConfig:{
            "keys":["root","db","master","replication","slave"],
            "properties":{"db":{"keys":["user","password","name"],
            "properties":{"name":{"description":"Name of  Database to create",
            "errorDescription":"Allowed only lowercase characters, numbers and underscore",
            "form":true,"title":"DB Name","type":"string","validation":"^[a-z0-9_]*$","value":""},
            "password":{"description":"Strong password  for a mysql user",
            "errorDescription":"Must contain at least 1 number, 1 special character, 1 uppercase and lowercase letter with 10 or more length",
            "form":true,"hidden":true,"title":"User Password","type":"string","validation":"^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d)(?=.*[^a-zA-Z0-9])(?!.*\\s).{10,}$","value":""},
            "user":{"description":"Mysql User to create","errorDescription":"Allowed only lowercase characters, numbers and underscore","form":true,
            "title":"User","type":"string","validation":"^[a-z0-9_]*$","value":"admin"}},"title":"Database Details","type":"object"},
            "master":{"properties":{"persistence":{"properties":{"size":{"title":"Storage size","type":"number","unit":"GB","value":4}},
            "type":"object"}},"title":"Master PV Details","type":"object"},"replication":{"properties":{"enabled":{"description":"Enable or disable the replication",
            "form":true,"linked_to":"slave","title":"Enable replication","type":"boolean","value":true}},
            "title":"Replication","type":"object"},
            "root":{"properties":{"password":{"description":"Mysql Root Password","errorDescription":"Must contain at least 1 number, 1 special character, 1 uppercase and lowercase letter with 10 or more length",
            "form":true,"hidden":true,"title":"Root Password","type":"string",
            "validation":"^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d)(?=.*[^a-zA-Z0-9])(?!.*\\s).{10,}$","value":""}},
            "title":"Admin Details","type":"object"},"slave":{"properties":{"persistence":{"properties":{"size":{"title":"Storage size","type":"number","unit":"GB","value":4}},"type":"object"},
            "replicas":{"errorDescription":"No enough resources to add replicas","title":"No of replications","type":"number","value":1}},
            "title":"Slave PV Details","type":"object"}},"type":"object"},
        isErrors:["secret_key"],
        initialValues:"test",
        ...props,
    }
  
    const component = shallow( <PluginConfigForm classes={{}} t={() => ""} {...initialProps}/>);

    if (state) {
      component.setState({
        ...state,
      });
    }
    return component;
  };

  describe("PluginConfigForm", () => {
    let component;
    beforeEach(() => {
        component = setUp();
    })
    
    it("should render main grid component", () => {
        const pluginConfigMain = findByTestAttr(component, "main-grid").first();
        expect(pluginConfigMain.length).toBe(1);
    })


    it("plugin confirmation on blocked", () => {
        const pluginConfigBlock = findByTestAttr(component, "pluginConfig-main").first();
        act(() => {
            pluginConfigBlock.props().isSectionBlockedEvent();
        })
    })

})

const handleValueChange = jest.fn();
const uploadFile = jest.fn();

const setUpPropertyItem = (props = {}, state) => {
    const initialProps = {
        data:{
            defaultValue: 1,
            description: undefined,
            disabled: undefined,
            errorDescription: "No enough resources to add replicas",
            fieldType: "number",
            finalField: "slave.replicas",
            isProtected: false,
            isShowPassword: false,
            items: undefined,
            itemsUrl: undefined,
            key: "replicas",
            linked_to: undefined,
            optional: undefined,
            placeholder: undefined,
            title: "No of replications",
            unit: undefined,
            validation: undefined,
            access_id:{
                finalField: "access_id",
            },
        },
        errors:["secret_key"],
        handleValueChange,
        validateEmpty: true,
        uploadFile,
        initialValues:{
            db:{
                user:"admin",
            },
            master:{
                persistence:{
                    size:4
                }
            },
            replication:{
                enabled: true
            },
            slave:{
                replicas: 1
            }
        },
        ...props,
    }
  
    const component = mount( <Provider store={store}><PropertyItem classes={{}} t={() => ""} {...initialProps}/></Provider>);
    if (state) {
      component.setState({
        ...state,
      });
    }
    return component;
  };

  describe("property item", () => {
    let component;
    beforeEach(() => {
        component = setUpPropertyItem();
    })

    it("when field value is number", ()=>{
        const fieldNumber = findByTestAttr(component, "field-number");
        expect(fieldNumber.length).toBe(1);
    })

    it("when field value is number", ()=>{
        const fieldNumber = findByTestAttr(component, "field-number");
        act(() => {
            fieldNumber.props().updateValueChange();
        })
    })

    describe("when filed type is string", () => {
        beforeEach(()=>{
            component = setUpPropertyItem({data:{fieldType:"string", 
            defaultValue:true, 
            validation:true,
        }});
        });

        it("filed on change", ()=>{
            const filedString = findByTestAttr(component, "field-string").first();
            act(() => {
                filedString.props().onChange({target:{value:"test"}});
            });
        })

    })

    it("when filed is boolean", () => {
        component = setUpPropertyItem({data:{fieldType:"boolean"}});
        const fieldBoolean = findByTestAttr(component, "switch").first();
        act(() => {
            fieldBoolean.props().onChange({target:{value:"test"}});
        })
    })

    it("when file type is file", () => {
        component = setUpPropertyItem({data: {fieldType:"file"}});
        const fieldFile = findByTestAttr(component, "field-file").first();
        act(() => {
            fieldFile.props().onChange({target:{ files: "test"}});
        })
    })

    it("when filed type is list", () => {
        component = setUpPropertyItem({data: {fieldType:"list", itemsUrl:"test"}});
        const fieldList = findByTestAttr(component, "field-list").first();
        act(() => {
            fieldList.props().onChange({target:{ value: "test"}});
        })
    })

    it("", () => {
        component = setUpPropertyItem({data: {fieldType:"list", itemsUrl:""}});
    })
  })


  



