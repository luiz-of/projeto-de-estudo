import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);
  private messageService = inject(MessageService);

  login(email: string, password: string): void {
    if (password !== 'password123') {
      this.messageService.add({
        severity: 'error',
        summary: 'Erro',
        detail: 'Credenciais inválidas.',
      });
      return;
    }

    const fakeToken = btoa(email + ':' + Date.now());
    localStorage.setItem('access_token', fakeToken);
    this.router.navigate(['/home']);

    setTimeout(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Login realizado com sucesso!',
      });
    }, 500); // Simula delay de carregamento;
  }

  logout(): void {
    localStorage.removeItem('access_token');
    this.router.navigate(['/login']);

    this.messageService.add({
      severity: 'contrast',
      summary: 'Logout',
      detail: 'Você saiu do sistema.',
    });
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('access_token');
  }
}
