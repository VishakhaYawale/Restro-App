import { useLocation, useNavigate } from "react-router-dom";
import Receipt from "../components/Receipt";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function InvoicePage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { items, total } = location.state || {};

  if (!items) {
    return <h3 className="text-center mt-5">No Invoice Data</h3>;
  }

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Restaurant Invoice", 20, 10);

    const tableData = items.map(item => [
      item.name,
      item.qty,
      item.price,
      item.qty * item.price
    ]);

    doc.autoTable({
      head: [["Item", "Qty", "Price", "Total"]],
      body: tableData
    });

    doc.text(`Grand Total: ₹ ${total}`, 14, doc.lastAutoTable.finalY + 10);
    doc.save("invoice.pdf");
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <div className="container text-center mt-4">
      <Receipt
        items={items}
        total={total}
        billNo={Math.floor(Math.random() * 10000)}
      />

      <div className="mt-4">
        <button onClick={downloadPDF} className="btn btn-success me-2">
          Download PDF
        </button>

        <button onClick={printInvoice} className="btn btn-primary me-2">
          Print
        </button>

        <button onClick={() => navigate(-1)} className="btn btn-secondary">
          Back
        </button>
      </div>
    </div>
  );
}