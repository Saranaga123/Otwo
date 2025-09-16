import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChatComponent } from './pages/chat/chat.component';
import { LoginComponent } from './pages/login/login.component';
import { WelcomeComponent } from './circle/welcome/welcome.component';
import { LogincheckComponent } from './circle/logincheck/logincheck.component';
import { DashboardComponent } from './circle/dashboard/dashboard.component';
import { ChatroomComponent } from './circle/chatroom/chatroom.component';

const routes: Routes = [
   { path: '', redirectTo: 'welcome', pathMatch: 'full' },
   { path: 'login', component: LoginComponent },
  { path: 'welcome', component: WelcomeComponent },
  { path: 'logincheck', component: LogincheckComponent },
  { path: 'chatroom', component: ChatroomComponent },
  { path: 'dash', component: DashboardComponent },
  { path: 'chat', component: ChatComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
