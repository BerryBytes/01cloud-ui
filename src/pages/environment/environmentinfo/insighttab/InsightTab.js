import { withStyles } from '@material-ui/core/styles';
import React, { Component } from 'react';
import { withTranslation } from "react-i18next";
import { connect } from 'react-redux';
import { fetchEnvironmentInsights, clearEnvInsights } from '../../redux/actions';
import './insighttab.css';
import { getDurationInSeconds } from '../../../../helpers/utils'
import BackdropLoader from '../../../../components/loader/BackdropLoader';
import Insight from '../../../../components/environment/insight/Insight';

/*istanbul ignore next */
const useStyles = () => ({
    durationDropdown: {
        minWidth: 120,
    },
    podDropdown: {
        minWidth: 180,
    },
});

export class Insights extends Component {
    constructor(props){
        super(props);
        this.state = {
        }
    }

    componentDidMount() {
        if(this.props.environmentDetails.id)
            this.getUsageData({id : this.props.environmentDetails.id, duration: this.state.selectedDuration});
    }
    
    componentWillUnmount(){
        this.props.clearEnvInsights();
    }

    UNSAFE_componentWillReceiveProps(nextProps) {
        if(nextProps){
            if(nextProps.environmentDetails.id > 0)
            {
                if (!this.props.environmentDetails.id || this.props.environmentDetails.id !== nextProps.environmentDetails.id)
                {
                    this.getUsageData({id: nextProps.environmentDetails.id});
                }
            }
        }
    }

    getUsageData = ({id, duration="Hour"}) => {
        if(!id){
            id = this.props.environmentDetails?.id
        }
        const nowInS = Math.round(new Date().getTime()/ 1000)
        let payload = {
            "start_time": nowInS - getDurationInSeconds(duration),
            "end_time": nowInS
        }
        this.props.fetchEnvironmentInsights(id, payload);
    }

    render () {    
        const {t} = this.props  
        return (
            <div data-test="insightContainer">
                <Insight environmentState={this.props.environmentState} insights={this.props.environmentInsights} getUsageData={this.getUsageData} />
                { this.props.fetchingEnvInsight && <BackdropLoader message={t('Environment.InsightTab.fetchingInsights')} />}
            </div>
        )
    }
}

/* istanbul ignore next */
const mapStateToProps = state => ({
    environmentDetails: state.EnvironmentReducer.environmentDetails,
    environmentInsights: state.EnvironmentReducer.environmentInsights,
    environmentState: state.EnvironmentReducer.environmentState,
    hpaInsight: state.EnvironmentReducer.hpaInsight,
    fetchingEnvInsight: state.EnvironmentReducer.fetchingEnvInsight

})
  
/* istanbul ignore next */
const mapDispatchtoProps = dispatch => {
    return {
        fetchEnvironmentInsights : (id, payload) => dispatch(fetchEnvironmentInsights(id, payload)),
        clearEnvInsights: () => dispatch(clearEnvInsights()),     
    }
}
  
export default connect(
    mapStateToProps,
    mapDispatchtoProps
)(withStyles(useStyles)(withTranslation()(Insights)))