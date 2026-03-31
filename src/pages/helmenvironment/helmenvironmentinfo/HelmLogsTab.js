import React from 'react'
import { connect } from 'react-redux'
import { fetchHelmPods, fetchHelmLogs, startfetchHelmLogs, clearHelmLogsDetails } from "../redux/actions"
import BackdropLoader from '../../../components/loader/BackdropLoader';
import Logs from '../../../components/environment/logs/Logs';
import { useTranslation } from 'react-i18next';

export const HelmLogsTab = (props) => {
    const [t] = useTranslation()
    const fetchLogsData = React.useCallback((
        {
            pods = false,
            logs = false,
            duration = "50",
            id,
        }
    ) => {
        if (!id) {
            id = props.helmEnvironmentDetails?.id
        }
        if (pods) {
            props.fetchHelmPods(id)
        }
        if (logs) {
            props.startfetchHelmLogs(id, parseInt(duration))
        }
    }, [])

    React.useEffect(() => {
        return (() => {
            props.clearHelmLogsDetails()
        })
    }, [])

    React.useEffect(() => {
        if (props.helmEnvironmentDetails) {
            fetchLogsData(
                {
                    pods: true,
                    logs: true,
                    id: props.helmEnvironmentDetails?.id
                }
            )
        }
    }, [props.helmEnvironmentDetails?.id])

    return (
        <div className="helmLogs" data-test="helm-logs-container">
            <Logs logs={props.helmLogs} pods={props.helmPods} fetchLogsData={fetchLogsData} logsInitiate={props.helmLogsInitiate} />

            {props.fetchingHelmLogs && <BackdropLoader message={t('HelmEnvironment.helmLogs')} data-test="fetch-helmlogs" />}
            {props.fetchingHelmPods && <BackdropLoader message={t('HelmEnvironment.helmPods')} data-test="fetch-pods" />}
            {props.isLoading && <BackdropLoader message={t('HelmEnvironment.helmLogsFetch')} data-test="loading"/>}
        </div>
    )
}

/* istanbul ignore next */
const mapStateToProps = (state) => ({
    helmEnvironmentDetails: state.HelmEnvironmentReducer.helmEnvironmentDetails,
    helmPods: state.HelmEnvironmentReducer.helmPods,
    helmLogsInitiate: state.HelmEnvironmentReducer.helmLogsInitiate,
    helmLogs: state.HelmEnvironmentReducer.helmLogs,
    fetchingHelmPods: state.HelmEnvironmentReducer.fetchingHelmPods,
    fetchingHelmLogs: state.HelmEnvironmentReducer.fetchingHelmLogs,
    isLoading: state.HelmEnvironmentReducer.isLoading,
})

/* istanbul ignore next */
const mapDispatchToProps = (dispatch) => ({
    fetchHelmPods: (id) => dispatch(fetchHelmPods(id)),
    startfetchHelmLogs: (id, lines) => dispatch(startfetchHelmLogs(id, lines)),
    fetchHelmLogs: (id) => dispatch(fetchHelmLogs(id)),
    clearHelmLogsDetails: () => dispatch(clearHelmLogsDetails()),
})

export default connect(mapStateToProps, mapDispatchToProps)(HelmLogsTab)
