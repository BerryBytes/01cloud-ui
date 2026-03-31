import React, { useEffect, useState } from "react";
import { Typography, Grid } from '@material-ui/core';
import CancelIcon from '@material-ui/icons/Cancel';
import { makeStyles } from "@material-ui/styles";

const useStyles = makeStyles(() => ({
  cancelIcon: {
    color: "red",
    marginRight: 10
  },
  grid: {
    margin: "100px auto",
    flexDirection: "column",
    textAlign: "center",
  },
  paymentText: {
    display: "flex",
    justifyContent: "center"
  }
}));

const FailureCallback = () => {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const interval = startTimer();
    return () => {
      clearInterval(interval);
    };
  }, [])

  function startTimer() {
    let itv = setInterval(() => {
      setCountdown((oldValue) => {
        const newValue = oldValue - 1;
        if (newValue === 0) {
          clearInterval(itv);
          window.opener.postMessage("Close Window");
        }
        if (newValue >= 0) {
          return newValue;
        }
        return 0;
      });
    }, 1000);
    return itv;
  }

  const classes = useStyles();

  return (
    <Grid container className={classes.grid} data-test="main-container">
        <Typography className={classes.paymentText} variant="h3" data-test="failure-message"><CancelIcon className={classes.cancelIcon} /> Your Payment was not successful!</Typography>
        <br />
        <Typography data-test="countdown-message">This window will close in {countdown} seconds.</Typography>
    </Grid>
  )
}

export default FailureCallback;