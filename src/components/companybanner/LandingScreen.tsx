import React from 'react';
import './companybanner.css';
import Grid from '@material-ui/core/Grid';
import palette from '../../theme/palette';
import { Typography } from '@material-ui/core';

const LandingScreen = (props: {mode: number}) => {
  return <Grid item md={6} data-test="image-container" className='landing-screen'>
   
      <div 
        style={{
          backgroundImage: 'url(/images/infographics/background-3-blur.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          height: '100%',
          padding: '16px 24px',
          overflow: 'hidden'
        }}
      >
        <div>
          <img
            alt="Logo"
            data-test="project-image"
            width="54"
            height="54"
            src="/images/logos/logo-blue.svg"
          />
        </div>
        {props.mode === 1 &&
        <div style={{height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
          <Typography variant='h3'align='center'>Hi, Welcome back</Typography>
          <div className="elementor-kit-14 ">
            <div data-elementor-type="wp-page" data-elementor-id="1430" className="elementor elementor-1430">
              <div className="elementor-element elementor-element-113a269 e-con-full e-flex e-con e-parent" data-id="113a269"
                data-element_type="container" data-settings="{&quot;background_background&quot;:&quot;classic&quot;}">
                <div className="elementor-element elementor-element-8bc3715 e-con-full e-flex e-con e-child" data-id="8bc3715"
                  data-element_type="container">
                  <div
                    className="elementor-element elementor-element-9ce76f6 lqd-text-tag-h2 elementor-widget elementor-widget-lqd-text"
                    data-id="9ce76f6" data-element_type="widget" data-widget_type="lqd-text.default">
                    <div className="elementor-widget-container">
                      {props.mode === 1 && 
                        <h2 className="lqd-text-el m-0 p-0">
                          <span className="lqd-text-item relative elementor-repeater-item-a1db407">An </span>
                          <span className="lqd-text-item relative elementor-repeater-item-dd28e1d">easier </span>
                          <span className="lqd-text-item relative elementor-repeater-item-37c9e84">way to deploy your </span>
                          <span className="lqd-text-item relative elementor-repeater-item-19905a5">apps</span>
                        </h2>
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> 
          <Typography variant='body1' color='textSecondary' align='center' className='m-t-16'>Simplify your cloud journey with 01Cloud, from DevOps to NoOps, effortlessly.</Typography>
        </div>}
        {props.mode === 2 &&
        <div style={{height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
        <div className="elementor-kit-14 ">
          <div data-elementor-type="wp-page" data-elementor-id="1430" className="elementor elementor-1430">
            <div className="elementor-element elementor-element-113a269 e-con-full e-flex e-con e-parent" data-id="113a269"
              data-element_type="container" data-settings="{&quot;background_background&quot;:&quot;classic&quot;}">
              <div className="elementor-element elementor-element-8bc3715 e-con-full e-flex e-con e-child" data-id="8bc3715"
                data-element_type="container">
                <div
                  className="elementor-element elementor-element-9ce76f6 lqd-text-tag-h2 elementor-widget elementor-widget-lqd-text"
                  data-id="9ce76f6" data-element_type="widget" data-widget_type="lqd-text.default">
                  <div className="elementor-widget-container"> 
                  <h2 className="lqd-text-el m-0 p-0">
                    <span className="lqd-text-item relative elementor-repeater-item-dd28e1d">Revolutionizing<br /></span>
                    <span className="lqd-text-item relative elementor-repeater-item-a1db407">how you<br /></span>
                    <span className="lqd-text-item relative elementor-repeater-item-37c9e84">build, deploy & manage<br /></span>
                    <span className="lqd-text-item relative elementor-repeater-item-19905a5">apps</span>
                  </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> 
      </div>
        }
      </div>
  </Grid>
};

export default LandingScreen;