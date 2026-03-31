import { IconButton } from '@material-ui/core';
import Avatar from '@material-ui/core/Avatar';
import Paper from '@material-ui/core/Paper';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import DeleteIcon from '@material-ui/icons/Delete';
import React, { Component } from 'react';
import { withTranslation, WithTranslation } from 'react-i18next';
import { connect, ConnectedProps } from 'react-redux';
import AddUserPopup from '../../../../../components/adduserpopup/AddUserPopup';
import CustomButton from '../../../../../components/custombutton/CustomButton';
import DeleteUserPopup from '../../../../../components/deleteUserPopup/deleteUserPopup';
import { isAuthorized } from '../../../../../helpers/utils';
import './UserPermissionTab.css';
import { TableCellStyled as StyledTableCell , StyledTableRow} from '../../../../../components/styledtabelcell/StyledTabelCell';
import { Dispatch } from "redux";
import { EnvironmentUser } from '../../../../../models/Account.model';

  

interface Props extends WithTranslation, PropsFromRedux {}

type State = {
  isDeleteUserPopupOpened : number,
  userIdToBeDeleted : number,
  isAddUserPopupOpened : number,
}

export class UserPermissionTab extends Component<Props, State> {
    constructor(props: Props){
        super(props);
        this.state = {
          isDeleteUserPopupOpened : 0,
          userIdToBeDeleted : 0,
          isAddUserPopupOpened : 0,
        }
    }


    handleDeleteUser = (userId: number) => {
      this.setState({
        userIdToBeDeleted : userId,
        isDeleteUserPopupOpened : Math.random(),
      })
    }

    handleAddUser = () => {
      this.setState({
        isAddUserPopupOpened : Math.random(),
      })
    }

    render () {
      const { usersListInProject, projectRole,t } = this.props;
      const { userIdToBeDeleted } = this.state;
      const userData = usersListInProject.length > 0 ? usersListInProject : [];
        return (
            <div data-test="main-container">
                { isAuthorized('addUser', projectRole.name) && (
                <div className='alignRight addButtonContainer' data-test="add-user-button">
                    <CustomButton label='Add User' onClick={() => this.handleAddUser()}/>
                </div>
                )}
                <TableContainer component={ Paper }>
                    <Table data-test="details-table">
                        <TableHead>
                            <StyledTableRow>
                                <StyledTableCell></StyledTableCell>
                                <StyledTableCell>{t('Projects.UserPermisionsTab.name')}</StyledTableCell>
                                <StyledTableCell>{t('Projects.UserPermisionsTab.email')}</StyledTableCell>
                                <StyledTableCell>{t('Projects.UserPermisionsTab.role')}</StyledTableCell>
                                { isAuthorized('delete', projectRole.name) && (
                                <StyledTableCell align="center">{t('Projects.UserPermisionsTab.action')}</StyledTableCell>
                                )}
                            </StyledTableRow>
                        </TableHead>
                        <TableBody>
                            {userData.length > 0 && userData.map((user: EnvironmentUser) => (
                                <StyledTableRow key={ user.id } data-test="data-container">
                                    <StyledTableCell> <Avatar src="./Images/profile_image.png" data-test="avatar"/></StyledTableCell>
                                    <StyledTableCell data-test="name">{user.user?user.user.first_name:""} {user.user?user.user.last_name:""} </StyledTableCell>
                                    <StyledTableCell data-test="email">{user.email}</StyledTableCell>
                                    <StyledTableCell data-test="role">{user.user_role?user.user_role.name:""}</StyledTableCell>
                                    { isAuthorized('delete', projectRole.name) && (
                                    <StyledTableCell align="center">
                                        <IconButton onClick={ () => this.handleDeleteUser(user.id) } data-test="action">
                                            <DeleteIcon />
                                        </IconButton>
                                    </StyledTableCell>
                                    )}

                                </StyledTableRow>
                      ))}
                        </TableBody>
                    </Table>
                    {userData.length === 0 && <div className='alignCenter' data-test="no-user-component"><p>{t('Projects.UserPermisionsTab.noSharedUser')}</p></div>}
                </TableContainer>
                <AddUserPopup open={ this.state.isAddUserPopupOpened } data-test="add-user-popup" />
                <DeleteUserPopup open={ this.state.isDeleteUserPopupOpened } userId={ userIdToBeDeleted } data-test="delete-user-popup"/>
            </div>
        )
    }
}

const mapStateToProps = (state: any) => ({
  projectDetails: state.ProjectReducer.projectDetails,
  usersListInProject: state.AddUserPopupReducer.usersListInProject, 
  projectRole: state.ProjectReducer.projectRole
})

const mapDispatchtoProps = (dispatch: Dispatch) => {
  return {
  }
}

const connector = connect(mapStateToProps, mapDispatchtoProps);
type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(withTranslation()(UserPermissionTab));
