import {
  FormControl,
  Select,
  AppBar,
  Badge,
  Divider,
  Grid,
  IconButton,
  Link,
  List,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  Tooltip,
  Hidden,
  Button,
} from "@material-ui/core";
import { withStyles } from "@material-ui/core/styles";
import NotificationsIcon from "@material-ui/icons/Notifications";
import React, { Component } from "react";
import { withTranslation,WithTranslation } from "react-i18next";
import { connect ,ConnectedProps} from "react-redux";
import { withRouter } from "react-router-dom";
import Search from "../../components/searchinput/SearchInput";
import styleConstants from "../../theme/styleConstants";
import { logout, updateLanguageSelection } from "../login/redux/actions";
import NotificationRow from "../notification/NotificationItem";
import MenuIcon from "@material-ui/icons/Menu";
import CloseIcon from '@material-ui/icons/Close';
import {
  getRecentNotifications,
  getUnseenCount,
  showHideNotyBubble,
  markAllAsRead,
} from "../notification/redux/actions";
import paths from "../../constants/paths";
import { fetchProfile } from "../login/redux/actions";
import { ProfileMenu } from "../../components/profileMenu/ProfileMenu";
import { UserAvatar } from "../../components/userAvatar/UserAvatar";
import SearchIcon from '@material-ui/icons/Search';
import { Dispatch } from "redux";
import { StaticContext } from 'react-router';
import { RouteComponentProps } from 'react-router-dom';
import { WithWidth } from "@material-ui/core/withWidth";
import { NotificationModel } from "../../models/Common.model";
import OrganizationSwitch from "../organization/organizationswitch/OrganizationSwitch";
import { Theme, WithStyles,createStyles } from "@material-ui/core";
 import withWidth, { isWidthDown } from '@material-ui/core/withWidth';
 import { getSidebarProjectDetails } from "../project/redux/actions";
 import { getOrgList } from "../organization/redux/actions";
 import { History } from 'history';
import { Link as RouterLink } from 'react-router-dom';
import RefreshIcon from '@material-ui/icons/Refresh';
import { currentOrganization } from "../login/redux/selectors";
import palette from "../../theme/palette";
import { CustomColors } from "../../constants/enums";
import { withAuth0, WithAuth0Props } from "@auth0/auth0-react";

