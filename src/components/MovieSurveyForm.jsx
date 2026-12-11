import { useState } from "react";
import { movies } from "../constants/movies";
import { findMovieByTitle } from "../utils/movie";
import { hasErrors, validateSurvey } from "../utils/validation";
import MovieList from "./survey/MovieList";
import SurveySummary from "./SurveySummary";
import Button from "./ui/Button";
import Card from "./ui/Card";
import TextField from "./ui/TextField";

export default function MovieSurveyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedMovie, setSelectedMovie] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault(); // กันไม่ให้หน้าเว็บรีโหลดตอนกดส่ง
    const newErrors = validateSurvey({ name, email, movie: selectedMovie });
    setErrors(newErrors);

    // ไม่มี error เลย = ข้อมูลถูกต้อง ไปหน้าสรุปได้
    if (!hasErrors(newErrors)) {
      setIsSubmitted(true);
    }
  };

  // ล้างค่าทุกช่องและ error (ใช้ทั้งปุ่มรีเซ็ต และปุ่มเริ่มใหม่ในหน้าสรุป)
  const resetForm = () => {
    setName("");
    setEmail("");
    setSelectedMovie("");
    setComment("");
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <SurveySummary
        name={name.trim()}
        email={email.trim()}
        movie={findMovieByTitle(movies, selectedMovie)}
        comment={comment.trim()}
        onRestart={resetForm}
      />
    );
  }

  return (
    <Card title="Movie Survey">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <TextField
          id="name"
          label="ชื่อ"
          value={name}
          onChange={setName}
          error={errors.name}
          required
        />
        <TextField
          id="email"
          type="email"
          label="อีเมล"
          value={email}
          onChange={setEmail}
          error={errors.email}
          required
        />
        <MovieList
          movies={movies}
          selectedMovie={selectedMovie}
          onSelect={setSelectedMovie}
          error={errors.movie}
        />
        <TextField
          id="comment"
          label="ความคิดเห็นเกี่ยวกับหนัง"
          value={comment}
          onChange={setComment}
          multiline
        />

        <div className="flex gap-3">
          <Button variant="secondary" onClick={resetForm}>
            รีเซ็ต
          </Button>
          <Button type="submit">ส่งแบบสำรวจ</Button>
        </div>
      </form>
    </Card>
  );
}
