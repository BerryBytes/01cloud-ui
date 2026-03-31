import { configure, shallow, mount} from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import SuccessCallback from "../../../components/billing/SuccessCallback";
import CheckCircleIcon from '@material-ui/icons/CheckCircle';

configure({ adapter: new Adapter() });

const clearInterval = jest.fn()

jest.useFakeTimers();
jest.spyOn(global, 'setInterval');

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), updateAddress: {} };
    return shallow(<SuccessCallback {...initialProps} {...props} />);
};

const postMessage = jest.fn()
Object.assign(window, {
    opener: {
        postMessage
    },
});
const setupMount = (props) =>{
    const initialProps = {
      classes:{},
      clearInterval,
      ...props
    } 
   
    return mount(<SuccessCallback {...initialProps}/>)
  }

describe("SuccessCallback Component", () => {
    let component

    beforeEach(() => {
        component = setup()
    })

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render count-down message", () => {
        const wrapper = findByTestAttr(component, "countdown-message")
        expect(wrapper.length).toBe(1);
    });

    it("should render success message", () => {
        const wrapper = findByTestAttr(component, "success-message")
        expect(wrapper.length).toBe(1);
    });

    it("should render CheckCircleIcon inside success message", () => {
        const wrapper = findByTestAttr(component, "success-message")
        const icon = wrapper.find(CheckCircleIcon)
        expect(icon.length).toBe(1);
    });

    describe("mount event", () =>{
        beforeEach(() =>{
          component = setupMount()
        })
   
        it("should call resetPaymentDetails on component unmount", () =>{ 
        expect(postMessage).toHaveBeenCalledWith("Payment Successful");

        jest.runAllTimers();
        expect(postMessage).toHaveBeenCalledWith("Close Window");

        component.unmount()
        })
   
     })
});
