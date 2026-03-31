import React, { Component } from 'react';
import {
  Grid,
  Card,
  CardHeader,
  Divider,
  CardContent,
  FormControl,
  Select,
  MenuItem,
} from '@material-ui/core';
import MuiTextField from '../textfield/MuiTextField';
import './pvstorage.css';
import { WithTranslation, withTranslation } from 'react-i18next'

interface PVCDetails {
  size: number;
  storageClass: string;
  path: string;
}

interface StorageSize {
  value: number;
  label: string;
}

interface StorageType {
  value: string;
  label: string;
}

interface Props extends WithTranslation {
  pvcDetails: PVCDetails;
  isAuthorized: boolean;
  gitRepository?: string;
  setStorage: (storagePayload: { size: number; storageClass: string; path: string }) => void;
}

interface PVStorageState {
  initialSize: number | null;
  storageSize: number;
  storageType: string;
  storageMountPath: string;
  storageSizeList: StorageSize[];
  storageTypeList: StorageType[];
  disabledSize: StorageSize[];
}

class PVStorage extends Component<Props, PVStorageState> {
  constructor(props : Props) {
    super(props);
    this.state = {
      initialSize: this.props.pvcDetails && this.props.pvcDetails.size ? this.props.pvcDetails.size : null,
      storageSize: this.props.pvcDetails ? this.props.pvcDetails.size : 1,
      storageType: this.props.pvcDetails ? this.props.pvcDetails.storageClass : 'default',
      storageMountPath: this.props.pvcDetails ? this.props.pvcDetails.path : '/',
      storageSizeList: [
        {
          value: 1,
          label: '1 GB',
        },
        {
          value: 2,
          label: '2 GB',
        },
        {
          value: 4,
          label: '4 GB',
        },
        {
          value: 8,
          label: '8 GB',
        },
      ],
      storageTypeList: [
        {
          value: 'default',
          label: 'default',
        },
      ],
      disabledSize :[]
    };
  }

  componentDidMount(){
    if(this.state.initialSize){
      const disabled = this.state.storageSizeList.filter(s => {
        if(s.value < this.state.initialSize!){
          return true
        }
        return false
      })
      this.setState({
        disabledSize: disabled
      })
      
    }
  }

  isSizeDisabled = (val: any) => {
    let flag = false
    this.state.disabledSize.map(s => {
      if(val === s.value){
        flag = true;
      }
    })
    return flag
  }

  handleStorageChange = (e: React.ChangeEvent<{ name?: string; value: unknown }>) => {
    const name = e.target.name as string;
    const value = e.target.value;
    this.setState((prevState) => ({
      ...prevState,
      [name]: value,
    }), () => {
      const storagePayload = {
        size: this.state.storageSize,
        storageClass: this.state.storageType,
        path: this.state.storageMountPath,
      };
      this.props.setStorage(storagePayload);
    });
  };

  render() {
    const {t} = this.props;
    return (
        <div className="m-20">
            <Card>
                <CardHeader title={t('StorageOptions')} />
                <Divider />
                <CardContent>
                    <Grid container alignItems="center" spacing={ 3 }>
                        <Grid item md={ 2 } xs={ 3 }>
                            <label>{t('Size')}</label>
                        </Grid>
                        <Grid item md={ 3 } xs={ 9 }>
                            { 
                  this.props.isAuthorized &&
                  <FormControl variant="outlined"    className="w-100">
                      <Select
                        name="storageSize"
                        value={ this.state.storageSize }
                     
                        onChange={ this.handleStorageChange }
                        defaultValue={ this.state.storageSize }
                      >
                          {this.state.storageSizeList &&
                        this.state.storageSizeList.map((s, ind) => (
                            <MenuItem key={ ind } value={ s.value } disabled={ this.isSizeDisabled(s.value) }>
                                {s.label}
                            </MenuItem>
                        ))}
                      </Select>
                  </FormControl>
                }
                            {
                  !this.props.isAuthorized &&
                  <label>{ this.state.storageSizeList.find(x => x.value === this.state.storageSize)?.label }</label>
                }
                        </Grid>
                    </Grid>
                    <Grid container alignItems="center" spacing={ 3 }>
                        <Grid item md={ 2 } xs={ 3 }>
                            <label>{t('StorageType')}</label>
                        </Grid>
                        <Grid item md={ 3 } xs={ 9 }>
                            { 
                  this.props.isAuthorized &&
                  <FormControl variant="outlined" className="w-100">
                      <Select
                        name="storageType"
                        value={ this.state.storageType }
                        onChange={ this.handleStorageChange }
                        defaultValue={ this.state.storageType }
                        disabled={ !this.props.gitRepository }
                      >
                          {this.state.storageTypeList &&
                        this.state.storageTypeList.map((s, ind) => (
                            <MenuItem key={ ind } value={ s.value } disabled={ !this.props.gitRepository }>
                                {s.label}
                            </MenuItem>
                        ))}
                      </Select>
                  </FormControl>
                }
                            {
                  !this.props.isAuthorized &&
                  <label>{ this.state.storageTypeList.find(x => x.value === this.state.storageType)?.label }</label>
                }
                        </Grid>
                    </Grid>
                    <Grid container alignItems="center" spacing={ 3 }>
                        <Grid item md={ 2 } xs={ 3 }>
                            <label>{t('Mountpath')}</label>
                        </Grid>
                        <Grid item md={ 3 } xs={ 9 }>
                            { 
                  this.props.isAuthorized &&
                  <MuiTextField
                    disabled={ !this.props.gitRepository }
                    id="storageMountPath"
                    name="storageMountPath"
                    value={ this.state.storageMountPath }
                    customClassName="oneRemMarginBottomSeperator"

                    variant="outlined"
                    onChange={ (e) => this.handleStorageChange(e) }
                  />
                }
                            {
                  !this.props.isAuthorized &&
                  <label>{ this.state.storageMountPath }</label>
                }
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </div>
    );
  }
}

export default withTranslation()(PVStorage);