import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { ClusterInstallPopup } from '../../../../pages/cluster/clusterpackage/ClusterPackage';
import { findByTestAttr } from '../../../../helpers/utils';
import {
    DialogTitle,
    Dialog
  } from "@material-ui/core";

configure({ adapter: new Adapter() });

const packages = [{"chart":"zerone/argo","name":"argo","required_dns":true,"set":[]}]

const setup = (props) => {
    const initialProps ={
        classes: {},
        packages: [],
        packageInstallAlert: [],
        open: false,
        ...props
    };

    let component = shallow(<ClusterInstallPopup {...initialProps} t={() => ""} />)
    return component;
}

describe('Cluster Install Popup', () => {
    let component = setup();

    it("should render Dialog component", () => {
      const wrapper = component.find(Dialog);
      expect(wrapper.length).toBe(1);
    });

    describe("Pass open as false", () => {
        it("Should pass open as false to Dialog Component", () => {
          component = setup();
          const wrapper = component.find(Dialog).first();
          expect(wrapper.props().open).toBeFalsy();
        });
    });

    describe("Pass Open as true", () => {
        const handleDisAgree = jest.fn()
        const handleAgree = jest.fn()
        beforeEach(() => {
            component = setup({
                open: true,
                packages,
                handleDisAgree,
                handleAgree
            });
        });

        it("Should pass open as true to Dialog", () => {
            const wrapper = findByTestAttr(component,'dialog-component')
            expect(wrapper.props().open).toBe(true);
        });
      
        it("should render DialogTitle", () => {
            const wrapper = component.find(DialogTitle);
            expect(wrapper.length).toBe(1);
        });

        it("should render DialogTitle text as Are you sure ? ", () => {
            const wrapper = findByTestAttr(component, "title-text");
            expect(wrapper.text()).toBe("Are you sure ? ");
        });
       
        it("on Clicking Close icon it should call close function", () => {
            const wrapper = findByTestAttr(component, "close-icon");
            expect(wrapper.length).toBe(1)
            wrapper.props().onClick();
            expect(handleDisAgree).toHaveBeenCalled()
        });

        it("should render Dialog Content text as Are you sure ? ", () => {
            const wrapper = findByTestAttr(component, "content-text");
            expect(wrapper.text()).toBe("You are going to install 1 package for cluster");
        });
       
        it("should not render when project Install Alert is empty",() => {
            component.setProps({ packageInstallAlert: []});
            const wrapper = findByTestAttr(component, "install-alert");
            expect(wrapper.length).toBe(0)
        })

        it("should render when project Install Alert is empty",() => {
            component.setProps({ packageInstallAlert: [{}]});
            const wrapper = findByTestAttr(component, "install-alert");
            expect(wrapper.length).toBe(1)
        })

        it("should render packages component",() => {
            const wrapper = findByTestAttr(component, "package-container");
            expect(wrapper.length).toBe(1)
        })

        it("should not render packages component",() => {
            component.setProps({ packages: []})
            const wrapper = findByTestAttr(component, "package-container");
            expect(wrapper.length).toBe(0)
        })

        it("should redner packages name component with text",() => {
            const wrapper = findByTestAttr(component, "package-name");
            expect(wrapper.length).toBe(1)
            expect(wrapper.text()).toBe("argo")
        })

        it('should render loader when loading is true', () => {
            component.setProps({ loading: true })
            const wrapper = findByTestAttr(component, "loader-component");
            expect(wrapper.length).toBe(1)
        })

        it('should render button when loading is false', () => {
            component.setProps({ loading: false })
            const wrapper = findByTestAttr(component, "button-component");
            expect(wrapper.length).toBe(1)
        })

        it('should render button when loading is false and text be Yes', () => {
            component.setProps({ loading: false, yesText: 'Yes' })
            const wrapper = findByTestAttr(component, "button-component");
            expect(wrapper.text()).toBe("Yes")
        })

        it('should render button when loading is false and and clicked it should called handle agree', () => {
            component.setProps({ loading: false})
            const wrapper = findByTestAttr(component, "button-component");
            wrapper.props().onClick();
            expect(handleAgree).toHaveBeenCalled()
        })

        it('should render button when loading is false and and disabled should be true if package alert has lenght more than 0', () => {
            component.setProps({ loading: false, packageInstallAlert: [{}] })
            const wrapper = findByTestAttr(component, "button-component");
            expect(wrapper.props().disabled).toBeTruthy();
        })
    })
})