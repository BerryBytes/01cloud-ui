import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { LoginCallback } from '../../../pages/login/LoginCallback';
import { findByTestAttr } from '../../../helpers/utils';
import { CircularProgress } from '@material-ui/core';

const loginOAuth = jest.fn();
const gitConnect = jest.fn();

configure({ adapter: new Adapter() });

const setup = props => {
    const initialProps = {
      classes: {},
      location:{search:""},
      loginOAuth: loginOAuth,
      gitConnect: gitConnect,
      window: window,
      t:() => '',
      ...props
    };
  
    return shallow(
      <LoginCallback {...initialProps} />)
  };

describe('Login', () => {
    let wrapper;

    beforeEach(() => {
        // The component closes the OAuth popup; in jsdom that tears down the
        // document, so keep the window open for the rest of the suite.
        jest.spyOn(window, 'close').mockImplementation(() => {});
        wrapper = setup({})
    })

    it('should render main container.', () => {
        expect(findByTestAttr(wrapper, "mainContainer").length).toBe(1);
    })

    it("should render CircularProgess", () => {
        expect(wrapper.find(CircularProgress).length).toBe(1)
    })

    it("should render waiting Container", () => {
        expect(findByTestAttr(wrapper, "waitingContainer").length).toBe(1);
    })

    it("should render redirectContainer", () => {
        expect(findByTestAttr(wrapper, "redirectContainer").length).toBe(1);
    })

   it("github test", () =>{
    Object.assign(window, {
        opener: {
          postMessage: () => {},
        },
      });
      jest.spyOn(window.opener, "postMessage");
       wrapper= setup({location:{ search: "state=github_repo&code=1" }})
       expect(window.opener.postMessage).toHaveBeenCalledWith("Github login success");
   })

   it("gitlab test", () =>{
    wrapper= setup({location:{ search: "state=gitlab_repo&code=1" }})
   })

   it("github_repo_hook test", () =>{
    wrapper= setup({location:{ search: "state=github_repo_hook&code=1" }})
   })

   it("bitbucket_repo test", () =>{
    wrapper= setup({location:{ search: "state=bitbucket_repo&code=1" }})
   })

   it("github test", () =>{
    wrapper= setup({location:{ search: "state=github&code=1" }})
   })

   it("gitlab test", () =>{
    wrapper= setup({location:{ search: "state=gitlab&code=1" }})
   })
})