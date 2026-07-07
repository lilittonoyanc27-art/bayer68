/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Volume2, 
  RotateCcw, 
  Check, 
  HelpCircle, 
  Trophy, 
  ArrowRight, 
  GraduationCap, 
  Eye, 
  EyeOff, 
  Search, 
  Award, 
  Bookmark, 
  BookmarkCheck, 
  Sparkle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  READING_TEXT, 
  VOCABULARY_LIST, 
  QUIZ_QUESTIONS, 
  Paragraph, 
  Sentence, 
  VocabularyWord, 
  QuizQuestion 
} from "./data";

export default function App() {
  // Navigation State: "reading" | "vocabulary" | "quiz"
  const [activeTab, setActiveTab] = useState<"reading" | "vocabulary" | "quiz">("reading");

  // --- Reading State ---
  const [selectedSentenceId, setSelectedSentenceId] = useState<string | null>("s1-1");
  const [showAllTranslations, setShowAllTranslations] = useState<boolean>(false);
  const [slowAudioSpeed, setSlowAudioSpeed] = useState<boolean>(false);

  // --- Vocabulary State ---
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [vocabFilter, setVocabFilter] = useState<"all" | "learning" | "mastered">("all");
  const [masteredWords, setMasteredWords] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("sp_am_mastered_words");
    return saved ? JSON.parse(saved) : {};
  });
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [selectedVocabWord, setSelectedVocabWord] = useState<VocabularyWord | null>(null);

  // --- Quiz State ---
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizHistory, setQuizHistory] = useState<Array<{ questionId: string; wasCorrect: boolean }>>([]);
  const [isQuizFinished, setIsQuizFinished] = useState<boolean>(false);

  // Sync Mastered Words to Local Storage
  useEffect(() => {
    localStorage.setItem("sp_am_mastered_words", JSON.stringify(masteredWords));
  }, [masteredWords]);

  // Find currently active sentence
  const selectedSentence = useMemo(() => {
    if (!selectedSentenceId) return null;
    for (const paragraph of READING_TEXT) {
      const found = paragraph.sentences.find(s => s.id === selectedSentenceId);
      if (found) return found;
    }
    return null;
  }, [selectedSentenceId]);

  // Audio Pronunciation via Web Speech API
  const speakSpanish = (text: string, isSlow: boolean = false) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // cancel any active speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";
      utterance.rate = isSlow ? 0.65 : 0.85; // slower rate for beginners
      window.speechSynthesis.speak(utterance);
    }
  };

  // Sound Effects Generator using Web Audio API
  const playSound = (type: "correct" | "wrong" | "flip" | "click") => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      if (type === "correct") {
        const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
        notes.forEach((freq, index) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.1);
          gain.gain.setValueAtTime(0.06, ctx.currentTime + index * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.1 + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + index * 0.1);
          osc.stop(ctx.currentTime + index * 0.1 + 0.3);
        });
      } else if (type === "wrong") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(280, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(140, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === "flip") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(900, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === "click") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }
    } catch (e) {
      console.warn("Audio Context not allowed or supported yet.", e);
    }
  };

  // Click handler for Reading Sentences
  const handleSentenceClick = (sentence: Sentence) => {
    setSelectedSentenceId(sentence.id);
    speakSpanish(sentence.spanish, slowAudioSpeed);
    playSound("click");
  };

  // Flip Vocabulary Card
  const toggleFlip = (vocabId: string) => {
    playSound("flip");
    setFlippedCards(prev => ({
      ...prev,
      [vocabId]: !prev[vocabId]
    }));
  };

  // Mark word as Mastered
  const toggleWordMastery = (vocabId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent card flipping when clicking bookmark
    playSound("click");
    setMasteredWords(prev => ({
      ...prev,
      [vocabId]: !prev[vocabId]
    }));
  };

  // Filter & Search Vocabulary Words
  const filteredVocabulary = useMemo(() => {
    return VOCABULARY_LIST.filter(word => {
      const matchesSearch = 
        word.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.armenian.toLowerCase().includes(searchQuery.toLowerCase());
      
      const isMastered = !!masteredWords[word.id];
      const matchesFilter = 
        vocabFilter === "all" ||
        (vocabFilter === "mastered" && isMastered) ||
        (vocabFilter === "learning" && !isMastered);

      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, vocabFilter, masteredWords]);

  // Count mastered words
  const masteredCount = useMemo(() => {
    return VOCABULARY_LIST.filter(w => masteredWords[w.id]).length;
  }, [masteredWords]);

  const masteryPercentage = Math.round((masteredCount / VOCABULARY_LIST.length) * 100);

  // --- Quiz Actions ---
  const handleAnswerSelect = (optionIndex: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswerIndex(optionIndex);
    playSound("click");
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswerIndex === null || isAnswerSubmitted) return;
    
    const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
    const isCorrect = selectedAnswerIndex === currentQuestion.correctAnswerIndex;
    
    setIsAnswerSubmitted(true);
    setQuizHistory(prev => [...prev, { questionId: currentQuestion.id, wasCorrect: isCorrect }]);
    
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
      playSound("correct");
    } else {
      playSound("wrong");
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswerIndex(null);
      setIsAnswerSubmitted(false);
      playSound("click");
    } else {
      setIsQuizFinished(true);
      playSound("correct");
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setIsAnswerSubmitted(false);
    setQuizScore(0);
    setQuizHistory([]);
    setIsQuizFinished(false);
    playSound("click");
  };

  // Find which vocabulary words are used in the active reading sentence
  const matchedVocabInActiveSentence = useMemo(() => {
    if (!selectedSentence) return [];
    const textLower = selectedSentence.spanish.toLowerCase();
    
    return VOCABULARY_LIST.filter(word => {
      // Direct word matching (e.g. "aprender", "escribe" matching "escribir" etc)
      // Check if either the base spanish word or its 3rd person conjugation is included in the sentence
      const baseWordInText = textLower.includes(word.spanish.toLowerCase());
      const conjugationInText = word.conjugationPresent3rdPerson 
        ? textLower.includes(word.conjugationPresent3rdPerson.toLowerCase()) 
        : false;
      return baseWordInText || conjugationInText;
    });
  }, [selectedSentence]);

  return (
    <div className="min-h-screen bg-app-bg text-text-dark font-sans transition-colors duration-200">
      {/* Decorative top accent line */}
      <div className="h-2 bg-primary w-full" id="top-accent-line" />

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 py-8" id="main-wrapper">
        
        {/* Header Block */}
        <header className="mb-8 text-center" id="app-header">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-mono tracking-wide mb-3 border border-primary/20">
            <Sparkle className="w-3.5 h-3.5 animate-pulse text-accent" />
            <span>Ինտերակտիվ Իսպաներեն / Español Interactivo</span>
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-text-dark sm:text-5xl" id="main-title">
            Un día de Lucía
          </h1>
          <p className="text-sm font-medium text-text-muted mt-1 font-display" id="sub-title">
            Լուչիայի մի օրը • Իսպաներեն-Հայերեն Ինտերակտիվ Ընթերցարան
          </p>
          
          <div className="mt-2 text-xs text-text-muted/80 italic" id="instruction-hint">
            * Կտտացրեք ցանկացած նախադասության վրա՝ լսելու արտասանությունը և տեսնելու հայերեն թարգմանությունը:
          </div>
        </header>

        {/* Navigation Tabs - Clean, Elegant Segmented Control */}
        <nav className="mb-8 bg-accent-light p-1.5 rounded-2xl border border-accent-light-border max-w-lg mx-auto" id="nav-tabs">
          <div className="grid grid-cols-3 gap-1">
            <button
              id="tab-reading"
              onClick={() => { setActiveTab("reading"); playSound("click"); }}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                activeTab === "reading"
                  ? "bg-primary text-white shadow-sm"
                  : "text-text-muted hover:bg-white/50 hover:text-primary"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Ընթերցանություն</span>
            </button>
            <button
              id="tab-vocabulary"
              onClick={() => { setActiveTab("vocabulary"); playSound("click"); }}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                activeTab === "vocabulary"
                  ? "bg-primary text-white shadow-sm"
                  : "text-text-muted hover:bg-white/50 hover:text-primary"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Բառապաշար ({masteryPercentage}%)</span>
            </button>
            <button
              id="tab-quiz"
              onClick={() => { setActiveTab("quiz"); playSound("click"); }}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                activeTab === "quiz"
                  ? "bg-primary text-white shadow-sm"
                  : "text-text-muted hover:bg-white/50 hover:text-primary"
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Թեստ</span>
            </button>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(16,185,129,0.06)] border border-emerald-100" id="main-content">
          <AnimatePresence mode="wait">
            
            {/* VIEW 1: INTERACTIVE READING */}
            {activeTab === "reading" && (
              <motion.div
                key="reading-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {/* Reading Settings / Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-emerald-50" id="reading-toolbar">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-text-muted">Արտասանության արագություն՝</span>
                    <button
                      id="toggle-speed"
                      onClick={() => { setSlowAudioSpeed(!slowAudioSpeed); playSound("click"); }}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        slowAudioSpeed 
                          ? "bg-accent text-white" 
                          : "bg-accent-light text-text-dark hover:bg-accent-light-border"
                      }`}
                    >
                      {slowAudioSpeed ? "🐢 Դանդաղ" : "⚡ Նորմալ"}
                    </button>
                  </div>
                  
                  <button
                    id="toggle-all-translations"
                    onClick={() => { setShowAllTranslations(!showAllTranslations); playSound("click"); }}
                    className="flex items-center gap-2 text-xs font-medium text-primary hover:text-accent bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10 transition-all"
                  >
                    {showAllTranslations ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showAllTranslations ? "Թաքցնել բոլոր թարգմանությունները" : "Ցուցադրել բոլոր թարգմանությունները"}</span>
                  </button>
                </div>

                {/* Interactive Text Body */}
                <div className="space-y-6 text-lg leading-relaxed text-text-dark" id="text-container">
                  {READING_TEXT.map((paragraph, pIdx) => (
                    <p key={paragraph.id} className="relative space-y-2" id={`paragraph-${pIdx}`}>
                      {paragraph.sentences.map((sentence) => {
                        const isSelected = selectedSentenceId === sentence.id;
                        return (
                          <span
                             key={sentence.id}
                             id={`sentence-${sentence.id}`}
                             onClick={() => handleSentenceClick(sentence)}
                             className={`inline-block rounded-lg px-2 py-1 transition-all duration-200 cursor-pointer ${
                               isSelected
                                 ? "bg-primary/10 text-text-dark font-medium shadow-[0_0_0_1px_rgba(16,185,129,0.2)]"
                                 : "hover:bg-accent-light/40 text-text-dark"
                             }`}
                          >
                            <span className="relative inline">
                              {sentence.spanish}
                            </span>
                            
                            {/* Inline Translation (if toggled on) */}
                            {showAllTranslations && !isSelected && (
                              <span className="block text-xs font-medium text-accent mt-0.5" id={`inline-trans-${sentence.id}`}>
                                {sentence.armenian}
                              </span>
                            )}
                          </span>
                        );
                      })}
                    </p>
                  ))}
                </div>

                {/* Interactive Sentence Inspector (Selected Sentence Translation) */}
                <div className="mt-8" id="sentence-inspector">
                  <AnimatePresence mode="wait">
                    {selectedSentence ? (
                      <motion.div
                        key={selectedSentence.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.15 }}
                        className="p-5 sm:p-6 bg-app-bg/50 rounded-2xl border-2 border-primary/20 relative overflow-hidden"
                      >
                        {/* Elegant background indicator */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full pointer-events-none" />
                        
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted font-semibold bg-accent-light px-2 py-0.5 rounded">
                            Ընտրված նախադասություն
                          </span>
                          <button
                            id="speak-inspector-btn"
                            onClick={() => speakSpanish(selectedSentence.spanish, slowAudioSpeed)}
                            className="flex items-center gap-1.5 px-3 py-1 bg-primary text-white text-xs font-medium rounded-full hover:bg-accent transition-all duration-150 shadow-sm"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Լսել</span>
                          </button>
                        </div>

                        {/* Spanish Text with large elegant styling */}
                        <h3 className="text-xl sm:text-2xl font-serif text-text-dark font-medium leading-snug mb-3 pr-8" id="inspector-spanish">
                          {selectedSentence.spanish}
                        </h3>

                        {/* Armenian Translation */}
                        <div className="text-sm sm:text-base text-accent font-medium bg-white/80 backdrop-blur-sm p-3 rounded-xl border border-emerald-100" id="inspector-armenian">
                          <span className="block text-[10px] font-mono text-text-muted uppercase mb-1">Հայերեն թարգմանություն՝</span>
                          {selectedSentence.armenian}
                        </div>

                        {/* Matched verbs in this sentence */}
                        {matchedVocabInActiveSentence.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-emerald-100" id="inspector-verbs">
                            <span className="block text-xs font-mono text-text-muted mb-2 font-medium">
                              Կարևոր բայերը այս նախադասության մեջ՝
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {matchedVocabInActiveSentence.map((word) => (
                                <button
                                  key={word.id}
                                  id={`inspector-verb-${word.id}`}
                                  onClick={() => {
                                    setSelectedVocabWord(word);
                                    setActiveTab("vocabulary");
                                    playSound("click");
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-xs text-primary rounded-lg border border-emerald-100 hover:border-primary hover:bg-primary/5 font-medium transition-all cursor-pointer"
                                >
                                  <span className="font-semibold underline decoration-dotted decoration-accent underline-offset-4">{word.spanish}</span>
                                  <span className="text-text-muted/50">•</span>
                                  <span className="text-accent">{word.armenian}</span>
                                  <ArrowRight className="w-3 h-3 text-primary/50" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <div className="text-center p-8 bg-app-bg/30 rounded-2xl border border-dashed border-emerald-100 text-text-muted">
                        Ընտրեք նախադասություն՝ թարգմանությունը տեսնելու համար:
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {/* VIEW 2: VOCABULARY FLASHCARDS */}
            {activeTab === "vocabulary" && (
              <motion.div
                key="vocabulary-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Mastery Dashboard Box */}
                <div className="bg-app-bg rounded-2xl p-4 sm:p-5 border border-emerald-100 flex flex-col md:flex-row items-center justify-between gap-4" id="vocab-dashboard">
                  <div className="space-y-1 text-center md:text-left">
                    <h3 className="font-display font-bold text-text-dark text-lg">Բառապաշարի յուրացում</h3>
                    <p className="text-xs text-text-muted">
                      Դուք յուրացրել եք <span className="font-bold text-primary">{masteredCount}</span> բառ իսպաներեն 20 բայերից:
                    </p>
                  </div>
                  
                  {/* Progress Bar Container */}
                  <div className="w-full md:w-64 space-y-1">
                    <div className="flex justify-between text-xs font-mono font-medium">
                      <span className="text-text-muted">Յուրացման աստիճանը</span>
                      <span className="text-primary">{masteryPercentage}%</span>
                    </div>
                    <div className="h-2.5 bg-emerald-50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${masteryPercentage}%` }}
                        className="h-full bg-gradient-to-r from-accent to-primary rounded-full"
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Filters & Search Toolbar */}
                <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-app-bg/50 p-3 rounded-xl border border-emerald-100" id="vocab-filters">
                  
                  {/* Search Bar */}
                  <div className="relative w-full sm:max-w-xs">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-muted" />
                    <input
                      id="vocab-search"
                      type="text"
                      placeholder="Որոնել բառ կամ թարգմանություն..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-white text-xs rounded-lg border border-emerald-200/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-text-dark"
                    />
                  </div>

                  {/* Filter Buttons */}
                  <div className="flex gap-1.5 w-full sm:w-auto" id="filter-buttons">
                    <button
                      id="filter-all"
                      onClick={() => { setVocabFilter("all"); playSound("click"); }}
                      className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        vocabFilter === "all"
                          ? "bg-primary text-white"
                          : "bg-white text-text-muted border border-emerald-100 hover:bg-accent-light/50"
                      }`}
                    >
                      Բոլորը ({VOCABULARY_LIST.length})
                    </button>
                    <button
                      id="filter-learning"
                      onClick={() => { setVocabFilter("learning"); playSound("click"); }}
                      className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        vocabFilter === "learning"
                          ? "bg-primary text-white"
                          : "bg-white text-text-muted border border-emerald-100 hover:bg-accent-light/50"
                      }`}
                    >
                      Սովորելու ({VOCABULARY_LIST.length - masteredCount})
                    </button>
                    <button
                      id="filter-mastered"
                      onClick={() => { setVocabFilter("mastered"); playSound("click"); }}
                      className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        vocabFilter === "mastered"
                          ? "bg-primary text-white"
                          : "bg-white text-text-muted border border-emerald-100 hover:bg-accent-light/50"
                      }`}
                    >
                      Յուրացված ({masteredCount})
                    </button>
                  </div>
                </div>

                {/* Focused Single Word Detail panel (if redirected from reading or selected) */}
                {selectedVocabWord && (
                  <div className="bg-app-bg p-5 rounded-2xl border-2 border-accent/40 relative" id="focused-vocab-detail">
                    <button
                      id="close-focused-vocab"
                      onClick={() => setSelectedVocabWord(null)}
                      className="absolute top-3 right-3 text-xs text-text-muted hover:text-text-dark"
                    >
                      Փակել [x]
                    </button>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-mono bg-accent/10 text-accent px-2 py-0.5 rounded font-bold uppercase">
                        Ուսումնասիրվող բառ
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-2xl font-bold text-text-dark font-display flex items-center gap-2">
                          {selectedVocabWord.spanish}
                          <button
                            id={`speak-focused-${selectedVocabWord.id}`}
                            onClick={() => speakSpanish(selectedVocabWord.spanish)}
                            className="p-1 bg-white hover:bg-accent-light rounded-full text-primary border border-emerald-100 transition-all"
                            title="Լսել արտասանությունը"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </h4>
                        <p className="text-accent text-lg font-medium mt-1">
                          {selectedVocabWord.armenian}
                        </p>
                      </div>

                      <button
                        id={`master-focused-${selectedVocabWord.id}`}
                        onClick={(e) => toggleWordMastery(selectedVocabWord.id, e)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 border transition-all ${
                          masteredWords[selectedVocabWord.id]
                            ? "bg-primary/10 text-primary border-primary"
                            : "bg-white text-text-muted border border-emerald-100"
                        }`}
                      >
                        {masteredWords[selectedVocabWord.id] ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        <span>{masteredWords[selectedVocabWord.id] ? "Յուրացված է" : "Նշել որպես յուրացված"}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-emerald-100">
                      <div className="bg-white p-3 rounded-xl border border-emerald-50">
                        <span className="block text-[10px] font-mono text-text-muted uppercase">Խոնարհումը (3-րդ դեմք)՝</span>
                        <div className="text-sm font-medium mt-1">
                          <span className="font-mono text-text-dark">{selectedVocabWord.conjugationPresent3rdPerson}</span>
                          <span className="text-text-muted/55 mx-1.5">→</span>
                          <span className="text-accent">{selectedVocabWord.conjugationArmenian}</span>
                        </div>
                      </div>

                      <div className="bg-white p-3 rounded-xl border border-emerald-50">
                        <span className="block text-[10px] font-mono text-text-muted uppercase">Օրինակ տեքստից՝</span>
                        <div className="text-xs mt-1 space-y-0.5">
                          <div className="italic text-text-dark font-medium">"{selectedVocabWord.exampleSentence}"</div>
                          <div className="text-accent font-medium">{selectedVocabWord.exampleTranslation}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Vocabulary Cards Grid */}
                {filteredVocabulary.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" id="vocab-grid">
                    {filteredVocabulary.map((word) => {
                      const isFlipped = !!flippedCards[word.id];
                      const isMastered = !!masteredWords[word.id];
                      
                      return (
                        <div
                          key={word.id}
                          id={`vocab-card-${word.id}`}
                          onClick={() => toggleFlip(word.id)}
                          className="group relative h-48 w-full cursor-pointer perspective-1000"
                        >
                          {/* Inner Card wrapper for 3D Flipping Effect */}
                          <div
                            className={`relative h-full w-full rounded-2xl border transition-all duration-300 transform-style-3d ${
                              isFlipped ? "rotate-y-180" : ""
                            } ${
                              isMastered 
                                ? "border-primary/30 bg-gradient-to-br from-primary/5 to-white" 
                                : "border-emerald-100 hover:border-accent bg-white hover:shadow-md"
                            }`}
                          >
                            
                            {/* FRONT SIDE (Spanish Word) */}
                            <div className="absolute inset-0 backface-hidden flex flex-col justify-between p-4 rounded-2xl">
                              <div className="flex justify-between items-start">
                                {/* Pronunciation button */}
                                <button
                                  id={`speak-vocab-btn-${word.id}`}
                                  onClick={(e) => {
                                    e.stopPropagation(); // prevent card flip
                                    speakSpanish(word.spanish);
                                    playSound("click");
                                  }}
                                  className="p-1.5 bg-accent-light hover:bg-accent-light-border text-primary rounded-lg border border-emerald-100 transition-all"
                                  title="Արտասանություն"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>

                                {/* Mastery Bookmark Button */}
                                <button
                                  id={`mastery-vocab-btn-${word.id}`}
                                  onClick={(e) => toggleWordMastery(word.id, e)}
                                  className={`p-1.5 rounded-lg border transition-all ${
                                    isMastered 
                                      ? "bg-primary/10 border-primary text-primary" 
                                      : "bg-white border-emerald-100 text-text-muted hover:text-accent"
                                  }`}
                                  title={isMastered ? "Յուրացված է" : "Նշել որպես յուրացված"}
                                >
                                  {isMastered ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                                </button>
                              </div>

                              {/* Central Word */}
                              <div className="text-center py-2">
                                <h3 className="font-display font-bold text-2xl text-text-dark group-hover:text-accent transition-colors">
                                  {word.spanish}
                                </h3>
                                <span className="inline-block text-[10px] font-mono text-text-muted uppercase mt-1">
                                  Իսպաներեն • Verbo
                                </span>
                              </div>

                              {/* Tap to Flip Prompt */}
                              <div className="text-center text-[10px] font-mono text-text-muted border-t border-emerald-50 pt-2">
                                Կտտացրեք՝ թարգմանությունը տեսնելու համար
                              </div>
                            </div>

                            {/* BACK SIDE (Armenian Translation) */}
                            <div className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col justify-between p-4 bg-app-bg/95 backdrop-blur-sm rounded-2xl">
                              
                              <div className="flex justify-between items-center text-xs text-text-muted">
                                <span>Հայերեն թարգմանություն</span>
                                {isMastered && (
                                  <span className="flex items-center gap-0.5 text-primary font-bold text-[10px] uppercase bg-primary/10 px-1.5 py-0.5 rounded">
                                    <Check className="w-3 h-3" /> Յուրացված
                                  </span>
                                )}
                              </div>

                              {/* Central Translation */}
                              <div className="text-center py-2">
                                <h3 className="font-sans font-bold text-xl text-accent">
                                  {word.armenian}
                                </h3>
                                
                                {/* Conjugation Hint */}
                                {word.conjugationPresent3rdPerson && (
                                  <div className="text-[10px] text-text-muted font-mono mt-1">
                                    {word.conjugationPresent3rdPerson} ({word.conjugationArmenian})
                                  </div>
                                )}
                              </div>

                              {/* Return Prompt */}
                              <div className="text-center text-[10px] font-mono text-text-muted border-t border-emerald-100/50 pt-2">
                                Կտտացրեք՝ հետ շրջելու համար
                              </div>
                            </div>

                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center p-12 bg-app-bg/40 rounded-2xl border border-dashed border-emerald-100 text-text-muted">
                    {searchQuery 
                      ? "Որոնմանը համապատասխանող բառեր չեն գտնվել:" 
                      : "Այս բաժնում դեռ բառեր չկան:"}
                  </div>
                )}
              </motion.div>
            )}

            {/* VIEW 3: COMPREHENSION QUIZ */}
            {activeTab === "quiz" && (
              <motion.div
                key="quiz-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {!isQuizFinished ? (
                  <div className="space-y-6" id="quiz-active-block">
                    {/* Quiz Progress header */}
                    <div className="flex items-center justify-between bg-app-bg p-4 rounded-xl border border-emerald-100" id="quiz-header">
                      <div className="space-y-1">
                        <span className="text-xs font-mono uppercase tracking-widest text-text-muted">
                          Տեքստի Ըմբռնման Ստուգում
                        </span>
                        <h3 className="text-lg font-bold text-text-dark font-display">
                          Հարց {currentQuestionIndex + 1} / {QUIZ_QUESTIONS.length}
                        </h3>
                      </div>
                      
                      {/* Interactive score badge */}
                      <div className="bg-accent/10 px-3 py-1.5 rounded-lg border border-accent/20 flex items-center gap-1.5">
                        <Trophy className="w-4 h-4 text-accent" />
                        <span className="text-xs font-mono font-bold text-accent">
                          Միավոր՝ {quizScore}
                        </span>
                      </div>
                    </div>

                    {/* Progress indicator bar */}
                    <div className="h-1.5 bg-emerald-50 rounded-full overflow-hidden" id="quiz-progress-bar">
                      <div 
                        className="h-full bg-accent rounded-full transition-all duration-300"
                        style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                      />
                    </div>

                    {/* Current Question Block */}
                    <div className="bg-app-bg p-5 sm:p-6 rounded-2xl border border-emerald-100 space-y-4" id="quiz-question-box">
                      <div className="space-y-1">
                        {/* Spanish Question */}
                        <h4 className="text-xl sm:text-2xl font-serif text-text-dark font-semibold leading-snug">
                          {QUIZ_QUESTIONS[currentQuestionIndex].spanishQuestion}
                        </h4>
                        {/* Armenian translation */}
                        <p className="text-sm font-medium text-accent">
                          {QUIZ_QUESTIONS[currentQuestionIndex].armenianQuestion}
                        </p>
                      </div>

                      {/* Options List */}
                      <div className="space-y-3 pt-3" id="quiz-options">
                        {QUIZ_QUESTIONS[currentQuestionIndex].options.map((option, idx) => {
                          const isSelected = selectedAnswerIndex === idx;
                          const isCorrectIdx = idx === QUIZ_QUESTIONS[currentQuestionIndex].correctAnswerIndex;
                          
                          let optionStyle = "border-emerald-100 bg-white text-text-dark hover:border-primary hover:bg-primary/5";
                          
                          if (isAnswerSubmitted) {
                            if (isCorrectIdx) {
                              optionStyle = "border-primary bg-primary/10 text-text-dark font-medium shadow-sm";
                            } else if (isSelected) {
                              optionStyle = "border-red-500 bg-red-50 text-red-700";
                            } else {
                              optionStyle = "border-emerald-50/50 bg-white opacity-65 text-text-muted";
                            }
                          } else if (isSelected) {
                            optionStyle = "border-accent bg-accent/5 text-accent font-medium";
                          }

                          return (
                            <button
                              key={idx}
                              id={`quiz-option-${idx}`}
                              disabled={isAnswerSubmitted}
                              onClick={() => handleAnswerSelect(idx)}
                              className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3 justify-between ${optionStyle}`}
                            >
                              <div className="space-y-0.5">
                                <span className="block text-sm sm:text-base font-medium">
                                  {option.spanish}
                                </span>
                                <span className="block text-xs text-text-muted/80">
                                  {option.armenian}
                                </span>
                              </div>

                              {/* Rightside indicators */}
                              <div className="mt-1 shrink-0">
                                {isAnswerSubmitted ? (
                                  isCorrectIdx ? (
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                  ) : isSelected ? (
                                    <XCircle className="w-5 h-5 text-red-500" />
                                  ) : null
                                ) : (
                                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs font-mono font-medium ${
                                    isSelected 
                                      ? "border-accent bg-accent text-white" 
                                      : "border-emerald-200/60 text-text-muted"
                                  }`}>
                                    {String.fromCharCode(65 + idx)}
                                  </div>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Control buttons & Explanation Block */}
                      <div className="pt-4 space-y-4" id="quiz-controls">
                        {!isAnswerSubmitted ? (
                          <button
                            id="submit-answer-btn"
                            disabled={selectedAnswerIndex === null}
                            onClick={handleAnswerSubmit}
                            className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm tracking-wide shadow transition-all duration-150 ${
                              selectedAnswerIndex !== null
                                ? "bg-primary text-white hover:bg-primary-hover cursor-pointer"
                                : "bg-emerald-50 text-text-muted/60 cursor-not-allowed"
                            }`}
                          >
                            Ստուգել պատասխանը
                          </button>
                        ) : (
                          <div className="space-y-4">
                            {/* Explanatory banner */}
                            <div className="bg-white p-4 rounded-xl border border-emerald-50 space-y-2">
                              <span className="text-[10px] font-mono text-text-muted uppercase font-bold flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5 text-accent" />
                                Բացատրություն
                              </span>
                              <p className="text-xs italic text-text-muted">{QUIZ_QUESTIONS[currentQuestionIndex].explanation.spanish}</p>
                              <p className="text-xs text-primary font-medium">{QUIZ_QUESTIONS[currentQuestionIndex].explanation.armenian}</p>
                            </div>

                            {/* Next question btn */}
                            <button
                              id="next-question-btn"
                              onClick={handleNextQuestion}
                              className="w-full py-3.5 px-4 bg-primary text-white rounded-xl font-bold text-sm tracking-wide shadow hover:bg-primary-hover transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <span>
                                {currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? "Ավարտել թեստը" : "Հաջորդ հարցը"}
                              </span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>

                    </div>
                  </div>
                ) : (
                  /* FINAL QUIZ REPORT CARD SCREEN */
                  <div className="text-center py-6 space-y-6" id="quiz-scorecard">
                    <div className="inline-flex p-4 bg-accent/10 rounded-full border border-accent/20 text-accent">
                      <Award className="w-12 h-12" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-3xl text-text-dark">
                        {quizScore === QUIZ_QUESTIONS.length 
                          ? "Հրաշալի՛ է: Գերազանց արդյունք:" 
                          : quizScore >= 3 
                            ? "Շատ լավ է: Գովելի է:" 
                            : "Շարունակեք սովորել:"}
                      </h3>
                      <p className="text-sm text-text-muted max-w-md mx-auto">
                        Դուք ճիշտ եք պատասխանել <span className="font-bold text-primary">{quizScore}</span> հարցի {QUIZ_QUESTIONS.length}-ից:
                      </p>
                    </div>

                    {/* Circular Score Gauge representation */}
                    <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="64"
                          cy="64"
                          r="52"
                          className="stroke-emerald-50"
                          strokeWidth="8"
                          fill="transparent"
                        />
                        <motion.circle
                          cx="64"
                          cy="64"
                          r="52"
                          className="stroke-primary"
                          strokeWidth="8"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 52}
                          initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                          animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - quizScore / QUIZ_QUESTIONS.length) }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold font-mono text-primary">
                          {Math.round((quizScore / QUIZ_QUESTIONS.length) * 100)}%
                        </span>
                        <span className="text-[10px] uppercase font-mono text-text-muted">Ճշգրտություն</span>
                      </div>
                    </div>

                    {/* Breakdown review summary */}
                    <div className="bg-app-bg rounded-xl p-4 max-w-sm mx-auto border border-emerald-100 space-y-2.5">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-text-muted font-bold">
                        Հարցերի ամփոփում
                      </h4>
                      <div className="flex justify-center gap-1.5">
                        {quizHistory.map((item, idx) => (
                          <div
                            key={idx}
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                              item.wasCorrect 
                                ? "bg-primary/10 text-primary" 
                                : "bg-red-50 text-red-500"
                            }`}
                            title={`Հարց ${idx + 1}: ${item.wasCorrect ? "Ճիշտ" : "Սխալ"}`}
                          >
                            {idx + 1}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Retry btn */}
                    <button
                      id="restart-quiz-btn"
                      onClick={handleRestartQuiz}
                      className="inline-flex items-center gap-2 py-3 px-6 bg-primary text-white rounded-xl font-bold text-sm tracking-wide shadow hover:bg-primary-hover transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Փորձել նորից</span>
                    </button>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </main>

        {/* Footer info or dictionary card shortcuts */}
        <footer className="mt-8 text-center text-xs text-text-muted/80 space-y-2" id="app-footer">
          <p>© 2026 • Իսպաներեն-Հայերեն Ուսումնական Գործիք</p>
          <div className="flex justify-center gap-4 text-[11px] text-primary">
            <span>📖 20 Կարևորագույն Բայեր</span>
            <span>•</span>
            <span>🎧 Ձայնային արտասանություն</span>
            <span>•</span>
            <span>🎮 Ինտերակտիվ խաղաքարտեր</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
