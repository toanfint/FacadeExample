import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../services/user.service';
import { UserFacade } from '../../facade/user.facade';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
  users$!: Observable<User[]>;
  selectedUser$!: Observable<User | null>;

  constructor(private userFacade: UserFacade) {
  }

  ngOnInit(): void {
    // Điểm lợi của Facade: Component không cần biết service API thế nào, chỉ gọi qua facade.
    this.users$ = this.userFacade.allUsers$;
    this.selectedUser$ = this.userFacade.selectedUserDetail$;
    this.userFacade.loadUsers();
  }

  onSelect(id: number) {
    this.userFacade.selectUser(id);
  }

}
