import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
} from "react-router-dom";

// Single-file sample web-app for adult learners
// Pages: Home, Courses, CoursePage, Dashboard, Community, CreatePostPage, PostPage

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="p-4 shadow bg-white flex gap-6 text-lg">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/community">Community</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CoursePage />} />
          <Route path="/courses/:id/learn" element={<CoursePlayer />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/community" element={<Community />} />
          <Route path="/community/new" element={<CreatePostPage />} />
          <Route path="/community/:id" element={<PostPage />} />
        </Routes>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Why This Platform Exists</h1>
      <div className="space-y-4 text-lg">
        <p>
          <strong>Problem:</strong> Adult learners struggle to balance higher
          education with work, family, and financial responsibilities.
        </p>
        <p>
          Adults 25+ make up over one-third of U.S. college students — strong
          need for adult-focused design.
        </p>
        <p>
          <strong>Target Audience:</strong> Adults in their 30s–40s returning to
          school.
        </p>
        <p>
          <strong>Our Solution: Digital Learning Platform</strong>
        </p>
        <ul className="list-disc ml-6">
          <li>Short micro-lessons that fit into limited time windows</li>
          <li>Productivity tools: planners, timers, dashboards</li>
          <li>Community features: forums, study groups, mentor support</li>
          <li>Career-focused courses</li>
        </ul>
        <div className="mt-6">
          <div className="bg-blue-600 text-white p-6 rounded-lg">
            <h2 className="text-2xl font-semibold">Start Learning Today!</h2>
            <p className="mt-2">Short micro-lessons — designed for busy adults.</p>
            <Link to="/courses" className="inline-block mt-4 px-4 py-2 bg-white text-blue-600 rounded">
              Browse Courses
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Courses() {
  const allCourses = [
    { id: 1, title: "Finance Crash Course", category: "Finance", outcomes: ["Budgeting","Saving"] },
    { id: 2, title: "Time Management Basics", category: "Time Management", outcomes: ["Prioritization","Planning"] },
    { id: 3, title: "Personal Growth 101", category: "Personal", outcomes: ["Growth mindset"] },
    { id: 4, title: "Academic Skills", category: "Academic", outcomes: ["Note-taking","Studying"] },
    { id: 5, title: "Career Pivot: EdTech", category: "Finance", outcomes: ["Resumes","Networking"] },
  ];

  const categories = ["All", "Finance", "Personal", "Academic", "Time Management"];
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");

  const filtered = allCourses.filter(
    c => (filter === "All" || c.category === filter) && (q === "" || c.title.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Courses</h1>

      <div className="flex gap-4 mb-4">
        {categories.map(cat => (
          <button
            key={cat}
            type="button"
            className={`px-4 py-2 rounded ${filter===cat ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
        <input
          placeholder="Search courses"
          value={q}
          onChange={e => setQ(e.target.value)}
          className="ml-auto border p-2 rounded w-64"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(c => (
          <Link
            key={c.id}
            to={`/courses/${c.id}`}
            className="p-6 bg-white rounded-xl shadow block hover:bg-gray-100 transition"
          >
            <h2 className="text-xl font-semibold">{c.title}</h2>
            <p className="mt-2 text-sm text-gray-700">{c.outcomes.join(', ')}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function CoursePage(){
  const { id } = useParams();
  const courses = {
    1: { title: 'Finance Crash Course', outcomes: ['Budgeting','Saving'] },
    2: { title: 'Time Management Basics', outcomes: ['Prioritization','Planning'] },
    3: { title: 'Personal Growth 101', outcomes: ['Growth mindset'] },
    4: { title: 'Academic Skills', outcomes: ['Note-taking','Studying'] },
    5: { title: 'Career Pivot: EdTech', outcomes: ['Resumes','Networking'] },
  };
  const c = courses[id];
  if(!c) return <div className="p-10">Course not found</div>;

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <Link to="/courses" className="text-blue-600">← Back to courses</Link>
      <h1 className="text-3xl font-bold mt-4">{c.title}</h1>

      <h3 className="mt-4 font-semibold">Outcomes</h3>
      <ul className="list-disc ml-6 mt-2">{c.outcomes.map((o,i)=><li key={i}>{o}</li>)}</ul>

      <div className="mt-6">
        <Link to={`/courses/${id}/learn`} className="px-4 py-2 bg-green-600 text-white rounded inline-block">Get started with this course</Link>
      </div>
    </div>
  );
}

function CoursePlayer(){
  const { id } = useParams();
  const [notes, setNotes] = useState(() => localStorage.getItem(`notes-${id}`) || "");
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const courses = {
    1: { transcript: 'Finance basics explained...', quiz: [
      { question: 'What is budgeting?', options: ['Allocating money', 'Investing', 'Saving', 'Borrowing'], answer: 'Allocating money' },
      { question: 'How to save effectively?', options: ['Spend more', 'Ignore bills', 'Track expenses', 'Borrow money'], answer: 'Track expenses' },
      { question: 'What is an investment?', options: ['Expense', 'Asset purchase', 'Debt', 'Budget'], answer: 'Asset purchase' },
      { question: 'Explain risk vs reward', options: ['No risk', 'High reward always', 'Higher risk may yield higher reward', 'Same outcome'], answer: 'Higher risk may yield higher reward' }
    ]},
    2: { transcript: 'Time management strategies...', quiz: [
      { question: 'Define prioritization', options: ['Do everything', 'Important vs Urgent', 'Random tasks', 'Ignore tasks'], answer: 'Important vs Urgent' },
      { question: 'What is a Pomodoro?', options: ['Timer method', 'Exercise', 'Study group', 'Course module'], answer: 'Timer method' },
      { question: 'List 3 time-saving tips', options: ['Procrastinate', 'Plan tasks', 'Avoid distractions', 'All of the above'], answer: 'All of the above' },
      { question: 'How to avoid procrastination', options: ['Set goals', 'Ignore tasks', 'Multitask randomly', 'None'], answer: 'Set goals' }
    ]}
  };

  const c = courses[id] || { transcript: '', quiz: [] };

  useEffect(() => { localStorage.setItem(`notes-${id}`, notes); }, [notes]);

  const handleSelect = (index, value) => { setSelectedAnswers(prev => ({ ...prev, [index]: value })); };

  const handleSubmit = () => setSubmitted(true);

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="w-full h-64 bg-black text-white flex items-center justify-center rounded-lg">Video Area</div>
        <div className="mt-4 p-4 bg-white shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Transcript</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{c.transcript}</p>
        </div>
      </div>

      <div>
        <div className="p-4 bg-white shadow rounded-lg mb-6">
          <h2 className="text-xl font-semibold mb-2">Your Notes</h2>
          <textarea className="w-full border p-2 rounded h-40" value={notes} onChange={e => setNotes(e.target.value)} />
        </div>

        <div className="p-4 bg-white shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Quiz Mode</h2>
          {c.quiz.map((q, i) => (
            <div key={i} className="mb-4">
              <p className="font-medium mb-1">{q.question}</p>
              {q.options.map((opt, idx) => (
                <label key={idx} className="block">
                  <input type="radio" name={`q${i}`} value={opt} disabled={submitted} checked={selectedAnswers[i]===opt} onChange={()=>handleSelect(i,opt)} /> {opt}
                </label>
              ))}
              {submitted && (
                <p className={`mt-1 ${selectedAnswers[i]===q.answer ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedAnswers[i]===q.answer ? 'Correct' : `Incorrect. Correct answer: ${q.answer}`}
                </p>
              )}
            </div>
          ))}
          <button className="px-4 py-2 bg-blue-600 text-white rounded mt-2" onClick={handleSubmit}>Submit Quiz</button>
          {submitted && <p className="mt-2 font-semibold">Score: {c.quiz.filter((q,i)=>selectedAnswers[i]===q.answer).length}/{c.quiz.length}</p>}
        </div>
      </div>
    </div>
  );
}


// function CoursePlayer(){
//   const { id } = useParams();
//   const [notes, setNotes] = useState(() => localStorage.getItem(`notes-${id}`) || "");

//   const transcript = "This is the transcript of the lesson video. You can replace this with real content later.";

//   useEffect(() => {
//     localStorage.setItem(`notes-${id}`, notes);
//   }, [notes]);

//   return (
//     <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
//       <div className="md:col-span-2">
//         <div className="w-full h-64 bg-black text-white flex items-center justify-center rounded-lg">Video Area</div>
//         <div className="mt-4 p-4 bg-white shadow rounded-lg">
//           <h2 className="text-xl font-semibold mb-2">Transcript</h2>
//           <p className="text-gray-700 whitespace-pre-wrap">{transcript}</p>
//         </div>
//       </div>

//       <div>
//         <div className="p-4 bg-white shadow rounded-lg">
//           <h2 className="text-xl font-semibold mb-2">Your Notes</h2>
//           <textarea
//             className="w-full border p-2 rounded h-40"
//             value={notes}
//             onChange={(e) => setNotes(e.target.value)}
//           />
//         </div>

//         <div className="mt-6 p-4 bg-white shadow rounded-lg">
//           <h2 className="text-xl font-semibold mb-2">Guided Questions</h2>
//           <ul className="list-disc ml-5 text-gray-700">
//             <li>What did you learn from this video?</li>
//             <li>How can you apply this in your daily life?</li>
//             <li>What questions remain?</li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }


/* Dashboard already described in detail in your brief: 3 columns (finance/personal/academic) with create popup */
function Dashboard() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [showPopup, setShowPopup] = useState(false);
  const [newTask, setNewTask] = useState({ name: '', mainGoal: '', subGoals: ['', '', ''], category: 'Finance' });
  const categories = ['Finance','Personal','Academic'];

  useEffect(()=>{
    localStorage.setItem('tasks', JSON.stringify(tasks));
  },[tasks]);

  const openPopup = (category)=>{ setNewTask({ name: '', mainGoal: '', subGoals: ['', '', ''], category }); setShowPopup(true); };
  const addTask = ()=>{ if(!newTask.name.trim()) return; setTasks(prev=>[...prev, {...newTask, id: Date.now()}]); setShowPopup(false); };
  const deleteTask = (id)=> setTasks(prev=>prev.filter(t=>t.id!==id));

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map(cat=> (
          <div key={cat} className="p-4 bg-white rounded-2xl shadow">
            <h2 className="text-xl font-semibold mb-3">{cat}</h2>
            <button className="mb-4 px-3 py-2 bg-blue-600 text-white rounded" onClick={()=>openPopup(cat)}>Create Task</button>
            <div className="space-y-3">
              {tasks.filter(t=>t.category===cat).map(t=> (
                <div key={t.id} className="p-3 bg-gray-100 rounded relative">
                  <strong>{t.name}</strong>
                  <p className="text-sm mt-1">Main Goal: {t.mainGoal}</p>
                  <ul className="list-disc ml-5 text-sm mt-1">{t.subGoals.map((g,i)=> g && <li key={i}>{g}</li>)}</ul>
                  <button className="absolute top-2 right-2 text-red-500" onClick={()=>deleteTask(t.id)}>✕</button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">New {newTask.category} Task</h3>
            <input className="w-full border p-2 rounded mb-2" placeholder="Task Name" value={newTask.name} onChange={e=>setNewTask({...newTask, name: e.target.value})} />
            <input className="w-full border p-2 rounded mb-2" placeholder="Main Goal" value={newTask.mainGoal} onChange={e=>setNewTask({...newTask, mainGoal: e.target.value})} />
            {newTask.subGoals.map((sg,i)=>(
              <input key={i} className="w-full border p-2 rounded mb-2" placeholder={`Sub Goal ${i+1}`} value={sg} onChange={e=>{ const s=[...newTask.subGoals]; s[i]=e.target.value; setNewTask({...newTask, subGoals:s}); }} />
            ))}
            <select className="border p-2 rounded w-full mb-3" value={newTask.category} onChange={e=>setNewTask({...newTask, category: e.target.value})}>
              {categories.map(c=> <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="flex justify-end gap-2">
              <button className="px-4 py-2 bg-gray-300 rounded" onClick={()=>setShowPopup(false)}>Cancel</button>
              <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={addTask}>Add Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------ COMMUNITY & POSTS ------------------ */
function Community(){
  const [posts, setPosts] = useState(()=>{ try{ const saved=localStorage.getItem('posts'); return saved?JSON.parse(saved): [ { id:1, title:'How do you balance work and school?', preview:'Struggling to manage time lately...', responses:[] }, { id:2, title:'Financial aid tips?', preview:'What are the best resources for adults returning to school?', responses:[] } ]; }catch{return [];} });
  useEffect(()=>{ try{ localStorage.setItem('posts', JSON.stringify(posts)); }catch{} },[posts]);

  const deletePost = (id) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Community Forum</h1>
      <p className="mt-4 text-lg">Ask questions, share experiences, stay motivated.</p>
      <Link to="/community/new" className="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded">Create Post</Link>
      <div className="mt-8 space-y-4">
        {posts.map(p=> (
          <div key={p.id} className="relative">
            <button onClick={() => deletePost(p.id)} className="absolute top-2 right-2 text-red-500 z-10">✕</button>
            <Link to={`/community/${p.id}`} className="block p-6 bg-white rounded-2xl shadow hover:bg-gray-100 transition">
              <h2 className="text-xl font-semibold">{p.title}</h2>
              <p className="text-gray-600 mt-1">{p.preview}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function CreatePostPage(){
  const [title, setTitle]=useState('');
  const [body, setBody]=useState('');
  const navigate = useNavigate();
  const handleCreate=()=>{
    if(!title.trim()) return; const newPost={id:Date.now(), title, preview: body.slice(0,60)+'...', responses:[]}; const saved=localStorage.getItem('posts'); const updated = saved? [...JSON.parse(saved), newPost] : [newPost]; localStorage.setItem('posts', JSON.stringify(updated)); navigate('/community'); };
  return (
    <div className="p-10 max-w-3xl">
      <Link to="/community" className="text-blue-600">← Back</Link>
      <h1 className="text-3xl font-bold mt-4">Create a New Post</h1>
      <div className="mt-6 p-6 bg-white shadow rounded-2xl">
        <input className="w-full border p-3 rounded mb-3" placeholder="Post Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea className="w-full border p-3 rounded mb-3" placeholder="Post Content" value={body} onChange={e=>setBody(e.target.value)} />
        <button type="button" className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleCreate}>Post</button>
      </div>
    </div>
  );
}

function PostPage(){
  const {id}=useParams(); const [text,setText]=useState(''); const [post,setPost]=useState(null);
  useEffect(()=>{ const saved = JSON.parse(localStorage.getItem('posts')||'[]'); const current = saved.find(p=>p.id===Number(id)); setPost(current); },[id]);
  const handlePost=()=>{ if(!text.trim()) return; const saved = JSON.parse(localStorage.getItem('posts')||'[]'); const updated = saved.map(p=>{ if(p.id===Number(id)){ p.responses = [...(p.responses||[]), {id:Date.now(), body:text}]; } return p; }); localStorage.setItem('posts', JSON.stringify(updated)); setPost(updated.find(p=>p.id===Number(id))); setText(''); };
  if(!post) return <div className="p-10">Post not found.</div>;
  return (
    <div className="p-10 max-w-3xl">
      <Link to="/community" className="text-blue-600">← Back</Link>
      <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
      <div className="mt-6 p-6 bg-white shadow rounded-2xl">
        <textarea className="w-full border p-3 rounded" placeholder="Write a response..." value={text} onChange={e=>setText(e.target.value)} />
        <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded" onClick={handlePost}>Post Response</button>
      </div>
      <div className="mt-4 space-y-2">{post.responses && post.responses.map(r=> <div key={r.id} className="p-3 bg-gray-100 rounded">{r.body}</div>)}</div>
    </div>
  );
}




