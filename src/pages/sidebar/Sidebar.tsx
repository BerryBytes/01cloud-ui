import { ButtonBase, Divider, Drawer, ExpansionPanel, ExpansionPanelDetails, ExpansionPanelSummary, Grid, IconButton, List, ListItem, Typography, Tooltip, Hidden } from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import RefreshIcon from '@material-ui/icons/Refresh';
import React, { Component } from 'react';
import Skeleton from 'react-loading-skeleton';
import { connect,ConnectedProps } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';
import { compose, Dispatch } from 'redux';
import { environmentTabs } from '../../constants/environmentTabs';
import styleConstants from '../../theme/styleConstants';
import { currentOrganization } from '../login/redux/selectors';
import OrganizationSwitch from '../organization/organizationswitch/OrganizationSwitch';
import { getOrgList } from '../organization/redux/actions';
import { getSidebarProjectDetails } from '../project/redux/actions';
import SidebarNav from './sidebarnav/SidebarNav';
import withWidth from '@material-ui/core/withWidth';
import { withTranslation ,WithTranslation} from 'react-i18next';
import paths from '../../constants/paths';
import { Theme,createStyles,WithStyles } from "@material-ui/core";
import { History } from 'history';
import { WithWidth } from '@material-ui/core/withWidth';
import { EnvironmentModel } from '../../models/Environment.model';
import { ProjectModel } from '../../models/Project.model';


/* istanbul ignore next */
const useStyles = (theme:Theme) =>createStyles ({
    flex: {
        display: 'flex',
        width:'100%',
        flexDirection: 'column',
        padding: '0px 0px 10px 0px',
        transition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
    },
    flexItem: {
        margin: '0px 0px 10px 0px'
    },
    drawer: {
        width: styleConstants.drawerWidth,
        flexShrink: 0,


    },
    drawerMini: {
        width: styleConstants.drawerMiniWidth,
        flexShrink: 0,
        [ theme.breakpoints.down('sm') ]: {
            width: '0px',    
        },
    },
    drawerPaper: {
        width: styleConstants.drawerWidth,
        height: '100vh',
        boxShadow: '0px 3px 3px -2px darkgray, 0px 1px 1px 0px darkgray, 0px 1px 33px 0px rgba(0,0,0,0.12)'
    },
    drawerPaperMini: {
        width: styleConstants.drawerMiniWidth,  
        height: '100vh',
        boxShadow: '0px 3px 3px -2px darkgray, 0px 1px 1px 0px darkgray, 0px 1px 33px 0px rgba(0,0,0,0.12)',
        [ theme.breakpoints.down('sm') ]: {
            width: '0px',
        }
    },
    navLogo: {
        marginTop: 10,
        marginBottom: 20,
        height:40,
        width:40,
        borderRadius:3,
        objectFit:'cover'
    },
    logoContainer: {
        margin: '0px 0px 10px 0px',
        alignSelf: 'center'
    },
    drawerHeader: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    heading:{
        padding:10,
        paddingLeft:20,
        maxWidth: 130,
        overflow: "hidden",
        textOverflow: "ellipsis",
    },
    nested: {
        paddingLeft: theme.spacing(4),
    },
    link:{
        textDecoration:'none'
    }
});

type EnvTab= {
    displayName: string;
    hashName: string;
    type: number[];
}

interface Props extends PropsFromRedux,WithTranslation,WithStyles<typeof useStyles>,WithWidth {
    handleDrawerOpen: () => void;
    handleDrawerClose: () => void;
    isSideBarOpen: boolean;
    handleDrawerToggle:()=>void;
    history:History;
}
interface State{
    open:boolean;
    sidebarActiveProject:null|ProjectModel;
    expanded:boolean;
}

export class SideBar extends Component<Props,State> {
    constructor(props:Props) {
        super(props);
        this.state = {
            open: false,
            sidebarActiveProject: null,
            expanded: false,
        }
    }

    componentDidMount() {
        this.props.getSidebarProjectDetails();
        this.props.getOrgList(this.props.history);
        this.props.history.listen(() => {
            if(this.props.width === "xs") {
                this.props.handleDrawerClose();
            }
        })
    }

