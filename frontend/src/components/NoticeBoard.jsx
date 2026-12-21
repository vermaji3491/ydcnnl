import { useEffect, useState } from "react";
import { Bell, RefreshCw } from "lucide-react";
import { apiFetch } from "../lib/api";

export default function NoticeBoard() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchNotices = async () => {
      setLoading(true);
      setError(false);

      try {
        const result = await apiFetch("/api/notices");
        if (!Array.isArray(result?.notices)) {
          throw new Error("The notices response has an unexpected format.");
        }

        if (isMounted) setNotices(result.notices.slice(0, 3));
      } catch (error) {
        console.error("Error fetching notices:", error);
        if (isMounted) {
          setNotices([]);
          setError(true);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchNotices();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  return (
    <div className="rounded-2xl bg-navy p-6 text-white shadow-soft">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-serif text-xl font-bold">
          <Bell className="text-gold" /> Notice Board
        </h3>
        {error && (
          <button
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
            className="inline-flex items-center gap-1 text-sm font-bold text-gold"
          >
            <RefreshCw size={14} /> Retry
          </button>
        )}
      </div>

      <div className="mt-4 divide-y divide-white/10">
        {loading ? (
          <div className="py-4 text-sm text-slate-300">Loading notices...</div>
        ) : error ? (
          <p className="py-4 text-sm text-slate-300">
            Notices are temporarily unavailable. Please try again.
          </p>
        ) : notices.length === 0 ? (
          <p className="py-4 text-sm text-slate-300">No notices are available right now.</p>
        ) : (
          notices.map((notice, index) => (
            <div key={notice.id ?? `${notice.title}-${index}`} className="grid grid-cols-[1fr_auto] gap-4 py-4">
              <div>
                <h4 className="font-bold">{notice.title}</h4>
                <p className="mt-1 text-xs leading-5 text-slate-300">{notice.description}</p>
              </div>
              <span className="text-xs font-bold text-gold">
                {notice.date
                  ? new Date(`${notice.date}T00:00:00`).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                    })
                  : "Latest"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}