import { createReducer, on } from '@ngrx/store';
import * as UsersActions from './users.actions';
import { User } from '../services/user.service';

export interface UsersState {
    list: User[];
    selectedUserId: number | null;
}

export const initialState: UsersState = {
    list: [],
    selectedUserId: null
};

export const usersReducer = createReducer(
    initialState,
    on(UsersActions.loadUsersSuccess, (state, { users }) => ({
        ...state,
        list: users
    })),
    on(UsersActions.selectUser, (state, { id }) => ({
        ...state,
        selectedUserId: id
    }))
);