import React from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  Button,
  makeStyles,
} from '@material-ui/core';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Loader from '../loader/Loader'
import { useTranslation } from 'react-i18next';
import { Transition } from "../../helpers/utils.ext";
import palette from '../../theme/palette';

interface Props {
  open: boolean,
  handleAgree:() => void,
  handleDisAgree: () => void,
  message: string|JSX.Element,
  loading?: boolean,
  yesText: string,
  noText?: string,
  dividers?: boolean
}

const useStyles = makeStyles(() => ({
  closeIcon:{
    width:'24px', 
    height:'24px'
  },
  contentText:{
    color: palette.text.primary
  },
}))

export const Popup = (props: Props) => {
  const classes = useStyles();
  const [t] = useTranslation()
  return (
      <Dialog
        open={ props.open }
        TransitionComponent={ Transition }
        keepMounted
        onClose={(_, reason) => {
          if (reason !== 'backdropClick') {
            props.handleDisAgree()
          }}
				}
        aria-labelledby="alert-dialog-slide-title"
        aria-describedby="alert-dialog-slide-description"
        onEscapeKeyDown={ props.handleDisAgree }
        data-test="main-container"
        className='confirmationpopup'
      >
          <DialogTitle>
              <Typography className="dialogtitle" variant='h6'>
                  <b> {t('Sure')} </b>
              </Typography>

              <IconButton
                aria-label="close"
                size="small"
                className="right"
                onClick={ props.handleDisAgree }
                data-test="close-popup"
              >
                  <CloseIcon className={classes.closeIcon}/>
              </IconButton>
          </DialogTitle>
          <DialogContent style={ { minWidth: 275 } } dividers={props.dividers ? props.dividers : false}>
              <Typography variant="body1" data-test="popup-msg" className={classes.contentText}>{props.message}</Typography>
          </DialogContent>
          <DialogActions className={props.loading ? "centered" : ""}>
              
              {!props.loading ? (
                  <Button
                    onClick={ props.handleAgree }
                    color="primary"
                    variant="contained"
                    data-test="agree-btn"
                  >
                      {props.yesText}
                  </Button>

        ) : (
            <div data-test="loader-div" >
                <Loader />
            </div>
        )}
          </DialogActions>
      </Dialog>
  );
};

export default Popup;
