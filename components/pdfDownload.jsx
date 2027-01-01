import { FileText, Download } from "lucide-react";

export default function PdfDownload() {
  return (
    <div className="flex justify-center items-center py-4" id="Broshure">
      <div className="w-full max-w-3xl bg-gray-800 shadow-md rounded-md p-4 flex flex-col md:flex-row justify-between items-center gap-4 border border-gray-500">
        <div className="bg-solarYellow rounded-full p-3 shrink-0">
          <FileText aria-hidden="true" size={32} className="text-darkBlue" />
        </div>
        <div className="text-center md:text-left text-white text-base md:text-lg font-medium">
          Download our company catalogue
        </div>
        <a
          href="/images/IT_SOLUTIONS_CONSULTANCY_CatalogueNew.pdf"
          download="ITSolutionsCatalogue.pdf"
          className="inline-flex shrink-0 items-center gap-2 px-4 py-3 text-sm md:text-base font-medium bg-solarYellow text-darkBlue rounded-md transition-colors hover:bg-yellow-300"
        >
          Download PDF <Download aria-hidden="true" size={18} />
        </a>
      </div>
    </div>
  );
}
