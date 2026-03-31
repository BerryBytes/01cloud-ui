import React, { Component } from "react";
import {
  Typography,
  Link,
  Grid,
  Card,
  CardContent,
  IconButton,
  CardHeader,
  Collapse,
  Divider,Theme, Button, FormControlLabel, Switch
} from "@material-ui/core";
import { withStyles,WithStyles } from "@material-ui/core/styles";
import { withTranslation,WithTranslation } from "react-i18next";
import { connect,ConnectedProps } from "react-redux";
import {
  fetchEnvironmentOverViewInsights,
  fetchActivityLogs,
  fetchHpaInsight,
  clearEnvOverviewInfo,
  fetchServiceDetails,
  updateExternalUrl,
} from "../../redux/actions";
import ActivityLogs from "../../../../components/activitylogs/ActivityLogs";
import clsx from 'clsx';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import {
  getDurationInSeconds,
  getDateInStandardFormat,
  getStatusColor
} from "../../../../helpers/utils";
import "./overviewtab.css";
import Skeleton from "react-loading-skeleton";
import LaunchIcon from '@material-ui/icons/Launch';
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import BackdropLoader from "../../../../components/loader/BackdropLoader";
import DomainInfoCard from "../../../../components/domainInfoCard/DomainInfoCard";
import { CreateApp_TemplateTypes } from "../../../../constants/enums";
import { AppConstants } from "../../../../constants/appconstants";
import OverviewInsights from "../../../../components/environment/overview/OverviewInsights";
import AceEditor from "react-ace";
import * as yaml from "js-yaml"
import HelmServiceDetails from '../../../../components/HelmServiceDetails/HelmServiceDetails';
import { EnvSettingTabs } from "../../../../constants/environmentTabs";
import { Dispatch } from "redux";
import { HpaScalar } from "../../../../models/Environment.model";
import OverviewConfig from "../../../../components/overview/OverviewConfig";
import AlertDashBoard from "../../../../components/alertmanager/AlertDashBoard";

/* istanbul ignore next */
const useStyles = (theme:Theme) => ({

  envState: {
    display: "inline",
  },
  expand: {
    transform: 'rotate(0deg)',
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.shortest,
    }),
  },
  expandOpen: {
    transform: 'rotate(180deg)',
  },
});

interface Iprops extends PropsFromRedux,WithStyles,WithTranslation{
 changeHash: (hash: string, val: number, envId?: number) => void ;
 startEnv: () => void
}
interface Istate {
  selectedDuration:       string;
  selectedNameSpace:      string;
  showActivity:           boolean;
  template_vars:          string[];
  system_vars:            any;
  dnsReady:               boolean;
  showCertificateDetails: boolean;
  showAllLogs:             boolean;
}

export class OverviewTab extends Component <Iprops,Istate> {
  constructor(props:Iprops) {
    super(props);
    this.state = {
      selectedDuration: "Hour",
      selectedNameSpace: "",
      showActivity: false,
      template_vars: [],
      system_vars: {},
      dnsReady: false,
      showCertificateDetails: true,
      showAllLogs: false,
    };
  }

  componentDidMount() {
    if (this.props.environmentDetails.id > 0) {
      this.getUsageData(
        {
          id: this.props.environmentDetails.id,
          duration: this.state.selectedDuration,
          horizontal_pod_autoscaler: this.props.environmentDetails?.auto_scaler?.horizontal_pod_autoscaler
        }
      );
      this.props.fetchActivityLogs(this.props.environmentDetails.id);
      if (this.props.environmentDetails.service_type === CreateApp_TemplateTypes.op)
        this.props.fetchServiceDetails(this.props.environmentDetails.id);
    }


    const cert =
      this.props.environmentState?.certificates &&
      this.props.environmentState.certificates[0];
    const certCondition =
      cert &&
      cert.status?.conditions &&
      cert.status.conditions[0];
    const certStatus = certCondition?.status === "True";
    this.setState({
      dnsReady: certStatus,
    });
  }

