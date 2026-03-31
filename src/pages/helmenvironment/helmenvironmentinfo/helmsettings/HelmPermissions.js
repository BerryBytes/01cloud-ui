import React from 'react'
import { useTranslation } from 'react-i18next'
import { connect } from 'react-redux'
import EnvPermission from '../../../../components/environment/settings/EnvPermission'
import BackdropLoader from '../../../../components/loader/BackdropLoader'
import { fetchUserListInHelmEnvironment, clearUserListInHelmEnvironment } from "../../../../components/adduserpopup/redux/actions"

export const HelmPermissions = (props) => {
    const [t] = useTranslation()

    /* istanbul ignore next */
    React.useEffect(() => {
        if (props.fetchUserListInHelmEnvironment && props.helmEnvironmentDetails?.id) {
            props.fetchUserListInHelmEnvironment(props.helmEnvironmentDetails?.id)
        }
        return (() => {
            props.clearUserListInHelmEnvironment()
        })
    }, [])
    return (
        <div data-test="main-container">
            <EnvPermission
                usersList={props.usersListInHelmEnvironment}
                environmentDetails={props.helmEnvironmentDetails}
                envRole={{ name: "Admin" }}
                history={props.history}
                helm={true}
            />
            {props.addingUser && <BackdropLoader message={t('Environment.UserPermissionsTab.addUserToEnv')} />}
            {props.editingUser && <BackdropLoader message={t('Environment.UserPermissionsTab.updatingRole')} />}
            {props.deletingUser && <BackdropLoader message={t('Environment.UserPermissionsTab.deletingUser')} />}
            {props.fetchingUserList && <BackdropLoader message={t('Environment.UserPermissionsTab.fetchingUser')} />}

        </div>
    )
}
/* istanbul ignore next */
const mapStateToProps = (state) => ({
    helmEnvironmentDetails: state.HelmEnvironmentReducer.helmEnvironmentDetails,
    envRole: state.HelmEnvironmentReducer.envRole,
    usersListInHelmEnvironment: state.AddUserPopupReducer.usersListInHelmEnvironment,
    addingUser: state.AddUserPopupReducer.addingUser,
    editingUser: state.AddUserPopupReducer.editingUser,
    deletingUser: state.AddUserPopupReducer.deletingUser,
    fetchingUserList: state.AddUserPopupReducer.fetchingUserList,

})

/* istanbul ignore next */
const mapDispatchToProps = (dispatch) => ({
    fetchUserListInHelmEnvironment: (id) => dispatch(fetchUserListInHelmEnvironment(id)),
    clearUserListInHelmEnvironment: () => dispatch(clearUserListInHelmEnvironment()),

})

export default connect(mapStateToProps, mapDispatchToProps)(HelmPermissions)
