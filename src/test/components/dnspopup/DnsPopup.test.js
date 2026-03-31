import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import DnsPopup from "../../../components/dnspopup/DnsPopup";
import { Dialog } from "@material-ui/core";

configure({ adapter: new Adapter() });

const handleClose = jest.fn()
const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<DnsPopup {...initialProps} {...props} />);
    return comp;
};

describe("DNS Popup form", () => {
    let component
    beforeEach(() => {
      component = setup({
       handleClose
     })

    })
    it('should render main container without error', () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("Should Render Dialog Component", () => {
        const wrapper = component.find(Dialog);
        expect(wrapper.length).toBe(1);
      });
    
      describe("Pass open as false", () => {
        component = setup();
        it("Shouldn't Render Dialog Component", () => {
          const wrapper = component.find(Dialog).first();
          expect(wrapper.props().open).toBeFalsy();
        });
      });

      describe("Pass open as true", () => {
        beforeEach(() => {
            component = setup({
                open: true,
                handleClose,
                environmentVariables: {
                    system_variables: {
                        clients_fqdn: "hemshrestha.com.np A"
                    }
                },
                environmentState: {
                  cname: "114.198.14.57"
                }
            });
        });
        
        it("dialog onClose click", () => {
          const wrapper = component.find(Dialog);
          wrapper.props().onClose({}, "backdropClick")
          expect(handleClose).toHaveBeenCalledTimes(0)
        })

        it("dialog onClose click", () => {
          const wrapper = component.find(Dialog);
          wrapper.props().onClose({}, "bacpClick")
          expect(handleClose).toHaveBeenCalled()
        })

        it("Should Render Dialog Component with open prop as false by default", () => {
            const wrapper = component.find(Dialog).first();
            expect(wrapper.props().open).toBe(true);
        });

        it("should call handleClose function on close icon click", () => {
            const wrapper = component.find(Dialog).first();
            wrapper.props().onClose();
            expect(handleClose).toHaveBeenCalled();
          });

        it("should call handleClose function on close icon click", () => {
            const wrapper = findByTestAttr(component, "dialog-title")
            wrapper.props().onClose();
            expect(handleClose).toHaveBeenCalled();
          });
        
        it("text in the header of the dialog title should be Config", () => {
            const wrapper = findByTestAttr(component, "dialog-text")
            expect(wrapper.text()).toBe(" Config ")
          });
                
          it("the text in dialog content should be client url pointing to dns address", () => {
            const wrapper = findByTestAttr(component, "dialog-content-header")
            expect(wrapper.text()).toBe("SupportDns hemshrestha.com.np A To 114.198.14.57.")
          });

          it("the text in dialog content should be  description about client url pointing to dns address", () => {
            const wrapper = findByTestAttr(component, "dialog-content-section")
            expect(wrapper.text()).toBe("hemshrestha.com.np A     Cname     114.198.14.57")
          });
    })
})