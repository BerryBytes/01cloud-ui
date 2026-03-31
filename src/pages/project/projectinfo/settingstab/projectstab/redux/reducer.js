import { 
 EDIT_PROJECT_CALL,
 EDIT_PROJECT_CALL_SUCCESS,
 EDIT_PROJECT_CALL_FAILURE,
 DELETE_PROJECT_CALL,
 DELETE_PROJECT_CALL_SUCCESS,
 DELETE_PROJECT_CALL_FAILURE,
} from './actions';
import initialState from './initialState';

const reducer = (state = initialState, payload) => {
  switch (payload.type) {
    case EDIT_PROJECT_CALL:
      return {
        ...state,
        editPeojectDetailsCallStarted : true,
        editPeojectDetailsCallSuccess : false,
        editPeojectDetailsCallFailure : false,
      }
    case EDIT_PROJECT_CALL_SUCCESS:
      return {
        ...state,
        editPeojectDetailsCallStarted : false,
        editPeojectDetailsCallSuccess : true,
        editPeojectDetailsCallFailure : false,
    }
    case EDIT_PROJECT_CALL_FAILURE:
      return {
        ...state,
        editPeojectDetailsCallStarted : false,
        editPeojectDetailsCallSuccess : false,
        editPeojectDetailsCallFailure : true,
    }
    case DELETE_PROJECT_CALL:
      return {
        ...state,
        deleteProjectCallStarted : true,
        deleteProjectCallSuccess : false,
        deleteProjectCallFailure : false,
      }
    case DELETE_PROJECT_CALL_SUCCESS:
      return {
        ...state,
        deleteProjectCallStarted : false,
        deleteProjectCallSuccess : true,
        deleteProjectCallFailure : false,
    }
    case DELETE_PROJECT_CALL_FAILURE:
      return {
        ...state,
        deleteProjectCallStarted : false,
        deleteProjectCallSuccess : false,
        deleteProjectCallFailure : true,
    }
    default:
      return state
  }
}

export default reducer