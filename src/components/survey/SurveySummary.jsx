import { formatMovieTitle } from "../../utils/movie";
import Button from "../ui/Button";
import Card from "../ui/Card";
import SummaryItem from "../ui/SummaryItem";

// summary: { name, email, movie, comment }
export default function SurveySummary({ summary, onRestart }) {
  const { name, email, movie, comment } = summary;

  return (
    <Card title="ส่งแบบสำรวจสำเร็จ">
      <dl className="mb-6 space-y-4">
        <SummaryItem label="ชื่อ">{name}</SummaryItem>
        <SummaryItem label="อีเมล">{email}</SummaryItem>
        <SummaryItem label="หนังที่คุณชอบ">
          {formatMovieTitle(movie)}
          <span className="block text-sm font-normal text-gray-500">
            Director: {movie.director}
          </span>
        </SummaryItem>
        {/* แสดงความคิดเห็นเฉพาะตอนที่ผู้ใช้พิมพ์มา */}
        {comment && <SummaryItem label="ความคิดเห็นเกี่ยวกับหนัง">{comment}</SummaryItem>}
      </dl>

      <Button onClick={onRestart}>เริ่มทำแบบสำรวจใหม่</Button>
    </Card>
  );
}
