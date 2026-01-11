// import React, { useState, useEffect } from 'react';

// // Lucide React icons - install with: npm install lucide-react
// import { 
//   BookOpen, Upload, Brain, LogOut, FileText, HelpCircle, 
//   ClipboardList, Sparkles, GraduationCap 
// } from 'lucide-react';

// const API_BASE = 'http://localhost:8000/api';

// // Login Component
// const Login = ({ onLogin }) => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!name.trim() || !email.trim()) return;

//     setLoading(true);
//     setError('');

//     try {
//       const formData = new FormData();
//       formData.append('name', name);
//       formData.append('email', email);

//       const response = await fetch(`${API_BASE}/login`, {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error(`Login failed: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Login successful:', data);
      
//       onLogin(data.user);
//       localStorage.setItem('user', JSON.stringify(data.user));
//     } catch (err) {
//       console.error('Login error:', err);
//       setError(`Failed to login: ${err.message}. Make sure backend is running on port 8000.`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
//             <GraduationCap className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Assistant</h1>
//           <p className="text-gray-600">Your personal AI-powered study companion</p>
//         </div>
        
//         {error && (
//           <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
//             {error}
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//               placeholder="Enter your name"
//               required
//               disabled={loading}
//             />
//           </div>
          
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//               placeholder="Enter your email"
//               required
//               disabled={loading}
//             />
//           </div>
          
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
//           >
//             {loading ? 'Please wait...' : 'Get Started'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// // Dashboard Component
// const Dashboard = ({ user, onLogout, onSelectMode }) => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
//       <nav className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center space-x-3">
//               <GraduationCap className="w-8 h-8 text-indigo-600" />
//               <h1 className="text-xl font-bold text-gray-900">Learning Assistant</h1>
//             </div>
//             <div className="flex items-center space-x-4">
//               <span className="text-gray-700">Hello, {user.name}</span>
//               <button
//                 onClick={onLogout}
//                 className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
//               >
//                 <LogOut className="w-5 h-5" />
//                 <span>Logout</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Learning Path</h2>
//           <p className="text-xl text-gray-600">Select how you'd like to learn today</p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//           <button
//             onClick={() => onSelectMode('pdf')}
//             className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 text-left border-2 border-transparent hover:border-indigo-500"
//           >
//             <div className="flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-xl mb-6 group-hover:bg-indigo-600 transition-colors">
//               <Upload className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-3">Learn by PDF</h3>
//             <p className="text-gray-600 mb-4">Upload your study materials and get instant flashcards, quizzes, notes, and Q&A sessions</p>
//             <ul className="space-y-2 text-sm text-gray-500">
//               <li className="flex items-center space-x-2">
//                 <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
//                 <span>Generate Flashcards</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
//                 <span>Create Quiz Questions</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
//                 <span>Smart Study Notes</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
//                 <span>Interactive Q&A</span>
//               </li>
//             </ul>
//           </button>

//           <button
//             onClick={() => onSelectMode('topic')}
//             className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 text-left border-2 border-transparent hover:border-purple-500"
//           >
//             <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-xl mb-6 group-hover:bg-purple-600 transition-colors">
//               <Brain className="w-8 h-8 text-purple-600 group-hover:text-white transition-colors" />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-3">Learn by Topic</h3>
//             <p className="text-gray-600 mb-4">Explore any topic with AI-guided learning tailored to your level and goals</p>
//             <ul className="space-y-2 text-sm text-gray-500">
//               <li className="flex items-center space-x-2">
//                 <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
//                 <span>Topic Explanations</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
//                 <span>Adaptive Difficulty</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
//                 <span>Custom Learning Path</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
//                 <span>Step-by-Step Guidance</span>
//               </li>
//             </ul>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // PDF Learning Component
// const PDFLearning = ({ user, onBack }) => {
//   const [currentDocument, setCurrentDocument] = useState(null);
//   const [uploading, setUploading] = useState(false);
//   const [activeTab, setActiveTab] = useState('upload');
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState('');

//   // Form states
//   const [flashcardTopic, setFlashcardTopic] = useState('');
//   const [flashcardCount, setFlashcardCount] = useState(10);
//   const [flashcardDifficulty, setFlashcardDifficulty] = useState('medium');
  
//   const [quizTopic, setQuizTopic] = useState('');
//   const [quizCount, setQuizCount] = useState(5);
//   const [quizDifficulty, setQuizDifficulty] = useState('medium');
  
//   const [summaryStyle, setSummaryStyle] = useState('concise');
//   const [summaryTarget, setSummaryTarget] = useState('revision');
  
//   const [notesDepth, setNotesDepth] = useState('detailed');
//   const [notesFormat, setNotesFormat] = useState('exam');
//   const [notesTopic, setNotesTopic] = useState('');
  
//   const [question, setQuestion] = useState('');

//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setUploading(true);
//     const formData = new FormData();
//     formData.append('file', file);

//     try {
//       const response = await fetch(`${API_BASE}/upload`, {
//         method: 'POST',
//         body: formData
//       });
      
//       if (!response.ok) {
//         throw new Error(`Upload failed: ${response.status}`);
//       }
      
//       const data = await response.json();
//       console.log('Upload successful:', data);
      
//       if (data.document_id) {
//         setCurrentDocument({
//           id: data.document_id,
//           filename: file.name,
//           pages: data.pages
//         });
//         setActiveTab('flashcards');
//         alert('PDF uploaded successfully! You can now generate learning materials.');
//       } else {
//         throw new Error(data.error || 'Upload failed');
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       alert(`Error uploading PDF: ${error.message}`);
//     } finally {
//       setUploading(false);
//     }
//   };

//   const generateFlashcards = async () => {
//     if (!currentDocument) return;
//     setLoading(true);
//     setResult('');

//     try {
//       const formData = new FormData();
//       formData.append('document_id', currentDocument.id);
//       if (flashcardTopic) formData.append('topic', flashcardTopic);
//       formData.append('count', flashcardCount.toString());
//       formData.append('difficulty', flashcardDifficulty);

//       console.log('Generating flashcards for document:', currentDocument.id);

