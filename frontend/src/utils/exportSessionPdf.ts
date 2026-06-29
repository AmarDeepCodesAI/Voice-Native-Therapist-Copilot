import jsPDF from "jspdf";

export function exportSessionPdf({
  transcript,
  summary,
  risk,
  suggestions,
  patientName = "John Doe",
}: any) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Theris - Therapy Session Report", 14, 18);

  doc.setFontSize(11);
  doc.text(`Patient: ${patientName}`, 14, 30);
  doc.text(`Date: ${new Date().toLocaleString()}`, 14, 38);

  doc.setFontSize(14);
  doc.text("AI Summary", 14, 52);
  doc.setFontSize(10);
  doc.text(doc.splitTextToSize(summary || "No summary available.", 180), 14, 60);

  doc.setFontSize(14);
  doc.text("Risk Assessment", 14, 85);
  doc.setFontSize(10);
  doc.text(`Level: ${risk?.level || "Unknown"}`, 14, 93);
  doc.text(`Reason: ${risk?.reason || "No risk reason available."}`, 14, 101);

  doc.setFontSize(14);
  doc.text("AI Suggestions", 14, 118);
  doc.setFontSize(10);

  if (suggestions?.length) {
    suggestions.forEach((item: any, index: number) => {
      doc.text(
        `${index + 1}. ${item.title} (${item.confidence || 0}%)`,
        14,
        128 + index * 8
      );
    });
  } else {
    doc.text("No suggestions available.", 14, 128);
  }

  doc.setFontSize(14);
  doc.text("Transcript", 14, 160);
  doc.setFontSize(10);
  doc.text(
    doc.splitTextToSize(transcript || "No transcript available.", 180),
    14,
    168
  );

  doc.save("therapy-session-report.pdf");
}