import React from 'react'
import { connect } from 'react-redux'
import { makeStyles } from '@material-ui/core/styles';
import { IconButton, Grid, Select, FormControl, MenuItem } from "@material-ui/core"
import ArrowDownwardIcon from '@material-ui/icons/ArrowDownward';
import RefreshIcon from '@material-ui/icons/Refresh';
import Ansi from 'ansi-to-react';
import { useTranslation } from 'react-i18next';
import NoContentImage from '../../nocontentimagecontainer/NoContentImage';
import "./logs.css"

const useStyles = makeStyles(() => ({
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
        position: 'relative'
    },
    podDropdown: {
        minWidth: 180,

    },
    refresh: {

    }
}));

interface LogsData {
    Log: string, 
    PodName: string
}

interface PodsData {
    Label : string
}

interface Props {
    logs: LogsData[];
    pods: PodsData[];
    fetchLogsData: (params: {
        pods?: boolean;
        logs: boolean;
        status?: boolean;
        duration: string | number;
        id?: number;
    }) => void;
    logsInitiate: {
        message: string;
    };
}

export const Logs = (props : Props) => {
    const [selectedPod, setSelectedPod] = React.useState("Select")
    const [selectedDuration, setSelectedDuration] = React.useState("50")
    const logEndRef = React.useRef<HTMLDivElement | null>(null);
    const classes = useStyles()
    const [t] = useTranslation()

    const scrollToBottom = () => {
        if (logEndRef?.current) {
            logEndRef.current.scrollIntoView({ behavior: "smooth" })
        }
    }

    const handlePodChange = (e: React.ChangeEvent<{ value: unknown }>) => {
        setSelectedPod(e.target.value as string)
        scrollToBottom()
    }

    const handleRefresh = () => {
        props.fetchLogsData({
            pods: true,
            logs: true,
            duration: selectedDuration
        })
    }

    const handleDurationChange = (e : React.ChangeEvent<{ value: unknown }>) => {
        setSelectedDuration(e.target.value as string)
        props.fetchLogsData({
            logs: true,
            duration: parseInt(e.target.value as string)
        })
    }

    return (
        <div className="logsTabContainer" data-test="log-container">
            <Grid container justify="flex-end" spacing={1}>
                
                <Grid item>
                    <IconButton title="Refresh Logs" color="primary" aria-label="Refresh" className={classes.refresh} onClick={handleRefresh} data-test="refreshIcon"><RefreshIcon style={{ fontSize: 36 }} /></IconButton>
                </Grid>
                <Grid item>
                    <FormControl variant="outlined" className={classes.podDropdown}>
                        <Select
                            labelId="demo-simple-select-outlined-label"
                            id="demo-simple-select-outlined"
                            value={selectedPod}
                            onChange={(e: React.ChangeEvent<{ value: unknown }>) => handlePodChange(e)}
                            MenuProps={{
                                anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                                transformOrigin: { vertical: "top", horizontal: "left" },
                                getContentAnchorEl: null
                            }}
                            disabled={props?.pods?.length === 0 || props?.logs?.length === 0}
                            data-test="podSelect"
                        >
                            <MenuItem value="Select">{t('Environment.LogsTab.selectLogs')}</MenuItem>
                            {
                                props.pods?.map((pod: {Label: string}, index: number) => <MenuItem key={index} value={pod.Label}>{pod.Label}</MenuItem>)
                            }
                            
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item>
                    <FormControl variant="outlined" className={classes.durationDropdown}>
                        <Select
                            labelId="demo-simple-select-outlined-label"
                            id="demo-simple-select-outlined"
                            value={selectedDuration}
                            onChange={(e) => handleDurationChange(e)}
                            disabled={props?.pods?.length === 0 || props?.logs?.length === 0}
                            MenuProps={{
                                anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                                transformOrigin: { vertical: "top", horizontal: "left" },
                                getContentAnchorEl: null
                            }}
                            data-test="durationSelect"
                        >
                          
                            <MenuItem value='50'>{t('Environment.LogsTab.fifty')}</MenuItem>
                            <MenuItem value='100'>{t('Environment.LogsTab.hundred')}</MenuItem>
                            <MenuItem value='500'>{t('Environment.LogsTab.five')}</MenuItem>
                            <MenuItem value='1000'>{t('Environment.LogsTab.thou')}</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
            </Grid>
            {
                (props.logs && selectedPod !== "Select") ? (
                    <div className={classes.logContainer} data-test="logsContainer"  >
                        <div className="arrowgodown">
                            <IconButton title={t('Environment.LogsTab.scroll')} color="primary" aria-label="Scroll To Bottom" className="arrowgodownbtn" onClick={() => scrollToBottom()} data-test="arrowButton">
                                <ArrowDownwardIcon fontSize="small" />
                            </IconButton>
                        </div>

                        <p>{props.logsInitiate?.message}</p>
                        <pre className="podlogs" data-test="logsMessages">
                            {
                                props.logs?.map((item: {Log: string, PodName: string}, idx : number) => {
                                    return (item.PodName === selectedPod) ? (item.Log !== "" ?
                                        <Ansi data-test="ansi-log" key={idx}>
                                            {item.Log}
                                        </Ansi>
                                        : "**No logs**") : ""
                                })
                            }
                        </pre>
                        <div id="logs-container" ref={logEndRef} data-test="logsEndRef">
                        </div>
                    </div>
                ) : (
                    <NoContentImage
                        message={t('Environment.LogsTab.showLogs')}
                        alt="No Logs"
                        data-test="noLogsImage"
                    />
                )}
        </div>
    )
}

const mapStateToProps = () => {
    
}

const mapDispatchToProps = () => ({

});

export default connect(mapStateToProps, mapDispatchToProps)(Logs)
