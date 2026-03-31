import React, { Component } from 'react';
import { withStyles } from '@material-ui/core/styles';
import { withTranslation } from "react-i18next";
import { connect } from 'react-redux';
import { fetchEnvLogs, fetchEnvLogsStatus, clearEnvLogsStatus, fetchPods } from '../../redux/actions';
import './logstab.css';
import BackdropLoader from '../../../../components/loader/BackdropLoader';
import Logs from '../../../../components/environment/logs/Logs';

const useStyles = () => ({
    durationDropdown: {
        minWidth: 120,
    },
    dropdownContainer: {
        display: "flex",
        justifyContent: "flex-end"
    },
    logContainer: {
        marginBottom: 20,
        backgroundColor: "#424242",
        color: "white",
        marginTop: 20,  
        height: "58vh",
        whiteSpace: "pre-line",
        overflowY: "auto",
        paddingLeft: 20,
        position:'relative'
    },
    podDropdown: {
        minWidth: 180,
     
    },
    refresh: {
     
    }
  });

export class LogsTab extends Component {
    constructor(props){
        super(props);
        this.state = {
            selectedPod : "Select",
            selectedDuration: "50",
        }
    }

    logEndRef = React.createRef()
    componentDidMount(){
        if(this.props.environmentDetails.id > 0){
            if(this.props.environmentDetails?.active){
                this.fetchLogsData(
                    {
                        pods: true,
                        logs: true,
                        id: this.props.environmentDetails?.id,
                    }
                )
            }
        }
    }

    scrollToBottom = () => {
        if(this.logEndRef && this.logEndRef.current){
            this.logEndRef.current.scrollIntoView({ behaviour: "smooth"})
        }
      }

    handlePodChange = (e) => {
        this.setState({
            selectedPod : e.target?.value
        })
        this.scrollToBottom()
    }
    handleDurationChange = (e) => {
        this.setState({
            selectedDuration: e.target?.value
        })
        this.props.fetchEnvLogs(this.props?.environmentDetails?.id, e.target?.value);
        this.scrollToBottom()
    }

    getLogsData = () => {
        this.props.fetchEnvLogs(this.props?.environmentDetails?.id, this.state.selectedDuration);
    }

    handleRefresh = () => {
        this.props.fetchPods(this.props.environmentDetails?.id);
        this.getLogsData(false);
        this.scrollToBottom()
    }

    fetchLogsData = (
        {
            pods = false,
            logs = false, 
            status = false, 
            duration = "50",
            id
        }
    ) => {
        if(!id){
            id = this.props.environmentDetails?.id
        }
        if (pods) {
            this.props.fetchPods(id)
        }
        if (logs) {
            this.props.fetchEnvLogs(id, parseInt(duration))
        }
        if(status){
            this.props.fetchEnvLogsStatus(id);
        }
    }

    UNSAFE_componentWillReceiveProps(nextProps) {
        if(nextProps){
            if(nextProps.environmentDetails.id > 0)
            {
                if (!this.props.environmentDetails.id || this.props.environmentDetails.id !== nextProps.environmentDetails.id)
                {
                    if(nextProps.environmentDetails.active){
                        this.fetchLogsData(
                            {
                                pods: true,
                                status: true,
                                logs: true,
                                id: nextProps.environmentDetails?.id,
                            }
                        )
                    }
                }
            }
            if(nextProps.environmentStatus){
                if(this.props.environmentStatus.length === 0 && nextProps.environmentStatus.length > 0)
                {
                }
            }
        }
    }


    componentWillUnmount(){
        this.props.clearEnvLogsStatus()
    }

    render () {
        const { t } = this.props;
        return (
            <div data-test="logsTabContainer">
                <Logs logs={this.props.environmentStatus} pods={this.props.environmentPods} fetchLogsData={this.fetchLogsData} logsInitiate={this.props.startFetchLogs} data-test= "logs" />

                { (this.props.fetchingPods || this.props.fetchingEnvLogs) && <BackdropLoader message={t('Environment.LogsTab.fetchLogs')} />}
            </div>
        )
    }
}

const mapStateToProps = state => ({
    environmentDetails: state.EnvironmentReducer.environmentDetails,
    startFetchLogs: state.EnvironmentReducer.startFetchLogs,
    environmentStatus: state.EnvironmentReducer.environmentStatus,
    fetchingEnvLogs: state.EnvironmentReducer.fetchingEnvLogs,
    environmentPods: state.EnvironmentReducer.environmentPods,
    fetchingPods: state.EnvironmentReducer.fetchingPods
})
  
const mapDispatchtoProps = dispatch => {
    return {
        clearEnvLogsStatus: () => dispatch(clearEnvLogsStatus()),
        fetchEnvLogs : (id, duration) => dispatch(fetchEnvLogs(id, duration)),
        fetchEnvLogsStatus : (id) => dispatch(fetchEnvLogsStatus(id)),
        fetchPods : (id) => dispatch(fetchPods(id)),
    }
}
  
export default connect(
    mapStateToProps,
    mapDispatchtoProps
)(withStyles(useStyles)(withTranslation()(LogsTab)))