import type { APIRoute } from "astro";
import { llmsTxtResponse } from "../lib/llmsTxt";

export const prerender = true;
export const GET: APIRoute = () => llmsTxtResponse();
