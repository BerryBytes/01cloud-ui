import React from 'react';
import { Button, Chip, Divider, makeStyles, Paper, Typography } from '@material-ui/core';
import './SubscriptionCard.css';
import { spaceCoversion , coreConversion } from '../../helpers/utils';
import { connect } from "react-redux"
import { useTranslation } from 'react-i18next';
import { SubscriptionCardModel } from '../../models/Project.model';
import { CashIcon, CashMoreIcon, CashTwoLayerIcon } from '../../helpers/customIcon';
import palette from '../../theme/palette';
import CheckOutlinedIcon from '@material-ui/icons/CheckOutlined';
import { StyledDivider } from '../dashedDivider/DashedDivider';

const useStyles = makeStyles({
    cardInnerWrapper: {
        padding: 20, cursor: 'pointer'
    },
    amountSection:{
        display: 'flex'
    },
    cashicon :{
        height: 48, 
        width: 48
    },
    priceDetails:{
        display: 'flex', 
        alignItems:'center', 
        gap: 4
    },
    monthDetails:{
        color: palette.text.disabled
    },
    subscriptionCardDivider:{
        marginTop: 5, 
        marginBottom: 5
    },
    featureTag:{
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems:'center'
    },
    textUnderline:{
        textDecoration: 'underline'
    },
    marginTop:{
        marginTop: 16
    },
    cardFeatureWrapper:{
        display:'flex', 
        flexDirection: 'column', 
        gap: 16
    },
    cardFeatureDetails:{
        display: 'flex', 
        alignItems:'center',
        gap: 8
    }
})

export const SubscriptionCard = (props: SubscriptionCardModel) => {
 const 	classes = useStyles();
 const { details } = props; 
 const disabled = props.selectedSubscriptionId !== details.id; 
 const cardDisabled = props.cardDisabled;
 const [t] = useTranslation()

 const handleClick = ()=> {
     if(!cardDisabled){
         props.handleSubscriptionClick(details)
     }
 }
 
  return (
      <>
        
          <Paper elevation={disabled ? 1 : 11} data-test="main-container">
              <div onClick={cardDisabled ? ()=> {} : handleClick} data-test="card-link" className={classes.cardInnerWrapper}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                   {details?.apps >= 20 ? (<CashTwoLayerIcon className={classes.cashicon} viewBox='0 0 48 48'/> ) : details?.apps >= 10 ?  (<CashMoreIcon  className={classes.cashicon} viewBox='0 0 48 48'/>) : (<CashIcon className={classes.cashicon} viewBox='0 0 48 48'/>) }
                    {!disabled && (<Chip label="Selected" size='small' variant='default' style={{backgroundColor: palette.background.primary, color: palette.white, borderRadius: 8}}/>)}
                </div>
                <div data-test="details-name" className='m-t-10'>
                    <Typography variant='h4'>{details.name}</Typography>
                </div>
                <div className='m-t-10'>
                    {!props.currentOrganization?.id ? 
                    <div className={classes.amountSection}>
                        <Typography variant='h3'>$</Typography>
                        <div className={classes.priceDetails}>
                            <Typography variant='h3'>
                                {details.price} 
                            </Typography>
                            <Typography variant='body2' className={classes.monthDetails}>/ {t('PerMonth')}</Typography>
                        </div>
                    </div> :
                    <div>
                        <Typography variant='h2'>
                            Free
                        </Typography>
                    </div>}
                </div>
                <StyledDivider className={classes.subscriptionCardDivider}/>
                <div className={classes.featureTag}>
                    <Typography variant='overline'>Features</Typography>
                </div>
                <div className={classes.marginTop}>
                    <div className={classes.cardFeatureWrapper}>
                        <Typography variant="body2" data-test="app-details" className={classes.cardFeatureDetails}>
                            <CheckOutlinedIcon fontSize='small'/>
                            {details.apps > 1 ? details.apps + ' Apps': details.apps + ' App'}
                        </Typography>
                        <Typography variant="body2" data-test="memory-details" className={classes.cardFeatureDetails}>
                            <CheckOutlinedIcon fontSize='small'/>
                            {spaceCoversion(details.memory)} {t('RAM')}
                        </Typography>
                        <Typography variant="body2" data-test="core-details" className={classes.cardFeatureDetails}>
                            <CheckOutlinedIcon fontSize='small'/>
                            {coreConversion(details.cores)}
                        </Typography>
                        <Typography variant="body2" data-test="disk-details" className={classes.cardFeatureDetails}>
                            <CheckOutlinedIcon fontSize='small'/>
                            {spaceCoversion(details.disk_space)} {t('Storage')}
                        </Typography>
                        <Typography variant="body2" data-test="data-details" className={classes.cardFeatureDetails}>
                            <CheckOutlinedIcon fontSize='small'/>
                            {spaceCoversion(details.data_transfer)} {t('Bandwidth')}
                        </Typography>
                        <Typography variant="body2" data-test="backups-details" className={classes.cardFeatureDetails}>
                            <CheckOutlinedIcon fontSize='small'/>
                            {details.backups} {t('Backups')} 
                        </Typography>
                    </div>
                </div>
               
              </div>
          </Paper>
      </>
    )
};

const mapStateToProps = (state: any) => ({
    currentOrganization: state.AuthReducer.currentOrganization,
  });
  
  export default connect(
    mapStateToProps,
    null
  )(SubscriptionCard);
