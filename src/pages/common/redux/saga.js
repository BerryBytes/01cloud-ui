import { takeLatest, put, select, call } from 'redux-saga/effects';
import axios from 'axios';
import endpoints from '../../../constants/endpoints';
import { sessionTokenSelector } from '../../login/redux/selectors'
import {
  UPLOAD_FILE,
  UPLOAD_FILE_SUCCESS,
  UPLOAD_FILE_FAILURE,
  UPLOAD_MULTIPLE_FILES,
  AUTOCOMPLETE_SEARCH,
  AUTOCOMPLETE_SEARCH_FAILURE,
  AUTOCOMPLETE_SEARCH_SUCCESS,
} from './actions';
import toast from '../../../components/toast/Toast';

function *uploadApiCall(fileData, isPrivate) {
  const sessionToken = yield select(sessionTokenSelector)
  const config = {
    headers : {
      'Content-Type': 'multipart/form-data',
      'Authorization': 'basic ' + sessionToken
    }
  }
  const iconResponse = yield axios.post(isPrivate ? endpoints.PROJECT.UPLOAD_ICON : endpoints.GCS_UPLOAD, fileData, config)
  return iconResponse

}

function* uploadSingleFile(payload) {
  try {
    const response = yield call(uploadApiCall, payload.file)
    if(payload.callBack){
      payload.callBack(response.data, payload.file.get("file"))
    }
    yield put({ type: UPLOAD_FILE_SUCCESS })
  } catch(error) {
    yield put({ type: UPLOAD_FILE_FAILURE })
    if(error && error.response && error.response.data && error.response.data.error)
      toast.error(error.response.data.error);
    else
      toast.error('File Size must be less than 1 MB');
  }
}

function* autocompleteSearch(payload) {
  try {
    const sessionToken = yield select(sessionTokenSelector)
    const config = {
      headers : {
        'Content-Type': 'application/json',
        Authorization: 'basic ' + sessionToken
      }
    }

    const response = yield axios.get(endpoints.AUTOCOMPLETE_SEARCH.replace(":query", payload?.data?.query), config)
    if(response.data){
      yield put({ type: AUTOCOMPLETE_SEARCH_SUCCESS, data: response.data })
    }else{
      yield put({ type: AUTOCOMPLETE_SEARCH_FAILURE })
    }

  } catch(error) {
    yield put({ type: AUTOCOMPLETE_SEARCH_FAILURE })
    if(error && error.response && error.response.data && error.response.data.error)
      toast.error(error.response.data.error);
    else
      toast.error('Error fetching suggestions');
  }
}

function* uploadFiles(payload) {
  try {
    let d = {
      callBack: payload.data.callBack
    }
    for (const i in payload.data.files) {
      const file = payload.data.files[i]
      d.file = file
      yield call(uploadSingleFile, d);
    }
    yield put({ type: UPLOAD_FILE_SUCCESS })
  } catch (error) {
    yield put({ type: UPLOAD_FILE_FAILURE })
    if(error && error.response && error.response.data && error.response.data.error)
      toast.error(error.response.data.error);
    else
      toast.error('File Size must be less than 1 MB');
  }
}

function* uploadFile(payload) {
  try {
    const iconResponse = yield call(uploadApiCall, payload.data.formData, payload.data.isPrivate)
    const iconData = iconResponse.data;
    if(payload.data.callBack)
    {
      payload.data.callBack(iconData);
    }
    yield put({ type: UPLOAD_FILE_SUCCESS })
  } catch (error) {
    yield put({ type: UPLOAD_FILE_FAILURE })
    if(payload.data.callBack)
    {
      payload.data.callBack(null);
    }
    if(error && error.response && error.response.data && error.response.data.error)
      toast.error(error.response.data.error);
    else
      toast.error('File Size must be less than 1 MB');
  }
}

export default function* watcherSaga() {
  yield takeLatest(UPLOAD_FILE, uploadFile);
  yield takeLatest(UPLOAD_MULTIPLE_FILES, uploadFiles);
  yield takeLatest(AUTOCOMPLETE_SEARCH, autocompleteSearch);
}