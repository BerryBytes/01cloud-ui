import { makeStyles, useTheme } from '@material-ui/core/styles'
import React, { memo } from 'react'
import { Offline, Online } from 'react-detect-offline'
import { connect } from 'react-redux';
import { Redirect, Route } from 'react-router-dom'
import paths from '../constants/paths'
import Breadcrumb from '../pages/header/Breadcrumb'
import Header from '../pages/header/Header'
import { hasBillingAddressSelector, hasValidSessionSelector } from '../pages/login/redux/selectors'
import styleConstants from '../theme/styleConstants'
import OfflineContent from './OfflineContent'
import GlobalWS from './GlobalWS'
import useMediaQuery from '@material-ui/core/useMediaQuery';
import { Backdrop } from '@material-ui/core';
import palette from '../theme/palette';

const useStyles = makeStyles(theme => ({
  toolbar: theme.mixins.toolbar,
  maincontent: {
    paddingLeft:'2rem',
    paddingRight: '2rem',
    top: 64,
    position: 'relative',
    [ theme.breakpoints.down('xs') ]: {
      padding:'1rem',
    },
    paddingBottom: '1rem !important'
  },
  breadcrumb: {
    padding : '1rem 0rem 0rem 1rem',
    position: 'relative',
    [ theme.breakpoints.down('xs') ]: {
      padding : '1rem 2rem 0rem 1rem',
    },
  },
  content: {
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  contentShift: {
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: styleConstants.drawerWidth,
  },
  backdrop: {
    zIndex: theme.zIndex.appBar + 1,
    color: '#fff',
  },
}));

export const PrivateRoute = ({ component: Component, location, hasValidSession, hasBillingAddress, ...rest }) => {
  const classes = useStyles();
  const theme = useTheme();
  const [ sideBarOpen, setSideBarOpen ] = React.useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down('xs'), { noSsr: true });
  

  const handleDrawerOpen = () => {
    setSideBarOpen(true);
  };

  const handleDrawerClose= () => {
    setSideBarOpen(false);
  };


  const polling = {
    enabled: false
  };
  return (
      <Route 
        {...rest}
        render={ props => 
          hasValidSession ? (
            <div>
              <Header handleDrawerOpen = { handleDrawerOpen } handleDrawerClose = { handleDrawerClose } isSideBarOpen={sideBarOpen} history={ props.history } data-test="header-component"/>
              <div style={{backgroundColor:palette.background.neutral, margin:15, marginTop: 90, borderRadius: 16,  height:'calc(98vh - 94px)'}}>
                <div id="scrollable-content" style={{width: '100%', overflowY: 'auto', overflowX: 'hidden',height: '100%'}}>
                  <GlobalWS />
                  <Online polling={ polling }>
                    <div className={`${ classes.breadcrumb } ${ (!isMobile && sideBarOpen) ? classes.contentShift : classes.content }`}> 
                      <Breadcrumb />
                    </div>
                  </Online>
                  <div className={ `${ classes.maincontent } ${ (!isMobile && sideBarOpen) ? classes.contentShift + " sidebar-open" : classes.content }` }>
                    <Offline polling={ polling }>
                          <Backdrop className={classes.backdrop} open={true}>
                            <OfflineContent />
                          </Backdrop>
                    </Offline>
                  </div>
                  <div style={{margin: '0px 15px 15px 15px'}}>
                    {
                      ((location.pathname === paths.CREATEPROJECT || location.pathname === paths.CREATE_ORGANIZATION || location.pathname === paths.ACCOUNTDETAILS) && !hasBillingAddress) ? (
                        (location.pathname === paths.CREATEPROJECT || location.pathname === paths.CREATE_ORGANIZATION) ? (
                            <Redirect
                              to={{
                                pathname: paths.ACCOUNTDETAILS,
                                hash: "#billing",
                                state: { data: "no-billing-address" },
                              }} 
                            />
                        ) : (
                            <Component { ...props } />
                        )
                      ) : (
                        <Component { ...props } />
                      )
                    }
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <Redirect to={ { pathname: paths.DEFAULT, state: { from: location } } } /> 
            </>
          )

        }
        data-test="main-route"
      />
  )
}

/* istanbul ignore next */
const mapStateToProps = state => ({
  hasValidSession: hasValidSessionSelector(state),
  hasBillingAddress: hasBillingAddressSelector(state)
})

export default memo(connect(mapStateToProps)(PrivateRoute))
