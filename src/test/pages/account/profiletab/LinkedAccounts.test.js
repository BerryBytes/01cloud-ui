import React from "react";
import { LinkedAccounts, LinkedAccountItem } from "../../../../pages/account/profiletab/LinkedAccounts";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";
import { AppConstants } from "../../../../constants/appconstants";

configure({ adapter: new Adapter() });

const setup = (props, state) => {
    let testProps = {
        ...props,
        getAccountsList: jest.fn(),
    };

    let comp = shallow(
        <LinkedAccounts t={() => ""} classes={{}} {...testProps} />
    );
    comp.setState({ ...state });
    return comp;
}

const handleUnlink = jest.fn()

const itemSetup = (props) => {
    let testProps = {
        getAccountsList: jest.fn(),
        accountList: [],
        handleServiceSelection: jest.fn(),
        handleUnlink: jest.fn(),
        provider: {
            name: "Github",
            service_name: "github",
            icon: "/images/icons/github.svg",
            authType: 1,
            authorizeEndpoint: window?.config?.REACT_APP_GITHUB_AUTHORIZE_ENDPOINT,
            params: [
                `client_id=${window?.config?.REACT_APP_GITHUB_CLIENTID}`,
                `redirect_uri=${window?.config?.REACT_APP_OAUTH_REDIRECT_URL}`,
                `scope=repo,admin:repo_hook`,
                `state=github_repo`
            ].join("&")
        },
        ...props
    };

    let comp = shallow(
        <LinkedAccountItem
            t={() => ""}
            classes={{}}
            {...testProps}
        />
    );
    return comp;
}

const handleServiceSelection = jest.fn()

