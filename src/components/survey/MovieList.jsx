import { formatMovieTitle } from "../../utils/movie";
import RadioGroup from "../ui/RadioGroup";

// 📋 RENDERING LISTS ขั้นที่ 1 จาก 2: แปลงข้อมูลหนัง → ตัวเลือก
// ข้อมูลหนังมาจาก constants/movies.js (App.jsx ส่งมาให้ทาง props)
// ขั้นที่ 2 (สร้าง radio บนหน้าจอ) อยู่ที่ components/ui/RadioGroup.jsx
export default function MovieList({ movies, selectedMovie, onSelect, error }) {
  // .map() = วนทีละเรื่อง แล้วแปลงเป็นของใหม่ (หนัง 6 เรื่อง → ตัวเลือก 6 อัน)
  // ตัวอย่าง:
  //   เข้า: { title: "Avatar", year: "2009", director: "James Cameron" }
  //   ออก: { value: "Avatar", label: "Avatar (2009)", description: "Director: James Cameron" }
  // ต้องแปลง เพราะ RadioGroup เป็นของกลาง รู้จักแค่ value / label / description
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
      selectedValue={selectedMovie} // ค่าจาก state formData.movie → ใช้ตัดสินว่าติ๊กอันไหน
      onChange={onSelect} // กดเลือก → ส่งชื่อหนังกลับขึ้นไปเปลี่ยน state
      error={error}
      required
    />
  );
}
