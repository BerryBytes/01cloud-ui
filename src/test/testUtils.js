import { combineReducers } from 'redux';
import storage from 'redux-persist/lib/storage';
import { persistStore, persistReducer } from 'redux-persist';
import { createStore } from 'redux';

export const createStoreTest = (props) => {
    const persistConfig = {
        key: 'root',
        storage
    }

    const rootReducer = combineReducers({
        AuthReducer: () => {
            return {
                token: "testsetset",
                currentOrganization: { id: 1 }
            }
        },
        ...props
    })
    const persistedReducer = persistReducer(persistConfig, rootReducer)
    const store = createStore(persistedReducer)
    const persistor = persistStore(store)
    return { store, persistor }
}