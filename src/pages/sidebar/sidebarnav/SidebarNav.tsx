import { ListItem, ListItemIcon, Tooltip, Typography,createStyles,WithStyles } from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import React, { Component } from 'react';
import { withTranslation,WithTranslation } from 'react-i18next';
import Skeleton from "react-loading-skeleton";
import { Link } from 'react-router-dom';
import paths from '../../../constants/paths';
import { connect ,ConnectedProps} from 'react-redux';
import { getAppNameChar } from '../../../helpers/utils';
import './sidebarnav.css';
import { ProjectModel } from '../../../models/Project.model';
import { currentOrgRole } from '../../login/redux/selectors';
const useStyles = () => createStyles({
  root: {
    width: '100%',
  },
  item: {
    color: '#0057fa',
    display: 'flex',
    paddingTop: 10,
    paddingBottom: 10,
    justifyContent: 'center'
  },
  icon: {
    width: 24,
    height: 24,
    display: 'flex',
    alignItems: 'center',
    color: 'white',
    justifyContent: 'center'
  },
  link: {
    textDecoration: 'none',
    textAlign: 'center',
  },
  addproj: {
    color: 'white',
  },
  Paper: {
    backgroundColor: '#004ddf',
    color: 'white',
    margin: 5,
    borderRadius: 5,
  },
  ActivePaper: {
    backgroundColor: '#ffffff42',
    color: 'white',
    margin: 5,
    borderRadius: 5,
  },
  divider: {
    marginBottom: 40,
  },
  projects: {
    marginBottom: '1.5rem',
    marginLeft: 16
  }
});
 
interface Props extends PropsFromRedux, WithTranslation, WithStyles<typeof useStyles> {
  currentProject: number;
  handleSidebarActiveProject: (project: ProjectModel) => void;
  projectList: ProjectModel[];
}
interface State {
  projectList: null | Props["projectList"];
}
export class SidebarNav extends Component<Props,State> {
  constructor(props:Props) {
    super(props);
    this.state = {
      projectList: null
    }
  }
  componentDidMount = () =>{
    if(this.props.projectList){
      this.setState({
        projectList: this.props.projectList
      })
    }
  }

  UNSAFE_componentWillReceiveProps = (newProps:Props) => {
    if(!this.state.projectList && newProps.projectList){
      this.setState({
        projectList: newProps.projectList
      })
    }
    if (newProps.projectList !== this.state.projectList) {
      this.setState({
        projectList: newProps.projectList
      })
    }
  }

  handleSidebarActiveProject = (project:ProjectModel) => {
    this.props.handleSidebarActiveProject(project)
    /*
    const projectListCopy = [...this.state.projectList];
    projectListCopy.forEach(project => {
      if(project.id === projectId){
        project.currentProject = true
      } else {
        project.currentProject = false
      }
    })

    this.setState({
      projectList : projectListCopy 
    })
    */
  }

  isCreateDisabled=()=>{
    
    const isOrg=this.props.currentOrganization && (this.props.currentOrganization.ID>0 || this.props.currentOrganization.id>0);
    const isOrgAdminOrOwner= isOrg && [0,1].includes(this.props.currentOrgRole) 
    const {currentUser}=this.props;
      if(!currentUser){
        return true
      }
      if( isOrgAdminOrOwner){
        return false
      }
      const projectCount=this.props.projectList.filter((project)=>project.user_id===currentUser.id).length

  return projectCount>= currentUser.quotas.user_project;
   
  }
  render() {
    const { t, classes } = this.props;
    const { projectList } = this.state;
    if (projectList) {
      return (
          <div className={classes.root} data-test="main-bar-container">
              {
            projectList?.length > 0 && projectList.map(project => {
              return (
                  <React.Fragment key={project.id}>
                      <div data-test="project-card" className={project.id.toString() === this.props.currentProject.toString() ? classes.ActivePaper : classes.Paper} key={project.id}>
                          <Link data-test="project-info-link" to={{
                      pathname: paths.PROJECTINFO.replace(":id",project.id.toString()),
                      state: { project }
                    }} className={classes.link} onClick={() => this.handleSidebarActiveProject(project)}
                          >

                              <ListItem button className={classes.item} disableGutters >
                                  <Tooltip title={project.name} arrow placement="right">
                                      <ListItemIcon className={classes.icon}>
                                          {project.image && <img src={project.image} alt='' height={24} width={24} data-test="project-card-image" />}
                                          {!project.image && (
                                            <div className="projectTitleShorter" style={{borderColor: 'white'}}>
                                                  <p data-test="project-card-char"> 
                                                      {getAppNameChar(project?.name)}
                                                  </p>
                                            </div>
                                             
                                          )}

                                      </ListItemIcon>
                                  </Tooltip>
                                  {/* <ListItemText 
                                          className='linkText'>
                                              <span style={{display : 'block' , marginTop : '2px'}}>{project.name}</span>
                                          </ListItemText> */}
                              </ListItem>

                          </Link>
                      </div>
                  </React.Fragment>
              )
            })
          }
      {this.isCreateDisabled()?null :     <Link to={paths.CREATEPROJECT} className={classes.link} data-test="create-project-link">
            <Tooltip title={t('SideBar.SidebarNav.addProject')} arrow placement="right">          
                <ListItemIcon className={classes.icon}>  
                  <Typography component='h6' variant='h6'>{t('+')}</Typography>
                </ListItemIcon>
            </Tooltip>
          </Link>
          }
          </div>
      )
    } else {
      return (
          <div className={classes.root} data-test="no-project-skeleton">
              {
            [1, 2, 3, 4, 5, 6].map((ind) => {
              return (
                      <div className={classes.Paper} data-test="skeletons" key={ind}>
                          <Link to="#">
                              <ListItem button className={classes.item} disableGutters >
                                  <Tooltip title="">
                                      <ListItemIcon className={classes.icon}>
                                          <Skeleton height={24} width={24} />
                                      </ListItemIcon>
                                  </Tooltip>
                              </ListItem>
                          </Link>
                      </div>
                  
                  )
            })
          }
          </div>
      )
    }
  }
}


const mapStateToProps = (state:any) => ({
  currentUser: state.AuthReducer.user,
  organizationInfo: state.OrganizationReducer.organizationInfo,
  currentOrgRole: currentOrgRole(state),
  currentOrganization: state.AuthReducer.currentOrganization,
});

const mapDispatchtoProps = () => {
  return {

  };
};

const connector= connect(
  mapStateToProps,
  mapDispatchtoProps
) 
export default connector (withStyles(useStyles)(withTranslation()(SidebarNav)));
type PropsFromRedux = ConnectedProps<typeof connector>;
