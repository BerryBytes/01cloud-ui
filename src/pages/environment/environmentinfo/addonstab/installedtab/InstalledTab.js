import React from "react";

import { Grid, Typography } from "@material-ui/core";

import "./installedtab.css";
import AddonsCard from "../../../../../components/addonscard/AddonsCard";
import { makeStyles } from "@material-ui/styles";
import { uninstallAddon } from "../../../redux/actions";
import { connect } from "react-redux";
import {useTranslation} from 'react-i18next';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(1),
  },
  content: {
    marginTop: theme.spacing(1),
  },
}));

const AvailableAddons = (props) => {
  const classes = useStyles();
  const [t] = useTranslation()
  const envId = props.environmentDetails ? props.environmentDetails.id : 0;

  const _uninstallAddon = (aId) => {
    if (aId && envId) {
      props.uninstallAddon(envId, aId, props.history);
    }
  };
  return (
      <div className={classes.root}>
          <div className={classes.content}>
              <Grid container spacing={2}>
                  <Grid item md={3}>
                  </Grid>
              </Grid>

              <Grid container spacing={2}>
                  {props.environmentDetails &&
            props.environmentDetails.AddOns &&
            props.environmentDetails.AddOns.length > 0 ?
            props.environmentDetails.AddOns.map((addon, ind) => (
                <Grid key={ind} item lg={4} md={6} xs={12}>
                    <AddonsCard addon={addon} action={_uninstallAddon} source={2} environmentState={props.environmentState} loading={props.uninstallingAddon} />
                </Grid>
            )) : 
            (
                <Typography> {t('Environment.AvailableTab.noAddons')} </Typography>
            )}
              </Grid>
          </div>
      </div>
  );
};

const mapStateToProps = (state) => ({
  environmentDetails: state.EnvironmentReducer.environmentDetails,
  uninstallingAddon: state.EnvironmentReducer.installingAddon,
  environmentState: state.EnvironmentReducer.environmentState,
});
const mapDispatchToProps = (dispatch) => ({
  uninstallAddon: (eId, aId, history) =>
    dispatch(uninstallAddon(eId, aId, history)),
});

export default connect(mapStateToProps, mapDispatchToProps)(AvailableAddons);
