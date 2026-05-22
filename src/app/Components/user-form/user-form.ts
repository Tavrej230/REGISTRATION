import { Component, Inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatRadioModule} from '@angular/material/radio';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatNativeDateModule, provideNativeDateAdapter} from '@angular/material/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../Service/user';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-user-form',
  imports: [MatFormFieldModule,MatInputModule,MatSelectModule,MatDatepickerModule,MatRadioModule,MatCheckboxModule,MatNativeDateModule,ReactiveFormsModule,MatDialogModule,],
  providers: [provideNativeDateAdapter()],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
   registerForm : FormGroup;

   constructor(private _fb : FormBuilder,
    private userService : UserService,
    private _dialogRef: MatDialogRef<UserForm>,
    private _snackBar : MatSnackBar,
    @Inject(MAT_DIALOG_DATA)public data:any){

      this.registerForm = this._fb.group({

        department : '',
        name:'',
        mobile:'',
        email:'',
        doj:'',
        gender:'',
        salary:'',
        usercode:'',
        status:''
      })
   }

   ngOnInit(){
    this.registerForm.patchValue(this.data);
   }

   onFormSubmit(){
    if(this.registerForm.valid){
      if(this.data){
        this.userService.updateUser(this.data.id,this.registerForm.value).subscribe(res => {
      //  alert("User Updated Successfully!");
       this._snackBar.open('User Updated Successfully!','Done')
       this._dialogRef.close(true);
      })
    }
      else{
          console.log(this.registerForm.value)
      this.userService.addUser(this.registerForm.value).subscribe(res => {
      //  alert("User Added Successfully!");
       this._snackBar.open('User Added Successfully!','Done')
       this._dialogRef.close(true);
      })
      }
     
    }
   }

}
