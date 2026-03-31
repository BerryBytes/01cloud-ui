import React from 'react';
import { Card, CardContent, CardHeader , InputLabel, Typography } from '@material-ui/core';
import LineChart from '../linechart/LineChart'

    

interface ChartCardProps {
    title: string;
    lineColor: string;
    lineTitle1?: string;
    lineTitle2?: string;
    secondlinecolor?: string;
    data?: any;  
    maxY?: any;
    legend?: boolean;  
    xtitle?: string;
    ytitle?: string;
    source?: string;
    suffix?: string;
    chartLabel?: string;
  }

export const ChartCard = (props : ChartCardProps) => {

    return (
        <Card data-test="main-container" elevation={1}>
            <CardHeader 
                title={
                    <Typography variant='subtitle2' style={{display:'flex', alignItems:'center', gap: 24}}>
                        {props.title}
                        <div style={{display:'flex', alignItems:'center', gap: 24}}>
                            <div style={{height: 12, width: 12, borderRadius: '50%', backgroundColor: props.lineColor}}></div>
                            {props.lineTitle1 && (<Typography variant='caption'>{props.lineTitle1}</Typography>)}
                        </div>
                        {props.secondlinecolor && (
                            <div style={{display:'flex', alignItems:'center', gap: 24}}>
                                <div style={{height: 12, width: 12, borderRadius: '50%', backgroundColor: props.secondlinecolor}}></div>
                                {props.lineTitle2 && (<Typography variant='caption'>{props.lineTitle2}</Typography>)}
                            </div>
                        )}
                    </Typography>
                } 
            />
            <CardContent>
                {props.data?.data ?  <LineChart data={ props.data } maxY={ props.maxY } ytitle={ props.ytitle } source={ props.source } suffix={ props.suffix } data-test="line-chart"/> : <InputLabel data-test="no-data-label">No data available</InputLabel> }   
            </CardContent>
        </Card>  
    )
};

export default ChartCard;
