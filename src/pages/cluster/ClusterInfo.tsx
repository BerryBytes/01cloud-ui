import React, { Component } from 'react';
import {
    Grid,
    Card,
    CardContent,
} from '@material-ui/core';
import { ClusterStatus } from '../../components/statusindicator/statusindicator'
import { withStyles, WithStyles, createStyles } from "@material-ui/core/styles";
import { connect, ConnectedProps } from 'react-redux';
import { getClusterDetails, clearClusterInfo } from './redux/actions'
import { AppConstants } from '../../constants/appconstants';
import { getDateInStandardFormat } from '../../helpers/utils'
import BackdropLoader from '../../components/loader/BackdropLoader'
import ClusterPackage from './clusterpackage';
import ClusterWS from '../../containers/ClusterWS';
import ClusterDNS from './ClusterDNS';
import ClusterEnvironmentDetails from './ClusterEnvironmentDetails';
import ClusterRegistry from './ClusterRegistry';
import { withTranslation, WithTranslation } from 'react-i18next';
import ClusterStorage from './ClusterStorage';
import NodeGroup from "./NodeGroup"
import ClusterOperator from './ClusterOperator';
import KeyValueRow from '../../components/keyvaluerow/KeyValueRow';
import ClusterMonitor from './ClusterMonitor';
import ClusterAdditionalSettings from "./ClusterAdditionalSettings"
import { Dispatch } from "redux";

/* istanbul ignore next */
const useStyles = () => createStyles({
    jobHeader: {
        display: "flex",
    },
    createJob: {
        marginLeft: "auto",
    },
    jobStatus: {
        paddingLeft: 15,
        display: "flex",
    },
    topcard:{
        minHeight:'130px'
    },
    noleftmargin:{
        marginLeft:0
    },
    clusterDetailsCard: {
        display: 'flex', 
        flexDirection: 'column', 
        gap: 12
    }
});

type State = {
};

interface Props extends PropsFromRedux, WithTranslation, WithStyles<typeof useStyles> {
    clusterId: number;
    updatePackage: (packages: any) => void;
    afterInstall: () => void;
}

