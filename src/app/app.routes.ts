import { Routes } from '@angular/router';
import { LoginPage } from './Features/authlayout/login-page/login-page';
import { Authlayout } from './Features/authlayout/authlayout';
import { Mainlayout } from './Features/mainlayout/mainlayout';
import { UserDashboard } from './Features/mainlayout/Dashboard/user-dashboard/user-dashboard';
import { AddUser } from './Features/mainlayout/User/add-user/add-user';
import { Profile } from './Features/mainlayout/Pages/profile/profile';
import { Income } from './Features/mainlayout/Pages/income/income';
import { Expense } from './Features/mainlayout/Pages/expense/expense';
import { Transactions } from './Features/mainlayout/Pages/transactions/transactions';
import { AdminSidebar } from './Features/mainlayout/Pages/admin-sidebar/admin-sidebar';
import { AdminViewUser } from './Features/mainlayout/Pages/admin-view-user/admin-view-user';
import { AdminDashboard } from './Features/mainlayout/Dashboard/admin-dashboard/admin-dashboard';
import { AdminCategory } from './Features/mainlayout/Pages/admin-category/admin-category';
import { AdminPayment } from './Features/mainlayout/Pages/admin-payment/admin-payment';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    component: Authlayout,
    children: [
      { path: 'login', component: LoginPage },
      { path: 'adduser', component: AddUser },
     
    ],
  },
  {
    path: '',
    component: Mainlayout,
    children: [
      
      { path: 'userdashboard', component: UserDashboard },
      { path: 'expense', component: Expense },
      { path: 'income', component: Income },
      { path: 'profile', component: Profile },
      { path: 'transactions', component: Transactions },
      { path: 'adminsidebar', component: AdminSidebar },
      { path: 'adminviewuser/:id', component: AdminViewUser },
       { path: 'admindashboard', component: AdminDashboard },
        { path: 'admincategory', component: AdminCategory },
           { path: 'adminpayment', component: AdminPayment },
    ],
  },
];
