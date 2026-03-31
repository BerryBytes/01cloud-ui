import React from "react";
import AccessTokens from "../../../../pages/account/accessToken/AccessTokens";
import {AccessTokens as AccessTokenShallow} from "../../../../pages/account/accessToken/AccessTokens";
import { configure, mount, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { Provider } from "react-redux";
import { findByTestAttr } from "../../../../helpers/utils";
import { createStoreTest } from "../../../testUtils";

configure({ adapter: new Adapter() });

const setUp = (props = {}) => {
    const initialProps = {
        ProfileTabReducer:{
            tokenList:[{}],
            newToken:{},
        },
        ...props,
    }
    return shallow(<AccessTokenShallow classes={{}} t={() => ""}{...initialProps}/>);
}

const setUpMount = (props={}) => {
    const initialProps = {
        ...props
    }

    const storeData = {
        ProfileTabReducer: () => {
            return {
                    tokenList : [{
                        id:318,
                        createdat:"2022-06-09T05:19:22.690682Z",
                        updatedat:"2022-06-09T05:19:22.690682Z",
                        DeletedAt:null,
                        user_id:220,
                        name:"first token",
                        expiry_date:"2022-07-09T00:00:00Z"
                        }],
                        newToken : {
                        createdat: "2022-06-13T07:51:15.10215868Z",
                        DeletedAt: null,
                        id: 325,
                        updatedat: "2022-06-13T07:51:15.10215868Z",
                        expiry_date: "2022-07-13T00:00:00Z",
                        name: "cccccc",
                        token: "pQAhgnq1boMeWoyl",
                        user_id: 220,
                        }
            }
        }
    }

    const { store } = createStoreTest(storeData)

    const component = mount(<Provider store={store}><AccessTokens classes={{}} t={() => ""} {...initialProps}/></Provider>);
    return component;
}

describe("AccessToken unit testing",() => {
    let component;
    beforeEach(() =>{
        component = setUp();
    })

    it("should render main component",() => {
        const main = findByTestAttr(component, "main");
        expect(main.length).toBe(1);
    })


    it("loader for loading token lists", () => {
        component = setUp({ProfileTabReducer:{loadingTokenList:true}});
        const loader = findByTestAttr(component, "fetch-loader").first();
        expect(loader.length).toBe(1);
    })

    it("loader for deleting token lists", () => {
        component = setUp({ProfileTabReducer:{deletingTokenList:true}});
        const loader = findByTestAttr(component, "delete-loader").first();
        expect(loader.length).toBe(1);
    })

    it("loader for creating token lists", () => {
        component = setUp({ProfileTabReducer:{creatingToken:true}});
        const loader = findByTestAttr(component, "create-loader").first();
        expect(loader.length).toBe(1);
    })


    describe("when token list and new token have value", () => {
        beforeEach(() => {
            component = setUpMount();
        })

        it("should show alert", () => {
            const alert = findByTestAttr(component, "alert").first();
            expect(alert.length).toBe(1);
            component.unmount();
        })

        it("revoke button on click", () =>{
            const revokeBtn = findByTestAttr(component, "revoke-token").first();
            revokeBtn.props().onClick({target:{ value: false}});
        })

        it("delete token", () => {
            const delToken = findByTestAttr(component, "delete-token").first();
            delToken.props().onClick();
        })

        it("popup when handleAgree", () => {
            const revokeBtn = findByTestAttr(component, "revoke-token").first();
            revokeBtn.props().onClick();
            const popupConfirm = findByTestAttr(component, "popup").first();
            popupConfirm.props().handleAgree();
        })

        it("popup when handleDisagree", () => {
            const revokeBtn = findByTestAttr(component, "revoke-token").first();
            revokeBtn.props().onClick();
            const popupConfirm = findByTestAttr(component, "popup").first();
            popupConfirm.props().handleDisAgree();
        })
    })
})
