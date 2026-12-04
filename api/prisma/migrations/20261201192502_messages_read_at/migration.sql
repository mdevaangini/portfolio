-- AlterTable
ALTER TABLE "messages" ADD COLUMN     "read_at" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "messages_read_at_created_at_idx" ON "messages"("read_at", "created_at");
