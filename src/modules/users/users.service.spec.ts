import type { Mocked } from 'vitest';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { User } from './entities/user.entity.js';
import { UsersRepository } from './repositories/users.repository.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  let repository: Mocked<UsersRepository>;

  const user: User = {
    id: '6f1c1f8e-4d8a-4b7e-9a5e-1c2d3e4f5a6b',
    email: 'jane@example.com',
    name: 'Jane',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const repositoryMock: Mocked<UsersRepository> = {
      findAll: vi.fn(),
      findById: vi.fn(),
      findByEmail: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [UsersService, { provide: UsersRepository, useValue: repositoryMock }],
    }).compile();

    service = moduleRef.get(UsersService);
    repository = moduleRef.get(UsersRepository);
  });

  it('returns a user by id', async () => {
    repository.findById.mockResolvedValue(user);
    await expect(service.findOne(user.id)).resolves.toEqual(user);
  });

  it('throws NotFound when the user does not exist', async () => {
    repository.findById.mockResolvedValue(null);
    await expect(service.findOne('missing')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('creates a user when the email is free', async () => {
    repository.findByEmail.mockResolvedValue(null);
    repository.create.mockResolvedValue(user);

    await expect(service.create({ email: user.email, name: user.name })).resolves.toEqual(user);
    expect(repository.create).toHaveBeenCalledWith({ email: user.email, name: user.name });
  });

  it('rejects duplicate emails', async () => {
    repository.findByEmail.mockResolvedValue(user);
    await expect(service.create({ email: user.email, name: 'Other' })).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('throws NotFound when deleting a missing user', async () => {
    repository.delete.mockResolvedValue(false);
    await expect(service.remove('missing')).rejects.toBeInstanceOf(NotFoundException);
  });
});
