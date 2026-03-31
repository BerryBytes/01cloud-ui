import React from 'react';
import { Divider, makeStyles, Paper, Typography } from '@material-ui/core';
import './SubscriptionCard.css';
import { useTranslation } from 'react-i18next';
import { SubscriptionCardModel } from '../../models/Project.model';
import { CashIcon, CashMoreIcon, CashTwoLayerIcon } from '../../helpers/customIcon';
import palette from '../../theme/palette';
import CheckOutlinedIcon from '@material-ui/icons/CheckOutlined';

const useStyles = makeStyles({
    cardInnerWrapper: {
        padding: 40, cursor: 'pointer'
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
        gap: 8
    },
    monthDetails:{
        color: palette.text.disabled
    },
    subscriptionCardDivider:{
        borderBottom: `1px dashed ${palette.background.neutral}`, 
        backgroundColor: palette.white, 
        marginTop: 40, 
        marginBottom: 40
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

export const OrgSubscriptionCard = (props: SubscriptionCardModel) => {	
 const { details } = props; 
 const classes  = useStyles();
 const disabled = props.selectedSubscriptionId !== details.id ; 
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
                <div>
                    {details?.cluster >= 10? (<CashTwoLayerIcon className={classes.cashicon} viewBox='0 0 48 48'/> ) : details?.cluster >= 2 ? (<CashMoreIcon className={classes.cashicon} viewBox='0 0 48 48'/>) : (<CashIcon  className={classes.cashicon} viewBox='0 0 48 48'/>)}
                </div>
                <div data-test="details-name" className='mt-40'>
                    <Typography variant='h4'>{details.name}</Typography>
                </div>   
                <div className='mt-40' data-test="details-price">
                    {!props.currentOrganization?.id ? 
                    <div className={classes.amountSection}>
                        <Typography variant='h4'>$</Typography>
                        <div className={classes.priceDetails}>
                            <Typography variant='h2'>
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
                <Divider className={classes.subscriptionCardDivider}/>    
                <div>
                    <div className={classes.cardFeatureWrapper}>
                        <Typography variant="body2" data-test="user-details" className={classes.cardFeatureDetails}>
                            <CheckOutlinedIcon fontSize='small'/>
                            {details.no_of_user > 1 ? details.no_of_user + ' Users': details.no_of_user + ' User'}
                        </Typography>
                        <Typography variant="body2" data-test="cluster-details" className={classes.cardFeatureDetails}>
                            <CheckOutlinedIcon fontSize='small'/>
                            { details.cluster } {t('ClusterLabel')}
                        </Typography>
                    </div>
                </div>          
              </div>
          </Paper>
      </>
    )
};

export default OrgSubscriptionCard;
