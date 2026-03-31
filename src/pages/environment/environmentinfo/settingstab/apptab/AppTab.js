import React, { Component } from 'react'
import './apptab.css';
import { Typography, Button, Grid } from '@material-ui/core';
import HighlightOffRoundedIcon from '@material-ui/icons/HighlightOffRounded';
import { withTranslation } from 'react-i18next';
import { withStyles } from '@material-ui/core/styles';
import { connect } from 'react-redux';
import { startStopEnvironment, deleteEnvironment } from '../../../redux/actions'
import ConfirmActionPopup from '../../../../../components/confirmactionpopup/ConfirmActionPopup'

const useStyles = () => ({
    root: {
        display: 'flex',
        flexDirection: 'column',
        padding: '0px 0px 10px 0px',
    },
    action : {
        marginTop:10
    }
  });

class AppTab extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isConfirmPopupOpen: false
        }
    }


    handleLive = () => {
    };

    handleDeleteEnv = () => {
        this.setState({
            isConfirmPopupOpen : true
        })
    }

    handleDisAgreeHandler = () => {
        this.setState({
            isConfirmPopupOpen : false
        })
    }

    handleAgreeHandler = () => {
        this.props.deleteEnvironment(this.props.environmentDetails.id, this.props.environmentDetails ? this.props.environmentDetails.application_id : 0, this.props.history)
        this.setState({
            isConfirmPopupOpen : false
        })
    }

    render() {
        const { classes, t } = this.props;
        return (
            <div>
                <Grid container spacing={ 4 } className={ classes.root }>
                    {/* <Grid item xs>
                    <FormControl component="fieldset">
                        <FormLabel component="legend">Live</FormLabel>
                        <FormGroup>
                            <FormControlLabel 
                                control={<Switch name="On" color="primary" checked={ true } />} 
                                label="On" 
                                />
                        </FormGroup>

                    </FormControl>
                </Grid>
                <Grid item xs>
                    <TextField isRequired={false} id="Endpoint" value='01 Cloud' label='End Point' isFullWidth />
                    <div className={ classes.action }>
                        <CustomButton label='Save' />
                    </div>
                </Grid> */}
                    <Grid item xs>
                        <div>
                            <Button color="secondary" size="large" startIcon={<HighlightOffRoundedIcon />} onClick={() => this.handleDeleteEnv()}>
                                <Typography >{t('Environment.SettingsTab.deleteEnv')}</Typography>
                            </Button>
                        </div>
                    </Grid>
                
                </Grid>
                <ConfirmActionPopup open={ this.state.isConfirmPopupOpen } handleAgree={ this.handleAgreeHandler } handleDisAgree={ this.handleDisAgreeHandler } message='Are you sure you want to remove this environment?' yesText='Yes' noText='No'/>
            </div>
        )
    }
}

const mapStateToProps = state => ({
    environmentDetails: state.EnvironmentReducer.environmentDetails
  })
  
  const mapDispatchtoProps = dispatch => {
    return {
      startStopEnvironment : (id, isActive) => dispatch(startStopEnvironment(id, isActive)),
      deleteEnvironment: (id, app_id, history) => dispatch(deleteEnvironment(id, app_id, history)),
    }
  }
  
  export default connect(
    mapStateToProps,
    mapDispatchtoProps
  )(withStyles(useStyles)(withTranslation()(AppTab)))