//       const response = await fetch(`${API_BASE}/flashcards`, {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to generate flashcards: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Flashcards generated:', data);
//       setResult(data.flashcards || data.result || 'No flashcards generated');
//     } catch (error) {
//       console.error('Error generating flashcards:', error);
//       alert(`Error: ${error.message}`);
//       setResult(`Error: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const generateQuiz = async () => {
//     if (!currentDocument) return;
//     setLoading(true);
//     setResult('');

//     try {
//       const formData = new FormData();
//       formData.append('document_id', currentDocument.id);
//       if (quizTopic) formData.append('topic', quizTopic);
//       formData.append('num_questions', quizCount.toString());
//       formData.append('difficulty', quizDifficulty);

//       const response = await fetch(`${API_BASE}/quiz`, {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to generate quiz: ${response.status}`);
//       }

//       const data = await response.json();
//       setResult(data.quiz || data.result || 'No quiz generated');
//     } catch (error) {
//       console.error('Error generating quiz:', error);
//       alert(`Error: ${error.message}`);
//       setResult(`Error: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const generateSummary = async () => {
//     if (!currentDocument) return;
//     setLoading(true);
//     setResult('');

//     try {
//       const formData = new FormData();
//       formData.append('document_id', currentDocument.id);
//       formData.append('style', summaryStyle);
//       formData.append('target', summaryTarget);

//       const response = await fetch(`${API_BASE}/summary`, {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to generate summary: ${response.status}`);
//       }

//       const data = await response.json();
//       setResult(data.summary || data.result || 'No summary generated');
//     } catch (error) {
//       console.error('Error generating summary:', error);
//       alert(`Error: ${error.message}`);
//       setResult(`Error: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const generateNotes = async () => {
//     if (!currentDocument) return;
//     setLoading(true);
//     setResult('');

//     try {
//       const formData = new FormData();
//       formData.append('document_id', currentDocument.id);
//       formData.append('depth', notesDepth);
//       formData.append('format_type', notesFormat);
//       if (notesTopic) formData.append('topic', notesTopic);

//       const response = await fetch(`${API_BASE}/notes`, {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to generate notes: ${response.status}`);
//       }

//       const data = await response.json();
//       setResult(data.notes || data.result || 'No notes generated');
//     } catch (error) {
//       console.error('Error generating notes:', error);
//       alert(`Error: ${error.message}`);
//       setResult(`Error: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const askQuestion = async () => {
//     if (!currentDocument || !question.trim()) return;
//     setLoading(true);
//     setResult('');

//     try {
//       const formData = new FormData();
//       formData.append('document_id', currentDocument.id);
//       formData.append('question', question);

//       const response = await fetch(`${API_BASE}/qa`, {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to get answer: ${response.status}`);
//       }

