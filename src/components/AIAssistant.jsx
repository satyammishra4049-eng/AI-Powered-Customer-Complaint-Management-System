import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  CheckCircle2, 
  Send, 
  FileText, 
  Sparkles, 
  Loader2, 
  Bot, 
  User, 
  Zap 
} from 'lucide-react';
import { SAMPLE_COMPLAINTS } from '../utils/sampleData';

export default function AIAssistant({
  onExtract,
  isExtracting,
  progress,
  currentDocName,
  chatMessages,
  onSendMessage,
  activeFormData
}) {
  const [pastedText, setPastedText] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      readAndExtractFile(file);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      readAndExtractFile(e.target.files[0]);
    }
  };

  const readAndExtractFile = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      onExtract(content, file.name);
    };
    reader.readAsText(file);
  };

  const handlePasteExtract = () => {
    if (!pastedText.trim()) return;
    onExtract(pastedText, "Pasted Complaint Email/Text");
  };

  const handleLoadSample = (sample) => {
    setPastedText(sample.content);
    onExtract(sample.content, sample.fileName);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    onSendMessage(chatInput);
    setChatInput('');
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-slate-900">AI Complaint Intake Assistant</h2>
        </div>
        <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider bg-blue-100 text-blue-700 rounded-md">
          BETA
        </span>
      </div>

      {/* Quick Sample Presets Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-lg p-3">
        <p className="text-xs font-semibold text-blue-900 mb-2 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-blue-600" />
          <span>Instant Test Presets (1-Click AI Auto-Fill):</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_COMPLAINTS.map((sample) => (
            <button
              key={sample.id}
              onClick={() => handleLoadSample(sample)}
              className="text-xs bg-white text-slate-700 hover:text-blue-600 hover:border-blue-300 border border-slate-200 px-2.5 py-1 rounded-md transition-all shadow-2xs font-medium flex items-center gap-1"
            >
              <FileText className="w-3 h-3 text-slate-400" />
              {sample.title}
            </button>
          ))}
        </div>
      </div>

      {/* File Upload Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
          dragActive
            ? "border-blue-500 bg-blue-50/50"
            : "border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-blue-50/20"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.pdf,.docx,.eml"
          onChange={handleFileChange}
          className="hidden"
        />
        <div className="w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center mx-auto mb-3 shadow-2xs">
          <UploadCloud className="w-6 h-6 text-blue-600" />
        </div>
        <p className="text-sm font-semibold text-slate-800">
          Drag & drop complaint document here
        </p>
        <p className="text-xs text-blue-600 font-medium hover:underline mt-0.5">
          or click to browse
        </p>
      </div>

      {/* Divider */}
      <div className="relative flex items-center justify-center">
        <div className="border-t border-slate-200 w-full"></div>
        <span className="bg-white px-3 text-xs font-bold text-slate-400 uppercase tracking-widest absolute">
          OR
        </span>
      </div>

      {/* Paste Text / Email */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-slate-400" />
            <span>Paste Complaint Text / Email</span>
          </label>
          {pastedText.trim() && (
            <button
              onClick={handlePasteExtract}
              disabled={isExtracting}
              className="text-xs bg-blue-600 text-white px-2.5 py-1 rounded font-semibold hover:bg-blue-700 transition-colors flex items-center gap-1"
            >
              {isExtracting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
              Extract Details
            </button>
          )}
        </div>
        <textarea
          rows={3}
          value={pastedText}
          onChange={(e) => setPastedText(e.target.value)}
          placeholder="Paste customer email content, quality report, or complaint letter text..."
          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder:text-slate-400"
        />
      </div>

      {/* Supported formats green banner */}
      <div className="bg-emerald-50/80 border border-emerald-200 rounded-lg p-3 flex items-start gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
        <p className="text-xs text-emerald-800 font-medium">
          Supported formats: PDF, DOCX, TXT, EML. Max file size: 10MB
        </p>
      </div>

      {/* Extraction Progress */}
      {isExtracting && (
        <div className="space-y-2 bg-blue-50/60 border border-blue-100 rounded-lg p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-blue-900">
            <span className="flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
              EXTRACTION PROGRESS ({currentDocName || "Document"})
            </span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-blue-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-[11px] text-blue-700 font-medium">
            Analyzing document content and extracting key details... Please wait, this may take a few moments.
          </p>
        </div>
      )}

      {/* AI Assistant Chat Section */}
      <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
        <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
            <Bot className="w-4 h-4 text-blue-600" />
            AI ASSISTANT
          </span>
          <span className="text-[11px] text-slate-500 font-medium">Online</span>
        </div>

        {/* Messages */}
        <div className="p-4 space-y-3 max-h-56 overflow-y-auto">
          {chatMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                  AI
                </div>
              )}
              <div
                className={`max-w-[85%] text-xs p-3 rounded-xl shadow-2xs ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-blue-50 text-blue-950 border border-blue-100 rounded-bl-none font-medium'
                }`}
              >
                {msg.text}
              </div>
              {msg.role === 'user' && (
                <div className="w-6 h-6 rounded-full bg-slate-700 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Chat input form */}
        <form onSubmit={handleSendChat} className="p-2 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask me anything about this complaint..."
            className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

    </div>
  );
}
