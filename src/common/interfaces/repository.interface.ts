/**
 * Generic persistence contract. Feature repositories extend this so services
 * depend on an abstraction rather than a concrete data source (ORM, HTTP, memory...).
 */
export interface Repository<TEntity, TId = string> {
  findAll(): Promise<TEntity[]>;
  findById(id: TId): Promise<TEntity | null>;
  create(data: Omit<TEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<TEntity>;
  update(id: TId, data: Partial<Omit<TEntity, 'id' | 'createdAt'>>): Promise<TEntity | null>;
  delete(id: TId): Promise<boolean>;
}
