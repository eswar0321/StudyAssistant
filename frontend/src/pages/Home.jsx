import { useState } from 'react';
import Navbar from '../components/Navbar';
import InputSection from '../components/InputSection';
import FlashcardList from '../components/FlashcardList';
import Quiz from '../components/Quiz';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { useFlashcards } from '../hooks/useFlashcards';
import { useQuiz } from '../hooks/useQuiz';

const Home = () => {
  const [activeTab, setActiveTab] = useState('flashcards'); // 'flashcards' or 'quiz'
  const [lastNotes, setLastNotes] = useState('');
  
  const { 
    data: flashcardsData, 
    loading: flashcardsLoading, 
    error: flashcardsError, 
    fetchFlashcards, 
    clearFlashcards 
  } = useFlashcards();
  
  const { 
    data: quizData, 
    loading: quizLoading, 
    error: quizError, 
    fetchQuiz, 
    clearQuiz 
  } = useQuiz();

  const handleGenerateFlashcards = (notes) => {
    setActiveTab('flashcards');
    setLastNotes(notes);
    clearQuiz();
    fetchFlashcards(notes);
  };

  const handleGenerateQuiz = (notes) => {
    setActiveTab('quiz');
    setLastNotes(notes);
    clearFlashcards();
    fetchQuiz(notes);
  };

  const renderContent = () => {
    const isLoading = flashcardsLoading || quizLoading;
    const hasError = flashcardsError || quizError;
    const hasData = flashcardsData || quizData;

    if (isLoading) {
      return <Loading text={activeTab === 'flashcards' ? 'Generating Flashcards...' : 'Generating Quiz...'} />;
    }

    if (hasError) {
      return (
        <ErrorState 
          message={flashcardsError || quizError} 
          onRetry={() => {
            if (activeTab === 'flashcards') fetchFlashcards(lastNotes);
            else fetchQuiz(lastNotes);
          }} 
        />
      );
    }

    if (hasData) {
      if (activeTab === 'flashcards' && flashcardsData) {
        return <FlashcardList data={flashcardsData} />;
      }
      if (activeTab === 'quiz' && quizData) {
        return <Quiz data={quizData} />;
      }
    }

    return <EmptyState />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
            Supercharge Your Study Sessions
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Paste your study notes and instantly create interactive flashcards or quizzes using AI.
          </p>
        </div>

        {/* Input Section */}
        <InputSection 
          onGenerateFlashcards={handleGenerateFlashcards}
          onGenerateQuiz={handleGenerateQuiz}
          loading={flashcardsLoading || quizLoading}
        />

        {/* Content Section */}
        <div className="pt-4 transition-all duration-500">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Home;
