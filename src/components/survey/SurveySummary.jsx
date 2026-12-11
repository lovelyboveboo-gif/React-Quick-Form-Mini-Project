import { CircleCheckBig, RefreshCw } from "lucide-react";
import Button from "../ui/Button";
import SummaryItem from "../ui/SummaryItem";

// summary: { name, email, movie, comment }
export default function SurveySummary({ summary, onRestart }) {
  const { name, email, movie, comment } = summary;

  return (
    <div className="space-y-6 p-6">
      <div className="rounded-lg border border-green-200 bg-green-50 p-4">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-medium text-green-800">
          <CircleCheckBig className="h-5 w-5 text-green-600" />
          ส่งแบบสำรวจสำเร็จ!
        </h2>

        <dl className="space-y-3">
          <SummaryItem label="ชื่อ">{name}</SummaryItem>
          <SummaryItem label="อีเมล">{email}</SummaryItem>
          <SummaryItem label="หนังที่เลือก" highlight>
            {movie.title}
          </SummaryItem>

          {/* แสดงความคิดเห็นเฉพาะตอนที่ผู้ใช้พิมพ์มา */}
          {comment && (
            <div className="mt-4 border-t border-neutral-200 pt-4">
              <dt className="mb-2 text-sm font-medium text-gray-500">ความคิดเห็น:</dt>
              <dd className="rounded-md bg-gray-50 p-3 text-sm whitespace-pre-line">{comment}</dd>
            </div>
          )}
        </dl>
      </div>

      <Button fullWidth onClick={onRestart}>
        <RefreshCw />
        ทำแบบสำรวจใหม่
      </Button>
    </div>
  );
}