    UNSAFE_componentWillReceiveProps = (newProps:Props) => {
        if(!this.props.sidebarProjectDetails && newProps.sidebarProjectDetails)
        {
            const activeProj = this.props.currentProject ? newProps.sidebarProjectDetails.find((x:ProjectModel) => x.id?.toString() === this.props.currentProject.toString()) : (newProps.sidebarProjectDetails.length > 0 ? newProps.sidebarProjectDetails[0] : null)
            this.setState({
                sidebarActiveProject: activeProj
            })
        }
        if(newProps.currentProject && this.props.sidebarProjectDetails && this.props.currentProject !== newProps.currentProject)
        {
            const activeProj = this.props.sidebarProjectDetails.find((x:ProjectModel) => x.id.toString() === newProps.currentProject.toString())
            this.setState({
                sidebarActiveProject: activeProj
            })
        }
    }
            

    handleSidebarActiveProject = (project:ProjectModel) => {
        this.setState({
            sidebarActiveProject: project
        })
        this.props.handleDrawerOpen();
    }

    /* istanbul ignore next */
    handleEnvTabClick = (envId:EnvironmentModel["id"], tabHash:string, isHelmChart:boolean) => {
        this.props.history.push({
            pathname: (isHelmChart ? paths.HELMENVIRONMENTINFO.replace(":eId", envId.toString()) : paths.ENVIRONMENTINFO.replace(":eId", envId.toString())) + tabHash
        });
    }

    refreshNav = () => {
        this.props.getSidebarProjectDetails();
        this.props.getOrgList(this.props.history);
    }

        

