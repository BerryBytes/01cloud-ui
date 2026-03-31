import React from 'react';
import { shallow, configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { ClusterPackage, ClusterInstallPopup } from '../../../../pages/cluster/clusterpackage/ClusterPackage';
import { findByTestAttr } from '../../../../helpers/utils';
import { TableHead, TableRow } from "@material-ui/core";
import { StyledTableCell } from "../../../../components/styledtabelcell/StyledTabelCell";

configure({ adapter: new Adapter() });

const setUp = (props, state) => {
    const initialProps = {
        classes: {},
        clusterDetails: { id: 10 },
        clusterPackageConfig: null,
        clusterPackageStatus: { "zerone-sealed-secrets": "not-installed" },
        installingPackage: null,
        uninstallingPackage: null,
        updatePackageList: jest.fn(),
        getClusterPackage: jest.fn(),
        installClusterPackage: jest.fn(),
        uninstallClusterPackage: jest.fn(),
        getPackageStatus: jest.fn(),
        clearClusterPackageStatus: jest.fn(),
        handlePackageFilter: jest.fn(),
        initiateInstall: jest.fn(),
        ...props
    }

    let component = shallow(<ClusterPackage {...initialProps} t={() => ""} />)
    component.setState({ ...state });
    return component;
}

const clusterPackageConfig = {
    packages: [{ "chart": "zerone/sealed-secrets", "description": "Sealed etc.", "icon": "https://avatars2.githubusercontent.com/u/34656521?s=400&v=4", "name": "contour", "namespace": "zerone-sealed-secrets", "optional": false, "title": "Sealed Secrets", "status": "not-installed"}],
    templates: [{ "name": "tiny", "packages": ["cert-manager", "contour", "dns-controller", "lb-controller", "prometheus-operator"] }, { "name": "small", "packages": ["cert-manager", "contour", "argo", "dns-controller", "prometheus-operator", "lb-controller"] }, { "name": "large", "packages": ["cert-manager", "contour", "sealed-secrets", "argo", "dns-controller", "lb-controller", "reloader", "prometheus-operator"] }]
}

const filteredPackages = [{ "chart": "zerone/sealed-secrets", "description": "Sealed", "icon": "https://avatars2.githubusercontent.com/u/34656521?s=400&v=4", "name": "sealed-secrets", "namespace": "zerone-sealed-secrets", "optional": true, "title": "Sealed Secrets", "status": "not-installed", "required_dns": true }]

const currentPackage = { "chart": "zerone/sealed-secrets", "description": "Sealed", "icon": "https://avatars2.githubusercontent.com/u/34656521?s=400&v=4", "name": "sealed-secrets", "namespace": "zerone-sealed-secrets", "optional": true, "title": "Sealed Secrets", "status": "not-installed", "required_dns": true, "needs": true }

describe('Cluster Package Component', () => {
    let component
    beforeEach(() => {
        component = setUp()
    })

    it('should render main component without errors', () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1)
    })

    it("should render componentWillReceiveProps ", () => {
        const packageConfig = { packages: [{ "chart": "zerone/sealed-secrets", "description": "Sealed etc.", "icon": "https://avatars2.githubusercontent.com/u/34656521?s=400&v=4", "name": "contour", "namespace": "zerone-sealed-secrets", "optional": false, "title": "Sealed Secrets", "status": "not-installed" }] }

        component.setProps({ clusterPackageConfig:packageConfig, clusterPackageStatus: [] })

        component.unmount()
    })

    it('should render card Header Component', () => {
        const wrapper = findByTestAttr(component, "card-header");
        expect(wrapper.length).toBe(1)
    })

    it('should not render collapes only when avatar is not clicked', () => {
        const collapseComponent = findByTestAttr(component, "collapse-content");
        expect(collapseComponent.props().in).toBe(false);
    })


    it('should render content inside the collapse without errors', () => {
        const wrapper = findByTestAttr(component, "card-content-inside-collapse");
        expect(wrapper.length).toBe(1)
    })

    it('should not render installing loader', () => {
        const wrapper = findByTestAttr(component, "installing-package");
        expect(wrapper.length).toBe(0)
    })

    it('should not render uninstalling loader', () => {
        const wrapper = findByTestAttr(component, "uninstalling-package");
        expect(wrapper.length).toBe(0)
    })

    it('should  render installing loader', () => {
        component.setProps({ installingPackage: true })
        const wrapper = findByTestAttr(component, "installing-package");
        expect(wrapper.length).toBe(1)
    })

    it('should  render uninstalling loader', () => {
        component.setProps({ uninstallingPackage: true })
        const wrapper = findByTestAttr(component, "uninstalling-package");
        expect(wrapper.length).toBe(1)
    })

    it('should not render uninstall All popup', () => {
        const wrapper = findByTestAttr(component, "uninstall-all-popup-open");
        expect(wrapper.length).toBe(0)
    })

    it('should call handleUninstallAllDisagree on uninstall All popup', () => {
        component.setState({ uninstallAllPopupOpen: true })
        const wrapper = findByTestAttr(component, "uninstall-all-popup-open");
        wrapper.props().handleDisAgree()
        expect(component.state().uninstallAllPopupOpen).toBeFalsy()
    })

    it('should not render uninstall  popup', () => {
        const wrapper = findByTestAttr(component, "uninstall-popup-open");
        expect(wrapper.length).toBe(0)
    })

    it('should not render install  popup', () => {
        const wrapper = findByTestAttr(component, "install-popup-open");
        expect(wrapper.length).toBe(0)
    })

    it('should render uninstall All popup', () => {
        component.setState({ uninstallAllPopupOpen: true })
        const wrapper = findByTestAttr(component, "uninstall-all-popup-open");
        expect(wrapper.length).toBe(1)
    })

    it('should render uninstall  popup', () => {
        component.setState({ uninstallPopupOpen: true })
        const wrapper = findByTestAttr(component, "uninstall-popup-open");
        expect(wrapper.length).toBe(1)
    })
    it('should call handleUninstallDisagree on uninstall  popup', () => {
        component.setState({ uninstallPopupOpen: true })
        const wrapper = findByTestAttr(component, "uninstall-popup-open");
        wrapper.props().handleDisAgree()
        expect(component.state().uninstallPopupOpen).toBeFalsy()
        expect(component.state().currentPackage).toBe(null)

    })

    it('should call handleUninstallAgree on uninstall  popup', () => {
        component.setState({ uninstallPopupOpen: true, currentPackage })
        const wrapper = findByTestAttr(component, "uninstall-popup-open");
        wrapper.props().handleAgree()
        expect(component.state().uninstallPopupOpen).toBeFalsy()
        expect(component.state().currentPackage).toBe(null)

        component.setState({ uninstallPopupOpen: true, currentPackage: { ...currentPackage, required_dns: false } })
        const uninstallPopup = findByTestAttr(component, "uninstall-popup-open");
        uninstallPopup.props().handleAgree()

    })

    it('should render install  popup', () => {
        component.setState({ installPopUpOpen: true })
        const wrapper = findByTestAttr(component, "install-popup-open");
        expect(wrapper.length).toBe(1)
    })

    it('should call handleInstallDisagree on installPopup', () => {
        component.setState({ installPopUpOpen: true })
        const installPopup = findByTestAttr(component, "install-popup-open");
        installPopup.props().handleDisAgree()
        expect(component.state().installPopUpOpen).toBeFalsy()
        expect(component.state().packageInstallAlert).toBe(null)
    })

    it('should call handleInstallAgree on installPopup', () => {
        component.setState({ installPopUpOpen: true })
        const installPopup = findByTestAttr(component, "install-popup-open");
        installPopup.props().handleAgree()
        expect(component.state().installPopUpOpen).toBeFalsy()
    })

    it('should not render table of packages', () => {
        component.setState({
            filteredPackages: null
        })
        const wrapper = findByTestAttr(component, "packages-container");
        expect(wrapper.length).toBe(0)
    })

    describe("should call handleUninstallAgree on uninstall  popup", () => {
        beforeEach(() => {
            component.setState({ uninstallAllPopupOpen: true })
        })
        it("when status is installed and required_dns is true", () => {
            component.setState({ filteredPackages: [{ "status": "installed", "required_dns": true }] })
            let uninstallAllPopup = findByTestAttr(component, "uninstall-all-popup-open");
            uninstallAllPopup.props().handleAgree()
            expect(component.state().uninstallPopupOpen).toBeFalsy()
            expect(component.state().currentPackage).toBe(null)
        })

        it("when status is installed and required_dns is false", () => {
            component.setState({ filteredPackages: [{ "status": "installed", "required_dns": false }] })
            const uninstallAllPopup = findByTestAttr(component, "uninstall-all-popup-open");
            uninstallAllPopup.props().handleAgree()
        })

        it("when filteredPackages is empty", () => {
            component.setState({ filteredPackages: [] })
            const uninstallAllPopup = findByTestAttr(component, "uninstall-all-popup-open");
            uninstallAllPopup.props().handleAgree()
        })
    })

    describe('when there is filtered packages data', () => {
        beforeEach(() => {
            component = setUp({

            }, {
                filteredPackages: filteredPackages
            })
        })

        it('should render table of packages', () => {
            const wrapper = findByTestAttr(component, "packages-container");
            expect(wrapper.length).toBe(1)
        })

        it("should render packages table with atleast 6 TableCell", () => {
            const wrapper = findByTestAttr(component, "packages-container");
            const head = wrapper.find(TableHead);
            const rows = head.find(TableRow);
            const row = rows.find(StyledTableCell);
            expect(row.length).toBe(6);
        });

        it("should call selectAll on onChange event in checkbox", () => {
            let checkbox = findByTestAttr(component, "check-box")
            checkbox.props().onChange({ target: { checked: true } })
            expect(component.state().selectAll).toBe(true)

            component.setState({ filteredPackages: [{ "required_dns": false, "optional": true }] })
            checkbox = findByTestAttr(component, "check-box")
            checkbox.props().onChange({ target: { checked: true } })

            checkbox = findByTestAttr(component, "check-box")
            checkbox.props().onChange({ target: { checked: false } })
            expect(component.state().currentView).toBe(null)
        })

        it("should call initiateUninstall on uninstall button click", () => {
            const pac = { ...filteredPackages, status: "installed" }
            component.setState({ filteredPackages: [{ ...pac }] })
            const iconButton = findByTestAttr(component, "icon-button")
            iconButton.props().onClick()
            expect(component.state().uninstallPopupOpen).toBeTruthy()
            expect(component.state().currentPackage).toMatchObject(pac)

        })

        it('when install button is clicked initiate install should be called', () => {
            const pac = { ...currentPackage, optional: false }
            component.setState({ filteredPackages: [{ ...pac }] })
            let install = findByTestAttr(component, "install-button");
            install.props().onClick()

            component.setState({ filteredPackages: [{ ...pac, required_dns: false }] })
            install = findByTestAttr(component, "install-button");
            install.props().onClick()

        })

        it("should call handleCheckboxChange on onchange event in checkbox ", () => {
            let check = findByTestAttr(component, "checkbox")
            check.props().onChange({ target: { checked: true } })

            component.setState({ filteredPackages: [{ "required_dns": false }] })
            check = findByTestAttr(component, "checkbox")
            check.props().onChange({ target: { checked: true } })

            check = findByTestAttr(component, "checkbox")
            check.props().onChange({ target: { checked: false } })
        })
    })

    describe('Chip Clicking', () => {
        const updatePackageList = jest.fn();
        const handlePackageFilter = jest.fn();
        const initiateInstall = jest.fn();
        const initiateUninstallAll = jest.fn()
        const disableButton = jest.fn();
        beforeEach(() => {
            component = setUp({
                updatePackageList,
                clusterPackageConfig,
                handlePackageFilter,
                initiateInstall,
                initiateUninstallAll,
                disableButton
            });
        });

        it('should call function  handlePackageFilter when mode is 1', () => {
            const tiny = findByTestAttr(component, "tiny-label");
            expect(tiny.length).toBe(1)
            tiny.props().onClick()
        })

        it('should call function  handlePackageFilter when mode is 2', () => {
            const small = findByTestAttr(component, "small-label");
            expect(small.length).toBe(1)
            small.props().onClick()
        })

        it('should call function  handlePackageFilter when mode is 3', () => {
            const large = findByTestAttr(component, "large-label");
            expect(large.length).toBe(1)
            large.props().onClick()
        })

        it('when optional of clusterPackageConfig is true', () => {
            component.setProps({clusterPackageConfig:{packages: [{...clusterPackageConfig.packages[0],optional:true}],templates: clusterPackageConfig.templates}})
            let wrapper = findByTestAttr(component, "tiny-label");
            wrapper.props().onClick();

        })

        it('when uninstall all button is clicked initiateUninstallAll should be called', () => {
            const wrapper = findByTestAttr(component, "uninstall-button");
            expect(wrapper.length).toBe(1)
            wrapper.props().onClick();
            expect(component.state().uninstallAllPopupOpen).toBeTruthy()

        })

        it('install button should be disabled no packages are installed', () => {
            component.setState({
                filteredPackages: null
            })
            const wrapper = findByTestAttr(component, "install-button");
            expect(wrapper.length).toBe(1)
            expect(wrapper.props().disabled).toBeTruthy()
        })

        it('uninstall all button should be enabled when all the packages are installed', () => {
            component.setState({
                filteredPackages: [{ "status": "installed" }]
            })
            const wrapper = findByTestAttr(component, "uninstall-button");
            expect(wrapper.length).toBe(1)
            expect(wrapper.props().disabled).toBeFalsy()
        })
    })

})

describe("ClusterInstallPopup", () =>{
    let comp 
    beforeEach(() =>{
     comp = shallow(<ClusterInstallPopup packages={[currentPackage]} packageInstallAlert= {["alert message"]} />)
    })

    it("should render Dialog component", () =>{ 
     const dialog = findByTestAttr(comp, "dialog-component")
     expect(dialog.length).toBe(1)
    })

    it("should render loader component", () =>{
        comp.setProps({loading: true})
        const loader = findByTestAttr(comp, "loader-component")
        expect (loader.length).toBe(1)
    })
})