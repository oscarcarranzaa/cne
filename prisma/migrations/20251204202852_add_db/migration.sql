-- CreateTable
CREATE TABLE "candidatos" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "partido" TEXT NOT NULL,
    "imagen" TEXT,
    "votos" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "candidatos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "historial_votos" (
    "id" SERIAL NOT NULL,
    "candidato_id" INTEGER NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "votos_actuales" INTEGER NOT NULL,
    "votos_anteriores" INTEGER NOT NULL,
    "votos_diferencia" INTEGER NOT NULL,
    "porcentaje_cambio" DOUBLE PRECISION NOT NULL,
    "porcentaje_total" DOUBLE PRECISION NOT NULL,
    "porcentaje_anteriores" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "historial_votos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_candidato_id" ON "historial_votos"("candidato_id");
