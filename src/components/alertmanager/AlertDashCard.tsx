import React from 'react'
import {
    Card,
    CardContent,
    Grid,
    Typography,
  } from "@material-ui/core";
  import { makeStyles } from "@material-ui/core/styles";
  import clsx from "clsx";
import palette from '../../theme/palette';
  
const useStyles = makeStyles((theme) => ({
    root: {
      height: "100%",
    },
    content: {
      alignItems: "center",
      display: "flex",
    },
    title: {
      fontWeight: 900,
      color:"#fff"
    },
    avatar: {
      backgroundColor: "#fff",
      display: "flex",
      alignItems: "start", 
      justifyContent: "center"
    },
    icon: {
      height: 32,
      width: 32,
    },
    progress: {
      marginTop: theme.spacing(3),
    },
    primaryBackground: {
        backgroundColor: theme.palette.primary.main,
      },
      secondaryBackground: {
        backgroundColor: theme.palette.secondary.light,
      },
      successBackground: {
        backgroundColor: theme.palette.success.light,
      },
      warningBackground: {
        backgroundColor: theme.palette.warning.light,
      },
      defaultBackground: {
        backgroundColor: palette.white,
      },
      state:{
        color:"#fff"
      }
  }));

  interface Props {
    title:string,
    stateNo: number,
    background?:string,
    icon: any
}

function AlertDashCard(props:Props) {
    const classes = useStyles();
  return (
    <div>
<Card
  className={clsx(
    classes.root,
    props.background === "primary"
      ? classes.primaryBackground
      : props.background === "secondary"
      ? classes.secondaryBackground
      : props.background === "success"
      ? classes.successBackground
      : classes.defaultBackground // Add a default class here
  )}
  elevation={1}
>
        <CardContent color='primary'>
          <Grid container justify="space-between">
            <Grid item>
              <Typography
                gutterBottom
                variant="subtitle2"
                data-test="title-container"
              >
                {props.title}
              </Typography>
              <Typography 
                variant="body2"
              >
                {props.stateNo}
              </Typography>
            </Grid>

            <Grid item>
              <div
                className={classes.avatar}
                data-test="avatar-container"
              >
                {props.icon}
              </div>
            </Grid>

          </Grid>

        </CardContent>
      </Card>
    </div>
  )
}

export default AlertDashCard