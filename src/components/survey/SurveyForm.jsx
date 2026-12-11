import { RefreshCw, Send } from "lucide-react";
import Button from "../ui/Button";
import TextField from "../ui/TextField";
import MovieList from "./MovieList";

// แสดงโครงฟอร์มอย่างเดียว: ไม่มี state และไม่มี business logic
// ข้อมูลและ event handler ทั้งหมดรับมาจาก props
export default function SurveyForm({
  formData,
  errors,
  movies,
  onFieldChange,
  onSubmit,
  onReset,
}) {
  const handleSubmit = (event) => {
    event.preventDefault(); // กันไม่ให้หน้าเว็บรีโหลดตอนกดส่ง
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="space-y-6 p-6">
        <TextField
          id="name"
          label="ชื่อ"
          placeholder="กรุณากรอกชื่อของคุณ"
          value={formData.name}
          onChange={(value) => onFieldChange("name", value)}
          error={errors.name}
          required
        />
        <TextField
          id="email"
          type="email"
          label="อีเมล"
          placeholder="example@email.com"
          value={formData.email}
          onChange={(value) => onFieldChange("email", value)}
          error={errors.email}
          required
        />
        <MovieList
          movies={movies}
          selectedMovie={formData.movie}
          onSelect={(value) => onFieldChange("movie", value)}
          error={errors.movie}
        />
        <TextField
          id="comment"
          label="ความคิดเห็นเกี่ยวกับหนัง"
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          value={formData.comment}
          onChange={(value) => onFieldChange("comment", value)}
          multiline
        />
      </div>

      <div className="flex items-center justify-between border-t border-neutral-200 p-6 pt-4">
        <Button variant="outline" onClick={onReset}>
          <RefreshCw />
          รีเซ็ต
        </Button>
        <Button variant="gradient" type="submit">
          <Send />
          ส่งแบบสำรวจ
        </Button>
      </div>
    </form>
  );
}
