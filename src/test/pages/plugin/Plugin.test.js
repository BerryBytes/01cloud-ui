import React from "react";
import { Plugin } from "../../../pages/plugin/Plugin";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { TableContainer, TableHead } from "@material-ui/core";
import { StyledTableCell } from "../../../components/styledtabelcell/StyledTabelCell";
import { MockData } from "../../../constants/mockData"
configure({ adapter: new Adapter() });

const fetchPlugins = jest.fn();
const deletePlugin = jest.fn();
const removePluginFromOrg = jest.fn();
const addPluginToOrg = jest.fn();
const addPluginsToOrg = jest.fn();
const updateBreadcrumb = jest.fn();

const pluginList = [
    {
        id: 95,
        createdat: "2021-05-19T11:40:46.860074Z",
        UpdatedAt: "2021-07-19T06:15:01.73999Z",
        DeletedAt: null,
        name: "helm chart",
        description:
            "Helm Charts are simply Kubernetes YAML manifests combined into a single package that can be advertised to your Kubernetes clusters",
        source_url: "https://helm.sh/",
        image:
            "https://api.test.01cloud.dev/uploads/image/svg+xml/89a5cf39-d9fa-477f-8941-f83df60d5235.svg",
        active: true,
        support_ci: true,
        min_cpu: 100,
        min_memory: 128,
        is_add_on: false,
        service_detail: null,
        AddOns: null,
        attributes: "",
        Categories: [],
        installed: true,
    },
    {
        id: 1,
        createdat: "2020-04-29T01:40:32.698131Z",
        UpdatedAt: "2021-07-21T03:53:23.014705Z",
        DeletedAt: null,
        name: "wordpress",
        description:
            "Building stunning WordPress websites has never been easier. Take it for a test drive! Find out why Divi has become the most popular WordPress Theme in the world.",
        source_url: "https://wordpress.com/",
        image:
            "https://api.test.01cloud.dev/uploads/image/png/a7a7932f-cbd1-4d10-91f5-c677799510ae.png",
        active: true,
        support_ci: false,
        min_cpu: 100,
        min_memory: 128,
        is_add_on: false,
        service_detail: null,
        AddOns: null,
        attributes: "",
        Categories: [],
        installed: false,
    },
];

const organizationInfo = MockData.organizationInfo;

const cells = [
    {
        name: "select-all-cell",
    },
    {
        name: "image-cell",
    },
    {
        name: "name-cell",
    },
    {
        name: "description-cell",
    },
    {
        name: "ci-cell",
    },
    {
        name: "empty-cell",
    },
]

const setup = () => {
    let props = {
        deletingPlugin: false,
        creatingPlugin: false,
        fetchingPlugins: false,
        fetchPlugins,
        deletePlugin,
        removePluginFromOrg,
        addPluginToOrg,
        addPluginsToOrg,
        updateBreadcrumb,
        pluginList: pluginList,
        organizationInfo: organizationInfo,
    };
    const component = shallow(<Plugin t={() => ""} classes={{}} {...props} />);
    component.setState({
        searchText: ""
    })
    return component
};

