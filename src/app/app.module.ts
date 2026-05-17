import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FormComponentComponent } from './Shared/component/form-component/form-component.component';
import { ComponentOneComponent } from './Shared/component/component-one/component-one.component';
import { ComponentTwoComponent } from './Shared/component/component-two/component-two.component';
import { ComponentThreeComponent } from './Shared/component/component-three/component-three.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';

@NgModule({
  declarations: [
    AppComponent,
    FormComponentComponent,
    ComponentOneComponent,
    ComponentTwoComponent,
    ComponentThreeComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
    


  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
