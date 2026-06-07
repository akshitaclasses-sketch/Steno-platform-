import React, { useState, useEffect } from 'react';

/**
 * Dictation Exercise Component
 * Handles audio playback, transcription input, and result calculation
 */
const DictationExercise = ({ audio, timeLimit = 300 }) => {
  const [transcription, setTranscription] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [results, setResults] = useState(null);

  // Timer effect
  useEffect(() => {
    let timer;
    if (isTimerActive && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isTimerActive) {
      setIsTimerActive(false);
      handleSubmit();
    }
    return () => clearInterval(timer);
  }, [isTimerActive, timeRemaining]);

  const handleStartDictation = () => {
    setIsTimerActive(true);
    // Play audio
    const audioElement = new Audio(audio);
    audioElement.play();
  };

  const calculateResults = () => {
    const originalWords = audio.split(' ').length; // Placeholder
    const userWords = transcription.split(' ').length;
    const correctWords = Math.min(originalWords, userWords); // Simplified
    const wrongWords = userWords - correctWords;

    return {
      totalWords: userWords,
      correctWords,
      wrongWords,
      accuracy: ((correctWords / userWords) * 100).toFixed(2)
    };
  };

  const handleSubmit = () => {
    const results = calculateResults();
    setResults(results);
    setIsTimerActive(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Dictation Exercise</h2>

      {!isTimerActive && !results && (
        <button
          onClick={handleStartDictation}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded mb-4"
        >
          Start Dictation
        </button>
      )}

      {isTimerActive && (
        <div className="text-center mb-4">
          <p className="text-lg font-semibold mb-2">Time Remaining: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}</p>
          <textarea
            value={transcription}
            onChange={(e) => setTranscription(e.target.value)}
            placeholder="Type your transcription here..."
            className="w-full h-40 p-3 border rounded text-base"
            disabled={!isTimerActive}
          />
          <button
            onClick={handleSubmit}
            className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
          >
            Submit
          </button>
        </div>
      )}

      {results && (
        <div className="mt-4 p-4 bg-blue-50 rounded">
          <h3 className="text-lg font-bold mb-2">Your Results</h3>
          <p className="text-gray-700">Total Words: <span className="font-semibold">{results.totalWords}</span></p>
          <p className="text-green-700">Correct Words: <span className="font-semibold">{results.correctWords}</span></p>
          <p className="text-red-700">Wrong Words: <span className="font-semibold">{results.wrongWords}</span></p>
          <p className="text-blue-700 mt-2">Accuracy: <span className="font-semibold">{results.accuracy}%</span></p>
        </div>
      )}
    </div>
  );
};

export default DictationExercise;
