// frontend/src/History.jsx - COMPLETE NEW FILE
import React, { useState, useEffect } from 'react';
import { 
  History as HistoryIcon, 
  FileText, 
  Brain, 
  Sparkles, 
  ClipboardList, 
  BookOpen, 
  HelpCircle, 
  Clock, 
  X, 
  Download,
  Eye,
  Calendar,
  ChevronRight,
  Search,
  Filter,
  ArrowLeft
} from 'lucide-react';

const API_BASE = 'http://localhost:8000/api';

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

export default History;