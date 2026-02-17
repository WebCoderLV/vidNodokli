import { UserModel } from '../juser/juser_model';
import { AddressModel } from '../address/address_model';

export interface MainPageModel {
  jusers: UserModel;
  jaddresses: AddressModel;
}
