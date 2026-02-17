import { Component, signal } from '@angular/core';
import { MainPageModel } from './main_page_model';
import { form } from '@angular/forms/signals';
import { createEmptyAddress } from '../address/address_model';
import { createEmptyUser, validateUser } from '../juser/juser_model';
import { Address } from '../address/address';
import { Juser } from '../juser/juser';

@Component({
  selector: 'app-main-page',
  imports: [Address, Juser],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {
  mainPageSignal = signal<MainPageModel>({
    jusers: createEmptyUser()(),
    jaddresses: createEmptyAddress()(),
  });

  mainPageForm = form(this.mainPageSignal, (p) => {
    validateUser(p.jusers);
  });
}