  UNSAFE_componentWillReceiveProps(nextProps:Iprops) {
    if (nextProps) {
      if (nextProps.environmentDetails.id > 0) {
        if (!this.props.environmentDetails.id || this.props.environmentDetails.id !== nextProps.environmentDetails.id) {
          this.getUsageData(
            {
              id: nextProps.environmentDetails.id,
              duration: this.state.selectedDuration,
              horizontal_pod_autoscaler: nextProps.environmentDetails?.auto_scaler?.horizontal_pod_autoscaler
            });
          this.props.fetchActivityLogs(nextProps.environmentDetails.id);
          if (nextProps.environmentDetails.service_type === CreateApp_TemplateTypes.op)
            this.props.fetchServiceDetails(nextProps.environmentDetails.id);

          if (nextProps.environmentDetails.variables) {
            const _vars = typeof nextProps.environmentDetails.variables !== "object" ? JSON.parse(nextProps.environmentDetails.variables) : nextProps.environmentDetails.variables
            let var_keys = Object.keys(_vars)
            let i = 0
            let _variables:string[] = []
            var_keys.map(key => {
              if (i === 2) {
                return
              }
              if (key !== 'mariadb' && !key.includes("Password") && !key.includes("password") && typeof _vars[key] !== "object") {
                console.log(_vars[key])
                if (_vars[key] && _vars[key].toString().trim().length > 0) {
                  _variables.push(key)
                  i++;
                }
              }
            })
            this.setState({
              template_vars: _variables,
              system_vars: _vars
            })
          }
        }
      }
      if (nextProps.environmentState?.state !== AppConstants.EnvironmentStatus.Running) {
        this.setState({
          showActivity: true
        })
      }

      if (nextProps.environmentState?.state) {
        if (nextProps.environmentState?.pod_status?.length > 0) {
          const defaultNameSpace = nextProps.environmentState.pod_status[0].namespace;
          this.setState({
            selectedNameSpace: defaultNameSpace,
          });
        }
      }
    }

    const cert =
      nextProps.environmentState?.certificates &&
      nextProps.environmentState.certificates[0];
    const certCondition =
      cert &&
      cert.status?.conditions &&
      cert.status?.conditions[0]
    const certStatus = certCondition?.status === "True";
    this.setState({
      dnsReady: certStatus,
    });
  }

  handleShowActivity = () => {
    this.setState({
      showActivity: !this.state.showActivity
    })
  }


  getUsageData = ({id, duration = "Hour", horizontal_pod_autoscaler}:{id:number,duration:string,horizontal_pod_autoscaler:HpaScalar}) => {  

    if(!id){
      id = this.props.environmentDetails?.id
    }
    if(!horizontal_pod_autoscaler){
      horizontal_pod_autoscaler = this.props.environmentDetails?.auto_scaler?.horizontal_pod_autoscaler
    }
    const nowInS = Math.round(new Date().getTime() / 1000);
    let payload = {
      start_time: nowInS - getDurationInSeconds(duration),
      end_time: nowInS,
    };
    this.props.fetchEnvironmentOverViewInsights(id, payload);
    if(this.props.environmentDetails?.auto_scaler?.enabled){
      this.props.fetchHpaInsight(id, payload);
    }
  };




  componentWillUnmount() {
    this.setState({
      dnsReady: false,
      showActivity: false,
      showCertificateDetails: false
    })
    this.props.clearEnvOverviewInfo()
  }



  handleSeeVariable = () =>{
    const envTabsArr = EnvSettingTabs("#settings", this.props.environmentDetails);
    let subIndex = this.props.environmentDetails.external_secret?.enabled ?
      envTabsArr.indexOf(AppConstants.EnvSettingsTabs.externalsecret)
      : envTabsArr.indexOf(AppConstants.EnvSettingsTabs.variables);
  
    this.props.changeHash("settings", subIndex > -1 ? subIndex : 0);  
  }

  handleFilterLogs = (e: React.ChangeEvent<{ checked:boolean }>) => {
    this.setState({
      showAllLogs: e.target.checked
    })
  }

