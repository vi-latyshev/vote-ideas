import {
    Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Column, Index,
} from 'typeorm';

// eslint-disable-next-line import/no-cycle
import { Idea } from './idea';

@Entity('votes')
@Index(['ideaId', 'ipAddress'], { unique: true })
@Index(['ipAddress'])
export class Vote {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Idea, (idea) => idea.votes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'idea_id' })
  idea!: Idea;

  @Column({ name: 'idea_id' })
  ideaId!: number;

  @Column({
      name: 'ip_address', type: 'varchar', length: 64,
  })
  ipAddress!: string;
}
