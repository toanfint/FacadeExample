import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserService, User } from '../services/user.service';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class UserFacade {
    private users$ = new BehaviorSubject<User[]>([]);
    private selectedUser$ = new BehaviorSubject<User | null>(null);

    constructor(private userService: UserService) { }

    /** Public streams cho component subscribe */
    get allUsers$(): Observable<User[]> {
        return this.users$.asObservable();
    }

    get selectedUserDetail$(): Observable<User | null> {
        return this.selectedUser$.asObservable();
    }

    /** Actions */
    loadUsers(): void {
        this.userService.getUsers()
            .pipe(tap(users => this.users$.next(users)))
            .subscribe();
    }

    selectUser(id: number): void {
        this.userService.getUser(id)
            .pipe(tap(user => this.selectedUser$.next(user)))
            .subscribe();
    }
}