//       const data = await response.json();
//       setResult(data.answer || data.result || 'No answer generated');
//     } catch (error) {
//       console.error('Error getting answer:', error);
//       alert(`Error: ${error.message}`);
//       setResult(`Error: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <nav className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center space-x-4">
//               <button onClick={onBack} className="text-gray-600 hover:text-gray-900">
//                 ← Back to Dashboard
//               </button>
//               <h1 className="text-xl font-bold text-gray-900">PDF Learning</h1>
//             </div>
//             {currentDocument && (
//               <div className="text-sm text-gray-600">
//                 📄 {currentDocument.filename} ({currentDocument.pages} pages extracted)
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {!currentDocument ? (
//           <div className="max-w-2xl mx-auto">
//             <div className="bg-white rounded-lg shadow-md p-8 text-center">
//               <Upload className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
//               <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Your PDF</h2>
//               <p className="text-gray-600 mb-6">Upload a PDF document to start learning. After upload, you can generate flashcards, quizzes, notes, summaries, and ask questions.</p>
//               <label className="inline-block">
//                 <input
//                   type="file"
//                   accept=".pdf"
//                   onChange={handleFileUpload}
//                   className="hidden"
//                   disabled={uploading}
//                 />
//                 <span className="cursor-pointer bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 inline-block">
//                   {uploading ? 'Uploading...' : 'Choose PDF File'}
//                 </span>
//               </label>
//               <p className="text-sm text-gray-500 mt-4">Only PDF files are supported</p>
//             </div>
//           </div>
//         ) : (
//           <div className="grid lg:grid-cols-3 gap-6">
//             <div className="lg:col-span-1">
//               <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
//                 <h3 className="font-semibold text-gray-900 mb-4">Learning Tools</h3>
//                 <nav className="space-y-2">
//                   {[
//                     { id: 'flashcards', label: 'Flashcards', icon: Sparkles },
//                     { id: 'quiz', label: 'Quiz', icon: ClipboardList },
//                     { id: 'summary', label: 'Summary', icon: FileText },
//                     { id: 'notes', label: 'Notes', icon: BookOpen },
//                     { id: 'qa', label: 'Q&A', icon: HelpCircle }
//                   ].map(tab => (
//                     <button
//                       key={tab.id}
//                       onClick={() => { setActiveTab(tab.id); setResult(''); }}
//                       className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
//                         activeTab === tab.id
//                           ? 'bg-indigo-50 text-indigo-700 font-medium'
//                           : 'text-gray-700 hover:bg-gray-50'
//                       }`}
//                     >
//                       <tab.icon className="w-5 h-5" />
//                       <span>{tab.label}</span>
//                     </button>
//                   ))}
//                 </nav>
//               </div>
//             </div>

//             <div className="lg:col-span-2 space-y-6">
//               <div className="bg-white rounded-lg shadow-md p-6">
//                 {activeTab === 'flashcards' && (
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Flashcards</h2>
//                     <div className="space-y-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">Topic (Optional)</label>
//                         <input
//                           type="text"
//                           value={flashcardTopic}
//                           onChange={(e) => setFlashcardTopic(e.target.value)}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           placeholder="e.g., Photosynthesis"
//                         />
//                       </div>
//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Number of Cards</label>
//                           <input
//                             type="number"
//                             value={flashcardCount}
//                             onChange={(e) => setFlashcardCount(parseInt(e.target.value) || 10)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                             min="1"
//                             max="50"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
//                           <select
//                             value={flashcardDifficulty}
//                             onChange={(e) => setFlashcardDifficulty(e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           >
//                             <option value="easy">Easy</option>
//                             <option value="medium">Medium</option>
//                             <option value="hard">Hard</option>
//                           </select>
//                         </div>
//                       </div>
//                       <button
//                         onClick={generateFlashcards}
//                         disabled={loading}
//                         className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
//                       >
//                         {loading ? 'Generating...' : 'Generate Flashcards'}
//                       </button>
//                     </div>
//                   </div>
//                 )}

//                 {activeTab === 'quiz' && (
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Quiz</h2>
//                     <div className="space-y-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">Topic (Optional)</label>
//                         <input
//                           type="text"
//                           value={quizTopic}
//                           onChange={(e) => setQuizTopic(e.target.value)}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           placeholder="e.g., Cell Biology"
//                         />
//                       </div>
//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Number of Questions</label>
//                           <input
//                             type="number"
//                             value={quizCount}
//                             onChange={(e) => setQuizCount(parseInt(e.target.value) || 5)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                             min="1"
//                             max="20"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
//                           <select
//                             value={quizDifficulty}
//                             onChange={(e) => setQuizDifficulty(e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           >
//                             <option value="easy">Easy</option>
//                             <option value="medium">Medium</option>
//                             <option value="hard">Hard</option>
//                           </select>
//                         </div>
//                       </div>
//                       <button
//                         onClick={generateQuiz}
//                         disabled={loading}
//                         className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
//                       >
//                         {loading ? 'Generating...' : 'Generate Quiz'}
//                       </button>
//                     </div>
//                   </div>
//                 )}

//                 {activeTab === 'summary' && (
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Summary</h2>
//                     <div className="space-y-4">
//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Style</label>
//                           <select
//                             value={summaryStyle}
//                             onChange={(e) => setSummaryStyle(e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           >
//                             <option value="concise">Concise</option>
//                             <option value="detailed">Detailed</option>
//                             <option value="brief">Brief</option>
//                           </select>
//                         </div>
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Target</label>
//                           <select
//                             value={summaryTarget}
//                             onChange={(e) => setSummaryTarget(e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           >
//                             <option value="revision">Revision</option>
//                             <option value="exam">Exam</option>
//                             <option value="overview">Overview</option>
//                           </select>
//                         </div>
//                       </div>
//                       <button
//                         onClick={generateSummary}
//                         disabled={loading}
//                         className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
//                       >
//                         {loading ? 'Generating...' : 'Generate Summary'}
//                       </button>
//                     </div>
//                   </div>
//                 )}

//                 {activeTab === 'notes' && (
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Notes</h2>
//                     <div className="space-y-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">Topic (Optional)</label>
//                         <input
//                           type="text"
//                           value={notesTopic}
//                           onChange={(e) => setNotesTopic(e.target.value)}
//                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           placeholder="e.g., Chapter 5"
//                         />
//                       </div>
//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Depth</label>
//                           <select
//                             value={notesDepth}
//                             onChange={(e) => setNotesDepth(e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           >
//                             <option value="brief">Brief</option>
//                             <option value="detailed">Detailed</option>
//                             <option value="comprehensive">Comprehensive</option>
//                           </select>
//                         </div>
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
//                           <select
//                             value={notesFormat}
//                             onChange={(e) => setNotesFormat(e.target.value)}
//                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           >
//                             <option value="exam">Exam</option>
//                             <option value="lecture">Lecture</option>
//                             <option value="outline">Outline</option>
//                           </select>
//                         </div>
//                       </div>
//                       <button
//                         onClick={generateNotes}
//                         disabled={loading}
//                         className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
//                       >
//                         {loading ? 'Generating...' : 'Generate Notes'}
//                       </button>
//                     </div>
//                   </div>
//                 )}

//                 {activeTab === 'qa' && (
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-6">Ask a Question</h2>
//                     <div className="space-y-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">Your Question</label>
//                         <textarea
//                           value={question}
//                           onChange={(e) => setQuestion(e.target.value)}
//                           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                           rows="4"
//                           placeholder="Ask anything about the document..."
//                         />
//                       </div>
//                       <button
//                         onClick={askQuestion}
//                         disabled={loading || !question.trim()}
//                         className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
//                       >
//                         {loading ? 'Getting Answer...' : 'Get Answer'}
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {result && (
//                 <div className="bg-white rounded-lg shadow-md p-6">
//                   <div className="flex justify-between items-center mb-4">
//                     <h3 className="text-xl font-bold text-gray-900">Result</h3>
//                     <button
//                       onClick={() => setResult('')}
//                       className="text-gray-500 hover:text-gray-700"
//                     >
//                       Clear
//                     </button>
//                   </div>
//                   <div className="bg-gray-50 rounded-lg p-4">
//                     <pre className="whitespace-pre-wrap text-gray-700 font-sans text-sm overflow-auto max-h-96">
//                       {result}
//                     </pre>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Topic Learning Component
// const TopicLearning = ({ user, onBack }) => {
//   const [topic, setTopic] = useState('');
//   const [level, setLevel] = useState('beginner');
//   const [loading, setLoading] = useState(false);
//   const [explanation, setExplanation] = useState('');

//   const learnTopic = async () => {
//     if (!topic.trim()) {
//       alert('Please enter a topic to learn');
//       return;
//     }
    
//     setLoading(true);
//     setExplanation('');

//     try {
//       // We need a document_id for the API, but for topic learning we can use a dummy one
//       const dummyDocumentId = "dummy_topic_learning_id";
      
//       const formData = new FormData();
//       formData.append('document_id', dummyDocumentId);
//       formData.append('topic', topic);
//       formData.append('level', level);

//       console.log('Learning topic:', { topic, level });

//       const response = await fetch(`${API_BASE}/learn-topic`, {
//         method: 'POST',
//         body: formData
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to learn topic: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Topic learning response:', data);
//       setExplanation(data.explanation || data.result || 'No explanation generated');
//     } catch (error) {
//       console.error('Error learning topic:', error);
//       alert(`Error: ${error.message}. Make sure backend is running.`);
//       setExplanation(`Error: ${error.message}\n\nTry uploading a PDF first in the PDF Learning section, then use that document for topic learning.`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <nav className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="flex items-center space-x-4">
//             <button onClick={onBack} className="text-gray-600 hover:text-gray-900">
//               ← Back to Dashboard
//             </button>
//             <h1 className="text-xl font-bold text-gray-900">Topic Learning</h1>
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="bg-white rounded-lg shadow-md p-8 mb-6">
//           <div className="flex items-center space-x-3 mb-6">
//             <Brain className="w-8 h-8 text-purple-600" />
//             <h2 className="text-2xl font-bold text-gray-900">Learn Any Topic</h2>
//           </div>

//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">What would you like to learn?</label>
//               <input
//                 type="text"
//                 value={topic}
//                 onChange={(e) => setTopic(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                 placeholder="e.g., Quantum Physics, Machine Learning, Ancient History..."
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Your Level</label>
//               <select
//                 value={level}
//                 onChange={(e) => setLevel(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//               >
//                 <option value="beginner">Beginner - I'm new to this</option>
//                 <option value="intermediate">Intermediate - I have some knowledge</option>
//                 <option value="advanced">Advanced - I want deep insights</option>
//               </select>
//             </div>

//             <button
//               onClick={learnTopic}
//               disabled={loading || !topic.trim()}
//               className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-400 transition-colors"
//             >
//               {loading ? 'Learning...' : 'Start Learning'}
//             </button>
//           </div>
//         </div>

//         {explanation && (
//           <div className="bg-white rounded-lg shadow-md p-8">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
//                 <Sparkles className="w-6 h-6 text-purple-600" />
//                 <span>Your Learning Material</span>
//               </h3>
//               <button
//                 onClick={() => setExplanation('')}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 Clear
//               </button>
//             </div>
//             <div className="bg-gray-50 rounded-lg p-4">
//               <pre className="whitespace-pre-wrap text-gray-700 font-sans leading-relaxed text-sm">
//                 {explanation}
//               </pre>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Main App Component
// const App = () => {
//   const [user, setUser] = useState(null);
//   const [mode, setMode] = useState(null);
//   const [backendStatus, setBackendStatus] = useState('checking');

//   // Check backend connection on mount
//   useEffect(() => {
//     const checkBackend = async () => {
//       try {
//         const response = await fetch(`${API_BASE}/health`);
//         if (response.ok) {
//           setBackendStatus('connected');
//           console.log('✅ Backend is connected');
//         } else {
//           setBackendStatus('error');
//           console.error('❌ Backend health check failed');
//         }
//       } catch (error) {
//         setBackendStatus('error');
//         console.error('❌ Cannot connect to backend:', error);
//       }
//     };
    
//     checkBackend();
    
//     // Check for existing user session
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) {
//       try {
//         setUser(JSON.parse(savedUser));
//       } catch (err) {
//         localStorage.removeItem('user');
//       }
//     }
//   }, []);

//   const handleLogin = (userData) => {
//     setUser(userData);
//     localStorage.setItem('user', JSON.stringify(userData));
//   };

//   const handleLogout = () => {
//     setUser(null);
//     setMode(null);
//     localStorage.removeItem('user');
//   };

//   const handleBack = () => {
//     setMode(null);
//   };

//   // Show backend connection status
//   if (backendStatus === 'checking') {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
//           <p className="text-gray-600">Checking backend connection...</p>
//         </div>
//       </div>
//     );
//   }

//   if (backendStatus === 'error') {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="bg-white p-8 rounded-lg shadow-md max-w-md">
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Backend Connection Failed</h1>
//           <p className="text-gray-700 mb-4">
//             Cannot connect to the backend server at {API_BASE}.
//           </p>
//           <div className="bg-yellow-50 border border-yellow-200 p-4 rounded mb-4">
//             <p className="text-sm text-yellow-800">
//               <strong>To fix this:</strong><br/>
//               1. Open terminal in backend folder<br/>
//               2. Run: <code className="bg-gray-100 px-2 py-1 rounded">uvicorn main:app --reload --port 8000</code><br/>
//               3. Make sure MongoDB is running: <code className="bg-gray-100 px-2 py-1 rounded">mongod</code><br/>
//               4. Refresh this page
//             </p>
//           </div>
//           <button
//             onClick={() => window.location.reload()}
//             className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
//           >
//             Retry Connection
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!user) {
//     return <Login onLogin={handleLogin} />;
//   }

//   if (!mode) {
//     return <Dashboard user={user} onLogout={handleLogout} onSelectMode={setMode} />;
//   }

//   if (mode === 'pdf') {
//     return <PDFLearning user={user} onBack={handleBack} />;
//   }

//   if (mode === 'topic') {
//     return <TopicLearning user={user} onBack={handleBack} />;
//   }

//   return null;
// };

// export default App;


// App.js - COMPLETE UPDATED FILE WITH HISTORY FEATURE
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Upload, Brain, LogOut, FileText, HelpCircle, 
  ClipboardList, Sparkles, GraduationCap, History as HistoryIcon,
  ArrowLeft, X, Download, Eye, Clock, Calendar, Search, Filter, ChevronRight
} from 'lucide-react';

const API_BASE = 'http://localhost:8000/api';

// Login Component
const Login = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);

      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Login failed: ${response.status}`);
      }

      const data = await response.json();
      console.log('Login successful:', data);
      
      onLogin(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
    } catch (err) {
      console.error('Login error:', err);
      setError(`Failed to login: ${err.message}. Make sure backend is running on port 8000.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Assistant</h1>
          <p className="text-gray-600">Your personal AI-powered study companion</p>
        </div>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Enter your name"
              required
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Enter your email"
              required
              disabled={loading}
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
          >
            {loading ? 'Please wait...' : 'Get Started'}
          </button>
        </form>
      </div>
    </div>
  );
};

