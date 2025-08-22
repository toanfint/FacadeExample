import { createSelector, createFeatureSelector } from '@ngrx/store';
import { UsersState } from './users.reducer';

export const selectUsersState = createFeatureSelector<UsersState>('users');

export const selectAllUsers = createSelector(
    selectUsersState,
    (state) => state.list
);

export const selectSelectedUser = createSelector(
    selectUsersState,
    (state) => state.list.find(u => u.id === state.selectedUserId) || null
);