/* istanbul ignore next */
const useStyles = (theme:Theme) => createStyles({
  mainappBarSearch: {
    zIndex: theme.zIndex.appBar + 1,
    backgroundColor: "white",
  },
  menuButton: {
  },
  userTitle: {
    [theme.breakpoints.down("xs")]: {
      display: "none",
    },
  },
  toolbar: theme.mixins.toolbar,
  grow: {
    flexGrow: 1,
  },
  navLogo:{
    marginRight:1,
    borderRadius:'50%'
  },
  block: {
    display: "block",
  },
  appBar: {
    width: `calc(100% - ${styleConstants.drawerMiniWidth}px)`,
    marginLeft: styleConstants.drawerMiniWidth,
    [theme.breakpoints.down("sm")]: {
      width: "100%",
      marginLeft: "0px",
    },
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  appBarShift: {
    width: `calc(100% - ${styleConstants.drawerWidth}px)`,
    marginLeft: styleConstants.drawerWidth,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  notificationsList: {
    maxHeight: 300,
    overflowY: "auto",
    width: 360,
  },
  formControlStyle: {
    padding: 10,
    color:'white'
  },
  titleText:{
    fontSize: 24,
    fontWeight: 400,
    lineHeight: '32px'
  },
  textdecoration:{
    textDecoration: 'underline', 
    textUnderlineOffset: '4px'
  },
  viewAllButtonwrapper:{
    backgroundColor: palette.background.grey, 
    padding: '6px 10px', 
    margin: '20px 0px', 
    borderRadius: 16
  }
});

/* istanbul ignore next */
interface Iprops extends PropsFromRedux,WithStyles,WithAuth0Props, WithTranslation,WithWidth,RouteComponentProps<{}, StaticContext>{
  handleDrawerOpen : ()=>void;
   handleDrawerClose:()=>void;
   isSideBarOpen:boolean;
   history:History;
}
interface Istate {
  anchorEl1: Element | ((element: Element) => Element) | null;
  anchorEl2: Element | ((element: Element) => Element) | null;
  anchorEl3: Element | ((element: Element) => Element) | null;
  isSearching:boolean;
  value:string,
  isSearchIconTouched:boolean

}
export class Header extends Component<Iprops,Istate> {
  constructor(props:Iprops) {
    super(props);
    this.state = {
      anchorEl1: null,
      anchorEl2: null,
      anchorEl3: null,
      isSearching: false,
      value: "en", //test
      isSearchIconTouched:false,
    };
  }

  componentDidMount() {
    this.props.getOrgList(this.props.history);
    this.props.getUnseenCount();
    this.props.getRecentNotifications(1, 10, "all");
    localStorage.loginAttempt = 1;
    if (this.props.userDetails && this.props.userDetails.id > 0) {
      this.props.fetchUserProfile(this.props.userDetails.id);
    }
  }


  /* istanbul ignore next */

  handleMenuClick = (event:React.MouseEvent<HTMLButtonElement>) => {
    this.setState({ anchorEl1: event.currentTarget });
  };
  handleNotificationClick = (event:React.MouseEvent<HTMLButtonElement>) => {
    this.setState({ anchorEl2: event.currentTarget });
  };
  handleMenuClose = () => {
    this.setState({ anchorEl1: null });
  };
  handleNotificationClose = () => {
    this.setState({ anchorEl2: null });
  };
  handleTranslateClose = () => {
    this.setState({ anchorEl3: null });
  };
  handleProfileClick = (path:string) => {
    this.handleMenuClose();
    this.props.history.push(path);
  };

  handleDocsNav=(url: string)=> {
    window.open(url, '_blank');
    this.handleMenuClose();
  }

  handleLogoutClick = () => {
    this.handleMenuClose();
    const logOutCallBack=()=>{
      localStorage.removeItem('X-Custom-Auth');
   
      this.props.history.push("/")
    }
    this.props.logout(logOutCallBack);
    window?.config?.REACT_APP_AUTH0_MODE.toLowerCase()!=="legacy" && this.props.auth0.logout()
  
  };

  markAllAsRead = () => {
    this.setState({ anchorEl2: null });
    this.props.markAllAsRead();
  };

  gotoNotifications = () => {
    this.setState({ anchorEl2: null });
    this.props.history.push("/notifications");
  };

  goToSupport = () => {
    this.props.history.push(paths.SUPPORT);
  };

  updateHeaderOnSearch = (isSearch:boolean) => {
    this.setState({ isSearching: isSearch });
  };

 langChanger = (event: React.ChangeEvent<{
  name?: string | undefined;
  value: unknown;
}>): void => {
    let newlang = event.target.value as string;
    this.setState({ value: newlang });
    this.props.i18n.changeLanguage(newlang);
    this.props.updateLanguageSelection(newlang);
    this.handleTranslateClose();
};

  UNSAFE_componentWillReceiveProps = (newProps:Iprops) => {
    if (newProps.selectedLanguage !== this.state.value) {
      this.setState({ value: newProps.selectedLanguage });
      this.props.i18n.changeLanguage(newProps.selectedLanguage);
    }
  };

  refreshNav = () => {
    this.props.getOrgList(this.props.history);
  }

  render() {
    const { width } = this.props;
    const isMobile = isWidthDown('sm', width);

    
    const { classes, userDetails, isSideBarOpen, t } = this.props;
    const { isSearching } = this.state;
    return (
      <div data-test="header-main-div">
        <AppBar
          position="fixed"
          elevation={10}
          style={{borderRadius:0}}
          color="default"
          className={`${
            isSearching ? classes.mainappBarSearch : "mainappBarImportant"
          }`}
        >
          <Toolbar>
              {
              this.props.currentOrganization && this.props.currentOrganization.id > 0 && 
              <RouterLink data-test="organization-link" to={ "/organization/" + this.props.currentOrganization.id } className={classes.logoContainer}>
                  <img
                    alt="Logo"
                    data-test="org-image"
                    width='40'
                    height='40'
                    className={classes.navLogo}
                    src={ this.props.currentOrganization.image ? this.props.currentOrganization.image : "/images/logos/logo-blue.svg" }
                  />
              </RouterLink>
              }
              {
                  (!this.props.currentOrganization || this.props.currentOrganization.id === 0) && 
                  <RouterLink data-test="project-link" to="/projects" className={classes.logoContainer}>
                  <img
                    alt="Logo"
                    data-test="project-image"
                    width='40'
                    height='40'
                    src="/images/logos/logo-blue.svg"
                  />
                  </RouterLink>
              }
            {isMobile && this.state.isSearchIconTouched?   null:<div className="organizationDiv" data-test="organizationdiv-container">
                  <Grid container justifyContent="space-between" alignItems="center" style={{gap: 12}}>
                      <Grid item>
                          <OrganizationSwitch history={ this.props.history }/>
                      </Grid>
                      <Grid item>
                            <p style={{borderRadius: 8, backgroundColor: CustomColors.other.betatagbackground, color: palette.white, padding:'2px 16px'}}>Beta</p>
                      </Grid>
                  </Grid>
              </div>}

            <div className={classes.grow} />
          
            {isMobile && !this.state.isSearchIconTouched?<SearchIcon onClick={()=>{
              this.setState({isSearchIconTouched:true})
            }}/>: 
            <Search
              updateHeaderOnSearch={this.updateHeaderOnSearch}
              isSideBarOpen={isSideBarOpen}
              data-test="search"
              endormentElement={isMobile?<CloseIcon onClick={()=>{
                this.setState({isSearchIconTouched:false})
              }}/>:undefined}
              cb={()=>{
                this.setState({isSearchIconTouched:false})
              }}
            />}
         
          {!this.state.isSearchIconTouched &&   <Tooltip title={t("Header.HeaderPage.notifications")} arrow>
              <IconButton
                data-test="notif-icon-button"
                onClick={(e) => this.handleNotificationClick(e)}
                style={{marginRight:10}}
              >
                <Badge
                  badgeContent={this.props.unseenCount}
                  color="primary"
                  invisible={!this.props.showNotificationBubble}
                >
                  <NotificationsIcon  />
                </Badge>
              </IconButton>
            </Tooltip>}

           {!this.state.isSearchIconTouched && !isMobile &&  <FormControl className={classes.formControlStyle}>
              <Select
              
                data-test="translate-select"
                MenuProps={{ disableScrollLock: true }}
                disableUnderline
                onClose={() => this.handleTranslateClose()}
                onChange={this.langChanger}
                value={this.state.value}
              >
                <MenuItem value="en"> EN</MenuItem>
                <MenuItem value="hin">IN</MenuItem>
              </Select>
            </FormControl>}


        {!this.state.isSearchIconTouched &&     
            <Menu
              id="simple-menu"
              anchorEl={this.state.anchorEl2}
              open={Boolean(this.state.anchorEl2)}
              onClose={() => this.handleNotificationClose()}
              data-test="notif-menu"
              getContentAnchorEl={null}
              anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
              transformOrigin={{ vertical: "top", horizontal: "center" }}
              elevation={2}
              PaperProps={{
                style: {
                  boxShadow: '0 4px 4px 0 rgba(0, 0, 0, 0.25)',
                  borderRadius: '16px !important',
                  padding: '20px 10px'
                }
              }}
            >
              <Grid
                className="notificationHeader"
                container
                
                justify="space-between"
                alignItems="center"
              >
                <Grid item>
                  <Typography variant="body1"  className={classes.titleText}>
                    {t("Header.HeaderPage.notifications")}
                  </Typography>
                </Grid>

                <Grid item>
                  {" "}
                  <Link
                    className="link-pointer"
                    data-test="mark-read-link"
                    onClick={() => this.markAllAsRead()}
                  >
                    <Typography variant="caption" color="primary" className={classes.textdecoration}>
                      {" "}
                      {t("Header.HeaderPage.allRead")}{" "}
                    </Typography>
                  </Link>
                </Grid>
              </Grid>
              <Grid alignItems="center">
                <Grid item className={classes.viewAllButtonwrapper}>
                    <Button
                      data-test="notification-link"
                      onClick={() => this.gotoNotifications()}
                      style={{background: palette.background.primary, color: palette.white, height: 24, fontSize: 10, fontWeight: 400, lineHeight: '14px', padding: '6px 16px', borderRadius: '8px'}}
                    >
                      {" "}
                      {t("Header.HeaderPage.viewAll")}{" "}
                    </Button>
                </Grid>
              </Grid>
              <Grid>
                <List className={classes.notificationsList}>
                  {this.props.recentNotificationList &&
                    this.props.recentNotificationList.length > 0 &&
                    this.props.recentNotificationList.map((noty:NotificationModel, ind:number) => (
                      <NotificationRow
                        key={ind}
                        data-test="notif-item"
                        source={1}
                        notification={noty}
                        history={this.props.history}
                        handleNotificationClose={this.handleNotificationClose}
                      />
                    ))}
                </List>
              </Grid>
            </Menu>}
            {!this.state.isSearchIconTouched && <Divider
              className={classes.userTitle}
              orientation="vertical"
              variant="middle"
              flexItem
            />}
            {/* <IconButton aria-controls="simple-menu" aria-haspopup="true" onClick={e => this.handleMenuClick(e)}>
                        </IconButton> */}

         {!this.state.isSearchIconTouched &&    <Menu
              data-test="user-menu"
              id="simple-menu"
              disableScrollLock={true}
              anchorEl={this.state.anchorEl1}
              open={Boolean(this.state.anchorEl1)}
              onClose={() => this.handleMenuClose()}
              getContentAnchorEl={null}
              anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
              transformOrigin={{ vertical: "top", horizontal: "center" }}
            >
              {userDetails && userDetails.id && (
                <ProfileMenu
                  data-test="profile-menu"
                  userDetails={userDetails}
                  handleClick={this.handleProfileClick}
                  handleLogoutClick={this.handleLogoutClick}
                  handleDocsNav={this.handleDocsNav}
                />
              )}
            </Menu>}
         {!this.state.isSearchIconTouched &&    <IconButton onClick={(e) => this.handleMenuClick(e)}>
              <UserAvatar
                data-test="user-avatar"
                userDetails={userDetails}
              />
            </IconButton>}
            <div>



            </div>
          </Toolbar>
          
        </AppBar>
      </div>
    );
  }
}

/* istanbul ignore next */
const mapStateToProps = (state:any) => ({
  userDetails: state.AuthReducer.user,
  recentNotificationList: state.NotificationReducer.recentNotificationList,
  unseenCount: state.NotificationReducer.unseenCount,
  showNotificationBubble: state.NotificationReducer.showNotificationBubble,
  selectedLanguage: state.AuthReducer.selectedLanguage,
  currentOrganization: currentOrganization(state),
});

/* istanbul ignore next */
const mapDispatchtoProps = (dispatch:Dispatch) => {
  return {
    logout: (cb:()=>void) => dispatch(logout(cb)),
    getRecentNotifications: (pageNo:number, pageSize:number, filter:string) =>
      dispatch(getRecentNotifications(pageNo, pageSize, filter)),
    getUnseenCount: () => dispatch(getUnseenCount()),
    markAllAsRead: () => dispatch(markAllAsRead()),
    showHideNotyBubble: (isShow:boolean) => dispatch(showHideNotyBubble(isShow)),
    updateLanguageSelection: (lang:string) => dispatch(updateLanguageSelection(lang)),
    fetchUserProfile: (id:number) => dispatch(fetchProfile(id)),
    getOrgList: (history:History) => dispatch(getOrgList(history))
  };
};
const connector= connect(
  mapStateToProps,
  mapDispatchtoProps
)
export default withRouter(
 connector(withStyles(useStyles)(withTranslation()(withWidth()( withAuth0( Header)))))
);

type PropsFromRedux=ConnectedProps<typeof connector>
