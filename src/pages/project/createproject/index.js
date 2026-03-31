import CreateProject from './CreateProject';
import {
    actions as CreateProjectActions,
    initialState as CreateProjectInitialState,
    reducer as CreateProjectReducer,
    sagas as CreateProjectSaga,
} from './redux'

export default CreateProject;

export {
    CreateProjectActions,
    CreateProjectInitialState,
    CreateProjectReducer,
    CreateProjectSaga
}