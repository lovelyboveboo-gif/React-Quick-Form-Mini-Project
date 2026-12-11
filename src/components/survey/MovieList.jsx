import { formatMovieTitle } from "../../utils/movie";
import RadioGroup from "../ui/RadioGroup";

export default function MovieList({ movies, selectedMovie, onSelect, error }) {
  // แปลงข้อมูลหนังให้อยู่ในรูปแบบที่ RadioGroup ใช้
  const options = movies.map((movie) => ({
    value: movie.title,
    label: formatMovieTitle(movie),
    description: `Director: ${movie.director}`,
  }));

  return (
    <RadioGroup
      name="movie"
      label="เลือกหนังที่คุณชอบ"
      options={options}
      selectedValue={selectedMovie}
      onChange={onSelect}
      error={error}
      required
    />
  );
}
