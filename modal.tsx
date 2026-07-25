// LabZetta PolyMind — Prisma schema
// Local dev uses SQLite (zero setup). Swap provider to "postgresql" for production.

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

enum Role {
  RESEARCHER
  STUDENT
  PROFESSOR
  PROFESSIONAL
  ADMIN
}

enum ProjectStatus {
  ACTIVE
  ARCHIVED
  COMPLETED
}

enum MessageRole {
  USER
  ASSISTANT
}

enum ModelStatus {
  DRAFT
  IN_REVIEW
  VALIDATED
}

enum Theme {
  LIGHT
  DARK
}

model User {
  id            String    @id @default(cuid())
  name          String
  email         String    @unique
  passwordHash  String
  photo         String?
  institution   String?
  country       String?
  role          Role      @default(RESEARCHER)
  language      String    @default("pt-BR")
  theme         Theme     @default(LIGHT)
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  projects Project[]

  @@map("users")
}

model Project {
  id          String        @id @default(cuid())
  title       String
  description String?
  field       String?
  tags        String? // comma-separated tags
  status      ProjectStatus @default(ACTIVE)
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt

  owner   User   @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  ownerId String

  conversations Conversation[]
  papers        Paper[]
  hypotheses    Hypothesis[]
  models        Model[]
  diagrams      Diagram[]

  @@map("projects")
}

model Conversation {
  id        String   @id @default(cuid())
  title     String   @default("New conversation")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  projectId String

  messages Message[]

  @@map("conversations")
}

model Message {
  id        String      @id @default(cuid())
  role      MessageRole
  content   String
  timestamp DateTime    @default(now())

  conversation   Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
  conversationId String

  @@map("messages")
}

model Paper {
  id        String   @id @default(cuid())
  title     String
  authors   String?
  year      Int?
  doi       String?
  abstract  String?
  pdfUrl    String?
  content   Json? // structured sections: intro, methods, results, discussion, conclusion, references
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  projectId String

  @@map("papers")
}

model Hypothesis {
  id          String   @id @default(cuid())
  title       String
  description String?
  confidence  Int      @default(50) // 0-100
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  projectId String

  @@map("hypotheses")
}

model Model {
  id          String      @id @default(cuid())
  title       String
  description String?
  equations   String?
  variables   String?
  status      ModelStatus @default(DRAFT)
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  projectId String

  @@map("models")
}

model Diagram {
  id          String   @id @default(cuid())
  title       String
  imageUrl    String?
  description String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  projectId String

  @@map("diagrams")
}
