import React, { useEffect } from "react";
import {
  Button,
  CircularProgress,
  Grid,
  Typography,
  Dialog,
  DialogTitle,
  IconButton,
  DialogContent,
  TextField, FormControl, InputAdornment, Radio, RadioGroup, FormControlLabel, Divider,
  ButtonBase
} from "@material-ui/core";
import { connect, ConnectedProps } from "react-redux";
import { Dispatch } from "redux";
import { useTranslation } from "react-i18next";
import {
  getGatewayData,
  getPaymentDetails,
  resetPaymentDetails,
} from "../../pages/account/billingtab/redux/actions";
import { makeStyles } from "@material-ui/core";
import { openWindowWithPost } from "../../helpers/utils";
import CloseIcon from "@material-ui/icons/Close";
import AttachMoneyIcon from '@material-ui/icons/AttachMoney';
import toast from "../toast/Toast";

import { createStyles } from "@material-ui/core";
import { GateWayType } from "./../../models/Account.model";
import { Theme } from "@material-ui/core";
import { UserInvoice } from "../../models/Billing.model";
import { CustomColors } from "../../constants/enums";
/* istanbul ignore next */
const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    payuLogo: {
      width: "4em",
      marginLeft: 10,
      filter: "contrast(1.85)",
    },
    paypalLogo: {
      width: "6em",
      marginLeft: 10,
      filter: "contrast(1)",
    },
    payuLogoDisabled: {
      filter: "contrast(0.1) grayscale(1)",
    },
    paypalLogoDisabled: {
      filter: "contrast(0.3) grayscale(1)",
    },
    payuBtn: {
      height: "3.5em",
      background: "#28a745",
      fontFamily: "sans-serif",
      textTransform: "capitalize",
      "&:hover": {
        background: "#1a7b31",
      },
    },
    paypalBtn: {
      height: "3.5em",
      background: "#ffc439",
      color: "#2c2e2f",
      fontFamily: "sans-serif",
      textTransform: "capitalize",
      "&:hover": {
        background: "#dc9e0a",
      },
    },
    buttonGrid: {
      padding: 6
    },
    detailSpan: {
      color: "#43425d",
      fontWeight: 400,
    },
    address: {
      fontStyle: "italic",
      color: "#43425d",
    },
    addressGrid: {
      paddingLeft: 10,
    },
    detailGrid: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      width: '100%',
      gap: theme.spacing(1)
    },
    amountSpan: {
      fontSize: 24,
    },
    spinner: {
      marginRight: 10,
      animationDuration: "500",
    },
    btnLoading: {
      filter: "contrast(0.5) grayscale(1)",
    },
    margin: {
      margin: theme.spacing(1),
    },
    paymentContainer: { 
    },
    paymentBox: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    paymentBtn: {
      width: "120px",
      transition: 'opacity 0.5s ease-in-out',
      border: `1px solid ${CustomColors.Grey.Disabledbg}`,
    },
    disabledPaymentBtn:{
      width: "120px",
      border: `1px solid ${CustomColors.Grey.Disabledbg}`,
      filter: 'grayscale(100%)',
      '-webkit-filter': 'grayscale(100%)',
      opacity: 0.5,
      transition: 'opacity 0.5s ease-in-out',
    },
    PayWith: {
      margin: 10, textAlign:'center'
    },
    ButtonConatiner: {
      margin: '8px 0px'
    }
  })
);

const useMenuStyles = makeStyles((theme: Theme) =>
  createStyles({
    RadioGrp: { marginLeft: theme.spacing(4) },
    textFieldMargin: {
      marginLeft: 10
    },
    currency: {
      fontWeight: "bold"
    }

  }))  // 32 px left margin

