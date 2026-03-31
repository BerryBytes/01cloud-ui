import React from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/styles';
import {
  Card,
  CardContent,
  Grid,
  Typography,
  Avatar
} from '@material-ui/core';
import InsertChartIcon from '@material-ui/icons/InsertChartOutlined';
import { useTranslation } from 'react-i18next';

type Props = {
  title:string,
  count:number,
  color:string,
  CardIcon: JSX.Element
}

const useStyles = makeStyles(() => ({
  root: {
    height: '100%',
  },
  content: {
    alignItems: 'center',
    display: 'flex',
  },
  title: {
    fontWeight: 700,
  },
  avatar: {
    height: 56,
    width: 56,
  },
  icon: {
    height: 32,
    width: 32,
  },
  progress: {
  },
}));

export const InfoCard = (props: Props) => {
  const { ...rest } = props;

  const classes = useStyles();
  const [t] = useTranslation();

  return (
      <Card data-test="main-container" { ...rest } className={ clsx(classes.root) }>
          <CardContent>
              <Grid data-test="card-content" container justify="space-between">
                  <Grid item>
                      <Typography
                        className={ classes.title }
                        color="textSecondary"
                        gutterBottom
                        variant="body2"
                        data-test="title"
                      >
                          {props.title ?? t('MessageHere')}
                      </Typography>
                      <Typography variant="h3" data-test="count"> {props?.count}</Typography>
                  </Grid>
                  <Grid item>
                      <Avatar
                        data-test="avatar"
                        className={ classes.avatar }
                        color={ props.color ?? 'primary' }
                      >
                          {props.CardIcon ?? <InsertChartIcon className={ classes.icon } />}
                      </Avatar>
                  </Grid>
              </Grid>
          </CardContent>
      </Card>
  );
};

InfoCard.propTypes = {
  title: PropTypes.string,
  count: PropTypes.number,
  color: PropTypes.string,
  cardicon: PropTypes.element,
};

export default InfoCard;
