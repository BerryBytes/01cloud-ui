import React, { Component } from 'react'
import { Button, Grid, Paper, Typography } from '@material-ui/core';
import { withTranslation, WithTranslation } from 'react-i18next';
import { AppConstants } from '../../constants/appconstants';
import { AuthProvider } from '../../models/Account.model'

interface Props extends WithTranslation{}

export class OAuth extends Component {
    constructor(props: Props){
        super(props);
        this.state = {
        }
    }




    handleOauthLogin = (provider: AuthProvider) => {
      window.location.href =  `${ provider.authorizeEndpoint }?${ provider.params }`;
    }

    render () {
      return (
        <>
            <Grid container justify="center" spacing={2} className="m-b-10" direction='column' data-test="main-container">
              {AppConstants.oauthSignupProviders?.map((_provider, ind) => (
                <Grid item key={ind}>
                  <Button
                    size="small"
                    className={`w-100 r-69`} //${classes.btn}
                    variant="outlined"
                    aria-label={_provider.name}
                    onClick={ () => this.handleOauthLogin(_provider) }
                    data-test="oauth-login-button"
                  >
                      <img
                        src={_provider.icon}
                        alt={_provider.service_name}
                        style={{
                          margin: 3,
                        }}
                      />
                      Sign in with {_provider.name}
                  </Button>
                </Grid>
              ))}
            </Grid>
          </>
      );
    }
}

export default withTranslation()(OAuth)