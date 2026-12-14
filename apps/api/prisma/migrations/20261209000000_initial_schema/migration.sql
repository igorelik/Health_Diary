-- CreateTable
CREATE TABLE "Users" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sleeps" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "duration" INTEGER NOT NULL,
    "date" TIMESTAMPTZ(3) NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Sleeps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActivityTypes" (
    "id" INTEGER NOT NULL,
    "label" TEXT NOT NULL,

    CONSTRAINT "ActivityTypes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Exercises" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "activityTypeId" INTEGER NOT NULL,
    "duration" INTEGER NOT NULL,
    "energyBurntCalories" INTEGER NOT NULL,
    "intensity" INTEGER NOT NULL,
    "startDateTime" TIMESTAMPTZ(3) NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Exercises_pkey" PRIMARY KEY ("id")
);

-- Constrain intensity to the domain accepted by the diary.
ALTER TABLE "Exercises"
ADD CONSTRAINT "Exercises_intensity_range_check" CHECK ("intensity" BETWEEN 0 AND 10);

-- Stable lookup values used by exercise entries.
INSERT INTO "ActivityTypes" ("id", "label") VALUES
    (1, 'Outdoor walk'),
    (2, 'Outdoor run'),
    (3, 'Indoor bike');

-- CreateIndex
CREATE INDEX "Sleeps_userId_date_idx" ON "Sleeps"("userId", "date");

-- CreateIndex
CREATE INDEX "Exercises_userId_startDateTime_idx" ON "Exercises"("userId", "startDateTime");

-- CreateIndex
CREATE INDEX "Exercises_activityTypeId_idx" ON "Exercises"("activityTypeId");

-- AddForeignKey
ALTER TABLE "Sleeps" ADD CONSTRAINT "Sleeps_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Exercises" ADD CONSTRAINT "Exercises_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Exercises" ADD CONSTRAINT "Exercises_activityTypeId_fkey" FOREIGN KEY ("activityTypeId") REFERENCES "ActivityTypes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
