import { Component, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { HttpClientModule } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { UserForm } from './Components/user-form/user-form';
import { UserService } from './Service/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    HttpClientModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    CommonModule,
    MatSnackBarModule


  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('REGISTRATION');

  displayedColumns: string[] = ['id', 'department', 'name', 'mobile', 'email', 'doj', 'gender', 'salary', 'usercode', 'status', 'action'];
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor(
    private dialog: MatDialog,
    private _userService: UserService,
    private _snackBar : MatSnackBar
  ) { }

  ngOnInit() {
    this.getUsersList();
  }

  getUsersList() {
    this._userService.GetUsers().subscribe((res: any) => {
      console.log(res);

      this.dataSource = new MatTableDataSource(res);

      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  deleteuser(id: number) {
    console.log(id)
    this._userService.deleteuser(id).subscribe(res => {
     // alert('User Delete Successfully');
      this._snackBar.open('User Delete Successfully !','Done');
      this.getUsersList();
    })
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openUserForm() {
    const dialogRef = this.dialog.open(UserForm);
    dialogRef.afterClosed().subscribe(res => {
      if (res) {
        this.getUsersList();
      }
    })
  }

  openEditUserForm(data: any) {
    const dialogRef = this.dialog.open(UserForm, {
      data,
    });
    dialogRef.afterClosed().subscribe(res => {
      if (res) {
        this.getUsersList();
      }
    })
  }
}