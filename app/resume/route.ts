export const runtime = "nodejs";

function escapePdfText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function createPdf(lines: string[]) {
  const objects: string[] = [];
  objects.push("1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n");
  objects.push("2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n");
  objects.push(
    "3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>endobj\n"
  );
  objects.push("4 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\n");

  const contentLines = [
    "BT",
    "/F1 24 Tf",
    "72 740 Td",
    `(${escapePdfText(lines[0] ?? "John Ervin Javier")}) Tj`,
    "/F1 12 Tf",
    "0 -32 Td",
    `(${escapePdfText(lines[1] ?? "Computer Programmer | ERP Developer | Automation Engineer")}) Tj`,
    "0 -28 Td",
    `(${escapePdfText(lines[2] ?? "Focused on ERP systems, automation, web applications, and digital design.")}) Tj`,
    "0 -28 Td",
    `(${escapePdfText(lines[3] ?? "Download the full website portfolio at johnervinjavier.com")}) Tj`,
    "ET"
  ].join("\n");

  objects.push(`5 0 obj<< /Length ${Buffer.byteLength(contentLines, "utf8")} >>stream\n${contentLines}\nendstream\nendobj\n`);

  let body = "%PDF-1.4\n";
  const offsets = [0];
  for (const object of objects) {
    offsets.push(Buffer.byteLength(body, "utf8"));
    body += object;
  }

  const xrefStart = Buffer.byteLength(body, "utf8");
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i += 1) {
    xref += `${offsets[i].toString().padStart(10, "0")} 00000 n \n`;
  }

  const trailer = `trailer<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return Buffer.from(body + xref + trailer, "utf8");
}

export async function GET() {
  const pdf = createPdf([
    "John Ervin Javier",
    "Computer Programmer | ERP Developer | Automation Engineer",
    "Focused on ERP systems, automation, web applications, and digital design.",
    "Download the full website portfolio at johnervinjavier.com"
  ]);

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="John-Ervin-Javier-Resume.pdf"'
    }
  });
}