describe("Plugin Component", () => {
    let component;
    beforeEach(() => {
        component = setup({});
    });

    it("should render main container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render title text", () => {
        const wrapper = findByTestAttr(component, "title-text")
        expect(wrapper.length).toBe(1)
    })

    it("should render search text", () => {
        const wrapper = findByTestAttr(component, "search-text")
        expect(wrapper.length).toBe(1)
    })

    it("should render search text with correct value", () => {
        const wrapper = findByTestAttr(component, "search-text")
        expect(wrapper.props().value).toBe("")
    })

    it("search text change event", () => {
        let wrapper = findByTestAttr(component, "search-text")
        expect(wrapper.props().value).toBe("")
        wrapper.props().onChange({
            target: {
                value: "search"
            }
        })
        wrapper = findByTestAttr(component, "search-text")
        expect(wrapper.props().value).toBe("search")
    })

    it("should render add plugin button", () => {
        const wrapper = findByTestAttr(component, "add-plugin-button")
        expect(wrapper.length).toBe(1)
    })

    it("add plugin button click event should call handleAddPlugin", () => {
        const handleAddPlugin = jest.fn()
        component.instance().handleAddPlugin = handleAddPlugin
        let wrapper = findByTestAttr(component, "add-plugin-button")
        wrapper.props().onClick()
        expect(handleAddPlugin).toHaveBeenCalled()
    })

    it("add plugin button click event should set addPluginsPopup to true", () => {
        let wrapper = findByTestAttr(component, "add-plugin-button")
        expect(component.state().addPluginsPopup).toBe(false)
        wrapper.props().onClick()
        expect(component.state().addPluginsPopup).toBe(true)
    })

    it("should render TableContainer", () => {
        const wrapper = component.find(TableContainer)
        expect(wrapper.length).toBe(1)
    })

    it("should render StyledTableCell inside header", () => {
        const head = component.find(TableHead)
        const headercells = head.find(StyledTableCell)
        expect(headercells.length).toBe(4)
    })

    describe("Header cells", () => {
        let head
        beforeEach(() => {
            head = component.find(TableHead)
        })

        cells.forEach((cell) => {
            if(cell.name === 'image-cell' || cell.name === 'name-cell'){
                it(`should render ${cell.name}`, () => {
                    const field = findByTestAttr(head, cell.name)
                    expect(field.length).toBe(0)
                })
            }
            else{
                it(`should render ${cell.name}`, () => {
                    const field = findByTestAttr(head, cell.name)
                    expect(field.length).toBe(1)
                })
            }
        })
    })

    it("should render TableRow of length 0 if search is empty", () => {
        component.setProps({
            ...component.props,
            pluginList,
            organizationInfo
        })
        const rows = findByTestAttr(component, "plugin-rows")
        expect(rows.length).toBe(0)
    })
    it("should render plugin checkbox", () => {
        component.setState({toInstallPlugins:[pluginList[0]]})
        component.setProps({
            ...component.props,
            pluginList,
            organizationInfo
        })
        const rows = findByTestAttr(component, "plugin-rows")
        rows.forEach((r, i)=> {
            const check = findByTestAttr(r, "plugin-checkbox")
            expect(check.length).toBe(1)
            check.props().onChange({target:{checked:true}},pluginList[i])
            expect(component.state().toInstallPlugins).toContain(pluginList[i].id)

            check.props().onChange({target:{checked:false}},pluginList[i])

        })
    })

    it("should render plugin image", () => {
        component.setProps({
            ...component.props,
            pluginList,
            organizationInfo
        })
        const rows = findByTestAttr(component, "plugin-rows")
        rows.forEach(r => {
            const check = findByTestAttr(r, "plugin-image")
            expect(check.length).toBe(1)
        })
    })
    it("should render BackdropLoader if plugin is being deleted", ()=>{
        component.setProps({deletingPlugin : true})
        const wrapper = findByTestAttr(component, "backdrop-delete")
        expect(wrapper.length).toBe(1)

    })
    it("should render BackdropLoader if plugin is being created", ()=>{
        component.setProps({creatingPlugin : true})
        const wrapper = findByTestAttr(component, "backdrop-create")
        expect(wrapper.length).toBe(1)

    })
    it("should render BackdropLoader if plugin is being fetched", ()=>{
        component.setProps({fetchingPlugins : true})
        const wrapper = findByTestAttr(component, "backdrop-fetch")
        expect(wrapper.length).toBe(1)

    })
    it("should render icon Button", () =>{
        component.setState({currentPlugin:null})
        component.setProps({ 
            ...component.props,
             pluginList,
             organizationInfo
            })
        const pluginRows = findByTestAttr(component, "plugin-rows")
        pluginRows.forEach((r,i) => {
            if(pluginList[i].installed){
                const iconButton = findByTestAttr(r, "icon-button")
                expect(iconButton.length).toBe(1)
                iconButton.props().onClick({})
                expect(component.state().addRemovePluginPopUp).toBe(true)
                expect(component.state().currentPlugin).toBe(pluginList[i])
            }
        })

    })
    it("should update state on category select", () =>{
        const select= findByTestAttr(component, "select")
        select.props().onChange({target:{value:"template"}})
        expect(component.state().support_ci).toBe("template")
    })

    it("should render ConfirmActionPopup and on handleDisagree set currentPlugin to empty", () =>{
        component.setState({addRemovePluginPopUp:true})
        const confirmPopup = findByTestAttr(component, "confirm-popup")
        confirmPopup.props().handleDisAgree()
        expect(component.state().addRemovePluginPopUp).toBe(false)
        expect(component.state().currentPlugin).toBe(null)
    })

    it("should render ConfirmActionPopup and call handleAgree", () =>{
        component.setState({addRemovePluginPopUp:true,currentPlugin:pluginList[0]})
        const confirmPopup = findByTestAttr(component, "confirm-popup")
        confirmPopup.props().handleAgree()
        
        component.setState({addRemovePluginPopUp:true,currentPlugin:pluginList[1]})
        confirmPopup.props().handleAgree()

        expect(component.state().addRemovePluginPopUp).toBe(false)
        expect(component.state().currentPlugin).toBe(null)
    })

    it("should call handleDisAgree and update state addPluginsPopup from true to false", () =>{
        component.setState({addPluginsPopup:true})
        const confirmPopup = findByTestAttr(component, "confirm")
        confirmPopup.props().handleDisAgree()
        expect(component.state().addPluginsPopup).toBe(false)
    })

    it("should render ConfirmActionPopup and call handleAgree", () =>{
        component.setState({addPluginsPopup:true})
        const confirmPopup = findByTestAttr(component, "confirm")
        confirmPopup.props().handleAgree()
        expect(component.state().addPluginsPopup).toBe(false)
        expect(component.state().toInstallPlugins).toEqual([])
        expect(component.state().selectAll).toBe(false)
    })

    it("should render checkBox and call handleSelectAll  ", () =>{
        component.setProps({ 
            ...component.props,
             pluginList,
             organizationInfo
            })
        const selectAll = findByTestAttr(component, "select-all-checkbox")
        selectAll.props().onChange({target:{checked:true}})
        expect(component.state().selectAll).toBe(true)

        selectAll.props().onChange({target:{checked:false}})
        selectAll.props().onChange({target:{checked:false}})
        expect(component.state().toInstallPlugins).toEqual([])
    })

});
