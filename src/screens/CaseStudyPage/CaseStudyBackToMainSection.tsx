import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function CaseStudyBackToMainSection(): JSX.Element {
  const navigate = useNavigate();

  const handleBackToMain = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate("/", { state: { scrollTo: "case-studies" } });
  };

  return (
    <section className="border-t border-[#EEEEEE] bg-white">
      <div className="mx-auto flex w-full max-w-[1240px] justify-start px-6 py-8 md:px-10 lg:px-12">
        <button
          type="button"
          onClick={handleBackToMain}
          className="inline-flex items-center gap-1.5 rounded-lg border border-solid border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-bold text-[#333333] transition-colors duration-200 hover:border-[#D9D9D9] hover:bg-[#F7F7F7] hover:text-[#1A1A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          Back to main
        </button>
      </div>
    </section>
  );
}
