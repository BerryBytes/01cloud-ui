import React from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  Button,
} from '@material-ui/core';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Loader from '../loader/Loader'
import MuiTextField from '../textfield/MuiTextField';
import { useTranslation } from 'react-i18next';
import { Transition } from "../../helpers/utils.ext";

interface Props {
  open: boolean,
  handleAgree:(remarks:string) => void,
  handleDisAgree: () => void,
  message: string|JSX.Element,
  loading?: boolean,
  yesText: string,
  noText?: string,
  children?:JSX.Element
}

export const CreateSnapShotPopup = (props: Props) => {
    const [remarks, setRemarks] = React.useState('');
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
      >
          <DialogTitle>
              <Typography className="dialogtitle">
                  <b> {t('Sure')} </b>
              </Typography>

              <IconButton
                aria-label="close"
                size="small"
                className="right"
                onClick={ props.handleDisAgree }
                data-test="close-popup"
              >
                  <CloseIcon />
              </IconButton>
          </DialogTitle>
          <DialogContent style={ { minWidth: 275 } } dividers >
              <Typography variant="subtitle1" data-test="popup-msg">{props.message}</Typography>
              <MuiTextField
                value={remarks}
                error={remarks.length>50}
                helperText={remarks.length>50?"Maximum 50 characters allowed":""}
                onChange={(e: React.ChangeEvent<{ value: unknown }>) =>
                  setRemarks(e.target.value as string)
                }
                margin="normal"
                multiline={true}
                
                placeholder={"Enter Snapshot Remarks"}
                
                data-test="snapshot-remark"
              />
          </DialogContent>
          <DialogActions className={props.loading ? "centered" : ""}>
              {!props.loading ? (
                  <Button
                    onClick={ ()=>{
                      remarks && remarks.trim().length>1 &&  props.handleAgree(remarks.trim())
                    } }
                    color="primary"
                    variant="contained"
                    data-test="agree-btn"
                    disabled={remarks.trim.length>50 || remarks.trim().length===0}
                   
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

export default CreateSnapShotPopup;
