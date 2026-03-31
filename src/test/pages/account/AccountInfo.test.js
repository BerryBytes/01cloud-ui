import React from 'react';
import { VerticalTabs } from '../../../pages/account/AccountInfo';
import { configure, shallow, mount} from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";
import { act } from '@testing-library/react';

configure({ adapter: new Adapter() });

const location= {hash: "#profile"}
const history= {push: jest.fn()}
const updateBreadcrumb= jest.fn()

const setUp = (props = {}) => {
    let newProps = {
      ...props,
    };
    let component = shallow(
        <VerticalTabs classes={{}} t={() => ""} {...newProps} />
    );
    return component;
  };

const setupMount= (props) =>{
    let newProps = {
        updateBreadcrumb,
        location,
        history,
        ...props,
      };
      const { store } = createStore()
        return mount(
          <Provider store={store}>
              <VerticalTabs classes={{}} t={() => ""} {...newProps} />
          </Provider>, { attachTo: document.getElementById("container")}
        )};

  describe('Account Info Unit Test', () => {

    let component 
    beforeEach(() =>{
       component = setUp({}, {});
    })

    it('should render main component without error', () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    })

    describe("mount event", () => {
        beforeEach(()=> {
            const div = document.createElement("div");
            div.setAttribute("id", "container");
            document.body.appendChild(div);
            component= setupMount()

        })
        afterEach(() => {
            const div = document.getElementById("container");

            if (div) {
              document.body.removeChild(div);
            }
          });   
          
        it("should call updateBreadcrumb on component mount", () =>{
            expect(updateBreadcrumb).toHaveBeenCalled()
        })

        it("should call handleChange on tab value change", () =>{
            act(() =>{
                const tab= findByTestAttr(component, "tab-change").first()
                tab.props().onChange({}, "1")
            })
        })
    })

    it('should render header container without error', () => {
        const wrapper = findByTestAttr(component, "header-container");
        expect(wrapper.length).toBe(1);
    })

    it('should render profile Tab without error', () => {
        const wrapper = findByTestAttr(component, "profile-tab");
        expect(wrapper.length).toBe(3);
    })

    it('should render password tab without error', () => {
        const wrapper = findByTestAttr(component, "password-tab");
        expect(wrapper.length).toBe(0);
    })
  })