interface MenuProps {
  amount: number;
  userInvoice: UserInvoice;
  setAmount: (amount: number | null) => void;
  setErrorMsg: (msg: string | null) => void
}
const PaymentMenu = (props: MenuProps): JSX.Element | null => {
  const classes = useMenuStyles()
  const [paymentAmt, setPaymentAmt] = React.useState<number | null>(null)
  const [paymentError, setPaymentError] = React.useState<string | null>(null)
  const [paymentOption, setPaymentOption] = React.useState<number | null>(null)
  const [inputKey, setInputKey] = React.useState<number>(0)
  useEffect(() => {
    if (paymentAmt === null || paymentAmt < 5) {
      let msg = "Amount must be greater than or equal to $5"
      setPaymentError(msg)
      props.setErrorMsg(msg)
    } else {
      let msg = null
      setPaymentError(msg)
      props.setErrorMsg(msg)
    }
  }, [paymentAmt, props.setErrorMsg])

  useEffect(() => {
    if (paymentOption !== null) {
      return
    }

    const { amount, userInvoice } = props;
    const currentUsage = userInvoice.total_cost
    setPaymentOption(0)
    if (amount >= 0) {
      let balance = amount

      if (balance - currentUsage >= 0) {
        setPaymentAmt(5)
        props.setAmount(5)

      } else {
        setPaymentAmt(currentUsage)
        props.setAmount(currentUsage)

      }
    } else {
      setPaymentAmt(Math.abs(amount))
      props.setAmount(Math.abs(amount))

    }

  }, [props.amount, props.userInvoice, props.setAmount, paymentOption])



  const handleChangeInput = (option: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setPaymentOption(option);
      let value = (e.target as HTMLInputElement).value;
      if (!value.length) {
        setPaymentAmt(null);
        props.setAmount(null);
      }
      if (value.length > 6) return;
      setPaymentAmt(Number(parseFloat(value)));
      props.setAmount(Number(parseFloat(value)));
    };

  const handleOptionChange = (option: number, name: string) => () => {
    setPaymentOption(option);

    const { amount, userInvoice } = props;
    const currentUsage = userInvoice.total_cost;   

    if(name === 'due-amount'){
      if (option === 0) {
        if (amount >= 0) {
          setPaymentAmt(Math.min(5, amount - currentUsage));
          props.setAmount(Math.min(5, amount - currentUsage));
        } else {
          setPaymentAmt(Math.abs(amount));
          props.setAmount(Math.abs(amount));
        }
      } 
      else if (option === 1) {
        if (amount >= 0) {
          setPaymentAmt(Math.min(amount, currentUsage));
          props.setAmount(Math.min(amount, currentUsage));
        } else {
          setPaymentAmt(Math.abs(amount) + currentUsage);
          props.setAmount(Math.abs(amount) + currentUsage);
        }
      } 
      else if (option === 2) {
        setPaymentAmt(5);
        props.setAmount(5);
      }
    }
    else if(name === 'no-due'){
      if (option === 0) {
        if (currentUsage >= 0) {
          setPaymentAmt(currentUsage);
          props.setAmount(currentUsage);
        }
      }
      else{
          setPaymentAmt(5);
          props.setAmount(5);
      }
    }
    else{
        setPaymentAmt(5);
        props.setAmount(5);
    }
  };

  let { amount, userInvoice } = props;

  const currentUsage = userInvoice.total_cost
  if (amount >= 0) {
    const balance = amount
    if (balance - currentUsage >= 0) {
      return <FormControl component="fieldset" style={{width: '100%'}}>
        <FormControl fullWidth variant="outlined">
          <TextField
            disabled={paymentOption !== 0}
            value={paymentOption !== 0 ? undefined : paymentAmt}
            error={!!paymentError && paymentOption === 0}
            key={inputKey}
            helperText={paymentError}
            label='custom amount'
            variant="outlined"
            type="number"
            id="outlined-adornment-amount"

            onChange={handleChangeInput(0)}
            inputProps={{ min: 5 , style: {
              height: "1px",
              fontWeight:"bold"
            }}}

            InputProps={{
              startAdornment: (
                <InputAdornment
                  position="start"
                  data-test="secret-key-visibility"
                >
                  <AttachMoneyIcon fontSize='small' />
                </InputAdornment>
              )
            }}
          />
        </FormControl>
      </FormControl>
    }
    else {
      return <FormControl component="fieldset" style={{width: '100%'}}>
        <Grid container spacing={2} style={{marginBottom: 16}}>
          <Grid item xs={12} md={6}>
            <ButtonBase style={{border: `${paymentOption === 0 ? '2px solid #000000' : '1px solid #919EAB14'}`,display: 'flex', flexDirection:"column", justifyContent: 'center', alignItems: 'center', padding: '20px 0px', borderRadius: 8, width: '100%'}} onClick={handleOptionChange(0, "no-due")}>
              <Typography variant="subtitle1">${currentUsage}</Typography>
              <Typography className="m-t-16" variant="body2" color="textSecondary">Pay current month usage amount</Typography>
            </ButtonBase>
          </Grid>
          <Grid item xs={12} md={6}>
            <ButtonBase style={{border: `${paymentOption === 1 ? '2px solid #000000' : '1px solid #919EAB14'}`,display: 'flex', flexDirection:"column", justifyContent: 'center', alignItems: 'center', padding: '20px 0px', borderRadius: 8, width: '100%'}} onClick={handleOptionChange(1, "no-due")}>
              <Typography variant="subtitle1">Custom</Typography>
              <Typography className="m-t-16" variant="body2" color="textSecondary" align="center">Pay custom amount</Typography>
            </ButtonBase>
          </Grid>
        </Grid>
        {paymentOption === 1 && 
          <FormControl fullWidth variant="outlined" style={{paddingBottom: 8}}>
            <TextField
              value={paymentOption !== 1 ? undefined : paymentAmt}
              error={!!paymentError && paymentOption === 1}
              helperText={paymentError}
              disabled={paymentOption !== 1}
              type="number"
              key={inputKey}
              label="custom amount"
              variant="outlined"
              id="outlined-adornment-amount"
              onChange={handleChangeInput(1)}
              inputProps={{ min: 5 , style: {
                height: "1px",
                fontWeight:"bold"
              }}}
              InputProps={{
                startAdornment: (
                  <InputAdornment
                    position="start"
                    data-test="secret-key-visibility"
                  >
                    <AttachMoneyIcon fontSize='small' />
                  </InputAdornment>
                )
              }}
            />
          </FormControl>
        }
      </FormControl>
    }
  } else {

    const due = amount
    return (
    <FormControl component="fieldset" style={{width: '100%'}}>
      <Grid container spacing={2} style={{marginBottom: 16}}>
        <Grid item xs={12} md={4}>
          <ButtonBase style={{border: `${paymentOption === 0 ? '2px solid #000000' : '1px solid #919EAB14'}`,display: 'flex', flexDirection:"column", justifyContent: 'center', alignItems: 'center', padding: '20px 0px', borderRadius: 8, width: '100%'}} onClick={handleOptionChange(0, "due-amount")}>
            <Typography variant="subtitle1">${Math.abs(due)}</Typography>
            <Typography className="m-t-16" variant="body2" color="textSecondary">Pay due amount</Typography>
          </ButtonBase>
        </Grid>
        <Grid item xs={12} md={4}>
          <ButtonBase style={{border: `${paymentOption === 1 ? '2px solid #000000' : '1px solid #919EAB14'}`,display: 'flex', flexDirection:"column", justifyContent: 'center', alignItems: 'center', padding: '20px 0px', borderRadius: 8, width: '100%'}} onClick={handleOptionChange(1, "due-amount")}>
            <Typography variant="subtitle1">${Math.abs(due) + currentUsage}</Typography>
            <Typography className="m-t-16" variant="body2" color="textSecondary" align="center">Pay due + current usage</Typography>
          </ButtonBase>
        </Grid>
        <Grid item xs={12} md={4}>
          <ButtonBase style={{border: `${paymentOption === 2 ? '2px solid #000000' : '1px solid #919EAB14'}`,display: 'flex', flexDirection:"column", justifyContent: 'center', alignItems: 'center', padding: '20px 0px', borderRadius: 8, width: '100%'}} onClick={handleOptionChange(2, "due-amount")}>
            <Typography variant="subtitle1">Custom</Typography>
            <Typography className="m-t-16" variant="body2" color="textSecondary" align="center">Pay custom amount</Typography>
          </ButtonBase>
        </Grid>
      </Grid>
      {paymentOption === 2 && 
            <FormControl fullWidth variant="outlined" style={{paddingBottom: 8}}>
             <TextField
               value={paymentOption !== 2 ? undefined : paymentAmt}
               helperText={paymentError}
               disabled={paymentOption !== 2}
               type="number"
               key={inputKey}
               label='custom amount'
               variant="outlined"
               id="outlined-adornment-amount"
               error={!!paymentError && paymentOption === 2}
               onChange={handleChangeInput(2)}
               inputProps={{ min: 5 , style: {
                 height: "1px",
                 fontWeight:"bold"
               }}}
               InputProps={{
                 startAdornment: (
                   <InputAdornment
                     position="start"
                     data-test="secret-key-visibility"
                   >
                     <AttachMoneyIcon fontSize='small' />
                   </InputAdornment>
                 )
               }}
             />

           </FormControl>}
    </FormControl>
    )
  }

}

