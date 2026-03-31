import React from "react";
import { Grid } from '@material-ui/core';
import { Skeleton } from "@material-ui/lab";

export default function CicdLogSkeleton() {
    return(
        <div style={{height: 250}} data-test="cicdlog-skeleton-container">
            <Grid className="step">
                <Grid container alignItems="center">
                    <Grid item md={1}>
                        <Skeleton  height={25} width={25} variant='circle' />
                    </Grid>
                    <Grid item md={9}>
                        <Skeleton animation="wave" height={10} width="20%" />
                    </Grid>
                    <Grid item md={1} >
                        <Skeleton animation="wave" height={10} width="20%" />
                    </Grid>
                    <Grid item md={1} >
                        <Skeleton animation="wave" height={10} width="20%" />
                    </Grid>
                </Grid>
            </Grid>
        </div>
    );
}