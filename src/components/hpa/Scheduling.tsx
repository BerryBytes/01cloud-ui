import {
  FormControl,
  Grid,
  MenuItem,
  Select,
  Typography,
} from "@material-ui/core";
import React, { useEffect, useState } from "react";
import MultiValueChipInput from "../emailinput/MultiValueChipInput";
import MuiTextField from "../textfield/MuiTextField";
import _ from "lodash";
import MuiNumberCounter from "../textfield/MuiNumberCounter";


type Props = {
  updatedAdvancedScheduling: (state: any) => void;
  schedulingData?: any;
};

function Scheduling(props: Props) {
  const [scheduling, setScheduling] = useState<any>({
    max_skew: 1,
    min_domains: 1,
    topology_key: "kubernetes.io/hostname",
    when_unsatisfiable: "DoNotSchedule",
    label_selector: {
      key: "app.kubernetes.io/provider",
      value: "zerone",
    },
    match_label_keys: "",
    node_affinity_policy: "Honor",
    node_taint_policy: "Honor",
  });

  useEffect(() => { 
    if (props.schedulingData && props.schedulingData.max_skew)
      setScheduling(props.schedulingData);
  }, []);
  useEffect(() => {
    props.updatedAdvancedScheduling(scheduling);
  }, [scheduling]);

  const handleTags = (data: string[]) => {
    setScheduling({
      ...scheduling,
      match_label_keys: data
    });
  };

  const handleChangeScheduler = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<{ value: unknown }>,
    type: string
  ) => {
    setScheduling({
      ...scheduling,
      [type]: e.target.value,
    });
  };

  const handleNumericChange = (val: number, type?: string | number) => {
    if (type) {
      setScheduling({
        ...scheduling,
        [type]: val,
      });
    }
  }

  return (
    <>
      <Grid container spacing={3}>
        <Grid item md={6} xs={12}>
          <Grid container spacing={2} alignItems="center" className="m-b-10">
            <Grid item md={4} xs={4}>
              <Typography variant="body2">Maximum SKew</Typography>
            </Grid>
            <Grid item md={6} xs={8}>
              
              <MuiNumberCounter
                defaultValue={1}
                initialValue={scheduling.max_skew}
                isError={false}
                additionalData1="max_skew"
                updateValueChange={(val, name) => { handleNumericChange(val, name) } }
                updateIncomingValue={true}
              />
            </Grid>
          </Grid>
          <Grid container spacing={2} alignItems="center" className="m-b-10">
            <Grid item md={4} xs={4}>
              <Typography variant="body2">Minimum Domains</Typography>
            </Grid>
            <Grid item md={6} xs={8}>
              <MuiNumberCounter
                defaultValue={1}
                initialValue={scheduling.min_domains}
                isError={false}
                additionalData1="min_domains"
                updateValueChange={(val, name) => { handleNumericChange(val, name) }}
                updateIncomingValue={true}
              />
            </Grid>
          </Grid>
          <Grid container spacing={2} alignItems="center" className="m-b-10">
            <Grid item md={4} xs={4}>
              <Typography variant="body2">Topology Key</Typography>
            </Grid>
            <Grid item md={6} xs={8}>
              <MuiTextField
                value={scheduling.topology_key}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChangeScheduler(e, "topology_key")
                }
                type="string"
              />
            </Grid>
          </Grid>
          <Grid container spacing={2} alignItems="center" className="m-b-10">
            <Grid item md={4} xs={4}>
              <Typography variant="body2">When Unsatisfiable</Typography>
            </Grid>
            <Grid item md={6} xs={8}>
              <FormControl variant="outlined" className="w-100">
                <Select
                  labelId="demo-simple-select-outlined-label"
                  name="deletion_policy"
                  value={scheduling.when_unsatisfiable}
                  onChange={(e: React.ChangeEvent<{ value: unknown }>) =>
                    handleChangeScheduler(e, "when_unsatisfiable")
                  }
                  MenuProps={{
                    getContentAnchorEl: null,
                    anchorOrigin: {
                      vertical: "bottom",
                      horizontal: "left",
                    },
                  }}
                >
                  <MenuItem value="DoNotSchedule">Do Not Schedule</MenuItem>
                  <MenuItem value="ScheduleAnyway">Schedule Any way</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center" className="m-b-10">
            <Grid item md={4} xs={4}>
              <Typography variant="body2">Label Selector</Typography>
            </Grid>
            <Grid item md={6} xs={8}>
              <MuiTextField
                value={scheduling.label_selector.value}
                type="string"
                helperText="Default filed can't be change"
              />
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center" className="m-b-10">
            <Grid item md={4} xs={4}>
              <Typography variant="body2">Match Label Keys</Typography>
            </Grid>
            <Grid item md={6} xs={8}>
              <MultiValueChipInput
                values={_.without(
                  scheduling.match_label_keys &&
                    scheduling.match_label_keys,
                  ""
                )}
                handleValues={handleTags}
                placeholder="Type or paste KEYS values and press `Enter` ..."
              />
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center" className="m-b-10">
            <Grid item md={4} xs={4}>
              <Typography variant="body2">Node Affinity Policy</Typography>
            </Grid>
            <Grid item md={6} xs={8}>
              <FormControl variant="outlined" className="w-100">
                <Select
                  labelId="demo-simple-select-outlined-label"
                  name="deletion_policy"
                  value={scheduling.node_affinity_policy}
                  onChange={(e: React.ChangeEvent<{ value: unknown }>) =>
                    handleChangeScheduler(e, "node_affinity_policy")
                  }
                  MenuProps={{
                    getContentAnchorEl: null,
                    anchorOrigin: {
                      vertical: "bottom",
                      horizontal: "left",
                    },
                  }}
                >
                  <MenuItem value="Honor">Honor</MenuItem>
                  <MenuItem value="Ignore">Ignore</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center">
            <Grid item md={4} xs={4}>
              <Typography variant="body2">Node Taint Policy</Typography>
            </Grid>
            <Grid item md={6} xs={8}>
              <FormControl variant="outlined" className="w-100">
                <Select
                  labelId="demo-simple-select-outlined-label"
                  name="deletion_policy"
                  value={scheduling.node_taint_policy}
                  onChange={(e: React.ChangeEvent<{ value: unknown }>) =>
                    handleChangeScheduler(e, "node_taint_policy")
                  }
                  MenuProps={{
                    getContentAnchorEl: null,
                    anchorOrigin: {
                      vertical: "bottom",
                      horizontal: "left",
                    },
                  }}
                >
                  <MenuItem value="Honor">Honor</MenuItem>
                  <MenuItem value="Ignore">Ignore</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
}

export default Scheduling;