  render() {
    const {
      environmentState,
      classes,
      environmentMetadata,
      hpaInsight,
      t,
      environmentDetails,
      envServiceDetails
    } = this.props;
    let statusColor = getStatusColor(environmentState?.state);
    
    let repoUrl = "";
    switch (this.props.environmentDetails?.service_type) { 
      case CreateApp_TemplateTypes.git: repoUrl = this.props.environmentDetails.git_url; break;
      case CreateApp_TemplateTypes.cr:
      repoUrl = this.props.environmentDetails?.application?.image_service === "dockerhub"?
      this.props.environmentDetails.image_url.replace("docker.io","https://hub.docker.com/r"):
      this.props.environmentDetails.image_url;
      break;
      default: break;
    }







    const onClickHandler = () => this.props.changeHash("settings", 0)

    const externalHandler = () => {
      if(!this.props.environmentDetails.external_url){
        this.props.updateExternalUrl(this.props.environmentDetails.id, true)
      }
      else{
        this.props.updateExternalUrl(this.props.environmentDetails.id, false)
      }
    }
    return (
      <div data-test="overviewContainer">
        {this.props.environmentDetails?.service_type !== undefined && this.props.environmentDetails?.service_type !== CreateApp_TemplateTypes.op &&
          <>
          {environmentState && environmentState.state ? (
            <Grid container spacing={2} data-test="overviewCardContainer">
              <Grid item md={6} xs={12}>
                <DomainInfoCard environmentState={environmentState} tab="Overview" linkClick={onClickHandler} startEnv={this.props.startEnv} envRole={this.props.envRole} environmentDetails={this.props.environmentDetails} externalHandler={externalHandler}/>
              </Grid>
              <Grid item md={6} xs={12}>
                <Card className="overviewCard">

                  <CardContent>
                    <Grid
                      container
                      direction="column"
                      justify="center"
                    >
                      {/* <KeyValueRow rowKey={t('Projects.LoadbalancerInfo.regionLabel')} rowValue={this.props?.environmentDetails?.application?.cluster?.zone} />
                      {
                        this.props?.environmentDetails?.service_type > 0 &&
                        <>
                          {repoUrl &&
                            <KeyValueRow
                              rowKey={this.props.environmentDetails.service_type === CreateApp_TemplateTypes.git ? t('Environment.OverviewTab.git') : t('Environment.OverviewTab.cr')}
                              rowValue={(
                                <Link
                                  href={repoUrl}
                                  target="_blank"
                                  className="cnameLink"
                                  rel="noreferrer"
                                  underline="always"
                                >
                                  {repoUrl}<LaunchIcon className="openLinkIcon" />
                                </Link>)}
                            />
                          }
                          <KeyValueRow rowKey={this.props.environmentDetails.service_type === CreateApp_TemplateTypes.git ? t('Environment.OverviewTab.branch') : t('Environment.OverviewTab.tag')} rowValue={this.props.environmentDetails.service_type === CreateApp_TemplateTypes.git ? this.props.environmentDetails.git_branch : this.props.environmentDetails.image_tag} />

                        </>
                      }
                      <KeyValueRow rowKey={t('Environment.OverviewTab.lastDeployed')} rowValue={environmentMetadata?.info ? <DateHandler date={environmentMetadata.info?.last_deployed} /> : "-"} />

                      {
                        this.props?.environmentDetails?.service_type <= 0 &&
                        <>
                          {this.props?.environmentDetails?.variables && this.state.template_vars.map(key => (
                            <KeyValueRow key={key} rowKey={key} rowValue={this.state.system_vars[key]} />
                          ))}
                        </>
                      } */}
                      
                      <OverviewConfig environmentOverview={this.props.environmentOverview} state={environmentState.state} />

                      {environmentState?.state !== AppConstants.EnvironmentStatus.Stopped && (
                        <Grid item md={12} className="seeVariables">
                          <Link onClick={() => this.handleSeeVariable()}> {t('Environment.OverviewTab.seeVariables')} </Link>
                        </Grid>
                      )}
                    </Grid>
                  </CardContent>
                </Card>

              </Grid>
            </Grid>
          ) : (
            <div data-test="noStateContainer">
              <Grid>
                <Grid
                  container
                  direction="row"
                  justify="center"
                  alignItems="center"
                  spacing={2}
                >
                  <Grid
                    item
                    md={6}
                    xs={12}
                    data-test="noStateLeftGrid"
                  >
                    <Card className="skeletoncard">
                      <CardContent>
                        <Grid container>

                          <Grid item md={10} xs={10}>
                            <div>

                              <Typography style={{ color: statusColor }} variant="body2" className={classes.envState} >
                                <Skeleton height={20} width={"20%"} />
                              </Typography>
                            </div>

                            <Typography style={{ color: 'black' }} variant="h4">
                              <Skeleton height={20} width="50%" />
                            </Typography>
                            <Typography className="cnameLink">
                              <Skeleton height={20} width="20%" />
                            </Typography>
                          </Grid>
                          <Grid item md={2} xs={2}>
                            <Skeleton height={150} width={"100%"} />
                          </Grid>

                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item md={6} xs={12} data-test="noStateRightGrid">
                    {this.props.environmentDetails?.service_type !== undefined && this.props.environmentDetails?.service_type !== CreateApp_TemplateTypes.op &&
                      <Card className="skeletoncard">
                        <CardContent>
                          <Grid container spacing={2}>
                            {[1, 2, 3, 4].map(ind => (
                              <React.Fragment key={ind}>
                                <Grid item md={4}>
                                  <Typography variant="body2" >
                                    <Skeleton height={20} width={"100%"} />
                                  </Typography>
                                </Grid>
                                <Grid item md={8}>
                                  <Skeleton height={20} width={"100%"} />
                                </Grid>

                              </React.Fragment>
                            ))}

                          </Grid>

                        </CardContent>
                      </Card>
                    }
                  </Grid>
                </Grid>
              </Grid>
            </div>
          )}
          </>
        }
        {this.props.environmentDetails?.service_type === CreateApp_TemplateTypes.op && environmentState?.state === AppConstants.EnvironmentStatus.Running &&
          <Grid container spacing={2} data-test="overviewCardContainer">
            <Grid item md={12} xs={12}>
              <HelmServiceDetails serviceDetails={envServiceDetails} />
            </Grid>
          </Grid>
        }
            {this.state.dnsReady &&
          environmentState?.certificates &&
          environmentState.certificates[0] && (
          <div className="m-t-20" data-test="variableInfoContainer">
              <Card>
                <CardHeader 
                title={
                  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <LockOutlinedIcon fontSize="small" className="greenIcon" />
                    <Typography variant="h6">{t('Environment.OverviewTab.customDomain')}</Typography>
                  </div>
                }
                />
                  <Divider />
                  <CardContent>
                      {/* <Grid container spacing={3} className="m-b-10" alignItems="center">
                          <Grid item md={12}>
                              <Grid container spacing={2} alignItems="center">
                                  <Grid item>
                                      <LockOutlinedIcon fontSize="small" className="greenIcon" />
                                  </Grid>
                                  <Grid item>
                                      <Typography variant="h5" className="m-b-10">{t('Environment.OverviewTab.customDomain')}</Typography>
                                  </Grid>
                              </Grid>
                          </Grid>
                      </Grid> */}
                      <Grid>
                          <Grid container>
                              <Grid item xs={12} md={12} >
                                  <Typography gutterBottom variant="subtitle1" >
                                  {t('Environment.OverviewTab.letsEncrypt')}
                                  </Typography>
                              </Grid>
                              {/* <Grid item xs = {12} md = {12} >
                      <Typography gutterBottom variant="body2" >
                        <Link onClick={this.handleCertificateDetail}> {this.state.showCertificateDetails ? "Show Less" : "Show More"} </Link>
                      </Typography>
                    </Grid> */}
                          </Grid>
                          <Collapse in={this.state.showCertificateDetails && this.state.dnsReady} timeout={600} unmountOnExit>
                              <Grid container>
                                  <Grid item xs={6} md={2}>
                                      <Typography color="primary" variant="subtitle2">  {t('Environment.OverviewTab.certificate')} </Typography>
                                  </Grid>
                                  <Grid item xs={6} md={10}>
                                    <Typography color="textSecondary" variant="body2">{"Let's Encrypt"}</Typography>
                                  </Grid>
                              </Grid>
                              <Grid container>
                                  <Grid item xs={6} md={2}>
                                      <Typography color="primary" variant="subtitle2">{t('Environment.OverviewTab.domain')}</Typography>
                                  </Grid>
                                  <Grid item xs={6} md={10}>
                                    <Link href={`//${environmentState?.certificates[0]?.spec?.commonName}`} target="_blank" className="cnameLink">
                                      {environmentState.certificates[0].spec &&
                                        environmentState.certificates[0].spec
                                            .commonName}<LaunchIcon className="openLinkIcon" />
                                    </Link>
                                  </Grid>
                              </Grid>
                              <Grid container>
                                  <Grid item xs={6} md={2}>
                                      <Typography color="primary" variant="subtitle2">{t('Environment.OverviewTab.created')}</Typography>
                                  </Grid>
                                  <Grid item xs={6} md={10}>
                                    <Typography color="textSecondary" variant="body2">
                                      {environmentState.certificates[0].metadata &&
                                          getDateInStandardFormat(
                                            environmentState.certificates[0].metadata
                                              .creationTimestamp
                                      )}
                                    </Typography>
                                  </Grid>
                              </Grid>
                              {environmentState.certificates[0].status &&
                                environmentState.certificates[0].status
                                    .notAfter && (
                                    <Grid container>
                                        <Grid item xs={6} md={2}>
                                            <Typography color="primary" variant="subtitle2">{t('Common.expiryDate')} </Typography>
                                        </Grid>
                                        <Grid item xs={6} md={10}>
                                          <Typography color="textSecondary" variant="body2">
                                            {getDateInStandardFormat(
                                                environmentState.certificates[0].status
                                              .notAfter
                                            )}
                                          </Typography>
                                        </Grid>
                                    </Grid>
                                  )}
                          </Collapse>
                      </Grid>

                  </CardContent>
              </Card>
          </div>
          )}

            <div className="m-t-20" data-test="activityContainer">
                <Card>
                    <CardHeader
                      title={<Typography variant="h6">Activities</Typography>}
                      action={
                        <>
                        {
                          this.state.showActivity && 
                          <FormControlLabel
                          control={
                              <Switch
                                name="push"
                                color="primary"
                                checked={this.state.showAllLogs}
                                onChange={e => this.handleFilterLogs(e)}
                              />
                            }
                          label="Show All Logs"
                        />
                        }

                        <IconButton
                          onClick={() => this.handleShowActivity()}
                          aria-label="Show/Hide Activity"
                          aria-expanded={this.state.showActivity}
                          className={clsx(classes.expand, {
                          [classes.expandOpen]: this.state.showActivity,
                          })}
                        >
                            <ExpandMoreIcon />
                        </IconButton>
                        </>
              }
                    >
                    </CardHeader>
                    <Collapse in={this.state.showActivity} timeout={600} unmountOnExit>
                        <CardContent>
                            {/* {this.state.showActivity &&
                  } */}
                            <div>
                                <ActivityLogs activityLogs={this.props.activityLogs} realTimeActivityLogs={this.props.realTimeActivityLogs} showAllLogs = {this.state.showAllLogs}/>
                            </div>
                        </CardContent>
                    </Collapse>
                </Card>

                <AlertDashBoard changeHash={this.props.changeHash} overViewTab={true}/>

                {environmentDetails.service_type === CreateApp_TemplateTypes.op &&
                  environmentDetails.operator_payload && (
                    <Card className="m-t-20">
                      <CardHeader title="Installation Values"></CardHeader>
                      <CardContent>
                        <AceEditor
                          data-test="editor-container"
                          mode="yaml"
                          theme={"xcode"}
                          width="100%"
                          readOnly={true}
                          setOptions={{ showPrintMargin: false }}
                          editorProps={{ $blockScrolling: Infinity }}
                          value={yaml.dump(environmentDetails.operator_payload)}
                          className="editor"
                          fontSize="15px"
                        />
                      </CardContent>
                    </Card>
                  )}

                  <OverviewInsights
                    environmentDetails = {this.props.environmentDetails}
                    environmentOverviewInsights = {this.props.environmentOverviewInsights}
                    getUsageData = {this.getUsageData}
                    selectedNameSpace = { this.state.selectedNameSpace }
                    hpaInsight={hpaInsight}
                  />
            </div>
            {this.props.fetchingEnvOverviewInsight && <BackdropLoader message={t('Environment.OverviewTab.fetchingInsights')} />}
      </div>
    );
  }
}

