const EDIT_PROJECT_PREFIX = '@EDIT_PROJECT';
const DELETE_PROJECT_PREFIX = '@DELETE_PROJECT';

export const EDIT_PROJECT_CALL = `${ EDIT_PROJECT_PREFIX }/EDIT_PROJECT`
export const EDIT_PROJECT_CALL_SUCCESS = `${ EDIT_PROJECT_PREFIX }/EDIT_PROJECT_SUCCESS`
export const EDIT_PROJECT_CALL_FAILURE = `${ EDIT_PROJECT_PREFIX }/EDIT_PROJECT_FAILURE`
export const DELETE_PROJECT_CALL = `${ DELETE_PROJECT_PREFIX }/DELETE_PROJECT`
export const DELETE_PROJECT_CALL_SUCCESS = `${ DELETE_PROJECT_PREFIX }/DELETE_PROJECT_SUCCESS`
export const DELETE_PROJECT_CALL_FAILURE = `${ DELETE_PROJECT_PREFIX }/DELETE_PROJECT_FAILURE`

const editProjectApiCall = (id , history) => ({
	type: DELETE_PROJECT_CALL,
	data: {
		id,
		history,
	}
})

const deleteProjectApiCall = () => {
	return (dispatch) => {
		dispatch({
			type: DELETE_PROJECT_CALL,
			payload: {}
		})
	}
}

export {
	deleteProjectApiCall,
	editProjectApiCall,
}