    render() {
        const { classes, isSideBarOpen, handleDrawerClose, sidebarProjectDetails, handleDrawerToggle, t } = this.props;
        const drawer = (
            <div className={classes.flex} data-test="drawer-container">
                <div className={ isSideBarOpen ? "sidebarMain" : "sidebarMainMini" }>
                    <div className="sidebarProjects" data-test="sidebar-projects">
                        <div className="sidebarProjectsTop" onMouseOver={this.props.handleDrawerOpen} onFocus={ () => {} }>
                            {
                                this.props.currentOrganization && this.props.currentOrganization.id > 0 && 
                                <RouterLink data-test="organization-link" to={ "/organization/" + this.props.currentOrganization.id } className={classes.logoContainer}>
                                    <img
                                      alt="Logo"
                                      data-test="org-image"
                                      width='50'
                                      className={classes.navLogo}
                                      src={ this.props.currentOrganization.image ? this.props.currentOrganization.image : "/images/logos/logo-nav.svg" }
                                    />
                                </RouterLink>
                            }
                            {
                                (!this.props.currentOrganization || this.props.currentOrganization.id === 0) && 
                                <RouterLink data-test="project-link" to="/projects" className={classes.logoContainer}>
                                    <img
                                      alt="Logo"
                                      data-test="project-image"
                                      width='50'
                                      className={classes.navLogo}
                                      src="/images/logos/logo-nav.svg"
                                    />
                                </RouterLink>
                            }
                        </div>

                        <div className="sidebarProjectMiddle">
                            <SidebarNav projectList={sidebarProjectDetails} currentProject={this.props.currentProject} handleSidebarActiveProject={this.handleSidebarActiveProject} />
                        </div>
                        <div className="sidebarProjectBottom">
                            <IconButton onClick={(e) => handleDrawerToggle()} data-test="toggle-button">
                                { isSideBarOpen ? <ChevronLeftIcon style={{ color: "white" }} /> : <ChevronRightIcon style={{ color: "white" }} />}
                                    
                            </IconButton>
                        </div>
                        
                    </div>
                    {
                    isSideBarOpen && 
                    <div className={classes.flex} data-test="sidebar-container">
                        {/* <div className={classes.drawerHeader}>
                        <IconButton onClick={handleDrawerClose}>
                            <ChevronLeftIcon style={{ color: "white" }} />
                        </IconButton>
                    </div> */}
                        {/* <RouterLink to="/projects" className={ classes.logoContainer }>
                        <img
                            alt="Logo"
                            height='40'
                            className={classes.navLogo}
                            src="/images/logos/logo-white.svg"
                        />
                    </RouterLink> */}
                        <div className={classes.flexItem}>

                            <div className="organizationDiv" data-test="organizationdiv-container">
                                <Grid container justify="space-between">
                                    <Grid item className="oneLine">
                                        <OrganizationSwitch history={ this.props.history }/>
                                    </Grid>
                                    <Grid item>
                                        <Tooltip title={t('SideBar.SideBarPage.refresh')} arrow enterDelay={300} placement="right">  
                                            <IconButton onClick={() => this.refreshNav()} size="small" data-test="refreshnav-button" >
                                                <RefreshIcon className="txt-white"></RefreshIcon>
                                            </IconButton>
                                        </Tooltip>
                                    </Grid>
                                </Grid>
                            </div>
                            <div>
                              
                                { !this.props.fetchingSidebarProject &&
                                <>
                                    <div className="projectTitleDiv" data-test="projecttitle-container">
                                        <RouterLink data-test="project-info-link" to={'/project/' +  this.state.sidebarActiveProject?.id  } className={ classes.link }>
                                
                                            <Typography variant="h5" color="primary" className="txtWidthWrap">{ this.state.sidebarActiveProject?.name??"" }</Typography>
                                        </RouterLink>
                                        <Typography variant="body2" data-test="subscription-name">
                                            {this.state.sidebarActiveProject?.subscription?.name??""}
                                        </Typography>
                                    </div>
                                    <Divider/>
                                    <div className="sidebarApps" data-test="sidebar-apps-container">

                                        {
                               this.state.sidebarActiveProject && this.state.sidebarActiveProject.active &&  (this.state?.sidebarActiveProject?.applications??[]).length>0 ?
                                (this.state?.sidebarActiveProject?.applications??[]).map((app) => {
                                    const isHelmChart = app.chart_id ? true : false; 
                                    return (
                                        <div key={app.id} >
                                            <RouterLink data-test="app-info-link" to={ `/app/${ app.id }` } className={ classes.link }>
                                                <Typography variant="h6" color="primary"  className={classes.heading}>{ app.name }</Typography>
                                            </RouterLink>
                                            {
                                                app.environments && app.environments.length > 0  ?
                                                app.environments.map((env:EnvironmentModel) => {
                                                    return (
                                                        app.id === env.application_id ? 
                                                            <ExpansionPanel className="expansionPanel" data-test="env-expansion">
                                                                <ExpansionPanelSummary
                                                                  expandIcon={<ExpandMoreIcon/>} className="expansionPanelSummary"
                                                                >
                                                                    <Tooltip title={env.name} placement="right">
                                                                        <Typography className={classes.heading}>{ env.name }</Typography>
                                                                    </Tooltip>
                                                                </ExpansionPanelSummary>
                                                                <ExpansionPanelDetails className="expansionDetails">
                                                                    <List className="listenv">
                                                                        { 
                                                                        environmentTabs && environmentTabs.map((tab) => {
                                                                            return(
                                                                                tab.type.indexOf(env.service_type) > -1 ?
                                                                                    <ListItem className={ (!env.active && tab.hashName !== "#overview") ? "avoid-clicks" : "" } disabled={!env.active && tab.hashName !== "#overview"}>
                                                                                        <ButtonBase onClick={ () => this.handleEnvTabClick(env.id, tab.hashName, isHelmChart) }>
                                                                                            { tab.displayName }
                                                                                        </ButtonBase>
                                                                                    </ListItem> : <div></div>
                                                                            )
                                                                        })
                                                                    }   
                                                                    </List>
                                                                </ExpansionPanelDetails>
                                                            </ExpansionPanel> : <div></div>
                                                    )
                                                }) :
                                                app.helm_environments && app.helm_environments.length > 0  ?
                                                app.helm_environments.map((env) => {
                                                    return (
                                                        app.id === env.application_id ? 
                                                            <ExpansionPanel className="expansionPanel" data-test="env-expansion">
                                                                <ExpansionPanelSummary
                                                                  expandIcon={<ExpandMoreIcon/>} className="expansionPanelSummary"
                                                                >
                                                                    <Tooltip title={env.name} placement="right">
                                                                        <Typography className={classes.heading}>{ env.name }</Typography>
                                                                    </Tooltip>
                                                                </ExpansionPanelSummary>
                                                                <ExpansionPanelDetails className="expansionDetails">
                                                                    <List className="listenv">
                                                                        { 
                                                                        environmentTabs && environmentTabs.map((tab) => {
                                                                            return(
                                                                                tab.type.indexOf(env?.application?.service_type) > -1 ?
                                                                                    <ListItem className={ (!env.active && tab.hashName !== "#overview") ? "avoid-clicks" : "" } disabled={!env.active && tab.hashName !== "#overview"}>
                                                                                        <ButtonBase onClick={ () => this.handleEnvTabClick(env.id, tab.hashName, isHelmChart) }>
                                                                                            { tab.displayName }
                                                                                        </ButtonBase>
                                                                                    </ListItem> : <div></div>
                                                                            )
                                                                        })
                                                                    }   
                                                                    </List>
                                                                </ExpansionPanelDetails>
                                                            </ExpansionPanel> : <div></div>
                                                    )
                                                }) :
                                                (
                                                    <Typography data-test="no-environments" variant="body1" className="noenv"> {t('SideBar.SideBarPage.noEnv')} </Typography>
                                                )
                                            }
                                        </div>
                                    )
                                }) : (
                                    <Typography variant="body1" className="noapps" data-test="no-apps">{this.state.sidebarActiveProject && !this.state.sidebarActiveProject.active ?"Project is Deactivated": t('SideBar.SideBarPage.noApplication')}</Typography>
                                )
                            }
                                    </div>
                                </>
                        }
                            
                                {
                                
                            this.props.fetchingSidebarProject &&

                            <div className="projectTitleDiv" data-test="fetching-sidebar-projects">
                                <RouterLink to="#">
                                    <Typography variant="h5" color="primary" ><Skeleton width={100}  /> </Typography>
                                </RouterLink>
                                <Typography variant="body2">
                                    <Skeleton width={100}  />
                                </Typography>
                            </div>
                                
                            }
                            
                            </div>
                        </div>
                    </div>
                }
                </div>
            </div>
        );

        return (
            <div data-test="main-container">
                <Hidden smDown>

                <Drawer
                  className={isSideBarOpen ? classes.drawer : classes.drawerMini}
                  variant="permanent"
                  anchor='left'
                  open={isSideBarOpen}
                  onClose={handleDrawerClose}
                  classes={{
                        paper: isSideBarOpen ? classes.drawerPaper : classes.drawerPaperMini,
                    }}
                >
                    {drawer}
                </Drawer>
                </Hidden>
                <Hidden mdUp implementation="css">
                    <Drawer
                        className={isSideBarOpen ? classes.drawer : classes.drawerMini}
                        variant={this.props.width === "xs" ? "temporary": "persistent"}
                        anchor='left'
                        open={isSideBarOpen}
                        onClose={handleDrawerClose}
                        classes={{
                                paper: isSideBarOpen ? classes.drawerPaper : classes.drawerPaperMini,
                            }}
                    >
                        {drawer}
                    </Drawer>
                </Hidden>
            </div>
        )
    }
}

/* istanbul ignore next */
const mapStateToProps = (state:any) => {
    return {
        currentProject: state.ProjectReducer.currentProject,
        sidebarProjectDetails: state.ProjectReducer.sidebarProjectDetails,
        fetchingSidebarProject: state.ProjectReducer.fetchingSidebarProject,
        organizationList: state.OrganizationReducer.organizationList,
        currentOrganization: currentOrganization(state),
    }
}

/* istanbul ignore next */
const mapDispatchtoProps = (dispatch:Dispatch) => {
    return {
        getSidebarProjectDetails: () => dispatch(getSidebarProjectDetails()),
        getOrgList: (history:History) => dispatch(getOrgList(history))
    }
}

const connector = connect(mapStateToProps, mapDispatchtoProps);

export default connector(compose(withStyles)(useStyles)(withWidth()(withTranslation()(SideBar))));
type PropsFromRedux = ConnectedProps<typeof connector>;
