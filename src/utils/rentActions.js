import { jsPDF } from "jspdf";
import { loadPgSettings } from "./pgSettings";

export function downloadRentReceipt({
  tenantName,
  roomNumber,
  month,
  amount,
  paymentDate = new Date().toLocaleDateString("en-IN"),
  paymentMode = "UPI / Cash",
  receiptId = `RCPT-${Date.now().toString().slice(-6)}`,
  settings,
}) {
  const pg = settings || loadPgSettings();
  const doc = new jsPDF();

  // Header
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text(pg.pgName || "PG Hostel", 105, 20, { align: "center" });

  let headerY = 27;
  if (pg.address) {
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(pg.address, 105, headerY, { align: "center" });
    headerY += 6;
  }
  if (pg.ownerPhone) {
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Ph: ${pg.ownerPhone}`, 105, headerY, { align: "center" });
    headerY += 6;
  }

  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("RENT RECEIPT", 105, headerY + 2, { align: "center" });
  doc.line(20, headerY + 6, 190, headerY + 6);

  // Receipt metadata
  const metaY = headerY + 16;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Receipt No: ${receiptId}`, 20, metaY);
  doc.text(`Date: ${paymentDate}`, 190, metaY, { align: "right" });

  // Tenant details
  doc.setFontSize(12);
  let y = metaY + 16;
  const rows = [
    ["Received From", tenantName],
    ["Room Number", String(roomNumber)],
    ["Rent For Month", month],
    ["Amount Paid", `Rs. ${amount}`],
    ["Payment Mode", paymentMode],
  ];

  rows.forEach(([label, value]) => {
    doc.setFont("helvetica", "bold");
    doc.text(`${label}:`, 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(value), 70, y);
    y += 11;
  });

  // Footer
  doc.line(20, y + 6, 190, y + 6);
  doc.setFontSize(10);
  doc.text("Thank you for your timely payment.", 105, y + 18, {
    align: "center",
  });
  doc.text("Authorized Signature", 190, y + 36, { align: "right" });

  const safeName = tenantName.replace(/[^a-z0-9]/gi, "_");
  doc.save(`Rent_Receipt_${safeName}_${month.replace(/\s+/g, "_")}.pdf`);
}

export function sendWhatsAppReminder({
  phone,
  tenantName,
  roomNumber,
  month,
  amount,
  settings,
}) {
  const pg = settings || loadPgSettings();
  const digits = String(phone).replace(/\D/g, "");
  const fullNumber = digits.length === 10 ? `91${digits}` : digits;

  const upiLine = pg.upiId ? `\nUPI ID: ${pg.upiId}` : "";
  const message =
    `Hi ${tenantName}, this is a friendly reminder from ${pg.pgName || "PG Hostel"}.\n` +
    `Your rent of Rs. ${amount} for Room ${roomNumber} (${month}) is due by the ${pg.dueDate || "5th"}.` +
    `${upiLine}\n` +
    `Please share the payment screenshot once paid. Thank you!`;

  const url = `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
