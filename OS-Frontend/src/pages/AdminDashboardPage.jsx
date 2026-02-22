import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SectionTitle from '../components/SectionTitle';
import { fetchUsers, deleteUser } from '../features/users/usersSlice';
import { fetchBlogs, fetchEvents, removeBlog, removeEvent, saveBlog, saveEvent } from '../features/content/contentSlice';
import { deleteOutreachItem, fetchOutreachData } from '../features/outreach/outreachSlice';

const userTabs = ['students', 'instructors', 'management'];
const adminTabs = ['users', 'content', 'outreach'];

const buildFormData = (form) => {
  const fd = new FormData();
  fd.append('title', form.title);
  fd.append('blog', form.blog);
  fd.append('location', form.location);
  fd.append('time', form.time);
  fd.append('date', form.date);
  Array.from(form.files || []).forEach((file) => fd.append('image', file));
  return fd;
};

export default function AdminDashboardPage() {
  const dispatch = useDispatch();
  const [tab, setTab] = useState('users');
  const [userTab, setUserTab] = useState('students');
  const [blogForm, setBlogForm] = useState({ id: null, title: '', blog: '', location: '', time: '', date: '', files: null });
  const [eventForm, setEventForm] = useState({ id: null, title: '', blog: '', location: '', time: '', date: '', files: null });

  const usersState = useSelector((s) => s.users);
  const contentState = useSelector((s) => s.content);
  const outreachState = useSelector((s) => s.outreach);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchBlogs());
    dispatch(fetchEvents());
    dispatch(fetchOutreachData());
  }, [dispatch]);

  const selectedUsers = useMemo(() => {
    if (userTab === 'students') return usersState.students;
    if (userTab === 'instructors') return usersState.instructors;
    return usersState.management;
  }, [userTab, usersState]);

  const submitBlog = async (e) => {
    e.preventDefault();
    await dispatch(saveBlog({ id: blogForm.id, formData: buildFormData(blogForm) }));
    setBlogForm({ id: null, title: '', blog: '', location: '', time: '', date: '', files: null });
  };

  const submitEvent = async (e) => {
    e.preventDefault();
    await dispatch(saveEvent({ id: eventForm.id, formData: buildFormData(eventForm) }));
    setEventForm({ id: null, title: '', blog: '', location: '', time: '', date: '', files: null });
  };

  return (
    <div className="space-y-5">
      <SectionTitle title="Admin Dashboard" subtitle="Protected panels mapped to verifyUser backend endpoints" />

      <div className="flex flex-wrap gap-2">
        {adminTabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={tab === t ? 'btn-primary' : 'btn-secondary'}>{t}</button>
        ))}
      </div>

      {tab === 'users' && (
        <section className="card space-y-4">
          <div className="flex flex-wrap gap-2">
            {userTabs.map((t) => (
              <button key={t} onClick={() => setUserTab(t)} className={userTab === t ? 'btn-primary' : 'btn-secondary'}>{t}</button>
            ))}
          </div>
          {usersState.error && <p className="text-sm text-red-700">{usersState.error}</p>}
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="px-2 py-2 text-left">Name</th>
                  <th className="px-2 py-2 text-left">Email</th>
                  <th className="px-2 py-2 text-left">Role</th>
                  <th className="px-2 py-2 text-left">Assessment Record</th>
                  <th className="px-2 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {selectedUsers.map((u) => (
                  <tr key={u._id} className="border-b">
                    <td className="px-2 py-2">{u.fullName}</td>
                    <td className="px-2 py-2">{u.email}</td>
                    <td className="px-2 py-2">{u.role}</td>
                    <td className="px-2 py-2 text-xs text-slate-600">
                      {u.currentGoal ? (
                        <div className="max-w-sm space-y-1">
                          <p>{u.currentGoal}</p>
                          {u.futureGoals && <p>{u.futureGoals}</p>}
                        </div>
                      ) : (
                        <span>No assessment submission yet</span>
                      )}
                    </td>
                    <td className="px-2 py-2">
                      <button
                        className="btn-danger"
                        onClick={() => dispatch(deleteUser({ role: u.role, id: u._id }))}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {selectedUsers.length === 0 && <p className="py-4 text-sm text-slate-500">No records.</p>}
          </div>
        </section>
      )}

      {tab === 'content' && (
        <section className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <form className="card space-y-3" onSubmit={submitBlog}>
              <h3 className="font-semibold">{blogForm.id ? 'Edit Blog' : 'Add Blog'}</h3>
              <input className="input" placeholder="Title" value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} />
              <textarea className="input min-h-24" placeholder="Blog" value={blogForm.blog} onChange={(e) => setBlogForm({ ...blogForm, blog: e.target.value })} />
              <input className="input" placeholder="Location" value={blogForm.location} onChange={(e) => setBlogForm({ ...blogForm, location: e.target.value })} />
              <input className="input" placeholder="Time" value={blogForm.time} onChange={(e) => setBlogForm({ ...blogForm, time: e.target.value })} />
              <input className="input" placeholder="Date" value={blogForm.date} onChange={(e) => setBlogForm({ ...blogForm, date: e.target.value })} />
              <input className="input" type="file" multiple onChange={(e) => setBlogForm({ ...blogForm, files: e.target.files })} />
              <div className="flex gap-2">
                <button className="btn-primary" type="submit">Save</button>
                <button className="btn-secondary" type="button" onClick={() => setBlogForm({ id: null, title: '', blog: '', location: '', time: '', date: '', files: null })}>Clear</button>
              </div>
            </form>

            <form className="card space-y-3" onSubmit={submitEvent}>
              <h3 className="font-semibold">{eventForm.id ? 'Edit Event' : 'Add Event'}</h3>
              <input className="input" placeholder="Title" value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} />
              <textarea className="input min-h-24" placeholder="Event details" value={eventForm.blog} onChange={(e) => setEventForm({ ...eventForm, blog: e.target.value })} />
              <input className="input" placeholder="Location" value={eventForm.location} onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })} />
              <input className="input" placeholder="Time" value={eventForm.time} onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })} />
              <input className="input" placeholder="Date" value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} />
              <input className="input" type="file" multiple onChange={(e) => setEventForm({ ...eventForm, files: e.target.files })} />
              <div className="flex gap-2">
                <button className="btn-primary" type="submit">Save</button>
                <button className="btn-secondary" type="button" onClick={() => setEventForm({ id: null, title: '', blog: '', location: '', time: '', date: '', files: null })}>Clear</button>
              </div>
            </form>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="card">
              <h3 className="mb-3 font-semibold">Blogs</h3>
              <div className="space-y-2">
                {contentState.blogs.map((item) => (
                  <div key={item._id} className="rounded border p-2 text-sm">
                    <p className="font-medium">{item.title}</p>
                    <div className="mt-2 flex gap-2">
                      <button className="btn-secondary" onClick={() => setBlogForm({ id: item._id, title: item.title || '', blog: item.blog || '', location: item.location || '', time: item.time || '', date: item.date || '', files: null })}>Edit</button>
                      <button className="btn-danger" onClick={() => dispatch(removeBlog(item._id))}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="mb-3 font-semibold">Events</h3>
              <div className="space-y-2">
                {contentState.events.map((item) => (
                  <div key={item._id} className="rounded border p-2 text-sm">
                    <p className="font-medium">{item.title}</p>
                    <div className="mt-2 flex gap-2">
                      <button className="btn-secondary" onClick={() => setEventForm({ id: item._id, title: item.title || '', blog: item.blog || '', location: item.location || '', time: item.time || '', date: item.date || '', files: null })}>Edit</button>
                      <button className="btn-danger" onClick={() => dispatch(removeEvent(item._id))}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {tab === 'outreach' && (
        <section className="grid gap-4 lg:grid-cols-3">
          <div className="card">
            <h3 className="mb-3 font-semibold">Volunteers</h3>
            <div className="space-y-2">
              {outreachState.volunteers.map((item) => (
                <div key={item._id} className="rounded border p-2 text-sm">
                  <p className="font-medium">{item.fullName}</p>
                  <p className="text-xs text-slate-600">{item.email}</p>
                  <button className="btn-danger mt-2" onClick={() => dispatch(deleteOutreachItem({ type: 'volunteer', id: item._id }))}>Delete</button>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="mb-3 font-semibold">Career Quiz</h3>
            <div className="space-y-2">
              {outreachState.careerQuiz.map((item) => (
                <div key={item._id} className="rounded border p-2 text-sm">
                  <p className="font-medium">{item.fullName}</p>
                  <p className="text-xs text-slate-600">{item.email}</p>
                  <button className="btn-danger mt-2" onClick={() => dispatch(deleteOutreachItem({ type: 'career', id: item._id }))}>Delete</button>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="mb-3 font-semibold">Contacts</h3>
            <div className="space-y-2">
              {outreachState.contacts.map((item) => (
                <div key={item._id} className="rounded border p-2 text-sm">
                  <p className="font-medium">{item.fullName}</p>
                  <p className="text-xs text-slate-600">{item.email}</p>
                  <button className="btn-danger mt-2" onClick={() => dispatch(deleteOutreachItem({ type: 'contact', id: item._id }))}>Delete</button>
                </div>
              ))}
            </div>
          </div>
          {outreachState.error && (
            <div className="lg:col-span-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{outreachState.error}</div>
          )}
          <div className="lg:col-span-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
            Backend note: `/deleteVolunteer/:_id` route and controller param naming are inconsistent in current backend code, so volunteer deletion may fail until backend is corrected.
          </div>
        </section>
      )}
    </div>
  );
}
