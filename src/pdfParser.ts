import pdfParse from "pdf-parse";

export async function extractText(buffer: Buffer): Promise<string> {
  const data = await pdfParse(buffer);
  const text = data.text.trim();

  if (!text) {
    throw new Error("Could not extract any text from the PDF. The file may be image-based or empty.");
  }

  return text;
}
