import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBlogs, fetchEvents } from '../features/content/contentSlice';
import SectionTitle from '../components/SectionTitle';

const ContentGrid = ({ title, items }) => (
  <section className="space-y-3">
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <article key={item._id} className="card space-y-2">
          <h4 className="font-semibold">{item.title}</h4>
          <p className="text-sm text-slate-600">{item.blog}</p>
          <p className="text-xs text-slate-500">{item.location} | {item.date} {item.time}</p>
          <div className="grid grid-cols-2 gap-2">
            {item.image?.map((src, idx) => (
              <img key={`${item._id}-${idx}`} src={src} alt={item.title} className="h-28 w-full rounded-md object-cover" />
            ))}
          </div>
        </article>
      ))}
      {items.length === 0 && <p className="text-sm text-slate-500">No records available</p>}
    </div>
  </section>
);

export default function ContentPage() {
  const dispatch = useDispatch();
  const { blogs, events, loading } = useSelector((state) => state.content);

  useEffect(() => {
    dispatch(fetchBlogs());
    dispatch(fetchEvents());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <SectionTitle title="Blogs & Events" subtitle="Public content loaded from /getBlog and /getEvent" />
      {loading && <p className="text-sm text-slate-500">Loading...</p>}
      <ContentGrid title="Blogs" items={blogs} />
      <ContentGrid title="Events" items={events} />
    </div>
  );
}
