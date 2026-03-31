import { call, takeLatest, put, select } from 'redux-saga/effects';
import axios from 'axios';
import endpoints from '../../../../constants/endpoints';
import { 
  EDIT_PROJECT_CALL,
  EDIT_PROJECT_CALL_SUCCESS,
  EDIT_PROJECT_CALL_FAILURE,
  DELETE_PROJECT_CALL,
  DELETE_PROJECT_CALL_SUCCESS,
  DELETE_PROJECT_CALL_FAILURE,

 } from './actions';
import { sessionTokenSelector } from '../../login/redux/selectors'
import toast from '../../../../../../components/toast/Toast'
function editProjectDetails(sessionToken , payload) {
   const config = {
    headers : {
      'Content-Type': 'application/json',
      'Authorization': 'basic ' + sessionToken
    }
  }
  return axios.post(endpoints.UPDATE_PROJECT_DETAILS.replace(':projectId' , payload.data.id) , payload.data.payload , config)
}

function* editProjectDetailsGenerator(payload) {
  try {
    const sessionToken = yield select(sessionTokenSelector)
    const response = yield call(editProjectDetails, sessionToken , payload )
    const data = response.data;
    if (response.status === 201 || response.status === 200){
      yield put({ type: EDIT_PROJECT_CALL_SUCCESS, data })
    } else {
      yield put({
        type: EDIT_PROJECT_CALL_FAILURE,
        data: {
          message: 'Some error while editing Project Details',
        },
      })
    }
  } catch (error) {
    if(error && error.response && error.response.data && error.response.data.error)
      toast.error(error.response.data.error);
    else
      toast.error('Some error while editing Project Details');
  }
}

function deleteProject(sessionToken , id) {
  const config = {
   headers : {
     'Content-Type': 'application/json',
     'Authorization': 'basic ' + sessionToken
   }
 }
 return axios.delete(endpoints.DELETE_PROJECT.replace(':projectId' , id) , config)

}

function* deleteProjectGenerator(payload) {
 try {
   const sessionToken = yield select(sessionTokenSelector)
   const response = yield call(deleteProject, sessionToken , payload )
   const data = response.data;
   if (response.status === 201 || response.status === 200){
     yield put({ type: DELETE_PROJECT_CALL_SUCCESS, data })
   } else {
     yield put({
       type: DELETE_PROJECT_CALL_FAILURE,
       data: {
         message: 'Some error while deleting Project',
       },
     })
   }
 } catch (error) {
    if(error && error.response && error.response.data && error.response.data.error)
      toast.error(error.response.data.error);
    else 
      toast.error('Some error while deleting Project');
 }
}

export default function* watcherSaga() {
  yield takeLatest(EDIT_PROJECT_CALL, editProjectDetailsGenerator);
  yield takeLatest(DELETE_PROJECT_CALL, deleteProjectGenerator);
}