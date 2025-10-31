import { Routes } from '@angular/router';
import { About } from './about/about';
import { Login } from './login/login';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { Pagenotfound } from './pagenotfound/pagenotfound';

export const routes: Routes = [
    {path:'about',component:About},
    {path:'login',component:Login},
    {path:'contact',component:Contact},
    {path:'home',component:Home},
    {path:'**',component:Pagenotfound},

];
