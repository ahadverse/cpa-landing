"use client";

import { useState, useEffect, useCallback } from "react";

interface OnlineCounts {
  total: number;
  men: number;
  women: number;
  granny: number;
  teen: number;
  ebony: number;
  japanese: number;
}

const STATS = [
  {
    key: "women",
    label: "Women",
    img: "/women.png",
    color: "#ec4899",
  },
  {
    key: "men",
    label: "Men",
    img: "/men.jpg",
    color: "#3b82f6",
  },

  {
    key: "granny",
    label: "Mature",
    img: "/granny.jpg",
    color: "#a855f7",
  },
  {
    key: "teen",
    label: "Teens",
    img: "/teen.jpg",
    color: "#22c55e",
  },
  {
    key: "ebony",
    label: "Ebony",
    img: "/ebony.jpg",
    color: "#f97316",
  },
  {
    key: "japanese",
    label: "Japanese",
    img: "/japanese.jpg",
    color: "#e879f9",
  },
] as const;

export default function OnlineUsers() {
  const [counts, setCounts] = useState<OnlineCounts | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/online-stats", { cache: "no-store" });
      if (res.ok) setCounts(await res.json());
    } catch {
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 60_000);
    return () => clearInterval(interval);
  }, [fetchStats]);

  return (
    <div className='bg-white border-y border-gray-200 py-6 px-4'>
      <div className='max-w-4xl mx-auto'>
        {/* Header */}
        <div className='flex items-center justify-center gap-2 mb-5'>
          <span className='relative flex h-2.5 w-2.5'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75' />
            <span className='relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500' />
          </span>

          {loading ? (
            <div className='h-5 w-52 bg-gray-200 animate-pulse rounded-full' />
          ) : (
            <p className='text-gray-900 font-extrabold text-base tracking-tight'>
              <span className='text-[#E8002D]'>
                {counts?.total.toLocaleString()}
              </span>{" "}
              Members Online Right Now
            </p>
          )}

          <span className='relative flex h-2.5 w-2.5'>
            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75' />
            <span className='relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500' />
          </span>
        </div>

        {/* Stat cards */}
        <div className='grid grid-cols-2 sm:grid-cols-6 gap-3'>
          {STATS.map(({ key, label, img, color }) => (
            <div
              key={key}
              className='flex flex-col items-center rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-white'
            >
              {loading ? (
                /* Skeleton */
                <>
                  <div className='w-full h-20 bg-gray-200 animate-pulse' />
                  <div className='py-2 px-1 w-full flex flex-col items-center gap-1.5'>
                    <div className='h-4 w-10 bg-gray-200 animate-pulse rounded-full' />
                    <div className='h-2.5 w-8 bg-gray-100 animate-pulse rounded-full' />
                  </div>
                </>
              ) : (
                /* Real data */
                <>
                  <div className='relative w-full'>
                    <img
                      src={img}
                      alt={label}
                      className='w-full h-32 object-cover'
                    />
                    <div className='absolute top-2 right-2 bg-black/50 backdrop-blur-sm rounded-full px-1.5 py-0.5'>
                      <span className='relative flex h-1.5 w-1.5'>
                        <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75' />
                        <span className='relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400' />
                      </span>
                    </div>
                    <div
                      className='absolute bottom-0 left-0 right-0 h-1'
                      style={{ background: color }}
                    />
                  </div>
                  <div className='py-2 px-1 text-center'>
                    <p
                      className='font-extrabold text-sm tabular-nums'
                      style={{ color }}
                    >
                      {counts?.[key].toLocaleString()}
                    </p>
                    <p className='text-gray-500 text-[10px] uppercase tracking-wide font-medium leading-tight mt-0.5'>
                      {label}
                    </p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
