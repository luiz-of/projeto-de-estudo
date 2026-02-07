import { CommonModule } from '@angular/common';
import { Component, inject, model, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { AuthService } from '../../services/auth';
import { User } from '../../interfaces/user';
import { GalleriaModule } from 'primeng/galleria';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    RouterLink,
    InputTextModule,
    ToastModule,
    ConfirmDialogModule,
    ToolbarModule,
    GalleriaModule,
  ],
  providers: [MessageService, ConfirmationService], // Serviços locais do componente
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit {
  images: string[] = [
    'https://conceito.de/wp-content/uploads/2022/10/mountain-1462655_1280.jpg',
    'https://conceito.de/wp-content/uploads/2022/10/mountain-1462655_1280.jpg',
    'https://conceito.de/wp-content/uploads/2022/10/mountain-1462655_1280.jpg',
    'https://conceito.de/wp-content/uploads/2022/10/mountain-1462655_1280.jpg',
  ];
  users: User[] = [];
  userDialog: boolean = false;
  userForm: FormGroup;
  isEditMode: boolean = false;
  // Injeção de dependências
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);
  private authService = inject(AuthService); // Injeta o servico de autenticacao
  constructor() {
    this.userForm = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required],
    });
  }

  responsiveOptions: any[] = [
    {
      breakpoint: '1300px',
      numVisible: 4,
    },
    {
      breakpoint: '575px',
      numVisible: 1,
    },
  ];
  ngOnInit() {    
    this.loadUsers();
  }
  // --- LÓGICA DO CRUD ---
  loadUsers() {
    // Busca do localStorage ou inicia array vazio
    const data = localStorage.getItem('crud_users');
    this.users = data ? JSON.parse(data) : [];
  }
  openNew() {
    this.userForm.reset();
    this.isEditMode = false;
    this.userDialog = true;
  }
  editUser(user: User) {
    this.userForm.patchValue(user); // Preenche o formulário com dados existentes
    this.isEditMode = true;
    this.userDialog = true;
  }
  saveUser() {
    if (this.userForm.invalid) return;
    const formValues = this.userForm.value;
    let updatedUsers = [...this.users]; // Cria cópia do array atual
    if (this.isEditMode) {
      // ATUALIZAR
      const index = updatedUsers.findIndex((u) => u.id === formValues.id);
      updatedUsers[index] = formValues;
      this.messageService.add({
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Usuário Atualizado',
      });
    } else {
      // CRIAR NOVO
      formValues.id = this.createId();
      updatedUsers.push(formValues);
      this.messageService.add({
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Usuário Criado',
      });
    }
    // Atualiza localStorage e variável local
    localStorage.setItem('crud_users', JSON.stringify(updatedUsers));
    this.users = updatedUsers;
    this.userDialog = false;
  }
  deleteUser(user: User) {
    this.confirmationService.confirm({
      message: 'Tem certeza que deseja excluir ' + user.nome + '?',
      header: 'Confirmar Exclusão',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // Filtra removendo o usuário selecionado
        this.users = this.users.filter((val) => val.id !== user.id);
        // Atualiza localStorage
        localStorage.setItem('crud_users', JSON.stringify(this.users));
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Usuário Deletado',
          life: 3000,
        });
      },
    });
  }
  logout() {
    this.authService.logout(); // Chama o metodo de logout do servico
  }
  // Função auxiliar para gerar ID único
  createId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
