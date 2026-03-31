import { makeStyles } from '@material-ui/styles';
import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import CPUChartCard from '../../chartcard/CPUChartCard';
import RAMChartCard from '../../chartcard/RAMChartCard';
import DataUsageChartCard from '../../chartcard/DataUsageChartCard';
import { FormControl, Grid, MenuItem, Select } from '@material-ui/core';
import "./insight.css"
import { EnvironmentInsight, EnvironmentState } from '../../../models/Environment.model';

interface Props {
    environmentState: EnvironmentState;
    getUsageData: (duration: any) => void;
    insights : EnvironmentInsight;
}

interface PodProps {
    podname: string;
    label: string;
}

const useStyles = makeStyles(() => ({
    durationDropdown: {
        minWidth: 120, 
    },
    podDropdown: {
        minWidth: 180,
    },
}));

export default function Insight(props: Props) {
    const [selectedDuration, seetSelectedDuration] = useState("Hour")
    const [selectedPod, setSelectedPod] = useState("")

    const [t] = useTranslation()
    const classes = useStyles()

    useEffect(() => {
        if (props.environmentState?.pod_status && props.environmentState.pod_status[0]?.podname) {
            const defaultPodSelected = props.environmentState.pod_status[0].podname;
            setSelectedPod(defaultPodSelected)
        }
    }, [props.environmentState])

    const handleDurationChange = (e:  React.ChangeEvent<{ value: unknown }>) => {
        seetSelectedDuration(e.target.value as string)
        props.getUsageData({ duration: e.target.value });
    }

    const handlePodChange = (e: React.ChangeEvent<{ value: unknown }>) => {
        setSelectedPod(e.target.value as string)
    }

    return (
        <div data-test="insightContainer">
            <Grid container justify="flex-end" spacing={1}>
                <Grid item>
                    <FormControl variant="outlined" className={classes.podDropdown}>
                        <Select
                            labelId="demo-simple-select-outlined-label"
                            id="demo-simple-select-outlined"
                            value={selectedPod}
                            onChange={handlePodChange}
                            MenuProps={{
                                anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                                transformOrigin: { vertical: "top", horizontal: "left" },
                                getContentAnchorEl: null
                            }}
                            data-test="podSelect"
                        >
                            {
                                props.environmentState?.pod_status && props.environmentState?.pod_status.map((pods : PodProps) => <MenuItem key={pods.podname} value={pods.podname}>{pods.label}</MenuItem>)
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
                            onChange={handleDurationChange}
                            MenuProps={{
                                anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                                transformOrigin: { vertical: "top", horizontal: "left" },
                                getContentAnchorEl: null
                            }}
                            data-test="timeSelect"
                        >
                            <MenuItem value={'Hour'}>{t('Environment.OverviewTab.hour')}</MenuItem>
                            <MenuItem value={'Day'}>{t('Environment.OverviewTab.day')}</MenuItem>
                            <MenuItem value={'Week'}>{t('Environment.OverviewTab.week')}</MenuItem>
                            <MenuItem value={'Month'}>{t('Environment.OverviewTab.month')}</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
            </Grid>
            <div className="m-t-20" data-test="chartContainer">
                <Grid container spacing={3}>
                    {
                        <Grid item sm={12} xs={12} md={12}>
                            <DataUsageChartCard
                                selectedPod={selectedPod}
                                environmentInsights={props.insights}
                            />
                        </Grid>
                    }
                    {
                        <Grid item sm={12} xs={12} md={12}>
                            <CPUChartCard
                                selectedPod={selectedPod}
                                environmentInsights={props.insights}
                            />
                        </Grid>
                    }
                    {
                        <Grid item sm={12} xs={12} md={12}>
                            <RAMChartCard
                                selectedPod={selectedPod}
                                environmentInsights={props.insights}
                            />
                        </Grid>
                    }
                </Grid>
            </div>
        </div>
    )
}
