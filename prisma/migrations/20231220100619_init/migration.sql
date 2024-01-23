/*
  Warnings:

  - A unique constraint covering the columns `[taskId]` on the table `reminder` will be added. If there are existing duplicate values, this will fail.
  - Made the column `name` on table `attachment` required. This step will fail if there are existing NULL values in that column.
  - Made the column `srcUrl` on table `attachment` required. This step will fail if there are existing NULL values in that column.
  - Made the column `days` on table `reminder` required. This step will fail if there are existing NULL values in that column.
  - Made the column `status` on table `reminder` required. This step will fail if there are existing NULL values in that column.
  - Made the column `taskId` on table `reminder` required. This step will fail if there are existing NULL values in that column.
  - Made the column `title` on table `task` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "Attachment_TaskId_Index";

-- DropIndex
DROP INDEX "Notification_ReceiverId_Index";

-- DropIndex
DROP INDEX "Notification_SenderId_Index";

-- DropIndex
DROP INDEX "Notification_TaskId_Index";

-- DropIndex
DROP INDEX "Priority_PriorityId_Index";

-- DropIndex
DROP INDEX "Reminder_TaskId_Index";

-- DropIndex
DROP INDEX "Task_PriorityId_Index";

-- DropIndex
DROP INDEX "Task_StatusId_Index";

-- DropIndex
DROP INDEX "Task_SubId_Index";

-- DropIndex
DROP INDEX "Task_TypeId_Index";

-- DropIndex
DROP INDEX "Task_UserId_Index";

-- DropIndex
DROP INDEX "UserSubjectProgramJoin_ProgId_Index";

-- DropIndex
DROP INDEX "UserSubjectProgramJoin_SubId_Index";

-- AlterTable
CREATE SEQUENCE attachment_attid_seq;
ALTER TABLE "attachment" ALTER COLUMN "attId" SET DEFAULT nextval('attachment_attid_seq'),
ALTER COLUMN "name" SET NOT NULL,
ALTER COLUMN "srcUrl" SET NOT NULL;
ALTER SEQUENCE attachment_attid_seq OWNED BY "attachment"."attId";

-- AlterTable
ALTER TABLE "notification" ADD COLUMN     "clone" VARCHAR(255) DEFAULT 'clone',
ALTER COLUMN "receiverStatus" SET DATA TYPE VARCHAR(255);

-- AlterTable
ALTER TABLE "priority" ALTER COLUMN "color" SET DATA TYPE VARCHAR(255);

-- AlterTable
ALTER TABLE "reminder" ALTER COLUMN "days" SET NOT NULL,
ALTER COLUMN "status" SET NOT NULL,
ALTER COLUMN "taskId" SET NOT NULL;

-- AlterTable
ALTER TABLE "task" ALTER COLUMN "title" SET NOT NULL,
ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMP(6),
ALTER COLUMN "due_date" SET DATA TYPE TIMESTAMPTZ(6);

-- AlterTable
ALTER TABLE "type" ADD COLUMN     "progId" SERIAL NOT NULL;

-- CreateTable
CREATE TABLE "task_state" (
    "sId" SERIAL NOT NULL,
    "from" VARCHAR(255) NOT NULL,
    "to" VARCHAR(255) NOT NULL,
    "change_date" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "taskId" INTEGER,

    CONSTRAINT "task_state_pkey" PRIMARY KEY ("sId")
);

-- CreateIndex
CREATE UNIQUE INDEX "unique_taskid" ON "reminder"("taskId");

-- AddForeignKey
ALTER TABLE "attachment" ADD CONSTRAINT "attachment_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "task"("taskId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "notification" ADD CONSTRAINT "notification_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "user"("userId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "notification" ADD CONSTRAINT "notification_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "user"("userId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "notification" ADD CONSTRAINT "notification_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "task"("taskId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "reminder" ADD CONSTRAINT "reminder_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "task"("taskId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_priorityId_fkey" FOREIGN KEY ("priorityId") REFERENCES "priority"("priorityId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_statusId_fkey" FOREIGN KEY ("statusId") REFERENCES "status"("statusId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_subId_fkey" FOREIGN KEY ("subId") REFERENCES "subject"("subId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_typeId_fkey" FOREIGN KEY ("typeId") REFERENCES "type"("typeId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task" ADD CONSTRAINT "task_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("userId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "task_state" ADD CONSTRAINT "task_state_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "task"("taskId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "usersubjectprogramjoin" ADD CONSTRAINT "usersubjectprogramjoin_progId_fkey" FOREIGN KEY ("progId") REFERENCES "program"("progId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "usersubjectprogramjoin" ADD CONSTRAINT "usersubjectprogramjoin_subId_fkey" FOREIGN KEY ("subId") REFERENCES "subject"("subId") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "usersubjectprogramjoin" ADD CONSTRAINT "usersubjectprogramjoin_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("userId") ON DELETE NO ACTION ON UPDATE NO ACTION;
