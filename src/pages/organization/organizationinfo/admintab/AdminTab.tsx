import { makeStyles, Tab, Tabs, createStyles } from "@material-ui/core";
import withWidth, { isWidthDown } from "@material-ui/core/withWidth";
import React, { useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { Dispatch } from "redux";
import Subscription from "../../../subscription/Susbcription";
import OrganizationResource from "../../../resource/Resource";
import Plugin from "../../../plugin/Plugin";
import { redirectToClusterChanger } from "../../../cluster/redux/actions";
import { useTranslation } from "react-i18next";
import ChartRepoTab from "../chartrepostab/ChartRepoTab";
import ChartCatalogTab from "../chartcatalogtab/ChartCatalogTab";
import paths from "../../../../constants/paths";
import { TabPanel } from "../../../../components/tabpanel/TabPanel";
import { WithWidth } from '@material-ui/core/withWidth';
import { History } from "history";
import CreateOrganization from "../../createorganization/CreateOrganization";
import palette from "../../../../theme/palette";
import { StyledTab, StyledTabs } from "../../../../components/StyledTab/StyledTab";
import { HelmChartIcon, PluginsIcon, ResourcesIcon } from "../../../../helpers/customIcon";
import LocalAtmOutlinedIcon from '@material-ui/icons/LocalAtmOutlined';
import MemoryIcon from '@material-ui/icons/Memory';
import BusinessIcon from '@material-ui/icons/Business';

/* istanbul ignore next */
function a11yProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

/* istanbul ignore next */
const useStyles = makeStyles((theme) =>
  createStyles({
    root: {
      backgroundColor: "inherit",
      display: "flex",
      padding: "0",
      margin: "0",
      [theme.breakpoints.down("md")]: {
        flexDirection: "column",
      },
    },
    tabs: {
    },
    tabPanel: {
      padding: "0",
      margin: "0",
      width: "100%",
      minWidth: 250,
    },
    labelContainer : {
      backgroundColor: palette.background.disabled,
      fontSize: '14px',
      fontWeight: 700,
      lineHeight: '24px',
      justifyContent: 'center',
      padding: '6px',
      borderRadius: '8px'
    },
    sideNavBar:{
      display:"flex", 
      flexDirection: 'column',
      minWidth: 'fit-content'
    }
  })
);

interface Props extends PropsFromRedux, WithWidth {
  history: History;
  innerTab: number;
  updateInnerTab: (_value: number) => void;
}

export function AdminTab(props: Props) {
  const classes = useStyles();
  const [value, setValue] = React.useState(0);
  const [t] = useTranslation();

  const getNamebyTabIndex = (newValue: number) => {
    const tabPanelObj = document.getElementById("settingsTab-" + newValue);
    if (tabPanelObj) {
      const name = tabPanelObj.getAttribute("name");
      if (name) {
        props.history.push({
          pathname:
            paths.ORGANIZATIONINFO.replace(":id", props.organizationInfo?.id) +
            "#admin_" +
            name,
        });
      }
    }
  };

  const handleChange = (_: any, newValue: number) => {
    getNamebyTabIndex(newValue);
    props.updateInnerTab(newValue);
  };

  useEffect(() => {
    setValue(props.innerTab);
  }, [props.innerTab]);

  useEffect(() => {
    if (props.newClusterData && props.newClusterData.id > 0) {
      props.updateInnerTab(4);
    }
    return () => {
      props.updateInnerTab(0);
    };
  }, []);

  useEffect(() => {
    if (props.redirectToCluster) {
      props.updateInnerTab(4);
      props.redirectToClusterChanger();
    }
  }, [props?.redirectToCluster]);

  return (
    <div className={classes.root} data-test="main-container">
      <div className={classes.sideNavBar}>
        <p style={{display: isWidthDown("md", props.width) ? 'none' : 'flex'}} className={classes.labelContainer}>
          Admin
        </p>
        <StyledTabs
          orientation={isWidthDown("md", props.width) ? undefined : "vertical"}
          value={value}
          variant="scrollable"
          onChange={handleChange}
          className={classes.tabs}
          indicatorColor="primary"
        >
          <StyledTab 
            label={t('Organization.OverViewTab.general')} 
            icon={<BusinessIcon fontSize="medium"/>}
            {...a11yProps(1)} 
            data-test="general-tab" 
          />
          <StyledTab
              label={t("Organization.AdminTab.subscription")}
              icon={<LocalAtmOutlinedIcon fontSize="medium"/>}
              {...a11yProps(2)}
              data-test="subscription-tab"
          />
          <StyledTab
              label={t("Organization.AdminTab.resources")}
              icon={<MemoryIcon fontSize="medium"/>}
              {...a11yProps(3)}
              data-test="resource-tab"
          />  
          <StyledTab
              label={t("Organization.AdminTab.plugins")}
              icon={<PluginsIcon fontSize="medium"/>}
              {...a11yProps(6)}
              data-test="plugin-tab"
          />
          <StyledTab
              label={t("Organization.AdminTab.chartRepos")}
              icon={<ResourcesIcon fontSize="medium"/>}
              {...a11yProps(7)}
              data-test="repo-tab"
          />
          <StyledTab
              label={t("Organization.AdminTab.chartCatalog")}
              icon={<HelmChartIcon viewBox="0 0 304 351" style={{width: 24, height: 24}} />}
              {...a11yProps(8)}
              data-test="catalog-tab"
          />
        </StyledTabs>
      </div>

      <TabPanel 
                value={value} 
                index={0} 
                className={classes.tabPanel} 
                name="general" 
                padding={2} 
                tabPanel="settingsTab"
            >
                <CreateOrganization source={2} />
            </TabPanel>
            <TabPanel
                value={value}
                index={1}
                className={classes.tabPanel}
                name="subscription"
                padding={2}
                tabPanel="settingsTab"
            >
                <Subscription />
            </TabPanel>
            <TabPanel
                value={value}
                index={2}
                className={classes.tabPanel}
                name="resource"
                padding={2}
                tabPanel="settingsTab"
            >
                <OrganizationResource />
            </TabPanel>
            <TabPanel
                value={value}
                index={3}
                className={classes.tabPanel}
                name="plugin"
                padding={2}
                tabPanel="settingsTab"
            >
                <Plugin />
            </TabPanel>
            <TabPanel
                value={value}
                index={4}
                className={classes.tabPanel}
                name="chartRepos"
                padding={2}
                tabPanel="settingsTab"
            >
                <ChartRepoTab />
            </TabPanel>
            <TabPanel
                value={value}
                index={5}
                className={classes.tabPanel}
                name="chartCatalog"
                padding={2}
                tabPanel="settingsTab"
            >
                <ChartCatalogTab />
            </TabPanel>
    </div>
  );
}

/* istanbul ignore next */
const mapStateToProps = (state: any) => ({
  newClusterData: state.ClusterReducer.newClusterData,
  redirectToCluster: state.ClusterReducer.redirectToCluster,
  organizationInfo: state.OrganizationReducer.organizationInfo,
});

/* istanbul ignore next */
const mapDispatchtoProps = (dispatch: Dispatch) => {
  return {
    redirectToClusterChanger: () => dispatch(redirectToClusterChanger()),
  };
};

const connector = connect(mapStateToProps, mapDispatchtoProps);
export default connector(withWidth()(AdminTab));

type PropsFromRedux = ConnectedProps<typeof connector>;
