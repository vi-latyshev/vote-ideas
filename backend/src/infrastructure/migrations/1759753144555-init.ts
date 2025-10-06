import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1759753144555 implements MigrationInterface {
    name = 'Init1759753144555'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "votes" ("id" SERIAL NOT NULL, "idea_id" integer NOT NULL, "ip_address" character varying(64) NOT NULL, CONSTRAINT "PK_f3d9fd4a0af865152c3f59db8ff" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_a09400f856dd62cb682e2815ec" ON "votes" ("ip_address") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_f0ba384d06ea8d8e15403837f9" ON "votes" ("idea_id", "ip_address") `);
        await queryRunner.query(`CREATE TABLE "ideas" ("id" SERIAL NOT NULL, "title" character varying(255) NOT NULL, "description" text, "votes_count" integer NOT NULL DEFAULT '0', CONSTRAINT "PK_6ab43f1e9b1cef0d8f3e56ce3a3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_b4ab0c2ec04e63e36dc0d1bd88" ON "ideas" ("title") `);
        await queryRunner.query(`CREATE INDEX "IDX_c1a3f617a9f76e17c46b2f09a1" ON "ideas" ("votes_count") `);
        await queryRunner.query(`ALTER TABLE "votes" ADD CONSTRAINT "FK_ae1f6238e09b3ecf27ab8355dac" FOREIGN KEY ("idea_id") REFERENCES "ideas"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "votes" DROP CONSTRAINT "FK_ae1f6238e09b3ecf27ab8355dac"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_c1a3f617a9f76e17c46b2f09a1"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_b4ab0c2ec04e63e36dc0d1bd88"`);
        await queryRunner.query(`DROP TABLE "ideas"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_f0ba384d06ea8d8e15403837f9"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a09400f856dd62cb682e2815ec"`);
        await queryRunner.query(`DROP TABLE "votes"`);
    }

}
