import { Film } from "lucide-react";
import SurveyForm from "./components/survey/SurveyForm";
import SurveySummary from "./components/survey/SurveySummary";
import Card from "./components/ui/Card";
import { movies } from "./constants/movies";
import { useSurveyForm } from "./hooks/useSurveyForm";
import { toSurveySummary } from "./utils/survey";

// 🔌 จุดเชื่อม: เอา state จาก hook (hooks/useSurveyForm.js) ส่งต่อให้หน้าจอผ่าน props
//
// ทิศทางของข้อมูล:
//   ⬇️ ข้อมูลไหลลง  : state → App → SurveyForm → TextField / MovieList (ผ่าน props)
//   ⬆️ เหตุการณ์ไหลขึ้น: ผู้ใช้พิมพ์ → เรียก onFieldChange → updateField ใน hook
//
// state อยู่ข้างบนนี้ (ไม่อยู่ในฟอร์ม) เพราะทั้งหน้าฟอร์มและหน้าสรุปต้องใช้ข้อมูลชุดเดียวกัน
// เรียกว่า "Lifting State Up" (ยก state ขึ้นไปไว้ข้างบน)
export default function App() {
  const { formData, errors, isSubmitted, updateField, submitForm, resetForm } = useSurveyForm();

  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-100 to-slate-200 p-6">
      {/* การ์ดและหัวการ์ดใช้ร่วมกันทั้งหน้าฟอร์มและหน้าสรุป */}
      <Card title="Movie Survey" icon={Film}>
        {/* 🔀 Conditional Rendering: ใช้ state isSubmitted เลือกว่าจะโชว์หน้าไหน
            isSubmitted = true → หน้าสรุป | false → หน้าฟอร์ม */}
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
