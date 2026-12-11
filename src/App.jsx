import SurveyForm from "./components/survey/SurveyForm";
import SurveySummary from "./components/survey/SurveySummary";
import { movies } from "./constants/movies";
import { useSurveyForm } from "./hooks/useSurveyForm";
import { toSurveySummary } from "./utils/survey";

// จุดเชื่อม: เอา state/logic จาก hook ส่งต่อให้ UI ผ่าน props
export default function App() {
  const { formData, errors, isSubmitted, updateField, submitForm, resetForm } = useSurveyForm();

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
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
    </main>
  );
}
