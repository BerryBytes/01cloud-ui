import React from 'react'
import { connect } from 'react-redux'
import Insight from '../../../components/environment/insight/Insight'
import { getDurationInSeconds } from '../../../helpers/utils'
import { fetchHelmEnvInsight } from "../redux/actions"

export const HelmInsights = (props) => {

    const getUsageData = ({ id, duration = "Hour" }) => {
        if (!id) {
            id = props.helmEnvironmentDetails?.id
        }
        const nowInS = Math.round(new Date().getTime() / 1000)
        let payload = {
            "start_time": nowInS - getDurationInSeconds(duration),
            "end_time": nowInS
        }
        props.fetchHelmEnvInsight(id, payload)
    }
    React.useEffect(() => {
        if (props.helmEnvironmentDetails) {
            getUsageData({ id: props.helmEnvironmentDetails?.id })
        }
    }, [])
    return (
        <div>
            <Insight
                environmentState={props.helmEnvironmentState}
                insights={props.helmEnvironmentInsights ?? {}}
                getUsageData={getUsageData}
            />
        </div>
    )
}

/* istanbul ignore next */
const mapStateToProps = (state) => ({
    helmEnvironmentDetails: state.HelmEnvironmentReducer.helmEnvironmentDetails,
    helmEnvironmentState: state.HelmEnvironmentReducer.helmEnvironmentState,
    helmEnvironmentInsights: state.HelmEnvironmentReducer.helmEnvironmentInsights,
})

/* istanbul ignore next */
const mapDispatchToProps = (dispatch) => ({
    fetchHelmEnvInsight: (id, payload) => dispatch(fetchHelmEnvInsight(id, payload)),

})

export default connect(mapStateToProps, mapDispatchToProps)(HelmInsights)