interface Props extends PropsFromRedux {
  openPopup: boolean;
  handleClosePopup: () => void;
  invoiceId: number;
  amount: number;
  callback: () => void;
}

var win: Window | null;
var callback: null | (() => void) = null;

/* istanbul ignore next */
window.addEventListener("message", function (e) {
  if (e.origin === window.origin) {
    if (e.data === "Payment Successful") {
      if (callback) callback();
    } else if (e.data === "Close Window") {
      if (win) win.close();
    }
  }
});

export const PaymentPopup = (props: Props) => {
  const classes = useStyles();
  const [t] = useTranslation();
  const [paymentUrl, setPaymentUrl] = React.useState("");
  const [loadingIndex, setLoadingIndex] = React.useState(-1);
  const [payAmount, setPayAmount] = React.useState<number | null>(null)
  const [payError, setPayError] = React.useState<string | null>(null)

  useEffect(() => {
    props.getGatewayData();
    return () => {
      props.resetPaymentDetails();
    };
  }, []);

  var paymentObject = null;
  callback = props.callback;

  useEffect(() => {
    if (!props.paymentDetails?.amount) return;
    setLoadingIndex(-1);
    paymentObject = props.paymentDetails;
    win = openWindowWithPost(paymentUrl, paymentObject);

    if (win === null) {
      toast.warn("Please allow popup and try again");
    }
  }, [props.paymentDetails]);

  const handlePaymentClick = (code: string) => {

    let _gatewayIndex = props.gatewayData.findIndex(
      (g: GateWayType) => g.code === code
    );
    setPaymentUrl(props.gatewayData[_gatewayIndex].payment_url);
    setLoadingIndex(_gatewayIndex);
    if (!payAmount) return
    props.getPaymentDetails(code, payAmount);
  };


  const setAmount = (amount: number | null) => {
    setPayAmount(amount)
  }

  const setErrorMsg = (amount: string | null) => {
    setPayError(amount)
  }

  const PaymentDetails :React.FC<{title: string, details: string | JSX.Element}> = ({title, details}) => {
    return(
      <Grid container>
        <Grid item xs={4}>
          <Typography variant="body2" color="textSecondary">{title}:</Typography>
        </Grid>
        <Grid item xs={8}>
          <Typography variant="subtitle2">{details}</Typography>
        </Grid>
      </Grid>
    )
  }

  return (
    <Dialog
      data-test="main-container"
      open={props.openPopup}
      onClose={props.handleClosePopup}
      className="payment-dialog"
    >
      <DialogTitle>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography className="dialogtitle" variant="h6">
            {t("Billing.PaymentPopup.makePayment")}
          </Typography>
          <IconButton
            aria-label="close"
            size="small"
            className="right"
            onClick={props.handleClosePopup}
            data-test="close-icon"
          >
            <CloseIcon />
          </IconButton>
        </div>
      </DialogTitle>

      <DialogContent>
        {props.gatewayData.length <= 0 ? (
          <Grid container className={classes.buttonGrid} justify="center">
            <Typography variant="h4" style={{ display: "flex" }}>
              <CircularProgress
                size={25}
                thickness={5}
                className={classes.spinner}
              />{" "}
              Hold on... fetching Payment gateways
            </Typography>
          </Grid>
        ) : (
          <Grid container>
            <Grid className={classes.detailGrid}>
                <PaymentDetails 
                  title="Name"
                  details={`${props.userDetails?.first_name} ${props.userDetails?.last_name}`}
                  data-test="names"
                />
                <PaymentDetails
                  title="Email" 
                  details={props.userDetails?.email}
                />
                <PaymentDetails 
                  title="Billing Address"
                  details={`${props.paymentSetting?.street}, ${props.paymentSetting?.city}, ${props.paymentSetting?.state} - ${props.paymentSetting?.postal_code}`}

                />

              <Grid container spacing={2} style={{ height: '100%' }}>
                <Grid item xs={12} sm={12}>
                  <Typography variant="subtitle2">
                    Amount{" "}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={12}>
                  <div className={classes.paymentContainer} style={{ height: '100%' }}>
                    <PaymentMenu
                      amount={props.amount}
                      userInvoice={props.userInvoice}
                      setAmount={setAmount}
                      setErrorMsg={setErrorMsg}
                    />
                  </div>
                </Grid>
              </Grid>
            </Grid>

            <Grid container justifyContent="center">
              <Typography variant="subtitle2">Proceed with</Typography>
            </Grid>

            <Grid
              container
              spacing={2}
              className={classes.ButtonConatiner}
              justifyContent="center"
            >
              {props?.gatewayData.length > 0 &&
                props?.gatewayData.map(
                  (gateway: GateWayType, index: number) => {
                    if (!gateway.active) return <></>;
                    let _isLoading =
                      props.fetchingPaymentDetails && index === loadingIndex;
                    return (
                      <>
                        <Grid
                          item
                          key={index}
                        >
                          <Button
                            className={
                              _isLoading || payError || !payAmount
                                ? classes.disabledPaymentBtn
                                : classes.paymentBtn
                            }
                            onClick={() => handlePaymentClick(gateway.code)}
                            disabled={_isLoading || payError || !payAmount}
                            data-test="gateway-btn"
                          
                          >
                            <img
                              src={gateway.icon}
                              alt={gateway.code}
                              height={24}
                              object-fit="cover"
                              data-test="gateway-logo"
                            />
                          </Button>
                        </Grid>
                      </>
                    );
                  }
                )}
            </Grid>
          </Grid>
        )}
      </DialogContent>
    </Dialog>
  );
};


/* istanbul ignore next */
const mapStateToProps = (state: any) => ({
  userDetails: state.AuthReducer.user,
  paymentDetails: state.PaymentReducer.paymentDetails,
  fetchingPaymentDetails: state.PaymentReducer.fetchingPaymentDetails,
  paymentSetting: state.PaymentReducer.paymentSetting,
  gatewayData: state.PaymentReducer.gatewayData,
  userInvoice: state.PaymentReducer.userInvoice,
});

/* istanbul ignore next */
const mapDispatchtoProps = (dispatch: Dispatch) => {
  return {
    getPaymentDetails: (code: string, amt: number) =>
      dispatch(getPaymentDetails(code, amt)),
    resetPaymentDetails: () => dispatch(resetPaymentDetails()),
    getGatewayData: () => dispatch(getGatewayData()),
  };
};



const connector = connect(mapStateToProps, mapDispatchtoProps);
type PropsFromRedux = ConnectedProps<typeof connector>;
export default connector(PaymentPopup);
