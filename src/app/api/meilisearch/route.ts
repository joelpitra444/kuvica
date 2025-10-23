import { NextResponse } from "next/server";
import { addProvidersToMeili } from "@/app/services/meilisearch-client";
import { providersData } from "@/app/data/providersData";

export async function GET() {
  try {

    if (!providersData || providersData.length === 0) {
      return NextResponse.json({ error: "Nenhum dado encontrado" }, { status: 400 });
    }

    await addProvidersToMeili(providersData);
    return NextResponse.json({ message: "Dados adicionados ao Meilisearch!" });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Erro ao adicionar dados ao Meilisearch:", error);
    return NextResponse.json(
      { error: "Erro ao adicionar dados ao Meilisearch", details: error.message },
      { status: 500 }
    );
  }
}
