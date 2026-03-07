import React, { useState, useRef } from 'react';
import { Upload, Send, Cpu, FileText, ChevronRight, ChevronDown, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utilities ---
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showProcess, setShowProcess] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError(null);
    } else {
      setError('Please upload a valid PDF file.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !question.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('question', question);

    try {
      const response = await fetch('http://localhost:8000/upload-and-query', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to fetch response from the engine.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-brand-white selection:bg-brand-red selection:text-white font-sans overflow-x-hidden">
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-brand-red/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-brand-red/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-16"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(255,49,49,0.4)]">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tighter uppercase">PageIndex <span className="text-brand-red">RAG</span></h1>
              <p className="text-white/40 text-xs font-mono">VECTORLESS REASONING ENGINE v1.0.4</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-white/60">
            <span className="hover:text-brand-red cursor-pointer transition-colors">Documentation</span>
            <span className="hover:text-brand-red cursor-pointer transition-colors">API</span>
            <div className="px-3 py-1 border border-white/10 rounded-full bg-white/5 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Engine Status: Online</span>
            </div>
          </div>
        </motion.header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: Upload & Input */}
          <div className="lg:col-span-12 space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-3xl p-8 shadow-2xl relative overflow-hidden group"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* File Upload Area */}
                <div 
                  onClick={() => fileInputRef.current.click()}
                  className={cn(
                    "relative border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center transition-all cursor-pointer group-hover:bg-white/[0.02]",
                    file ? "border-brand-red/50 bg-brand-red/5" : "border-white/10 hover:border-brand-red/30",
                    error ? "border-red-500/50 bg-red-500/5" : ""
                  )}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf"
                  />
                  
                  {file ? (
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center">
                      <div className="w-16 h-16 bg-brand-red/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-brand-red/30">
                        <FileText className="text-brand-red w-8 h-8" />
                      </div>
                      <p className="text-lg font-semibold">{file.name}</p>
                      <p className="text-white/40 text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </motion.div>
                  ) : (
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <Upload className="text-white/40 w-8 h-8 group-hover:text-brand-red" />
                      </div>
                      <p className="text-lg font-semibold mb-1">Upload Source PDF</p>
                      <p className="text-white/40 text-sm">Drag and drop or click to browse</p>
                    </div>
                  )}
                </div>

                {/* Question Input */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-xs font-mono uppercase text-white/40 tracking-widest">Inquiry Prompt</label>
                    <Sparkles className="w-4 h-4 text-brand-red animate-pulse-slow" />
                  </div>
                  <div className="relative group">
                    <textarea 
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Ask anything from the document..."
                      className="w-full bg-brand-black border border-white/10 rounded-2xl px-6 py-5 pr-16 focus:outline-none focus:ring-2 focus:ring-brand-red/50 focus:border-transparent transition-all min-h-[120px] resize-none text-lg"
                    />
                    <button 
                      type="submit"
                      disabled={loading || !file || !question.trim()}
                      className="absolute bottom-4 right-4 w-12 h-12 bg-brand-red text-white rounded-xl flex items-center justify-center hover:bg-red-600 disabled:opacity-30 disabled:hover:bg-brand-red transition-all active:scale-95 shadow-[0_0_20px_rgba(255,49,49,0.3)] hover:shadow-[0_0_30px_rgba(255,49,49,0.5)]"
                    >
                      {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-500 text-sm bg-red-500/10 p-4 rounded-xl border border-red-500/20">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>

          {/* Results Area */}
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="lg:col-span-12 py-20 flex flex-col items-center justify-center gap-6"
              >
                <div className="relative">
                  <div className="w-24 h-24 border-2 border-brand-red/20 rounded-full animate-ping absolute inset-0" />
                  <div className="w-24 h-24 bg-brand-red border-4 border-brand-black rounded-full flex items-center justify-center animate-pulse">
                    <Cpu className="text-white w-10 h-10" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold animate-pulse tracking-tight mb-2 uppercase">Reasoning in progress...</h3>
                  <p className="text-white/40 text-sm font-mono max-w-sm mx-auto">The engine is traversing the PageIndex tree and synthesizing the answer block by block.</p>
                </div>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-12 space-y-8"
              >
                <div className="flex items-center gap-4">
                  <div className="h-[1px] flex-grow bg-white/10" />
                  <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">Inquiry Result</h2>
                  <div className="h-[1px] flex-grow bg-white/10" />
                </div>

                <div className="glass rounded-3xl p-8 border-l-4 border-brand-red shadow-2xl">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="text-green-500 w-6 h-6" />
                      <span className="text-green-500 font-bold uppercase tracking-widest text-xs">Synthesis Complete</span>
                    </div>
                  </div>
                  
                  <div className="prose prose-invert max-w-none">
                    <p className="text-xl leading-relaxed text-white/90">
                      {result.final_answer}
                    </p>
                  </div>
                </div>

                {/* Toggle Process Flow */}
                <div className="pt-4 flex flex-col gap-4">
                  <button 
                    onClick={() => setShowProcess(!showProcess)}
                    className="flex items-center gap-2 group self-start"
                  >
                    <div className={cn(
                      "w-6 h-6 border rounded-md flex items-center justify-center transition-all",
                      showProcess ? "bg-brand-red border-brand-red" : "border-white/20 group-hover:border-brand-red"
                    )}>
                      {showProcess ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </div>
                    <span className="text-sm font-mono uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">
                      {showProcess ? 'Hide' : 'Reveal'} Reasoning Flow
                    </span>
                  </button>

                  <AnimatePresence>
                    {showProcess && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-6 font-mono text-sm space-y-6 custom-scrollbar max-h-[600px] overflow-y-auto">
                          <div>
                            <p className="text-brand-red mb-2 font-bold uppercase tracking-[0.2em]">// Full Reasoning Analysis</p>
                            <p className="text-white/60 whitespace-pre-wrap leading-relaxed">{result.full_reasoning_answer}</p>
                          </div>
                          
                          <div className="h-px bg-white/5" />
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                              <p className="text-brand-red font-bold uppercase tracking-[0.2em]">// Traversal Path</p>
                              <div className="space-y-2">
                                {result.reasoning_steps?.map((step, idx) => (
                                  <div key={idx} className="flex gap-3 text-white/40">
                                    <span className="text-white/20 select-none">{(idx + 1).toString().padStart(2, '0')}</span>
                                    <span>{step}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-3">
                              <p className="text-brand-red font-bold uppercase tracking-[0.2em]">// Nodes Accessed</p>
                              <div className="flex flex-wrap gap-2">
                                {result.nodes_visited?.map((node, idx) => (
                                  <span key={idx} className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white/50 hover:border-brand-red/30 transition-colors">
                                    {node}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="h-px bg-white/5" />

                          <div>
                            <p className="text-brand-red mb-2 font-bold uppercase tracking-[0.2em]">// Raw Data Response</p>
                            <pre className="text-xs text-white/30 bg-black/40 p-4 rounded-xl border border-white/5 overflow-x-auto">
                              {JSON.stringify(result, null, 2)}
                            </pre>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-24 border-t border-white/5 pt-12 text-center text-white/20 text-xs font-mono tracking-widest uppercase">
          <p>© 2026 PageIndex Reasoning Engine. All rights reserved.</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <span className="hover:text-brand-red cursor-pointer transition-colors">Privacy</span>
            <span>•</span>
            <span className="hover:text-brand-red cursor-pointer transition-colors">Terminals x86</span>
            <span>•</span>
            <span className="hover:text-brand-red cursor-pointer transition-colors">Open Source</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
