export const SAMPLE_COMPLAINTS = [
  {
    id: "sample-1",
    title: "PharmaCorp API Batch Defect Report",
    fileName: "PharmaCorp_Quality_Notice_BAT2024.txt",
    fileSize: "2.4 KB",
    content: `URGENT QUALITY ASSURANCE NOTIFICATION
Date: July 28, 2026
Origin / Customer: PharmaCorp Global Solutions Ltd.
Contact: Dr. Eleanor Vance (qa-director@pharmacorp.com)

Subject: Discrepancy & Potency Degradation in Amoxicillin Trihydrate API

Product Name: Amoxicillin Trihydrate API
Product Strength / Grade: 500mg EP/USP Grade
Batch / Lot Number: LOT-2024-889B
Manufacturing Date: 2026-03-15
Expiry Date: 2028-03-14
Quantity Affected: 350 kg

Complaint Details:
During routine stability and dissolution testing of incoming Lot LOT-2024-889B, our QA analytical laboratory observed high level of active ingredient degradation exceeding USP specifications. Out of 350 kg delivered on July 10, multiple drums showed severe discoloration and failed HPLC assay potency (found 84.2% against requirement 98.0%-102.0%). 

Initial Risk: High risk of sub-potency in downstream capsulation.
Requested Action: Immediate quarantine, investigation, and replacement credit.

Severity: Critical
Priority: Urgent`,
    extractedData: {
      customerSource: "Direct Quality Email",
      customerName: "PharmaCorp Global Solutions Ltd.",
      productName: "Amoxicillin Trihydrate API",
      productGrade: "500mg EP/USP Grade",
      batchNumber: "LOT-2024-889B",
      mfgDate: "2026-03-15",
      expDate: "2028-03-14",
      quantityAffected: "350",
      complaintType: "Quality Defect",
      complaintDate: "2026-07-28",
      description: "Severe discoloration and HPLC assay potency degradation (84.2% vs required 98.0-102.0%) found during routine stability testing of 350 kg batch.",
      severity: "Critical",
      priority: "Urgent"
    }
  },
  {
    id: "sample-2",
    title: "BioHealth Packaging & Seal Breach Email",
    fileName: "BioHealth_Defect_Notice.eml",
    fileSize: "1.8 KB",
    content: `From: Intake Desk <intake@biohealthlabs.com>
To: Quality Department <qa@fdf-pharma.com>
Date: 2026-07-29
Customer Name: BioHealth Laboratories Inc.

Subject: Broken Aluminum Seals on Paracetamol Injectable Solution

Product Name: Paracetamol Injectable Solution 10mg/ml
Product Strength / Grade: 100ml Infusion Vial - Sterile Grade
Batch / Lot Number: BATCH-PAR-9042
Manufacturing Date: 2026-05-10
Expiry Date: 2028-05-09
Quantity Affected: 1200 units (approx 120 kg volume)

Description of Incident:
Upon unboxing shipment box #14 at our hospital distribution site, our warehouse inspection team identified compromised crimp aluminum seals and hairline micro-cracks on 45 vials in pallet 2. Sterile barrier integrity is violated, posing a severe risk of bacterial contamination.

Severity: High
Priority: High`,
    extractedData: {
      customerSource: "Customer Portal",
      customerName: "BioHealth Laboratories Inc.",
      productName: "Paracetamol Injectable Solution 10mg/ml",
      productGrade: "100ml Infusion Vial - Sterile Grade",
      batchNumber: "BATCH-PAR-9042",
      mfgDate: "2026-05-10",
      expDate: "2028-05-09",
      quantityAffected: "120",
      complaintType: "Packaging Defect",
      complaintDate: "2026-07-29",
      description: "Compromised crimp aluminum seals and hairline micro-cracks on infusion vials in pallet 2, violating sterile barrier integrity.",
      severity: "High",
      priority: "High"
    }
  },
  {
    id: "sample-3",
    title: "Apex Medtech Labeling Discrepancy",
    fileName: "Apex_Label_Audit_Report.pdf",
    fileSize: "3.1 KB",
    content: `AUDIT COMPLAINT REPORT
Customer: Apex Medtech Distributors
Source: Regulatory & Compliance Audit
Date of Complaint: 2026-07-30

Product: Metformin Hydrochloride Extended Release
Grade: 1000mg USP Tablet Formulation
Batch Number: B-MET-7711
Mfg Date: 2026-01-20
Exp Date: 2029-01-19
Quantity Affected: 50 kg (50,000 tablets)

Details:
Outer secondary packaging contains mismatched barcode numbers vs primary blister foil print. Primary foil shows Batch B-MET-7711 while outer shipper carton displays B-MET-7712. This creates compliance errors during robotic scanning in distribution centers.

Initial Severity: Moderate
Priority: Medium`,
    extractedData: {
      customerSource: "Regulatory Notice",
      customerName: "Apex Medtech Distributors",
      productName: "Metformin Hydrochloride Extended Release",
      productGrade: "1000mg USP Tablet Formulation",
      batchNumber: "B-MET-7711",
      mfgDate: "2026-01-20",
      expDate: "2029-01-19",
      quantityAffected: "50",
      complaintType: "Labeling Discrepancy",
      complaintDate: "2026-07-30",
      description: "Outer secondary packaging displays mismatched barcode and batch number (B-MET-7712) compared to primary blister foil print (B-MET-7711).",
      severity: "Moderate",
      priority: "Medium"
    }
  }
];
