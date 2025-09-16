import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ChatComponent } from './pages/chat/chat.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './pages/login/login.component';
import { WelcomeComponent } from './circle/welcome/welcome.component';
import { LogincheckComponent } from './circle/logincheck/logincheck.component';
import { DashboardComponent } from './circle/dashboard/dashboard.component';
import { ChatroomComponent } from './circle/chatroom/chatroom.component';

@NgModule({
  declarations: [
    AppComponent,
    ChatComponent,
    LoginComponent,
    WelcomeComponent,
    LogincheckComponent,
    DashboardComponent,
    ChatroomComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
