import PDFDocument from "pdfkit";

export const generatePrescriptionPDFBuffer = (data) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });

    const chunks = [];

    doc.on("data", (chunk) => chunks.push(chunk)); // collect chunks
    doc.on("end", () => resolve(Buffer.concat(chunks))); // merge to buffer
    doc.on("error", reject);

    // 🏥 Title
    doc
      .fontSize(20)
      .text("Medical Prescription", { align: "center" })
      .moveDown();

    // 📄 Basic Info
    doc
      .fontSize(12)
      .text(`Consultation ID: ${data.consultationId}`)
      .text(`Diagnosis: ${data.diagnosis}`)
      .text(`Observations: ${data.observations}`)
      .moveDown();

    // 💊 Medicines
    if (data.medicines?.length) {
      doc.fontSize(14).text("Medicines:", { underline: true }).moveDown(0.5);

      data.medicines.forEach((med, index) => {
        doc
          .fontSize(12)
          .text(
            `${index + 1}. ${med.name} - ${med.dosage}, ${med.duration}, ${med.timing}`,
          )
          .text(`   Notes: ${med.notes || "-"}`)
          .moveDown(0.5);
      });

      doc.moveDown();
    }

    // 🧪 Tests
    if (data.tests?.length) {
      doc
        .fontSize(14)
        .text("Recommended Tests:", { underline: true })
        .moveDown(0.5);

      data.tests.forEach((test, index) => {
        doc
          .fontSize(12)
          .text(`${index + 1}. ${test.name}`)
          .text(`   Notes: ${test.notes || "-"}`)
          .moveDown(0.5);
      });

      doc.moveDown();
    }

    // 📝 Notes
    if (data.additionalNotes) {
      doc
        .fontSize(14)
        .text("Additional Notes:", { underline: true })
        .moveDown(0.5)
        .fontSize(12)
        .text(data.additionalNotes)
        .moveDown();
    }

    // 📎 Files
    if (data.uploadedFile?.length) {
      doc
        .fontSize(14)
        .text("Attached Files:", { underline: true })
        .moveDown(0.5);

      data.uploadedFile.forEach((file, index) => {
        doc.fontSize(12).text(`${index + 1}. ${file}`);
      });

      doc.moveDown();
    }

    // 📌 Footer
    doc
      .moveDown(2)
      .fontSize(10)
      .text("Doctor Signature: ____________________")
      .text(`Generated on: ${new Date().toLocaleString()}`);

    doc.end();
  });
};
