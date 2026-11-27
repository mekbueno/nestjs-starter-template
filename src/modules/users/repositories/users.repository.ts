import type { Repository } from '../../../common/interfaces/repository.interface.js';
import { User } from '../entities/user.entity.js';

/**
 * Abstract class doubles as the DI token, so the service never imports a
 * concrete implementation. Swap the binding in UsersModule to change storage.
 */
export abstract class UsersRepository implements Repository<User> {
  abstract findAll(): Promise<User[]>;
  abstract findById(id: string): Promise<User | null>;
  abstract findByEmail(email: string): Promise<User | null>;
  abstract create(data: Pick<User, 'email' | 'name'>): Promise<User>;
  abstract update(id: string, data: Partial<Pick<User, 'email' | 'name'>>): Promise<User | null>;
  abstract delete(id: string): Promise<boolean>;
}
