import React from 'react';
import { AutoComplete } from '../../../components/autocomplete/AutoComplete'
import { configure, shallow , mount} from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });
const setEmail = jest.fn()
const updateError = jest.fn()
const clearSuggestions = jest.fn()
const autocompleteSearch = jest.fn()

const autocompleteOptions = [{email:"test@gmail.com"}]

jest.useFakeTimers();
jest.spyOn(global, 'setTimeout');

const setUp = () => {
    const testProps = {
        autocompleteOptions
    };
    return shallow(<AutoComplete {...testProps} />);
};

const setupMount = (props) =>{
    const initialProps = {
        email: "test@gmail.com",
        setEmail,
        updateError,
        clearSuggestions,
        autocompleteSearch,
        ...props
    }
    return mount (<AutoComplete {...initialProps} />);
}

describe('AutoComplete', () => {
    let component
    beforeEach(() =>{
         component = setUp();
    })

    it("should render without errors", () => {
        const wrapper = findByTestAttr(component,"autoCompleteContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should call handleOnChange and pass value as string", () =>{
        const auto_complete = findByTestAttr(component, "auto-complete")
        auto_complete.props().onChange({target: {value:"test@gmail.com"}})
    })

    it("should call renderOption and return value as same as email field of autocompleteOptions", () =>{
        const auto_complete = findByTestAttr(component, "auto-complete")
        auto_complete.props().renderOption("test@gmail.com")
        auto_complete.props().filterOptions()
    })

    it("should call handleOnChange and for newValue as number call autocompleteOptions ", () =>{
        const auto_complete = findByTestAttr(component, "auto-complete")
        auto_complete.props().onChange({target: {value:0}})
    })

    it("should call handleOnInputChange and checkfor if newValue is number", () =>{
        const auto_complete = findByTestAttr(component, "auto-complete")
        auto_complete.props().onInputChange("e", 0)
    })

    describe("mount event", () =>{
        beforeEach(() =>{
            component = setupMount()
        })

        it("should check for email and call respective function", () =>{
          jest.runAllTimers();
          expect(setEmail).toHaveBeenCalled()
          expect(updateError).toHaveBeenCalled()
        })
        
        it("handle component unmount", () =>{
            component.unmount()
            expect(clearSuggestions).toHaveBeenCalled()
        })

    })
})