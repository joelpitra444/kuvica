import { providersData } from "@/app/data/providersData"
import { NextResponse } from "next/server"

export async function GET() {
	return NextResponse.json(providersData)
}