export class ClusterInfo extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
        }
    }

    componentDidMount() {
        if(this.props.clusterId > 0)
        {
          this.props.getClusterDetails(this.props.clusterId);
        }
    }

    componentWillUnmount(){
        this.props.clearClusterInfo()
    }


    render() {
        const { classes, clusterDetails, t } = this.props;
        const cluster = clusterDetails?.cluster;
        
        return (
            <>
                <ClusterWS clusterId={ this.props.clusterId }  /> 
                {
                clusterDetails &&
                <Grid data-test="main-container">
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6} data-test="cluster-info">
                            <Card elevation={11} style={{height: '100%', minWidth: '100%'}}>
                                <CardContent>
                                    <div className={classes.clusterDetailsCard}>
                                        {
                                            clusterDetails.cluster_version &&
                                                <KeyValueRow data-test="cluster-version" rowKey={t('Cluster.ClusterInfo.version')} rowValue={ clusterDetails.cluster_version} />
                                        }
                                        <KeyValueRow rowKey={t('Cluster.ClusterInfo.provider')} rowValue={clusterDetails.provider ? clusterDetails.provider_name : clusterDetails.cluster.provider } data-test="cluster-provider" />
                                        
                                        <KeyValueRow rowKey={t('Cluster.ClusterInfo.status')} rowValue={clusterDetails.type === "imported" ? <ClusterStatus status="imported" data-test="cluster-status"/>:<ClusterStatus status={clusterDetails.status} data-test="cluster-status"/>} className="clusterInfoStatus" />
                                        <KeyValueRow rowKey={t('Cluster.ClusterInfo.created')} rowValue={getDateInStandardFormat(clusterDetails.createdat) } data-test="cluster-created" />
                                    </div>
                                </CardContent>
                            </Card>
                        </Grid>
                        {
                            clusterDetails.type !== "imported" &&
                            <Grid item xs={12} sm={6} data-test="project-info">
                                <Card className={classes.topcard} elevation={11}>
                                    <CardContent>
                                        <div className={classes.clusterDetailsCard}>
                                            {/* {
                                                clusterDetails.project_id &&
                                                    <KeyValueRow rowKey={t('Cluster.ClusterInfo.projectId')} rowValue={ clusterDetails.project_id} data-test="project-id" />
                                            }
                                            {
                                                clusterDetails.vpc_name &&
                                                <KeyValueRow rowKey={t('Cluster.ClusterInfo.vpc')} rowValue={ clusterDetails.vpc_name} data-test="project-vpc" />
                                            }
                                            {
                                                clusterDetails.network_cidr &&
                                                <KeyValueRow rowKey={t('Cluster.ClusterInfo.vpcCIDR')} rowValue={ clusterDetails.network_cidr} data-test="project-cidr" />
                                            }
                                            {
                                                clusterDetails.subnet_cidr_range &&
                                                <KeyValueRow rowKey={t('Cluster.ClusterInfo.subnetCIDR')} rowValue={clusterDetails.subnet_cidr_range} data-test="project-subnet" />
                                            } */}
                                            {
                                                clusterDetails.zone && clusterDetails.zone.length > 0 && 
                                                    <KeyValueRow rowKey={t('Cluster.ClusterInfo.zone')} rowValue={(clusterDetails.zone[0]).toString()} data-test="project-zone" />
                                                 
                                            }
                                            <KeyValueRow rowKey={t('Cluster.ClusterInfo.type')} rowValue={clusterDetails.type === "imported" ? "Imported" : "Created" } data-test="cluster-type" />
                                        </div>
                                            {/* <Grid item md={4} xs={6}>
                                                <Typography color="primary" variant="h6">Image Repo Service</Typography>
                                            </Grid>
                                            <Grid item md={8} xs={6} data-test="project-irs" >{ cluster?.ImageRepoService }</Grid>
                                            <Grid item md={4} xs={6}>
                                                <Typography color="primary" variant="h6">Image Repo Project</Typography>
                                            </Grid>
                                            <Grid item md={8} xs={6} data-test="project-irp" >{cluster?.ImageRepoProject}</Grid> */}
                                    </CardContent>
                                </Card>
                            </Grid>
                        }
                        {
                            clusterDetails.type === "imported" &&
                            <Grid item xs={12} sm={6} data-test="cluster-imported">
                                <Card elevation={11} style={{height: '100%', minWidth: '100%'}}>
                                    <CardContent>
                                        <div className={classes.clusterDetailsCard}>
                                            <KeyValueRow rowKey={t('Cluster.ClusterInfo.type')} rowValue={clusterDetails.type === "imported" ? "Imported" : "Created" } data-test="cluster-type" />
                                            {
                                                clusterDetails.cluster.labels &&
                                                <KeyValueRow rowKey={t('Cluster.ClusterInfo.label')} rowValue={clusterDetails.cluster && clusterDetails.cluster.labels} data-test="imported-zone" />
                                            }
                                            <KeyValueRow rowKey={t('Cluster.ClusterInfo.region')} rowValue={ clusterDetails.region?clusterDetails.region: clusterDetails.cluster.region} data-test="cluster-region" />
                                            <KeyValueRow rowKey={t('Cluster.ClusterInfo.zone')} rowValue={clusterDetails.cluster && clusterDetails.cluster.zone} data-test="imported-zone" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </Grid>
                        }
                    </Grid>
                        {/* {
                            cluster &&
                            <>
                                {
                                    (!cluster.ImageRepoService || !cluster.ImageRepoProject) &&
                                    <ClusterImportEndpoints clusterId={cluster.id} mainClusterId={ this.props.clusterId } data-test="update-repo" />
                                }
                            </>
                        } */}

                            {cluster && clusterDetails.type !== "imported" && !!clusterDetails.node_group_count && 
                                <NodeGroup clusterDetails={clusterDetails} />
                            }
                            {
                                cluster &&
                                <>
                                    {
                                        <ClusterDNS
                                            dnsId={cluster.dns_id ?? null}
                                            clusterId={cluster.id}
                                            mainClusterId={this.props.clusterId}
                                            packagesInstalled={clusterDetails.status === "package-installed"}
                                            destroyed={clusterDetails.status === "destroyed"}
                                            data-test="cluster-dns"
                                        />
                                    }
                                </>
                            }
                            {cluster &&
                                <ClusterRegistry clusterId={cluster.id} destroyed={clusterDetails.status === "destroyed"} mainClusterId={this.props.clusterId} cluster={cluster} data-test="cluster-registry" />
                            }
                            {
                                cluster &&
                                <ClusterStorage
                                    packagesInstalled={clusterDetails.status === "package-installed"}
                                    destroyed={clusterDetails.status === "destroyed"}
                                    clusterDetails={clusterDetails}
                                    data-test="cluster-storage"
                                />
                            }
                            {
                                cluster && cluster.dns_id > 0 &&
                                <>
                                    {
                                        (clusterDetails?.type === "imported" || clusterDetails?.status === AppConstants.ClusterStatus.Applied || clusterDetails?.status === AppConstants.ClusterStatus.PackageInstalled || clusterDetails?.status === AppConstants.ClusterStatus.PackageInstalling) &&
                                        <ClusterPackage
                                            updatePackageList={this.props.updatePackage}
                                            afterInstall={this.props.afterInstall}
                                            registrySet={cluster.image_registry_id > 0}
                                            clusterDetails={this.props.clusterDetails}
                                        />
                                    }
                                </>
                            }
                            {
                                cluster && <ClusterOperator cluster={clusterDetails} />
                            }
                            {
                                <ClusterMonitor clusterId={this.props.clusterId} />
                            } 
                            {cluster && (
                                <ClusterAdditionalSettings
                                    clusterId={cluster.id}
                                    clusterRequestId={clusterDetails.id}
                                    clusterColor={cluster.color}
                                    clusterLabels={cluster.labels}
                                    data-test="cluster-additionalSettings"
                                />
                            )}
                            {
                                cluster &&    
                                <ClusterEnvironmentDetails
                                    clusterId={cluster.id}
                                />
                            }     
                </Grid>
                }
                { this.props.fetchingClusterDetails && <BackdropLoader message={t('Cluster.ClusterInfo.loadingClusterDetails')} data-test="loader"/> }
            </>
        )
    }
}

/* istanbul ignore next */
const mapStateToProps = (state: any) => ({
    clusterDetails: state.ClusterReducer.clusterDetails,
    fetchingClusterDetails: state.ClusterReducer.fetchingClusterDetails
})

/* istanbul ignore next */
const mapDispatchtoProps = (dispatch: Dispatch) => {
    return {
        getClusterDetails: (id: number) => dispatch(getClusterDetails(id)),
        clearClusterInfo: () => dispatch(clearClusterInfo())
    }
}

const connector = connect(mapStateToProps, mapDispatchtoProps);
type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(withStyles(useStyles)(withTranslation()(ClusterInfo)));
