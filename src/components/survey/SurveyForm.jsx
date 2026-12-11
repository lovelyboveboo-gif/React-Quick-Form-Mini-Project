import Button from "../ui/Button";
import Card from "../ui/Card";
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
    <Card title="Movie Survey">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <TextField
          id="name"
          label="ชื่อ"
          value={formData.name}
          onChange={(value) => onFieldChange("name", value)}
          error={errors.name}
          required
        />
        <TextField
          id="email"
          type="email"
          label="อีเมล"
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
          value={formData.comment}
          onChange={(value) => onFieldChange("comment", value)}
          multiline
        />

        <div className="flex gap-3">
          <Button variant="secondary" onClick={onReset}>
            รีเซ็ต
          </Button>
          <Button type="submit">ส่งแบบสำรวจ</Button>
        </div>
      </form>
    </Card>
  );
}