describe("Linked Accounts Section", () => {
    let comp
    beforeEach(() => {
        comp = setup({
            handleUnlink
        });
    })
    it("should render the main container without any error", () => {
        const wrapper = findByTestAttr(comp, "main-container");
        expect(wrapper.length).toBe(1);
    })

    it("should render linked accounts card", () => {
        const wrapper = findByTestAttr(comp, "linked-account-card");
        expect(wrapper.length).toBe(1)
    })

    it("should render loading account loader", () => {
        comp.setProps({
            loadingAccountList: true
        })
        const wrapper = findByTestAttr(comp, "loadingList");
        expect(wrapper.length).toBe(1)
    })

    it("should render unlinking account loader", () => {
        comp.setProps({
            unlinkingAccount: true
        })
        const wrapper = findByTestAttr(comp, "unlinkingAccount");
        expect(wrapper.length).toBe(1)
    })

    it("should render LinkedAccounrItem git providers", () => {
        const wrapper = findByTestAttr(comp, "git-providers")
        expect(wrapper.length).toBe(AppConstants?.gitProviders?.length)
    })

    it("LinkedAccounrItem handleServiceSelection ", () => {
        const wrapper = findByTestAttr(comp, "git-providers").first()
        wrapper.props().handleServiceSelection("git")
        expect(comp.state().selectedProvider).toBe("git")
    })

    it("LinkedAccounrItem handleLink click ", () => {
        const wrapper = findByTestAttr(comp, "git-providers").first()
        wrapper.props().handleUnlink(1)
        expect(comp.state().idToBeDeleted).toBe(1)
    })

    it("should render LinkedAccounrItem cr providers", () => {
        const wrapper = findByTestAttr(comp, "cr-providers")
        expect(wrapper.length).toBe(AppConstants?.crProviders?.length)
    })

    describe("when is Open Auth Popup is True", () => {
        let crConnect = jest.fn()
        beforeEach(() => {
            comp = setup({
                crConnect
            });
            comp.setState({
                isOpenAuthPopup: true
            })
        });

        it("should not render Authorize Container Popup", () => {
            const wrapper = findByTestAttr(comp, "authorizeContainerPopup");
            expect(wrapper.props().isOpenAuthPopup).toBeTruthy()
        })

        it("Authorize Container Popup authTokenTypeCallBack call", () => {
            const wrapper = findByTestAttr(comp, "authorizeContainerPopup");
            wrapper.props().authTokenTypeCallBack()
            expect(comp.state().isOpenAuthPopup).toBe(false)
        })

        it("Authorize Container Popup handleCancelPopup call", () => {
            const wrapper = findByTestAttr(comp, "authorizeContainerPopup");
            wrapper.props().handleCancelPopUp()
            expect(comp.state().isOpenAuthPopup).toBe(false)
        })

        it("should call authorize action", () => {
            const authTokenTypeCallBack = jest.fn()
            comp.instance().authTokenTypeCallBack = authTokenTypeCallBack
            const wrapper = findByTestAttr(comp, "authorizeContainerPopup");
            wrapper.props().authTokenTypeCallBack()
            expect(authTokenTypeCallBack).toHaveBeenCalled()
        })

        it("should call handle cancel popup action to be called", () => {
            const handleCancelPopUp = jest.fn()
            comp.instance().handleCancelPopUp = handleCancelPopUp
            const wrapper = findByTestAttr(comp, "authorizeContainerPopup");
            wrapper.props().handleCancelPopUp()
            expect(handleCancelPopUp).toHaveBeenCalled()
        })
    })

    describe("when is Confirm Popup is True", () => {
        let crConnect = jest.fn()
        let unlinkAccount = jest.fn()
        beforeEach(() => {
            comp = setup({
                crConnect,
                unlinkAccount
            });
            comp.setState({
                isConfirmPopuup: true
            })
        });

        it("should call handle agree popup action to be called", () => {
            const wrapper = findByTestAttr(comp, "action-popup-component");
            wrapper.props().handleAgree()
            expect(unlinkAccount).toHaveBeenCalled()
        })

        it("should call handle disagree popup action to be called", () => {
            const wrapper = findByTestAttr(comp, "action-popup-component");
            wrapper.props().handleDisAgree()
            expect(comp.state().isConfirmPopuup).toBe(false)
        })
    })

    describe("Linked Account Item Section", () => {
        let component
        beforeEach(() => {
            component = itemSetup({
                handleServiceSelection
            });
        })
        it("should render provider item", () => {
            const wrapper = findByTestAttr(component, "providers");
            expect(wrapper.length).toBe(1)
        })

        it("should render name", () => {
            const wrapper = findByTestAttr(component, "name");
            expect(wrapper.text().trim()).toBe("Github")
        })

        it("should render img src as /images/icons/github.svg", () => {
            const wrapper = findByTestAttr(component, "image");
            expect(wrapper.props().src).toBe("/images/icons/github.svg")
        })

        it("should not render username typography when accounts is not linked", () => {
            const wrapper = findByTestAttr(component, "username");
            expect(wrapper.length).toBe(0)
        })

        it("should not render unlinkButton when accounts is not linked", () => {
            const wrapper = findByTestAttr(component, "unlinkButton");
            expect(wrapper.length).toBe(0)
        })

        it("should  render empty username typography when accounts is not linked", () => {
            const wrapper = findByTestAttr(component, "emptyUsername");
            expect(wrapper.length).toBe(1)
            expect(wrapper.text()).toBe("-")
        })

        it("should render linkBUtton", () => {
            const wrapper = findByTestAttr(component, "linkButton")
            expect(wrapper.length).toBe(1)
        })

        it("linkBUtton click event", () => {
            const wrapper = findByTestAttr(component, "linkButton")
            wrapper.props().onClick()
            expect(handleServiceSelection).toHaveBeenCalled()
        })


        describe('when linked account is present in github', () => {
            beforeEach(() => {
                component = itemSetup({
                    handleUnlink,
                    accountList: [{
                        service_name: "github",
                        service_user_name: "testUsername"
                    }]
                });
            })

            it("should render username component", () => {
                const wrapper = findByTestAttr(component, "username");
                expect(wrapper.length).toBe(1)
            })

            it("should render username component text to be testUsername", () => {
                const wrapper = findByTestAttr(component, "username");
                expect(wrapper.text()).toBe("testUsername")
            })

            it("should render unlink button", () => {
                const wrapper = findByTestAttr(component, "unlinkButton");
                expect(wrapper.length).toBe(1)
            })

            it("unlink button click event", () => {
                const wrapper = findByTestAttr(component, "unlinkButton");
                wrapper.props().onClick()
                expect(handleUnlink).toHaveBeenCalled()
            })

        })
    })
})