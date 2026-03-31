import React from 'react';
import { useTheme } from '@material-ui/core/styles';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import 'chart.js';
import { getDateInChartFormat } from '../../helpers/utils';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import palette from '../../theme/palette';

interface LabelData {
  name: string;
  strokeColor: string;
}

interface LineChartProps {
  data: any;
  maxY: any;
  ytitle: string | any;
  suffix: string | any;
  source:  any; 
}

const LineChartComponent = (props: LineChartProps) => {
  const {data, maxY, ytitle, suffix, source} = props
  const theme = useTheme();
  const widthMatches = useMediaQuery(theme.breakpoints.down('sm'));

  const XTickFormatter = (tickItem: string) => {
    return getDateInChartFormat(tickItem);
  };

  return (
    <ResponsiveContainer width="100%" height={ widthMatches ? 250 : 400}>
          <LineChart
            data={ data.data }
            margin={ {
          top: 1,
          right: 5,
          left: 5,
          bottom: 5,
        } }
          >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="xAxixLabel"
                tickFormatter={ (tickItem) => XTickFormatter(tickItem) }
                tickSize={ 2 }
                tickMargin={ 10 }
              />
              <YAxis
                unit={ source === 'hpa' ? '' : suffix }
                allowDecimals={ false }
                domain={
                    source === 'hpa'
                      ? [0, 1]
                      : [
                          0,
                          (dataMax) => {
                            if (dataMax === Infinity || dataMax === -Infinity) {
                              return 0;
                            }
                            if (maxY) {
                              return Math.max(parseInt(data.maxY) + 1, maxY);
                            }
                            return parseInt(data.maxY) + 1;
                          },
                        ]
                }
                label={
                  source === 'hpa'
                    ? {
                        value: ytitle,
                        offset: 15,
                        angle: -90,
                        position: 'insideLeft',
                      }
                    : ''
                }
                padding={{ top: 10 }}
              />
              <Tooltip
                payload={data.data.map((item : any) => ({
                  name: item.name,  
                  value: item.value,  
                  unit: suffix,  
                }))}
                formatter={(value) => {
                  let per = '';
                  let percent = 101;
                  if (maxY) {
                    percent = (Number(value) / Number(maxY)) * 100;
                    per = `(${Math.round(percent * 100) / 100} %)`;
                  }
                  return value + ' ' + suffix + `${percent > 100 ? '' : per}`;
                }}
                active={true}
                contentStyle={{
                  backgroundColor: palette.white,
                  borderRadius: '16px',
                  padding: '10px',
                  boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.25)',
                }}
                itemStyle={{
                  fontSize: '10px',
                  lineHeight: '16px',
                }}
              />
              {data &&
          data.label &&
          data.label.map((labelData: LabelData, ind: number) => (
              <Line
                type="monotone"
                dataKey={ labelData.name }
                stroke={ labelData.strokeColor }
                key={ ind }
              />
          ))}
          </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartComponent