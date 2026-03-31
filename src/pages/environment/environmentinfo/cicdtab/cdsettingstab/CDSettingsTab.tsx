import {
    Card,
    CardActions,
    CardContent,
    Divider,
    Button,
    Popover,
    Link,
    Typography,
    Grid,
    CardHeader,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import AccountTreeOutlinedIcon from '@material-ui/icons/AccountTreeOutlined';
import React, { Component } from 'react';
import { withTranslation,WithTranslation } from "react-i18next";
import { connect,ConnectedProps } from 'react-redux';
import DeploymentStrategy from '../../../../../components/cddeployment/DeploymentStrategy';
import ConfirmActionPopup from '../../../../../components/confirmactionpopup/ConfirmActionPopup';
import BackdropLoader from '../../../../../components/loader/BackdropLoader';
import { CreateApp_TemplateTypes } from '../../../../../constants/enums';
import { isAuthorized } from '../../../../../helpers/utils';
import { updateEnvironment } from '../../../redux/actions'
import { Dispatch } from 'redux';
import { WithStyles, createStyles } from "@material-ui/core";
import { IdeploymentStrategy ,DeploymentValue} from '../../../../../models/Environment.model';
import CDChangePopup from '../../../../../components/cdchangepopup/CDChangePopup';
/* istanbul ignore next */
const useStyles = () => createStyles({
    branchInfo: {
        display: 'flex',
        alignItems: 'center'
    },
    paper: {
        maxWidth: 400,
        padding: 10,
        borderRadius: 9
    }
});

interface Iprops extends PropsFromRedux,WithStyles,WithTranslation{
    handleCDChange:()=>void;
    handleAgree: any
}
type Tdata={
    isPush: boolean;
    }
interface Istate {
    isPush:                    boolean;
    isTag:                     boolean;
    isConfirmSettingsSaveOpen: boolean;
    anchorEl: Element | ((element: Element) => Element) | null;
    popOverType:               number;
    oldData:                   Partial<Tdata>;
    deploymentErrors:          any; //[]

    deployment_strategy:       Partial<IdeploymentStrategy>;
}
export class CDSettingsTab extends Component<Iprops,Istate> {
    constructor(props:Iprops) {
        super(props);
        this.state = {
            isPush: false,
            isTag: false,
            isConfirmSettingsSaveOpen: false,
            anchorEl: null,
            popOverType: 0,
            oldData: {},
            deploymentErrors: [],
            deployment_strategy: {},
        }
    }

    componentDidMount() {
        const eventsArray = this.props.cdSettings && this.props.cdSettings.events ? this.props.cdSettings.events.split(',') : [];
        const oldData = {
            isPush: eventsArray.includes("push"),
        }
        this.setState({
            oldData
        })
    }


    UNSAFE_componentWillReceiveProps = (newProps:Iprops) => {
        if (newProps.cdSettings) {
            if (JSON.stringify(this.props.cdSettings) !== JSON.stringify(newProps.cdSettings)) {
                const eventsArray = newProps.cdSettings.events ? newProps.cdSettings.events.split(',') : [];
                const oldData = {
                    isPush: eventsArray.includes("push"),
                }
                this.setState({
                    isPush: eventsArray.includes("push"),
                    oldData,
                })
            }
        }
    }
    
    /* istanbul ignore next */

    handleSave = () => {
        this.setState({
            isConfirmSettingsSaveOpen: true
        })
    }

    disagreeSettingsSaveHandler = () => {
        this.setState({
            isConfirmSettingsSaveOpen: false
        })
    }

    agreeSettingsSaveHandler = () => {

        const jsonBody:{
            deployment_strategy: Partial<IdeploymentStrategy>;
        } = {
            deployment_strategy: this.state.deployment_strategy
        }
        this.props.updateEnvironment(this.props.environmentDetails.id, jsonBody);
        this.setState({
            isConfirmSettingsSaveOpen: false
        })
    }
    
    /* istanbul ignore next */


    handlePopoverClose = (e:{}) => {
        this.setState({ anchorEl: null });
    };

    /* istanbul ignore next */

    /* istanbul ignore next */

    /* istanbul ignore next */

    /* istanbul ignore next */

    isError = () => {
        let error = false
        return error
    }

    /* istanbul ignore next */
    hasChanged = () => {
        if (Object.keys(this.state.oldData).length > 0) {
            const newData = {
                isPush: this.state.isPush,
            }

            let changed = false
            Object.keys(this.state.oldData).forEach((k:string) => {
                if (JSON.stringify(newData[k as keyof typeof newData]) !== JSON.stringify(this.state.oldData[k as keyof Tdata])) {
                    changed = true
                    return
                }
            })
            return changed
        }
    }

    handleDeploymentTypeChange = (payload:DeploymentValue, deploymentType:string, err:any) => {
        this.setState({
            deployment_strategy: {[deploymentType]: payload},
            deploymentErrors: err
        })

    }

    render() {
        const { classes, environmentDetails, envRole, t } = this.props

        return (
            <Card elevation={1} className='ciSettings'>
                <CardHeader
                    title={<Typography variant='h6'>{t("Environment.SettingsTab.cdSettings")}</Typography>}
                    subheader={<Typography variant='body2' color='textSecondary'>{t("Environment.SettingsTab.manageCD")}</Typography>}
                    action={
                        this.props.cdSettingsError !== 401 &&
                        <>
                            
                            {
                                isAuthorized("update", envRole.name) && (
                                        <Button color="primary" 
                                            disabled={this.state.deploymentErrors?.length>0 }
                                            variant="contained"
                                            onClick={() => this.handleSave()}
                                            data-test="save-button"
                                        >
                                            {t('Environment.CDSettingsTab.save')}
                                        </Button>
                                )
                            }
                        </>
                    }
                />
                <Divider />
                <CardContent>
                <form>
                    {
                        this.props.cicdSettingsError !== 401 &&
                        <Grid container spacing={1}>
                            <Grid item md={4} data-test="branch-info">
                                {/* <AccountTreeOutlinedIcon color="primary" />
                                <Typography variant="h5" className='oneRemLeftMarginSeperator' data-test="branch-name">
                                    { this.props.environmentDetails?.service_type === CreateApp_TemplateTypes.git ? environmentDetails?.git_branch : environmentDetails?.image_tag}
                                </Typography>
                                {this.props.environmentDetails?.service_type ===
                                    CreateApp_TemplateTypes.cr &&
                                    isAuthorized("update", envRole.name) && (
                                        <Button
                                        color="primary"
                                        variant="contained"
                                        className="oneRemLeftMarginSeperator"
                                        onClick={this.props.handleCDChange}
                                        >
                                        {t("Environment.SettingsTab.change")}
                                        </Button>
                                    )} */}
                                {this.props.environmentDetails?.service_type === CreateApp_TemplateTypes.cr && isAuthorized("update", envRole.name) && (<CDChangePopup handleAgree={this.props.handleAgree} />)}
                            </Grid>
                            <DeploymentStrategy 
                                handleChange={(val,type, err) => {
                                    this.handleDeploymentTypeChange(val,type, err)
                                }}
                                deployment = {this.props.environmentDetails?.deployment_strategy}
                            />
                        </Grid>

                    }
                    {
                        this.props.cdSettingsError === 401 &&
                        <Typography variant='h5' data-test="cd-error-message">{t('Environment.CDSettingsTab.permissionError')}</Typography>
                    }
                </form>
                </CardContent>
                <Popover
                    id='webhook_pop'
                    open={Boolean(this.state.anchorEl)}
                    classes={{
                        paper: classes.paper,
                    }}
                    anchorEl={this.state.anchorEl}
                    onClose={(e) => this.handlePopoverClose(e)}
                    anchorOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    transformOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                    }}
                >
                    {
                        this.state.popOverType === 1 &&
                        <Typography variant='h5'>
                        {t('Environment.CDSettingsTab.createUrl')} <Link href='https://api.slack.com/messaging/webhooks#create_a_webhook' target="_blank" rel="noreferrer" underline='hover'>{t('Environment.CDSettingsTab.slack')} </Link>
                        </Typography>
                    }
                    {
                        this.state.popOverType === 2 &&
                        <Typography variant='h5'>
                        {t('Environment.CDSettingsTab.hmacError')}  <Link href='#' target="_blank" rel="noreferrer" underline='hover'>{t('Environment.CDSettingsTab.readMore')} </Link>
                        </Typography>
                    }
                </Popover>
                <ConfirmActionPopup open={this.state.isConfirmSettingsSaveOpen} handleAgree={this.agreeSettingsSaveHandler} handleDisAgree={this.disagreeSettingsSaveHandler} message={t('Environment.CDSettingsTab.update')}  yesText={t('Environment.CDSettingsTab.yesText')}  noText={t('Environment.CDSettingsTab.noText')}  />
                {this.props.updatingEnv && <BackdropLoader message={t('Environment.CDSettingsTab.updatingSettings')}  />}
            </Card>
        )
    }
}

/* istanbul ignore next */
const mapStateToProps = (state:any) => ({
    envRole: state.EnvironmentReducer.envRole,
    environmentDetails: state.EnvironmentReducer.environmentDetails,
    updatingEnv: state.EnvironmentReducer.updatingEnv,
    cdSettings:state.CICDReducer.cdSettings,
    cicdSettingsError:state.CICDReducer.cicdSettingsError,
    cdSettingsError: state.CICDReducer.cdSettingsError,
})

/* istanbul ignore next */
const mapDispatchtoProps = (dispatch:Dispatch) => { //dispatch
    return {
        updateEnvironment : (id:number, jsonBody:{
            deployment_strategy: Partial<IdeploymentStrategy>;
        },source?:number, changeHash?:(hash:string,value:number,envId?:number,delay?:number)=>void) => dispatch(updateEnvironment(id, jsonBody, source, changeHash)),
    }
}
const connector=connect(
    mapStateToProps,
    mapDispatchtoProps
)
export default connector(withStyles(useStyles)(withTranslation()(CDSettingsTab)))
type PropsFromRedux=ConnectedProps<typeof connector>