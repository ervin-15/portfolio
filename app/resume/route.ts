export const runtime = "nodejs";

import { readFile } from "fs/promises";
import { join } from "path";

const resumePath = join(process.cwd(), ".resume", "Updated Javier_John Ervin_Resume.pdf");

export async function GET() {
  const pdf = await readFile(resumePath);

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Updated-Javier-John-Ervin-Resume.pdf"'
    }
  });
}
