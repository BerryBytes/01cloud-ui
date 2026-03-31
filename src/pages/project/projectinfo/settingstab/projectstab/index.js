import ProjectTab from './ProjectsTab';
import {
    actions as ProjectTabActions,
    initialState as ProjectTabInitialState,
    reducer as ProjectTabReducer,
    sagas as ProjectTabSaga,
} from './redux'

export default ProjectTab;

export {
    ProjectTabActions,
    ProjectTabInitialState,
    ProjectTabReducer,
    ProjectTabSaga
}