/* istanbul ignore next */
const mapStateToProps = (state:any) => ({
  environmentOverviewInsights:
    state.EnvironmentReducer.environmentOverviewInsights,
  environmentState: state.EnvironmentReducer.environmentState,
  environmentDetails: state.EnvironmentReducer.environmentDetails,
  environmentMetadata: state.EnvironmentReducer.environmentMetadata,
  environmentOverview: state.EnvironmentReducer.environmentOverview,
  activityLogs: state.EnvironmentReducer.activityLogs,
  realTimeActivityLogs: state.EnvironmentReducer.realTimeActivityLogs,
  hpaInsight: state.EnvironmentReducer.hpaInsight,
  fetchingEnvOverviewInsight: state.EnvironmentReducer.fetchingEnvOverviewInsight,
  envServiceDetails: state.EnvironmentReducer.envServiceDetails,
  envRole: state.EnvironmentReducer.envRole
});

/* istanbul ignore next */
const mapDispatchtoProps = (dispatch:Dispatch) => {
  return {
    fetchEnvironmentOverViewInsights: (id:number, payload:{
      start_time: number;
      end_time: number;
  }) => dispatch(fetchEnvironmentOverViewInsights(id, payload)),
    fetchActivityLogs: (id:number) => dispatch(fetchActivityLogs(id)),
    clearEnvOverviewInfo: () => dispatch(clearEnvOverviewInfo()),
    fetchHpaInsight: (id:number, payload:{ start_time: number;end_time: number;
  }) => dispatch(fetchHpaInsight(id, payload)),
    fetchServiceDetails: (id:number) => dispatch(fetchServiceDetails(id)),
    updateExternalUrl: (id: number, status: boolean) => dispatch(updateExternalUrl(id, status))
  };
};

const connector=connect(
  mapStateToProps,
  mapDispatchtoProps
)
export default connector(withStyles(useStyles)(withTranslation()(OverviewTab)));

type PropsFromRedux= ConnectedProps<typeof connector>
