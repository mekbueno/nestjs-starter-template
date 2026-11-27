import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { User } from '../entities/user.entity.js';
import { UsersRepository } from './users.repository.js';

/** Reference implementation. Replace with a TypeORM/Prisma/Mongoose repository. */
@Injectable()
export class InMemoryUsersRepository extends UsersRepository {
  private readonly users = new Map<string, User>();

  findAll(): Promise<User[]> {
    return Promise.resolve([...this.users.values()]);
  }

  findById(id: string): Promise<User | null> {
    return Promise.resolve(this.users.get(id) ?? null);
  }

  findByEmail(email: string): Promise<User | null> {
    const match = [...this.users.values()].find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
    return Promise.resolve(match ?? null);
  }

  create(data: Pick<User, 'email' | 'name'>): Promise<User> {
    const now = new Date();
    const user: User = { id: randomUUID(), ...data, createdAt: now, updatedAt: now };
    this.users.set(user.id, user);
    return Promise.resolve(user);
  }

  update(id: string, data: Partial<Pick<User, 'email' | 'name'>>): Promise<User | null> {
    const existing = this.users.get(id);
    if (!existing) return Promise.resolve(null);

    const updated: User = { ...existing, ...data, updatedAt: new Date() };
    this.users.set(id, updated);
    return Promise.resolve(updated);
  }

  delete(id: string): Promise<boolean> {
    return Promise.resolve(this.users.delete(id));
  }
}
