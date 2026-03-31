import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { convertToChartData, formatSizeUnits } from '../../helpers/utils'
import ChartCard from './ChartCard'
import { EnvironmentInsight } from '../../models/Environment.model';

interface DataUsageChartCardProps {
    environmentInsights?: EnvironmentInsight;
    selectedPod?: string;
}

export default function DataUsageChartCard(props: DataUsageChartCardProps) {
    const { selectedPod, environmentInsights } = props
    const [t] = useTranslation()

    const [data_transfer_usage, unitObjectRT] = useMemo(() => {
        let converted_data : any;
        let receive_tranfer_usage = selectedPod && environmentInsights?.data_transfer?.receive?.filter((itm : any) => itm.metric?.pod ? itm.metric.pod === selectedPod : itm.metric?.container === selectedPod);
        let transfer_tranfer_usage = selectedPod && environmentInsights?.data_transfer?.transfer?.filter((itm : any) => itm.metric?.pod ? itm.metric.pod === selectedPod : itm.metric?.container === selectedPod);
        const maxValueOfY_Recieve = receive_tranfer_usage && receive_tranfer_usage.length > 0 ? Math.max(...receive_tranfer_usage[0].values.map((o: any) => o[1]), 0) : 0;
        const maxValueOfY_Transfer = transfer_tranfer_usage && transfer_tranfer_usage.length > 0 ? Math.max(...transfer_tranfer_usage[0].values.map((o : any) => o[1]), 0) : 0;
        const maxOfRT = Math.max(maxValueOfY_Recieve, maxValueOfY_Transfer);
        let unitObjectRTData = formatSizeUnits(maxOfRT, 2);
        if (receive_tranfer_usage && receive_tranfer_usage.length > 0 && transfer_tranfer_usage && transfer_tranfer_usage.length > 0) {
            const _temp_data = [
                {
                    receive_data: receive_tranfer_usage[0].values,
                    transfer_data: transfer_tranfer_usage[0].values
                },
            ]
            converted_data = convertToChartData(_temp_data, 5, unitObjectRTData)
        }
        return [converted_data, unitObjectRTData]
    }, [selectedPod, environmentInsights])
    return (
        <div>
            <ChartCard
                data-test="chart-card"
                title={t('Environment.InsightTab.dataTransfer')}
                lineColor='blue'
                data={data_transfer_usage ? data_transfer_usage : []}
                legend={true}
                suffix={unitObjectRT?.Unit}
                ytitle="Data"
                xtitle="Time"
                secondlinecolor='red'
                lineTitle1="Incomming"
                lineTitle2="Outgoing"
            />
        </div>
    )
}
