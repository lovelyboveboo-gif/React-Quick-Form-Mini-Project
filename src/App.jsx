import { Film } from "lucide-react";
import SurveyForm from "./components/survey/SurveyForm";
import SurveySummary from "./components/survey/SurveySummary";
import Card from "./components/ui/Card";
import { movies } from "./constants/movies";
import { useSurveyForm } from "./hooks/useSurveyForm";
import { toSurveySummary } from "./utils/survey";

// จุดเชื่อม: เอา state/logic จาก hook ส่งต่อให้ UI ผ่าน props
export default function App() {
  const { formData, errors, isSubmitted, updateField, submitForm, resetForm } = useSurveyForm();

  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-100 to-slate-200 p-6">
      {/* การ์ดและหัวการ์ดใช้ร่วมกันทั้งหน้าฟอร์มและหน้าสรุป */}
      <Card title="Movie Survey" icon={Film}>
        {isSubmitted ? (
          <SurveySummary summary={toSurveySummary(formData, movies)} onRestart={resetForm} />
        ) : (
          <SurveyForm
            formData={formData}
            errors={errors}
            movies={movies}
            onFieldChange={updateField}
            onSubmit={submitForm}
            onReset={resetForm}
          />
        )}
      </Card>
    </main>
  );
}