// Dashboard Component
const Dashboard = ({ user, onLogout, onSelectMode }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-indigo-600" />
              <h1 className="text-xl font-bold text-gray-900">Learning Assistant</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Hello, {user.name}</span>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Learning Path</h2>
          <p className="text-xl text-gray-600">Select how you'd like to learn today</p>
        </div>

        {/* History Button Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 text-white mb-6">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <HistoryIcon className="w-12 h-12" />
              <div>
                <h3 className="text-2xl font-bold">Your Learning Journey</h3>
                <p className="text-gray-300">Review past activities and track progress</p>
              </div>
            </div>
            <button
              onClick={() => onSelectMode('history')}
              className="w-full bg-white text-gray-900 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors text-lg"
            >
              View Learning History →
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <button
            onClick={() => onSelectMode('pdf')}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 text-left border-2 border-transparent hover:border-indigo-500 transform hover:-translate-y-1"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-xl mb-6 group-hover:bg-indigo-600 transition-colors">
              <Upload className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Learn by PDF</h3>
            <p className="text-gray-600 mb-4">Upload your study materials and get instant flashcards, quizzes, notes, and Q&A sessions</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                <span>Generate Flashcards</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                <span>Create Quiz Questions</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                <span>Smart Study Notes</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                <span>Interactive Q&A</span>
              </li>
            </ul>
          </button>

          <button
            onClick={() => onSelectMode('topic')}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 text-left border-2 border-transparent hover:border-purple-500 transform hover:-translate-y-1"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-xl mb-6 group-hover:bg-purple-600 transition-colors">
              <Brain className="w-8 h-8 text-purple-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Learn by Topic</h3>
            <p className="text-gray-600 mb-4">Explore any topic with AI-guided learning tailored to your level and goals</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                <span>Topic Explanations</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                <span>Adaptive Difficulty</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                <span>Custom Learning Path</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                <span>Step-by-Step Guidance</span>
              </li>
            </ul>
          </button>
        </div>
      </div>
    </div>
  );
};

// PDF Learning Component
const PDFLearning = ({ user, onBack }) => {
  const [currentDocument, setCurrentDocument] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState('upload');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  // Form states
  const [flashcardTopic, setFlashcardTopic] = useState('');
  const [flashcardCount, setFlashcardCount] = useState(10);
  const [flashcardDifficulty, setFlashcardDifficulty] = useState('medium');
  
  const [quizTopic, setQuizTopic] = useState('');
  const [quizCount, setQuizCount] = useState(5);
  const [quizDifficulty, setQuizDifficulty] = useState('medium');
  
  const [summaryStyle, setSummaryStyle] = useState('concise');
  const [summaryTarget, setSummaryTarget] = useState('revision');
  
  const [notesDepth, setNotesDepth] = useState('detailed');
  const [notesFormat, setNotesFormat] = useState('exam');
  const [notesTopic, setNotesTopic] = useState('');
  
  const [question, setQuestion] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Upload successful:', data);
      
      if (data.document_id) {
        setCurrentDocument({
          id: data.document_id,
          filename: file.name,
          pages: data.pages
        });
        setActiveTab('flashcards');
        alert('PDF uploaded successfully! You can now generate learning materials.');
      } else {
        throw new Error(data.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert(`Error uploading PDF: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const generateFlashcards = async () => {
    if (!currentDocument) return;
    setLoading(true);
    setResult('');

    try {
      const formData = new FormData();
      formData.append('document_id', currentDocument.id);
      if (flashcardTopic) formData.append('topic', flashcardTopic);
      formData.append('count', flashcardCount.toString());
      formData.append('difficulty', flashcardDifficulty);

      console.log('Generating flashcards for document:', currentDocument.id);

      const response = await fetch(`${API_BASE}/flashcards`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Failed to generate flashcards: ${response.status}`);
      }

      const data = await response.json();
      console.log('Flashcards generated:', data);
      setResult(data.flashcards || data.result || 'No flashcards generated');
    } catch (error) {
      console.error('Error generating flashcards:', error);
      alert(`Error: ${error.message}`);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const generateQuiz = async () => {
    if (!currentDocument) return;
    setLoading(true);
    setResult('');

    try {
      const formData = new FormData();
      formData.append('document_id', currentDocument.id);
      if (quizTopic) formData.append('topic', quizTopic);
      formData.append('num_questions', quizCount.toString());
      formData.append('difficulty', quizDifficulty);

      const response = await fetch(`${API_BASE}/quiz`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Failed to generate quiz: ${response.status}`);
      }

      const data = await response.json();
      setResult(data.quiz || data.result || 'No quiz generated');
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert(`Error: ${error.message}`);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const generateSummary = async () => {
    if (!currentDocument) return;
    setLoading(true);
    setResult('');

    try {
      const formData = new FormData();
      formData.append('document_id', currentDocument.id);
      formData.append('style', summaryStyle);
      formData.append('target', summaryTarget);

      const response = await fetch(`${API_BASE}/summary`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Failed to generate summary: ${response.status}`);
      }

      const data = await response.json();
      setResult(data.summary || data.result || 'No summary generated');
    } catch (error) {
      console.error('Error generating summary:', error);
      alert(`Error: ${error.message}`);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const generateNotes = async () => {
    if (!currentDocument) return;
    setLoading(true);
    setResult('');

    try {
      const formData = new FormData();
      formData.append('document_id', currentDocument.id);
      formData.append('depth', notesDepth);
      formData.append('format_type', notesFormat);
      if (notesTopic) formData.append('topic', notesTopic);

      const response = await fetch(`${API_BASE}/notes`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Failed to generate notes: ${response.status}`);
      }

      const data = await response.json();
      setResult(data.notes || data.result || 'No notes generated');
    } catch (error) {
      console.error('Error generating notes:', error);
      alert(`Error: ${error.message}`);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const askQuestion = async () => {
    if (!currentDocument || !question.trim()) return;
    setLoading(true);
    setResult('');

    try {
      const formData = new FormData();
      formData.append('document_id', currentDocument.id);
      formData.append('question', question);

      const response = await fetch(`${API_BASE}/qa`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Failed to get answer: ${response.status}`);
      }

      const data = await response.json();
      setResult(data.answer || data.result || 'No answer generated');
    } catch (error) {
      console.error('Error getting answer:', error);
      alert(`Error: ${error.message}`);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="text-gray-600 hover:text-gray-900">
                ← Back to Dashboard
              </button>
              <h1 className="text-xl font-bold text-gray-900">PDF Learning</h1>
            </div>
            {currentDocument && (
              <div className="text-sm text-gray-600">
                📄 {currentDocument.filename} ({currentDocument.pages} pages extracted)
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!currentDocument ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <Upload className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Your PDF</h2>
              <p className="text-gray-600 mb-6">Upload a PDF document to start learning. After upload, you can generate flashcards, quizzes, notes, summaries, and ask questions.</p>
              <label className="inline-block">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploading}
                />
                <span className="cursor-pointer bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 inline-block">
                  {uploading ? 'Uploading...' : 'Choose PDF File'}
                </span>
              </label>
              <p className="text-sm text-gray-500 mt-4">Only PDF files are supported</p>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
                <h3 className="font-semibold text-gray-900 mb-4">Learning Tools</h3>
                <nav className="space-y-2">
                  {[
                    { id: 'flashcards', label: 'Flashcards', icon: Sparkles },
                    { id: 'quiz', label: 'Quiz', icon: ClipboardList },
                    { id: 'summary', label: 'Summary', icon: FileText },
                    { id: 'notes', label: 'Notes', icon: BookOpen },
                    { id: 'qa', label: 'Q&A', icon: HelpCircle }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => { setActiveTab(tab.id); setResult(''); }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-indigo-50 text-indigo-700 font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                {activeTab === 'flashcards' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Flashcards</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Topic (Optional)</label>
                        <input
                          type="text"
                          value={flashcardTopic}
                          onChange={(e) => setFlashcardTopic(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="e.g., Photosynthesis"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Number of Cards</label>
                          <input
                            type="number"
                            value={flashcardCount}
                            onChange={(e) => setFlashcardCount(parseInt(e.target.value) || 10)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            min="1"
                            max="50"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                          <select
                            value={flashcardDifficulty}
                            onChange={(e) => setFlashcardDifficulty(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          >
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                          </select>
                        </div>
                      </div>
                      <button
                        onClick={generateFlashcards}
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
                      >
                        {loading ? 'Generating...' : 'Generate Flashcards'}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'quiz' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Quiz</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Topic (Optional)</label>
                        <input
                          type="text"
                          value={quizTopic}
                          onChange={(e) => setQuizTopic(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="e.g., Cell Biology"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Number of Questions</label>
                          <input
                            type="number"
                            value={quizCount}
                            onChange={(e) => setQuizCount(parseInt(e.target.value) || 5)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            min="1"
                            max="20"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                          <select
                            value={quizDifficulty}
                            onChange={(e) => setQuizDifficulty(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          >
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                          </select>
                        </div>
                      </div>
                      <button
                        onClick={generateQuiz}
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
                      >
                        {loading ? 'Generating...' : 'Generate Quiz'}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'summary' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Summary</h2>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Style</label>
                          <select
                            value={summaryStyle}
                            onChange={(e) => setSummaryStyle(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          >
                            <option value="concise">Concise</option>
                            <option value="detailed">Detailed</option>
                            <option value="brief">Brief</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Target</label>
                          <select
                            value={summaryTarget}
                            onChange={(e) => setSummaryTarget(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          >
                            <option value="revision">Revision</option>
                            <option value="exam">Exam</option>
                            <option value="overview">Overview</option>
                          </select>
                        </div>
                      </div>
                      <button
                        onClick={generateSummary}
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
                      >
                        {loading ? 'Generating...' : 'Generate Summary'}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Generate Notes</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Topic (Optional)</label>
                        <input
                          type="text"
                          value={notesTopic}
                          onChange={(e) => setNotesTopic(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          placeholder="e.g., Chapter 5"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Depth</label>
                          <select
                            value={notesDepth}
                            onChange={(e) => setNotesDepth(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          >
                            <option value="brief">Brief</option>
                            <option value="detailed">Detailed</option>
                            <option value="comprehensive">Comprehensive</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                          <select
                            value={notesFormat}
                            onChange={(e) => setNotesFormat(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          >
                            <option value="exam">Exam</option>
                            <option value="lecture">Lecture</option>
                            <option value="outline">Outline</option>
                          </select>
                        </div>
                      </div>
                      <button
                        onClick={generateNotes}
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
                      >
                        {loading ? 'Generating...' : 'Generate Notes'}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'qa' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Ask a Question</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Your Question</label>
                        <textarea
                          value={question}
                          onChange={(e) => setQuestion(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          rows="4"
                          placeholder="Ask anything about the document..."
                        />
                      </div>
                      <button
                        onClick={askQuestion}
                        disabled={loading || !question.trim()}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
                      >
                        {loading ? 'Getting Answer...' : 'Get Answer'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {result && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Result</h3>
                    <button
                      onClick={() => setResult('')}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <pre className="whitespace-pre-wrap text-gray-700 font-sans text-sm overflow-auto max-h-96">
                      {result}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Topic Learning Component
const TopicLearning = ({ user, onBack }) => {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState('beginner');
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState('');

  const learnTopic = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic to learn');
      return;
    }
    
    setLoading(true);
    setExplanation('');

    try {
      const dummyDocumentId = "dummy_topic_learning_id";
      
      const formData = new FormData();
      formData.append('document_id', dummyDocumentId);
      formData.append('topic', topic);
      formData.append('level', level);

      console.log('Learning topic:', { topic, level });

      const response = await fetch(`${API_BASE}/learn-topic`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Failed to learn topic: ${response.status}`);
      }

      const data = await response.json();
      console.log('Topic learning response:', data);
      setExplanation(data.explanation || data.result || 'No explanation generated');
    } catch (error) {
      console.error('Error learning topic:', error);
      alert(`Error: ${error.message}. Make sure backend is running.`);
      setExplanation(`Error: ${error.message}\n\nTry uploading a PDF first in the PDF Learning section, then use that document for topic learning.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="text-gray-600 hover:text-gray-900">
              ← Back to Dashboard
            </button>
            <h1 className="text-xl font-bold text-gray-900">Topic Learning</h1>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-center space-x-3 mb-6">
            <Brain className="w-8 h-8 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Learn Any Topic</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">What would you like to learn?</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Quantum Physics, Machine Learning, Ancient History..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="beginner">Beginner - I'm new to this</option>
                <option value="intermediate">Intermediate - I have some knowledge</option>
                <option value="advanced">Advanced - I want deep insights</option>
              </select>
            </div>

            <button
              onClick={learnTopic}
              disabled={loading || !topic.trim()}
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-400 transition-colors"
            >
              {loading ? 'Learning...' : 'Start Learning'}
            </button>
          </div>
        </div>

        {explanation && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-purple-600" />
                <span>Your Learning Material</span>
              </h3>
              <button
                onClick={() => setExplanation('')}
                className="text-gray-500 hover:text-gray-700"
              >
                Clear
              </button>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <pre className="whitespace-pre-wrap text-gray-700 font-sans leading-relaxed text-sm">
                {explanation}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// History Component
const History = ({ user, onBack }) => {
  const [recentActivities, setRecentActivities] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [documentActivities, setDocumentActivities] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Icons for different feature types
  const featureIcons = {
    'flashcards': Sparkles,
    'quiz': ClipboardList,
    'notes': BookOpen,
    'summary': FileText,
    'qa': HelpCircle,
    'topic_learning': Brain,
    'default': FileText
  };

  // Feature names and colors
  const featureNames = {
    'flashcards': 'Flashcards',
    'quiz': 'Quiz',
    'notes': 'Study Notes',
    'summary': 'Summary',
    'qa': 'Q&A Session',
    'topic_learning': 'Topic Learning'
  };

  const featureColors = {
    'flashcards': 'bg-purple-100 text-purple-800',
    'quiz': 'bg-blue-100 text-blue-800',
    'notes': 'bg-green-100 text-green-800',
    'summary': 'bg-yellow-100 text-yellow-800',
    'qa': 'bg-red-100 text-red-800',
    'topic_learning': 'bg-indigo-100 text-indigo-800',
    'default': 'bg-gray-100 text-gray-800'
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      
      // Fetch recent activities
      const activitiesRes = await fetch(`${API_BASE}/recent-activities?limit=50`);
      const activitiesData = await activitiesRes.json();
      setRecentActivities(activitiesData.recent_activities || []);
      
      // Fetch user documents
      const historyRes = await fetch(`${API_BASE}/user-history/${user?.id || 'default'}`);
      const historyData = await historyRes.json();
      setDocuments(historyData.documents || []);
      
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDocumentActivities = async (documentId) => {
    try {
      const res = await fetch(`${API_BASE}/document-history/${documentId}`);
      const data = await res.json();
      setSelectedDocument(data.document);
      setDocumentActivities(data.activities || []);
      setSelectedActivity(null);
    } catch (error) {
      console.error('Error fetching document history:', error);
    }
  };

  const fetchActivityDetails = async (activityId) => {
    try {
      const res = await fetch(`${API_BASE}/activity/${activityId}`);
      const data = await res.json();
      setSelectedActivity(data.activity);
    } catch (error) {
      console.error('Error fetching activity details:', error);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Recently';
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return 'Just now';
    const seconds = Math.floor((Date.now() / 1000) - timestamp);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d ago`;
    return `${Math.floor(seconds / 2592000)}mo ago`;
  };

  const getFilteredActivities = () => {
    let activities = selectedDocument ? documentActivities : recentActivities;
    
    // Apply search filter
    if (searchTerm) {
      activities = activities.filter(activity => 
        activity.feature?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.topic?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.document_name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply type filter
    if (filterType !== 'all') {
      activities = activities.filter(activity => activity.feature === filterType);
    }
    
    return activities;
  };

  const downloadActivity = (activity) => {
    const content = activity.full_output || activity.output || 'No content available';
    const filename = `${activity.feature}_${formatDate(activity.created_at).replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    
    const element = document.createElement('a');
    const file = new Blob([content], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading your learning history...</p>
          <p className="text-sm text-gray-400 mt-2">Fetching your past activities</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Dashboard</span>
              </button>
              <div className="hidden md:block w-px h-6 bg-gray-300"></div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
                  <HistoryIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Learning History</h1>
                  <p className="text-sm text-gray-600">Review your past learning activities</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Welcome back</p>
                <p className="font-medium text-gray-900">{user?.name}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center">
                <span className="font-semibold text-indigo-600">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Documents</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{documents.length}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Activities</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{recentActivities.length}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <Brain className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Last Activity</p>
                <p className="text-lg font-semibold text-gray-900 mt-2">
                  {recentActivities.length > 0 ? formatTimeAgo(recentActivities[0]?.created_at) : 'No activity'}
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Days</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {new Set(recentActivities.map(a => new Date(a.created_at * 1000).toDateString())).size}
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Documents & Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Documents Panel */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Your Documents</h2>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {documents.length}
                </span>
              </div>
              
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {documents.length === 0 ? (
                  <div className="text-center py-4">
                    <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500">No documents yet</p>
                  </div>
                ) : (
                  documents.map(doc => (
                    <button
                      key={doc.id}
                      onClick={() => fetchDocumentActivities(doc.id)}
                      className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${
                        selectedDocument?.id === doc.id
                          ? 'bg-gradient-to-r from-indigo-50 to-blue-50 border-2 border-indigo-200'
                          : 'border border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded ${
                          selectedDocument?.id === doc.id ? 'bg-indigo-100' : 'bg-gray-100'
                        }`}>
                          <FileText className={`w-4 h-4 ${
                            selectedDocument?.id === doc.id ? 'text-indigo-600' : 'text-gray-400'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {doc.filename}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatTimeAgo(doc.upload_time)}
                          </p>
                        </div>
                        {selectedDocument?.id === doc.id && (
                          <ChevronRight className="w-4 h-4 text-indigo-500" />
                        )}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Filters Panel */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
              
              <div className="space-y-4">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Search className="w-4 h-4 inline mr-1" />
                    Search
                  </label>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search activities..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                {/* Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Filter className="w-4 h-4 inline mr-1" />
                    Filter by Type
                  </label>
                  <div className="space-y-2">
                    {['all', 'flashcards', 'quiz', 'notes', 'summary', 'qa', 'topic_learning'].map(type => (
                      <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          filterType === type
                            ? 'bg-indigo-100 text-indigo-700 font-medium'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <span className="capitalize">
                          {type === 'all' ? 'All Activities' : featureNames[type] || type}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {selectedDocument 
                      ? `Activities for: ${selectedDocument.filename}`
                      : 'Recent Activities'
                    }
                  </h2>
                  <p className="text-gray-600 mt-1">
                    {selectedDocument 
                      ? `${documentActivities.length} activities found`
                      : `${recentActivities.length} total activities`
                    }
                  </p>
                </div>
                
                <div className="flex items-center space-x-3">
                  {selectedDocument && (
                    <button
                      onClick={() => {
                        setSelectedDocument(null);
                        setDocumentActivities([]);
                        setSelectedActivity(null);
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Clear Selection
                    </button>
                  )}
                  <button
                    onClick={fetchHistory}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                  >
                    Refresh
                  </button>
                </div>
              </div>
            </div>

            {/* Activities List */}
            <div className="space-y-4">
              {getFilteredActivities().length === 0 ? (
                <div className="bg-white rounded-xl shadow-lg p-12 border border-gray-100 text-center">
                  <HistoryIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {searchTerm || filterType !== 'all' 
                      ? 'No matching activities found'
                      : 'No activities yet'
                    }
                  </h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    {searchTerm || filterType !== 'all'
                      ? 'Try changing your search or filter criteria'
                      : 'Start by uploading a PDF or learning a topic to see your activities here!'
                    }
                  </p>
                  {!selectedDocument && (
                    <button
                      onClick={onBack}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all"
                    >
                      Start Learning
                    </button>
                  )}
                </div>
              ) : (
                getFilteredActivities().map((activity, index) => {
                  const Icon = featureIcons[activity.feature] || featureIcons.default;
                  const featureName = featureNames[activity.feature] || activity.feature;
                  const colorClass = featureColors[activity.feature] || featureColors.default;
                  
                  return (
                    <div 
                      key={activity.id || index}
                      className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <div className={`p-3 rounded-lg ${colorClass}`}>
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <div className="flex items-center space-x-3">
                                <h3 className="text-lg font-semibold text-gray-900">
                                  {featureName}
                                </h3>
                                <span className={`text-xs px-2 py-1 rounded-full ${colorClass}`}>
                                  {activity.feature}
                                </span>
                              </div>
                              
                              <p className="text-sm text-gray-600 mt-1">
                                <span className="font-medium">{activity.document_name}</span>
                                {activity.topic && ` • Topic: ${activity.topic}`}
                                {activity.difficulty && ` • Difficulty: ${activity.difficulty}`}
                              </p>
                              
                              <div className="flex items-center space-x-4 mt-3">
                                <span className="flex items-center text-xs text-gray-500">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {formatDate(activity.created_at)}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {formatTimeAgo(activity.created_at)}
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex space-x-2">
                            <button
                              onClick={() => fetchActivityDetails(activity.id)}
                              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => downloadActivity(activity)}
                              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Download"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        {activity.output && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="text-sm text-gray-700">
                              {activity.output.length > 300 
                                ? activity.output.substring(0, 300) + '...' 
                                : activity.output
                              }
                            </p>
                            {activity.output.length > 300 && (
                              <button
                                onClick={() => fetchActivityDetails(activity.id)}
                                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium mt-2"
                              >
                                Read more →
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Activity Details Modal */}
        {selectedActivity && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {featureNames[selectedActivity.feature] || selectedActivity.feature}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      Created {formatDate(selectedActivity.created_at)}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedActivity(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <div className="prose max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-gray-800 bg-gray-50 p-4 rounded-lg">
                    {selectedActivity.full_output || selectedActivity.output || 'No content available'}
                  </pre>
                </div>
              </div>
              
              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center">
                  <div>
                    <button
                      onClick={() => downloadActivity(selectedActivity)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                    >
                      <Download className="w-4 h-4 inline mr-2" />
                      Download
                    </button>
                  </div>
                  <button
                    onClick={() => setSelectedActivity(null)}
                    className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Main App Component
export default function App() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');

  // Check backend connection on mount
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch(`${API_BASE}/health`);
        if (response.ok) {
          setBackendStatus('connected');
          console.log('✅ Backend is connected');
        } else {
          setBackendStatus('error');
          console.error('❌ Backend health check failed');
        }
      } catch (error) {
        setBackendStatus('error');
        console.error('❌ Cannot connect to backend:', error);
      }
    };
    
    checkBackend();
    
    // Check for existing user session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setMode(null);
    localStorage.removeItem('user');
  };

  const handleBack = () => {
    setMode(null);
  };

  // Show backend connection status
  if (backendStatus === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Checking backend connection...</p>
        </div>
      </div>
    );
  }

  if (backendStatus === 'error') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Backend Connection Failed</h1>
          <p className="text-gray-700 mb-4">
            Cannot connect to the backend server at {API_BASE}.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded mb-4">
            <p className="text-sm text-yellow-800">
              <strong>To fix this:</strong><br/>
              1. Open terminal in backend folder<br/>
              2. Run: <code className="bg-gray-100 px-2 py-1 rounded">uvicorn main:app --reload --port 8000</code><br/>
              3. Make sure MongoDB is running: <code className="bg-gray-100 px-2 py-1 rounded">mongod</code><br/>
              4. Refresh this page
            </p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  if (!mode) {
    return <Dashboard user={user} onLogout={handleLogout} onSelectMode={setMode} />;
  }

  if (mode === 'pdf') {
    return <PDFLearning user={user} onBack={handleBack} />;
  }

  if (mode === 'topic') {
    return <TopicLearning user={user} onBack={handleBack} />;
  }

  if (mode === 'history') {
    return <History user={user} onBack={handleBack} />;
  }

  return null;
}