import React from "react";
import { Subscription } from "../../../pages/subscription/Susbcription";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { StyledTableCell } from "../../../components/styledtabelcell/StyledTabelCell";
import { Dialog, TableHead } from "@material-ui/core";
import ConfirmDeletePopup from "../../../components/confirmdeletepopup/ConfirmDeletePopup";
import BackdropLoader from "../../../components/loader/BackdropLoader";
import CreateSubscription from "../../../pages/subscription/createsubscription/CreateSubscription";
import EditSubscription from "../../../pages/subscription/editsubscription/EditSubscription";

configure({ adapter: new Adapter() });

const fetchSubscriptions = jest.fn()
const deleteSubscription = jest.fn()
const subscriptionList = [
    {
        id: 1
    },
    {
        id: 2
    },
    {
        id: 3
    },
]
const setup = () => {
    let props = {
        fetchSubscriptions: fetchSubscriptions,
        deleteSubscription: deleteSubscription,
        subscriptionList: [],
        fetchingSubscriptions: false,
        executingDeleteSubscription: false,
    };
    return shallow(<Subscription t={() => ""} {...props} />);
};

describe("Subscription Component ", () => {
    let component
    beforeEach(() => {
        component = setup();
    })

    it("should render the main component with necessary props", () => {
        let wrapper = findByTestAttr(component, "main-component");
        expect(wrapper.length).toBe(1);
    });

    it("should render title text", () => {
        let wrapper = findByTestAttr(component, "title-text");
        expect(wrapper.length).toBe(1);
    });

    it("should render create button", () => {
        let wrapper = findByTestAttr(component, "create-button");
        expect(wrapper.length).toBe(1);
    });

    it("should alter isCreateEditPopupOpen to true on create sub button click", () => {
        const btn = findByTestAttr(component, "create-button");
        expect(component.state().isCreateEditPopupOpen).toBe(false)
        btn.props().onClick()
        expect(component.state().isCreateEditPopupOpen).toBe(true)
    });

    describe("isCreateEditPopupOpen true", () => {
        beforeEach(() => {
            const btn = findByTestAttr(component, "create-button");
            btn.props().onClick()
        })

        it("should render CreateSubscription component if editId is 0", () => {
            component.setState({
                editId: 0
            })

            const w = component.find(CreateSubscription)
            expect(w.length).toBe(1)
        })

        it("should render EditSubscription component if editId is 0", () => {
            component.setState({
                editId: 1
            })

            const w = component.find(EditSubscription)
            expect(w.length).toBe(1)
        })

        it("call handleCreateEditSuccess should call fetchSubscriptions", () => {
            component.setState({
                editId: 1
            })

            const w = component.find(EditSubscription)
            w.props().handleCreateEditSuccess()
            expect(fetchSubscriptions).toHaveBeenCalled()
        })
    })

    it("should call handleCreateSubscription on create sub button click", () => {
        const handleCreateSubscription = jest.fn()
        const btn = findByTestAttr(component, "create-button");
        component.instance().handleCreateSubscription = handleCreateSubscription
        btn.props().onClick()
        expect(handleCreateSubscription).toHaveBeenCalled()
    });

    it("should render subscription table", () => {
        const wrapper = findByTestAttr(component, "subscription-table")
        expect(wrapper.length).toBe(1)
    })

    it("should render StyledTableCell inside header", () => {
        const head = component.find(TableHead)
        const headercells = head.find(StyledTableCell)
        expect(headercells.length).toBe(9)
    })

    describe("Header cells", () => {
        let head
        beforeEach(() => {
            head = component.find(TableHead)
        })
        it("should render name column", () => {
            const field = findByTestAttr(head, "name-cell")
            expect(field.length).toBe(1)
        })
        it("should render disk space column", () => {
            const field = findByTestAttr(head, "ds-cell")
            expect(field.length).toBe(1)
        })
        it("should render memory column", () => {
            const field = findByTestAttr(head, "memory-cell")
            expect(field.length).toBe(1)
        })
        it("should render cores column", () => {
            const field = findByTestAttr(head, "cores-cell")
            expect(field.length).toBe(1)
        })
        it("should render data transfer column", () => {
            const field = findByTestAttr(head, "dt-cell")
            expect(field.length).toBe(1)
        })
        it("should render apps column", () => {
            const field = findByTestAttr(head, "apps-cell")
            expect(field.length).toBe(1)
        })
        it("should render backups column", () => {
            const field = findByTestAttr(head, "bu-cell")
            expect(field.length).toBe(1)
        })
        it("should render status column", () => {
            const field = findByTestAttr(head, "status-cell")
            expect(field.length).toBe(1)
        })
    })

    it("should render TableRow same as length of subscription List", () => {
        component.setProps({
            ...component.props,
            subscriptionList
        })
        const rows = findByTestAttr(component, "sub-lists-rows")
        expect(rows.length).toBe(subscriptionList.length)
    })

    it("should call handdleEdit on edit button click", () => {
        component.setProps({
            ...component.props,
            subscriptionList
        })
        const handleEdit = jest.fn()
        const row = findByTestAttr(component, "sub-lists-rows").first()
        const editButton = findByTestAttr(row, "edit-button")
        editButton.props().onClick()
        component.instance().handleEdit = handleEdit
        editButton.props().onClick()
        expect(handleEdit).toHaveBeenCalled()
    })

    it("should call handdleDelete on delete button click", () => {
        component.setProps({
            ...component.props,
            subscriptionList
        })
        const handleDelete = jest.fn()
        const row = findByTestAttr(component, "sub-lists-rows").first()
        const deleteButton = findByTestAttr(row, "delete-button")
        deleteButton.props().onClick()
        component.instance().handleDelete = handleDelete
        deleteButton.props().onClick()
        expect(handleDelete).toHaveBeenCalled()
    })

    it("calling handleDelete on delete button click should set isDeletePopupOpened to true", () => {
        component.setProps({
            ...component.props,
            subscriptionList
        })
        const row = findByTestAttr(component, "sub-lists-rows").first()
        const deleteButton = findByTestAttr(row, "delete-button")
        deleteButton.props().onClick()
        expect(component.state().isDeletePopupOpened).toBe(true)
    })

    it("should open Dialog only if isCreateEditPopupOpen is true", () => {
        let modal = component.find(Dialog)
        expect(modal.length).toBe(0)
        component.setState({
            ...component.state(),
            isCreateEditPopupOpen: true
        })
        modal = component.find(Dialog)
        expect(modal.length).toBe(1)
    })

    it("Dialog component onCLose", () => {
        let modal = component.find(Dialog)
        expect(modal.length).toBe(0)
        component.setState({
            ...component.state(),
            isCreateEditPopupOpen: true
        })
        modal = component.find(Dialog)
        modal.props().onClose()
        expect(component.state().editId).toBe(0)
    })

    it("should open ConfirmDelete only if isDeletePopupOpened is true", () => {
        let modal = component.find(ConfirmDeletePopup)
        expect(modal.length).toBe(0)
        component.setState({
            ...component.state(),
            isDeletePopupOpened: true
        })
        modal = component.find(ConfirmDeletePopup)
        expect(modal.length).toBe(1)
    })

    it("should call deletePopupAgreeHandler on handleAgree click of ConfirmDelete", () => {
        let modal = component.find(ConfirmDeletePopup)
        expect(modal.length).toBe(0)
        component.setState({
            ...component.state(),
            isDeletePopupOpened: true
        })
        modal = component.find(ConfirmDeletePopup)
        modal.props().handleAgree()
        expect(deleteSubscription).toHaveBeenCalled()
    })

    it("should call deletePopupDisagreeHandler on handleDisAgree click of ConfirmDelete", () => {
        let modal = component.find(ConfirmDeletePopup)
        expect(modal.length).toBe(0)
        component.setState({
            ...component.state(),
            isDeletePopupOpened: true
        })
        const deletePopupDisagreeHandler = jest.fn()
        component.instance().deletePopupDisagreeHandler = deletePopupDisagreeHandler
        modal = component.find(ConfirmDeletePopup)
        modal.props().handleDisAgree()
        expect(deletePopupDisagreeHandler).toHaveBeenCalled()
    })

    it("deletePopupDisagreeHandler on handleDisAgree click should set certain states of ConfirmDelete", () => {
        let modal = component.find(ConfirmDeletePopup)
        expect(modal.length).toBe(0)
        component.setState({
            ...component.state(),
            isDeletePopupOpened: true
        })
        modal = component.find(ConfirmDeletePopup)
        modal.props().handleDisAgree()
        expect(component.state().selectedSubID).toBe(0)
        expect(component.state().isDeletePopupOpened).toBe(false)
    })

    it("should open Backdrop loader if executingDeleteSubscription is true", () => {
        component.setProps({
            ...component.props(),
            executingDeleteSubscription: true
        })
        let loader = component.find(BackdropLoader)
        expect(loader.length).toBe(1)
    })

    it("should open Backdrop loader if fetchingSubscriptions is true", () => {
        component.setProps({
            ...component.props(),
            fetchingSubscriptions: true
        })
        let loader = component.find(BackdropLoader)
        expect(loader.length).toBe(1)
    })
});
