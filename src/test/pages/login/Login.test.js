import React from 'react';
import { Login } from '../../../pages/login/Login'
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { CssBaseline } from '@material-ui/core';

configure({adapter: new Adapter()});

const mockLoginfn = jest.fn();
const mockClearLoading = jest.fn();
const resendVerification = jest.fn()
const preventDefault = jest.fn()

const setup = (props) => {
    const initialProps = {
      classes: {},
      clearLoading :mockClearLoading,
      loginAction: mockLoginfn,
      resendVerification,
      preventDefault,
      t: () => '',
      ...props
    };
   
    return shallow(
      <Login {...initialProps} />)
  };
  
describe('Login', () => {
    let wrapper;
    
    beforeEach(() => {
        wrapper = setup({})
    })

    
    it('css base line render', () => {
        expect(wrapper.find(CssBaseline)).toHaveLength(0);
    })











    it("should call isAlreadyLoggedIn currentOrganization is greater then 0", () =>{
        wrapper= setup({hasValidSession:true, history:{push:jest.fn()}, currentOrganization:{id:1}})
    })
    it("should call isAlreadyLoggedIn and satisfy condition currentOrganization is empty", () =>{
        wrapper= setup({hasValidSession:true, location:{state: {from:"test"}}, history:{push:jest.fn()}})
    })
})