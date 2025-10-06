import {
    Entity, PrimaryGeneratedColumn, Column, OneToMany, Index,
} from 'typeorm';

// eslint-disable-next-line import/no-cycle
import { Vote } from './vote';

@Entity('ideas')
export class Idea {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Index()
  @Column({
      name: 'votes_count', type: 'integer', default: 0,
  })
  votesCount!: number;

  @OneToMany(() => Vote, (vote) => vote.idea, { cascade: true })
  votes!: Vote[];
}
