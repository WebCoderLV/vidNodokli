import { Component, input, signal } from '@angular/core';
import { FieldTree, form, FormField } from '@angular/forms/signals';
import { UserModel } from './juser_model';
import { ErrorValidator } from '../error-validator/error-validator';

@Component({
  selector: 'app-juser',
  imports: [FormField, ErrorValidator],
  templateUrl: './juser.html',
  styleUrl: './juser.css',
})
export class Juser {
  userFromMainPage = input.required<FieldTree<UserModel>>();

  addChild() {
    this.userFromMainPage()
      .children()
      .value.update((u) => [...u, { childName: '', age: 0 }]);
  }

  removeChild(i: number) {
    this.userFromMainPage()
      .children()
      .value.update((u) => u.filter((_, oldObjectIndex) => oldObjectIndex !== i));
  }

  submitForm() {
    console.log(
      this.userFromMainPage().children +
        this.userFromMainPage().userName().value() +
        this.userFromMainPage().email().value,
    );
  }
}
