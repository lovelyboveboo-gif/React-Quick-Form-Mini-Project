export default function SurveySummary({ name, email, movie, comment, onRestart }) {
  return (
    <div className="mx-auto max-w-xl space-y-6 rounded-xl bg-white p-8 shadow-md">
      <h1 className="text-2xl font-bold text-gray-900">ส่งแบบสำรวจสำเร็จ</h1>

      <dl className="space-y-4">
        <div>
          <dt className="text-sm text-gray-500">ชื่อ</dt>
          <dd className="font-medium text-gray-900">{name}</dd>
        </div>

        <div>
          <dt className="text-sm text-gray-500">อีเมล</dt>
          <dd className="font-medium text-gray-900">{email}</dd>
        </div>

        <div>
          <dt className="text-sm text-gray-500">หนังที่คุณชอบ</dt>
          <dd className="font-medium text-gray-900">
            {movie.title} ({movie.year})
          </dd>
          <dd className="text-sm text-gray-500">Director: {movie.director}</dd>
        </div>

        {/* แสดงความคิดเห็นเฉพาะตอนที่ผู้ใช้พิมพ์มา */}
        {comment && (
          <div>
            <dt className="text-sm text-gray-500">ความคิดเห็นเกี่ยวกับหนัง</dt>
            <dd className="whitespace-pre-line text-gray-900">{comment}</dd>
          </div>
        )}
      </dl>

      <button
        type="button"
        onClick={onRestart}
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        เริ่มทำแบบสำรวจใหม่
      </button>
    </div>
  );
}
