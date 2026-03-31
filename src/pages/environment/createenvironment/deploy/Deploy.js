import React, { Component } from 'react'
import { withStyles } from '@material-ui/core/styles';
import { withTranslation } from "react-i18next";
import { Button } from '@material-ui/core';
import { Grid, Typography,Card, CardContent } from '@material-ui/core';
import { connect } from 'react-redux';
import { createEnv } from '../../redux/actions';
import { coreConversion, spaceCoversion } from '../../../../helpers/utils'
import BackdropLoader from '../../../../components/loader/BackdropLoader';

const useStyles = () => ({
    actions: {
        display: "flex",
        justifyContent: 'center',
        paddingTop:20
    },
    gridContainer: {
        padding: 20
    },
    leftside: {
        paddingLeft:0
    },
    deployLogo:{
        width:20
    },
    ramLogo:{
        width:30
    },
   
});

class Deploy extends Component {
    constructor(props){
        super(props);
        this.state = {
            currentStep : 3,
        }
    }


    handleDeploy = () => {  
        const { completeData } = this.props;
        const payload = {
            name : completeData.systemDetail.environment,
            application_id: completeData.application_id,
            resource_id: completeData.systemDetail.resource.id,
            plugin_version_id: completeData.versionId,
            version: completeData.version,
            replicas: completeData.systemDetail.replicas,
            variables: {...completeData.generalsformData},
            user_variables:[...completeData.user_variables],
            git_branch: completeData.gitRepository ? completeData.systemDetail.gitBranch : "",
            deployment_strategy: completeData.deployment_strategy ? completeData.deployment_strategy : null,
            pvc: {
                enabled: completeData.systemDetail.support_pv,
                path: completeData.systemDetail.storage && completeData.systemDetail.storage.path,
                size: completeData.systemDetail.storage && completeData.systemDetail.storage.size,
                storageClass: completeData.systemDetail.storage && completeData.systemDetail.storage.storageClass
            }
        }
        this.props.createEnvAction(payload, this.props.history)
    }

