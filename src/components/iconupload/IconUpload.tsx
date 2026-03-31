import { Button, Grid, Typography } from '@material-ui/core';
import React, { Component } from 'react';
import { withTranslation, WithTranslation } from 'react-i18next';


interface Props extends WithTranslation{
    isShowPreview: boolean,
    text: string,
    handleIconSelection: (file: File) => void
}

type State = {
    selectedFile: File | null,
    imagePreview: string,
    errorMsg: string
}

export class IconUpload extends Component<Props, State>{
    constructor(props: Props) {
        super(props);
        this.state = {
            selectedFile: null,
            imagePreview: '',
            errorMsg: ''
        }
    }

    onFileChange = (event: any) => {
        if (event.target.files && event.target.files.length > 0) {
            const _file = event.target.files[0];
            if (_file && _file.size <= 102400) {
                this.setState({
                    selectedFile: _file,
                    imagePreview: URL.createObjectURL(_file),
                    errorMsg: ''
                });
                this.props.handleIconSelection(_file)
            }
            else {
                this.setState({
                    errorMsg: this.props.t('HPA.fileError')
                })
            }
        }
    };

    render = () => {
        const { t } = this.props;
        return (
            <Grid container className="uploadIcon" data-test="uploadIcon-container">

                <Grid item md={ 12 }>{this.props.isShowPreview && this.state.imagePreview && <img src={ this.state.imagePreview } height={ 100 } width={ 100 } className='uploadimgIcon' alt="" data-test="preview-image" />}</Grid>
                <Grid container md={ 8 } spacing={ 2 }>
                    <Grid item>
                        <Typography variant="subtitle1">{t('HPA.icon')}</Typography>
                    </Grid>
                    <Grid item >

                        <input type="file" onChange={ this.onFileChange } accept="image/*" id="contained-button-file" className="inputFile" data-test="file-field" />
                        <label htmlFor="contained-button-file">
                            <Button variant="contained" size='small' color="primary" component="span">
                                {this.props.text}
                            </Button>
                        </label>
                    </Grid>
                </Grid>
            
                <Grid item md={ 12 }><span className="errorTxt">{this.state.errorMsg}</span></Grid>
            </Grid>
        )
    }
}

export default withTranslation()(IconUpload)