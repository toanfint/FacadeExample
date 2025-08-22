import { createAction, props } from '@ngrx/store'; //ng add @ngrx/store
import { User } from '../services/user.service';

export const loadUsers = createAction('[Users] Load Users');
export const loadUsersSuccess = createAction(
    '[Users] Load Users Success',
    props<{ users: User[] }>()
);

export const selectUser = createAction(
    '[Users] Select User',
    props<{ id: number }>()
);