    render () {
        const { t, classes,completeData } = this.props;
        const { systemDetail } = completeData ;
        if (this.props.activeStep !== this.state.currentStep) {
            return null
        }
        return (
            <Card>
                <CardContent>
                    <div>
                        <div>
                            <Grid container className={classes.gridContainer}>
                                <Grid item md={2} xs={12}>
                                    <div className={classes.leftside}>
                                        <Typography variant="body1">{t("ProjectName")}</Typography>
                                    </div>
                                </Grid>
                                <Grid item  md={3} xs={12}>
                                    <Typography variant="subtitle1"> { completeData.projectName }</Typography>
                                </Grid>
                            </Grid>
                            <Grid container className={classes.gridContainer}>
                                <Grid item md={2} xs={12}>
                                    <div className={classes.leftside}>
                                        <Typography variant="body1">{t("Template")}</Typography>
                                    </div>    
                                </Grid>
                                <Grid item md={3} xs={12}>
                                    <Grid container direction="row" justify="space-between" alignItems="center">
                                        <Grid item > 
                                            <img src="/images/icons/template.svg" alt="Temmplate" title="Template" className={classes.deployLogo}/>
                                            <Typography variant="subtitle1">{completeData.templateName}</Typography>
                                        </Grid>
                                        <Grid item >
                                            <img src="/images/icons/version.svg" alt="Version" title="Version" className={classes.deployLogo}/>
                                            <Typography variant="subtitle1">{completeData.selectedVersion}</Typography>
                                        </Grid>
                                        <Grid item >
                                            <img src="/images/icons/mode.svg" alt="Mode" title="Mode" className={classes.deployLogo}/>
                                            <Typography variant="subtitle1">{completeData.selectedInstallation}</Typography>
                                        </Grid>
                                    </Grid>
                         
                                </Grid>
                            </Grid>
                            <Grid container className={classes.gridContainer}>
                                <Grid item md={2} xs={3}>
                                    <div className={classes.leftside}>
                                        <Typography variant="body1">{t('Environment.Deploy.appName')}</Typography>
                                    </div>
                                </Grid>
                                <Grid item md={3} xs={12}>
                                    <Typography variant="subtitle1"> { completeData.appName }</Typography>
                                </Grid>
                            </Grid>
                            <Grid container className={classes.gridContainer}>
                                <Grid item md={2} xs={12}>
                                    <div className={classes.leftside}>
                                        <Typography variant="body1">{t('Environment.Deploy.appRegion')}</Typography>
                                    </div>
                                </Grid>
                                <Grid item md={3} xs={12}>
                                    <Typography variant="subtitle1"> { completeData.zone } </Typography>
                                </Grid>
                            </Grid>
                    
                            {
                        completeData.gitRepository && 
                        <Grid container className={classes.gridContainer}>
                            <Grid item md={2} xs={12}>
                                <div className={classes.leftside}>
                                    <Typography variant="body1">{t("Repository")}</Typography>
                                </div>    
                            </Grid>
                            <Grid item md={3} xs={12}>
                                <Grid container direction="row" justify="space-between" alignItems="center">
                                    <Grid item > 
                                        <img src="/images/icons/template.svg" alt="Repository name" title="Repository name" className={classes.deployLogo}/>
                                        <Typography variant="subtitle1">{completeData.gitRepoName}</Typography>
                                    </Grid>
                                    <Grid item >
                                        <img src="/images/icons/version.svg" alt="Branch" title="Branch" className={classes.deployLogo}/>
                                        <Typography variant="subtitle1">{systemDetail.gitBranch}</Typography>
                                    </Grid>
                                </Grid>
                            
                            </Grid>
                        </Grid>
                    }
                            {/* <Grid container className={classes.gridContainer}>
                        <Grid item xs={3}>
                            <div className={classes.leftside}>
                                <Typography variant="subtitle1">{t("Repository")}</Typography>
                            </div>
                        </Grid>
                        <Grid item xs={3}>
                            <TextField value="" variant="outlined" fullWidth></TextField>
                        </Grid>
                    </Grid> */}
                            <Grid container className={classes.gridContainer}>
                                <Grid item md={2} xs={12}>
                                    <div className={classes.leftside}>
                                        <Typography variant="body1">{t("Environments")}</Typography>
                                    </div>
                                </Grid>
                                <Grid item md={4} xs={12}>

                                    <Grid container direction="row" justify="space-between" alignItems="center">
                                        <Grid item >
                                            <img src="/images/icons/env.svg" alt="Environment" title="Environment" className={classes.deployLogo}/>
                                            <Typography variant="subtitle1">{systemDetail.environment}</Typography>
                                        </Grid>
                                        <Grid item >
                                            <img src="/images/icons/cpu.svg" alt="Core" title="Core" className={classes.deployLogo}/>
                                            <Typography variant="subtitle1">{coreConversion(systemDetail.resource.cores)}</Typography>

                                        </Grid>
                                        <Grid item >
                                            <img src="/images/icons/ram.svg" alt="RAM" title="RAM" className={classes.ramLogo}/>
                                            <Typography variant="subtitle1">{ spaceCoversion(systemDetail.resource.memory) }</Typography>

                                        </Grid>
                                        <Grid item >
                                            <img src="/images/icons/replica.svg" alt="Replica" title="Replica" className={classes.deployLogo}/>
                                            <Typography variant="subtitle1">{systemDetail.replicas}</Typography>
                                        </Grid>
                                    </Grid>

                                </Grid>
                            </Grid>
                        </div>                
                        <div className={classes.actions} >
                            <Button variant="contained" color='primary'  onClick={() => this.handleDeploy()}>
                                {t("CreateEnvironment")} 
                            </Button>
                        
                            {this.props.creatingEnv && <BackdropLoader message={t('Environment.Resources.creatingEnv')} /> }
                   
                        </div>
                    </div>
                </CardContent>
            </Card>
        )
    }
}

const mapStateToProps = state => ({
    creatingEnv: state.EnvironmentReducer.creatingEnv
})

const mapDispatchtoProps = dispatch => {
  return {
    createEnvAction : (jsonBody, history) => dispatch(createEnv(jsonBody, history)),
  }
}

export default connect(
    mapStateToProps,
    mapDispatchtoProps
  )(withStyles(useStyles)(withTranslation()(Deploy))) 
