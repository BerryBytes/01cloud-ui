import { Grid } from "@material-ui/core";
import InsertChartIcon from "@material-ui/icons/InsertChartOutlined";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import ChartCard from "../../../../components/chartcard/ChartCard";
import InfoCard from "../../../../components/organizationinfo/InfoCard";
import { useTranslation } from 'react-i18next';

function OverviewTab(props) {
  const [cardInfo, setCardInfo] = useState({});
  const [t] = useTranslation()
  
  useEffect(() => {
    const projectCount = props.organizationInfo?.organization_plan?.projects;
    const clusterCount = props.organizationInfo?.organization_plan?.cluster;
    const membersCount = props.organizationInfo?.members?.length;
    setCardInfo({
      project: projectCount,
      members: membersCount,
      cluster: clusterCount,
    });
    return () => {};
  }, [props.organizationInfo]);

  return (
      <div>
          <Grid container spacing={2}>
              <Grid item md={12} xs={12} alignContent="center">
                  <Grid container direction="row" spacing={2} alignItems="center">
                      <Grid item md={3} xs={6}>
                          <InfoCard
                            title={t('Organization.OverviewTab.projects')}
                            count={cardInfo?.project ?? 0}
                            color="primary"
                            cardicon={<InsertChartIcon />}
                          />
                      </Grid>
                      <Grid item md={3} xs={6}>
                          <InfoCard
                            title={t('Organization.OverviewTab.totalApps')}
                            count={cardInfo?.apps ?? 0}
                            color="primary"
                            cardicon={<InsertChartIcon />}
                          />
                      </Grid>
                      <Grid item md={3} xs={6}>
                          <InfoCard
                            title={t('Organization.OverviewTab.totalClusters')}
                            count={cardInfo?.cluster ?? 0}
                            color="primary"
                            cardicon={<InsertChartIcon />}
                          />
                      </Grid>
                      <Grid item md={3} xs={6}>
                          <InfoCard
                            title={t('Organization.OverviewTab.totalSubscription')}
                            count={cardInfo?.subscriptions ?? 0}
                            color="primary"
                            cardicon={<InsertChartIcon />}
                          />
                      </Grid>
                  </Grid>
              </Grid>
              <Grid item md={12} xs={12} spacing={2} alignContent="center">
      
                  <ChartCard data={null} title={t('Organization.OverviewTab.insight')} />
        
              </Grid>
          </Grid>
      </div>
  );
}

const mapStateToProps = (state) => ({
  organizationInfo: state.OrganizationReducer.organizationInfo,
  fetchingOrgInfo: state.OrganizationReducer.fetchingOrgInfo,
});

const mapDispatchtoProps = () => {
  return {};
};

export default connect(mapStateToProps, mapDispatchtoProps)(OverviewTab);
