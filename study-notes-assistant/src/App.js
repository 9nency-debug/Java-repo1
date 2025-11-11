import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function App() {
  const [step, setStep] = useState('welcome');
  const [userProfile, setUserProfile] = useState({
    academicLevel: '',
    subject: '',
    topic: '',
    language: '',
    noteStyle: 'detailed',
    audioLanguage: ''
  });
  const [generatedNotes, setGeneratedNotes] = useState(null);
  const [quizData, setQuizData] = useState(null);
  const [revisionPlan, setRevisionPlan] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [difficultyRating, setDifficultyRating] = useState('');

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setUserProfile(prev => ({
        ...prev,
        academicLevel: parsed.academicLevel || '',
        noteStyle: parsed.noteStyle || 'detailed',
        audioLanguage: parsed.audioLanguage || ''
      }));
    }
  }, []);

  const saveUserProfile = (profile) => {
    localStorage.setItem('userProfile', JSON.stringify({
      academicLevel: profile.academicLevel,
      noteStyle: profile.noteStyle,
      audioLanguage: profile.audioLanguage
    }));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!userProfile.academicLevel || !userProfile.subject || !userProfile.language) {
      alert('Please fill in all required fields');
      return;
    }
    saveUserProfile(userProfile);
    setStep('options');
  };

  const generateNotes = () => {
    const { academicLevel, subject, topic, noteStyle, language } = userProfile;
    
    const notesContent = {
      title: topic || subject,
      level: academicLevel,
      style: noteStyle,
      language: language,
      sections: []
    };

    if (noteStyle === 'bullet') {
      notesContent.sections = [
        {
          heading: 'Key Concepts',
          content: [
            `Core definition and fundamental principles of ${topic || subject}`,
            'Important terminology and vocabulary',
            'Main characteristics and properties',
            'Common applications and use cases',
            'Related concepts and connections'
          ]
        },
        {
          heading: 'Important Points',
          content: [
            'Critical facts to remember for exams',
            'Common mistakes to avoid',
            'Exam-relevant formulas or rules',
            'Quick revision tips'
          ]
        }
      ];
    } else if (noteStyle === 'quick') {
      notesContent.sections = [
        {
          heading: 'Quick Summary',
          content: [
            `${topic || subject} is a fundamental concept in ${subject}.`,
            'Key points: Definition, characteristics, applications, and importance.',
            'Remember: Focus on understanding core principles and their practical applications.',
            'Exam tip: Practice previous year questions and understand the underlying concepts.'
          ]
        }
      ];
    } else if (noteStyle === 'exam-ready') {
      notesContent.sections = [
        {
          heading: 'Exam-Focused Notes',
          content: [
            `Definition: ${topic || subject} refers to [core concept explanation]`,
            'Important for exams: This topic frequently appears in questions worth 5-10 marks',
            'Key formulas/rules: [List relevant formulas]',
            'Previous year pattern: Usually asked as short answer or numerical problems',
            'Common question types: Definition-based, application-based, numerical problems'
          ]
        },
        {
          heading: 'Must-Remember Points',
          content: [
            'Point 1: Core definition with example',
            'Point 2: Main characteristics',
            'Point 3: Practical applications',
            'Point 4: Common misconceptions to avoid'
          ]
        }
      ];
    } else {
      notesContent.sections = [
        {
          heading: 'Introduction',
          content: [
            `${topic || subject} is an important concept in ${subject} that forms the foundation for understanding advanced topics. This comprehensive guide covers all essential aspects needed for ${academicLevel} level examinations.`
          ]
        },
        {
          heading: 'Detailed Explanation',
          content: [
            `Definition: ${topic || subject} can be defined as a fundamental principle that...`,
            'Historical Context: The concept was developed to address...',
            'Core Principles: The main ideas include...',
            'Characteristics: Key features that define this concept are...',
            'Applications: This concept is widely used in...'
          ]
        },
        {
          heading: 'Examples and Illustrations',
          content: [
            'Example 1: Real-world application demonstrating the concept',
            'Example 2: Step-by-step problem solving',
            'Example 3: Common exam question pattern'
          ]
        },
        {
          heading: 'Important Formulas/Rules',
          content: [
            'Formula 1: [Mathematical expression or rule]',
            'Formula 2: [Related equation]',
            'When to use: Application guidelines'
          ]
        },
        {
          heading: 'Exam Strategy',
          content: [
            'This topic typically carries 5-15 marks in examinations',
            'Focus on understanding concepts rather than rote memorization',
            'Practice previous year questions',
            'Common mistakes to avoid during exams'
          ]
        }
      ];
    }

    notesContent.diagrams = [
      {
        title: 'Concept Flow',
        ascii: `
    ┌─────────────────┐
    │  ${topic || subject}  │
    └────────┬────────┘
             │
    ┌────────┴────────┐
    │                 │
┌───▼───┐      ┌─────▼─────┐
│Concept│      │Application│
│   A   │      │     B     │
└───────┘      └───────────┘
        `
      }
    ];

    notesContent.mindMap = `
${topic || subject}
├── Definition
│   ├── Core meaning
│   └── Key terms
├── Characteristics
│   ├── Feature 1
│   ├── Feature 2
│   └── Feature 3
├── Applications
│   ├── Real-world use
│   └── Academic importance
└── Exam Focus
    ├── Common questions
    └── Marking scheme
    `;

    setGeneratedNotes(notesContent);
    setStep('notes');
  };

  const generateQuiz = () => {
    const { subject, topic } = userProfile;
    
    const quiz = {
      mcqs: [
        {
          question: `What is the primary definition of ${topic || subject}?`,
          options: [
            'Option A: Correct definition',
            'Option B: Incorrect definition',
            'Option C: Partially correct',
            'Option D: Unrelated concept'
          ],
          answer: 'A',
          explanation: 'This is the standard definition as per curriculum.'
        },
        {
          question: `Which of the following is a key characteristic of ${topic || subject}?`,
          options: [
            'Option A: Characteristic 1',
            'Option B: Characteristic 2 (Correct)',
            'Option C: Unrelated feature',
            'Option D: Opposite characteristic'
          ],
          answer: 'B',
          explanation: 'This characteristic is fundamental to understanding the concept.'
        },
        {
          question: `In which scenario would you apply ${topic || subject}?`,
          options: [
            'Option A: Scenario 1',
            'Option B: Scenario 2',
            'Option C: Practical application (Correct)',
            'Option D: Unrelated situation'
          ],
          answer: 'C',
          explanation: 'This represents the most common practical application.'
        },
        {
          question: `What is the main advantage of understanding ${topic || subject}?`,
          options: [
            'Option A: Helps in advanced topics (Correct)',
            'Option B: Not useful',
            'Option C: Only for exams',
            'Option D: Memorization only'
          ],
          answer: 'A',
          explanation: 'Understanding this concept is crucial for mastering advanced topics.'
        },
        {
          question: `Which statement about ${topic || subject} is FALSE?`,
          options: [
            'Option A: True statement 1',
            'Option B: True statement 2',
            'Option C: False statement (Correct)',
            'Option D: True statement 3'
          ],
          answer: 'C',
          explanation: 'This statement contradicts the fundamental principles.'
        }
      ],
      shortQuestions: [
        `Define ${topic || subject} in your own words.`,
        `List three key characteristics of ${topic || subject}.`,
        `Explain one practical application of ${topic || subject}.`,
        `What are the common mistakes students make while studying ${topic || subject}?`,
        `How does ${topic || subject} relate to other concepts in ${subject}?`
      ],
      longQuestions: [
        `Explain ${topic || subject} in detail with examples and diagrams. (10 marks)`,
        `Discuss the importance and applications of ${topic || subject} in real-world scenarios. (15 marks)`,
        `Compare and contrast ${topic || subject} with related concepts. Provide examples. (12 marks)`
      ],
      previousYearStyle: [
        `[2024] Define ${topic || subject} and explain its significance. (5 marks)`,
        `[2023] Solve the following problem related to ${topic || subject}: [Problem statement] (8 marks)`,
        `[2022] Write short notes on: (a) ${topic || subject} (b) Related concept (10 marks)`
      ]
    };

    setQuizData(quiz);
    setStep('quiz');
  };

  const generateRevisionPlan = () => {
    const plan = {
      overview: 'Personalized revision plan based on Active Recall, Spaced Repetition, Pomodoro Technique, and Feynman Method',
      difficulty: difficultyRating || 'moderate',
      techniques: [
        {
          name: 'Active Recall',
          description: 'Test yourself without looking at notes',
          schedule: 'Daily practice sessions'
        },
        {
          name: 'Spaced Repetition',
          description: 'Review at increasing intervals',
          schedule: 'Days 1, 3, 7, 15, 30'
        },
        {
          name: 'Pomodoro Technique',
          description: '25 minutes study + 5 minutes break',
          schedule: '4 sessions per day'
        },
        {
          name: 'Feynman Method',
          description: 'Explain concepts in simple terms',
          schedule: 'Weekly practice'
        }
      ],
      weeklyPlan: [
        {
          week: 'Week 1',
          days: [
            { day: 'Day 1', activity: 'Initial learning - Read notes thoroughly (2 Pomodoro sessions)', recall: 'Write summary from memory' },
            { day: 'Day 2', activity: 'Practice MCQs and short questions (2 Pomodoro sessions)', recall: 'Self-quiz without notes' },
            { day: 'Day 3', activity: 'First revision - Review notes (1 Pomodoro)', recall: 'Explain to someone using Feynman method' },
            { day: 'Day 4', activity: 'Solve long questions (2 Pomodoro sessions)', recall: 'Create mind map from memory' },
            { day: 'Day 5', activity: 'Practice previous year questions', recall: 'Identify weak areas' },
            { day: 'Day 6', activity: 'Focus on weak areas (2 Pomodoro sessions)', recall: 'Re-test weak topics' },
            { day: 'Day 7', activity: 'Second revision - Quick review (1 Pomodoro)', recall: 'Complete practice test' }
          ]
        },
        {
          week: 'Week 2',
          days: [
            { day: 'Day 8-10', activity: 'Study other topics', recall: 'Brief review of this topic (10 mins daily)' },
            { day: 'Day 11', activity: 'Third revision session', recall: 'Active recall test' },
            { day: 'Day 12-14', activity: 'Continue other topics', recall: 'Quick flashcard review' }
          ]
        },
        {
          week: 'Week 3-4',
          days: [
            { day: 'Day 15', activity: 'Fourth revision - Spaced repetition', recall: 'Full topic test' },
            { day: 'Day 16-29', activity: 'Other topics with brief reviews', recall: 'Weekly quick tests' },
            { day: 'Day 30', activity: 'Final comprehensive revision', recall: 'Mock exam questions' }
          ]
        }
      ],
      tips: [
        'Start each session with a 2-minute review of previous day\'s learning',
        'Use active recall instead of passive reading',
        'Take proper breaks to avoid burnout',
        'Sleep well - memory consolidation happens during sleep',
        'Teach others - best way to identify gaps in understanding',
        'Create flashcards for quick revision',
        'Practice under timed conditions',
        'Review mistakes thoroughly'
      ]
    };

    setRevisionPlan(plan);
    setStep('revision');
  };

  const speakNotes = (language) => {
    if (!generatedNotes) return;
    
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      let textToSpeak = `${generatedNotes.title}. `;
      generatedNotes.sections.forEach(section => {
        textToSpeak += `${section.heading}. `;
        section.content.forEach(item => {
          textToSpeak += `${item}. `;
        });
      });

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      
      const voices = window.speechSynthesis.getVoices();
      let selectedVoice = null;

      if (language === 'Hindi' || language === 'Marathi' || language === 'Hinglish') {
        selectedVoice = voices.find(voice => voice.lang.includes('hi')) || 
                       voices.find(voice => voice.lang.includes('en-IN'));
      } else {
        selectedVoice = voices.find(voice => voice.lang.includes('en'));
      }

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in your browser');
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const exportAsText = () => {
    if (!generatedNotes) return;
    
    let text = `${generatedNotes.title}\n`;
    text += `Level: ${generatedNotes.level}\n`;
    text += `Style: ${generatedNotes.style}\n\n`;
    
    generatedNotes.sections.forEach(section => {
      text += `\n${section.heading}\n`;
      text += '='.repeat(section.heading.length) + '\n';
      section.content.forEach(item => {
        text += `• ${item}\n`;
      });
    });

    if (generatedNotes.mindMap) {
      text += `\n\nMind Map:\n${generatedNotes.mindMap}\n`;
    }

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedNotes.title.replace(/\s+/g, '_')}_notes.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportAsPDF = async () => {
    const element = document.getElementById('notes-content');
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 10;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    pdf.save(`${generatedNotes.title.replace(/\s+/g, '_')}_notes.pdf`);
  };

  const exportSummary = (type) => {
    if (!generatedNotes) return;
    
    let summary = '';
    if (type === 'one-page') {
      summary = `${generatedNotes.title} - Quick Reference\n\n`;
      summary += `Key Points:\n`;
      generatedNotes.sections.forEach(section => {
        summary += `\n${section.heading}:\n`;
        section.content.slice(0, 2).forEach(item => {
          summary += `• ${item.substring(0, 100)}...\n`;
        });
      });
    } else if (type === 'micro') {
      summary = `${generatedNotes.title}: `;
      const firstSection = generatedNotes.sections[0];
      if (firstSection && firstSection.content[0]) {
        summary += firstSection.content[0].substring(0, 150) + '...';
      }
    } else if (type === 'flashcards') {
      summary = `Flashcards for ${generatedNotes.title}\n\n`;
      generatedNotes.sections.forEach((section, idx) => {
        summary += `Card ${idx + 1}:\nQ: What is ${section.heading}?\nA: ${section.content[0]}\n\n`;
      });
    } else if (type === 'cheatsheet') {
      summary = `${generatedNotes.title} - Cheat Sheet\n\n`;
      generatedNotes.sections.forEach(section => {
        summary += `${section.heading}: ${section.content[0]}\n`;
      });
    }

    const blob = new Blob([summary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedNotes.title.replace(/\s+/g, '_')}_${type}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetApp = () => {
    setStep('welcome');
    setGeneratedNotes(null);
    setQuizData(null);
    setRevisionPlan(null);
    setDifficultyRating('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
            📚 Smart Study Assistant
          </h1>
          <p className="text-gray-600">Your Personalized Learning Companion</p>
        </header>

        {step === 'welcome' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">🎓</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to Your Study Assistant!</h2>
              <p className="text-gray-600">Please share your academic level, subject, and preferred language for notes.</p>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Academic Level <span className="text-red-500">*</span>
                </label>
                <select
                  value={userProfile.academicLevel}
                  onChange={(e) => setUserProfile({...userProfile, academicLevel: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  required
                >
                  <option value="">Select your level</option>
                  <option value="Class 6-8">Class 6-8 (Middle School)</option>
                  <option value="Class 9-10">Class 9-10 (High School)</option>
                  <option value="Class 11-12">Class 11-12 (Senior Secondary)</option>
                  <option value="Undergraduate">Undergraduate (College)</option>
                  <option value="Postgraduate">Postgraduate (Masters/PhD)</option>
                  <option value="Competitive Exams">Competitive Exams (JEE/NEET/UPSC)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={userProfile.subject}
                  onChange={(e) => setUserProfile({...userProfile, subject: e.target.value})}
                  placeholder="e.g., Mathematics, Physics, History"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Topic (Optional)
                </label>
                <input
                  type="text"
                  value={userProfile.topic}
                  onChange={(e) => setUserProfile({...userProfile, topic: e.target.value})}
                  placeholder="e.g., Quadratic Equations, Newton's Laws"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Preferred Language <span className="text-red-500">*</span>
                </label>
                <select
                  value={userProfile.language}
                  onChange={(e) => setUserProfile({...userProfile, language: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  required
                >
                  <option value="">Select language</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi (हिंदी)</option>
                  <option value="Marathi">Marathi (मराठी)</option>
                  <option value="Hinglish">Hinglish (Hindi + English)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Note Style
                </label>
                <select
                  value={userProfile.noteStyle}
                  onChange={(e) => setUserProfile({...userProfile, noteStyle: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                >
                  <option value="detailed">Detailed (Comprehensive)</option>
                  <option value="bullet">Bullet Points (Concise)</option>
                  <option value="quick">Quick Revision</option>
                  <option value="exam-ready">Exam-Ready Notes</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-105 shadow-lg"
              >
                Continue →
              </button>
            </form>
          </div>
        )}

        {step === 'options' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">What would you like to do?</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-2 border-blue-200">
                <h3 className="font-bold text-lg mb-2">📝 Your Profile</h3>
                <p className="text-sm text-gray-700"><strong>Level:</strong> {userProfile.academicLevel}</p>
                <p className="text-sm text-gray-700"><strong>Subject:</strong> {userProfile.subject}</p>
                {userProfile.topic && <p className="text-sm text-gray-700"><strong>Topic:</strong> {userProfile.topic}</p>}
                <p className="text-sm text-gray-700"><strong>Language:</strong> {userProfile.language}</p>
                <p className="text-sm text-gray-700"><strong>Style:</strong> {userProfile.noteStyle}</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border-2 border-purple-200">
                <h3 className="font-bold text-lg mb-2">💡 Quick Tips</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>✓ Generate structured notes</li>
                  <li>✓ Practice with quizzes</li>
                  <li>✓ Listen to audio notes</li>
                  <li>✓ Get revision plans</li>
                  <li>✓ Export in multiple formats</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <button
                onClick={generateNotes}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-6 rounded-xl hover:from-green-600 hover:to-green-700 transition transform hover:scale-105 shadow-lg"
              >
                <div className="text-3xl mb-2">📖</div>
                Generate Notes
              </button>

              <button
                onClick={generateQuiz}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold py-6 rounded-xl hover:from-orange-600 hover:to-orange-700 transition transform hover:scale-105 shadow-lg"
              >
                <div className="text-3xl mb-2">❓</div>
                Take Quiz
              </button>

              <button
                onClick={() => setStep('revision-setup')}
                className="bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold py-6 rounded-xl hover:from-purple-600 hover:to-purple-700 transition transform hover:scale-105 shadow-lg"
              >
                <div className="text-3xl mb-2">📅</div>
                Revision Plan
              </button>
            </div>

            <button
              onClick={resetApp}
              className="w-full mt-6 bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-300 transition"
            >
              ← Change Profile
            </button>
          </div>
        )}

        {step === 'notes' && generatedNotes && (
          <div className="space-y-6">
            <div id="notes-content" className="bg-white rounded-2xl shadow-xl p-8">
              <div className="border-b-4 border-blue-500 pb-4 mb-6">
                <h2 className="text-3xl font-bold text-gray-800">{generatedNotes.title}</h2>
                <div className="flex gap-4 mt-2 text-sm text-gray-600">
                  <span className="bg-blue-100 px-3 py-1 rounded-full">Level: {generatedNotes.level}</span>
                  <span className="bg-purple-100 px-3 py-1 rounded-full">Style: {generatedNotes.style}</span>
                  <span className="bg-green-100 px-3 py-1 rounded-full">Language: {generatedNotes.language}</span>
                </div>
              </div>

              {generatedNotes.sections.map((section, idx) => (
                <div key={idx} className="mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
                      {idx + 1}
                    </span>
                    {section.heading}
                  </h3>
                  <div className="ml-11 space-y-2">
                    {section.content.map((item, itemIdx) => (
                      <p key={itemIdx} className="text-gray-700 leading-relaxed">
                        {generatedNotes.style === 'bullet' || generatedNotes.style === 'quick' || generatedNotes.style === 'exam-ready' ? '• ' : ''}
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {generatedNotes.diagrams && generatedNotes.diagrams.length > 0 && (
                <div className="mt-8 bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Visual Representation</h3>
                  {generatedNotes.diagrams.map((diagram, idx) => (
                    <div key={idx} className="mb-4">
                      <h4 className="font-semibold text-gray-700 mb-2">{diagram.title}</h4>
                      <pre className="bg-white p-4 rounded-lg border-2 border-gray-200 overflow-x-auto text-sm">
                        {diagram.ascii}
                      </pre>
                    </div>
                  ))}
                </div>
              )}

              {generatedNotes.mindMap && (
                <div className="mt-8 bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">🧠 Mind Map</h3>
                  <pre className="bg-white p-4 rounded-lg border-2 border-purple-200 overflow-x-auto text-sm font-mono">
                    {generatedNotes.mindMap}
                  </pre>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">🎧 Audio Notes</h3>
              <p className="text-gray-600 mb-4">Listen to your notes in your preferred language:</p>
              
              <div className="flex flex-wrap gap-3 mb-4">
                <button
                  onClick={() => {
                    setUserProfile({...userProfile, audioLanguage: 'English'});
                    saveUserProfile({...userProfile, audioLanguage: 'English'});
                    speakNotes('English');
                  }}
                  disabled={isSpeaking}
                  className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  🔊 English
                </button>
                <button
                  onClick={() => {
                    setUserProfile({...userProfile, audioLanguage: 'Hindi'});
                    saveUserProfile({...userProfile, audioLanguage: 'Hindi'});
                    speakNotes('Hindi');
                  }}
                  disabled={isSpeaking}
                  className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  🔊 Hindi
                </button>
                <button
                  onClick={() => {
                    setUserProfile({...userProfile, audioLanguage: 'Marathi'});
                    saveUserProfile({...userProfile, audioLanguage: 'Marathi'});
                    speakNotes('Marathi');
                  }}
                  disabled={isSpeaking}
                  className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  🔊 Marathi
                </button>
                <button
                  onClick={() => {
                    setUserProfile({...userProfile, audioLanguage: 'Hinglish'});
                    saveUserProfile({...userProfile, audioLanguage: 'Hinglish'});
                    speakNotes('Hinglish');
                  }}
                  disabled={isSpeaking}
                  className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  🔊 Hinglish
                </button>
                {isSpeaking && (
                  <button
                    onClick={stopSpeaking}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition"
                  >
                    ⏹️ Stop
                  </button>
                )}
              </div>
              {isSpeaking && (
                <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-3 text-blue-700 text-sm">
                  🎵 Playing audio notes...
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">💾 Export Options</h3>
              <div className="grid md:grid-cols-3 gap-3">
                <button
                  onClick={exportAsText}
                  className="bg-gray-700 text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition"
                >
                  📄 Text File
                </button>
                <button
                  onClick={exportAsPDF}
                  className="bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition"
                >
                  📕 PDF
                </button>
                <button
                  onClick={() => exportSummary('one-page')}
                  className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  📋 1-Page Summary
                </button>
                <button
                  onClick={() => exportSummary('micro')}
                  className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition"
                >
                  ⚡ 50-Word Summary
                </button>
                <button
                  onClick={() => exportSummary('flashcards')}
                  className="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition"
                >
                  🎴 Flashcards
                </button>
                <button
                  onClick={() => exportSummary('cheatsheet')}
                  className="bg-orange-600 text-white px-4 py-3 rounded-lg hover:bg-orange-700 transition"
                >
                  📝 Cheat Sheet
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep('options')}
                className="flex-1 bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-300 transition"
              >
                ← Back to Options
              </button>
              <button
                onClick={generateQuiz}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold py-3 rounded-lg hover:from-orange-600 hover:to-orange-700 transition"
              >
                Take Quiz →
              </button>
            </div>
          </div>
        )}

        {step === 'quiz' && quizData && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-orange-500 pb-4">
                ❓ Practice Quiz
              </h2>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-lg mr-3">MCQs</span>
                  Multiple Choice Questions
                </h3>
                {quizData.mcqs.map((mcq, idx) => (
                  <div key={idx} className="mb-6 bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
                    <p className="font-semibold text-gray-800 mb-3">
                      Q{idx + 1}. {mcq.question}
                    </p>
                    <div className="space-y-2 mb-3">
                      {mcq.options.map((option, optIdx) => (
                        <div key={optIdx} className="bg-white p-3 rounded-lg border border-gray-200">
                          {option}
                        </div>
                      ))}
                    </div>
                    <div className="bg-green-50 border-2 border-green-200 rounded-lg p-3">
                      <p className="text-green-800 font-semibold">✓ Correct Answer: {mcq.answer}</p>
                      <p className="text-green-700 text-sm mt-1">{mcq.explanation}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-lg mr-3">Short</span>
                  Short Answer Questions
                </h3>
                <div className="space-y-3">
                  {quizData.shortQuestions.map((q, idx) => (
                    <div key={idx} className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                      <p className="text-gray-800">Q{idx + 1}. {q}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="bg-purple-500 text-white px-3 py-1 rounded-lg mr-3">Long</span>
                  Long Answer Questions
                </h3>
                <div className="space-y-3">
                  {quizData.longQuestions.map((q, idx) => (
                    <div key={idx} className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                      <p className="text-gray-800">Q{idx + 1}. {q}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-lg mr-3">PYQ</span>
                  Previous Year Style Questions
                </h3>
                <div className="space-y-3">
                  {quizData.previousYearStyle.map((q, idx) => (
                    <div key={idx} className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
                      <p className="text-gray-800">{q}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep('options')}
                className="flex-1 bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-300 transition"
              >
                ← Back to Options
              </button>
              <button
                onClick={() => setStep('revision-setup')}
                className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-purple-600 hover:to-purple-700 transition"
              >
                Get Revision Plan →
              </button>
            </div>
          </div>
        )}

        {step === 'revision-setup' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Rate Your Understanding</h2>
            <p className="text-gray-600 text-center mb-6">
              This helps us create a personalized revision plan for you
            </p>

            <div className="space-y-4">
              <button
                onClick={() => {
                  setDifficultyRating('easy');
                  generateRevisionPlan();
                }}
                className="w-full bg-green-100 border-2 border-green-500 text-green-800 font-semibold py-6 rounded-xl hover:bg-green-200 transition"
              >
                <div className="text-3xl mb-2">😊</div>
                <div className="text-lg">Easy - I understand well</div>
                <div className="text-sm">Less frequent revisions needed</div>
              </button>

              <button
                onClick={() => {
                  setDifficultyRating('moderate');
                  generateRevisionPlan();
                }}
                className="w-full bg-yellow-100 border-2 border-yellow-500 text-yellow-800 font-semibold py-6 rounded-xl hover:bg-yellow-200 transition"
              >
                <div className="text-3xl mb-2">🤔</div>
                <div className="text-lg">Moderate - Need some practice</div>
                <div className="text-sm">Regular revision schedule</div>
              </button>

              <button
                onClick={() => {
                  setDifficultyRating('hard');
                  generateRevisionPlan();
                }}
                className="w-full bg-red-100 border-2 border-red-500 text-red-800 font-semibold py-6 rounded-xl hover:bg-red-200 transition"
              >
                <div className="text-3xl mb-2">😰</div>
                <div className="text-lg">Hard - Need more focus</div>
                <div className="text-sm">Intensive revision plan</div>
              </button>
            </div>

            <button
              onClick={() => setStep('options')}
              className="w-full mt-6 bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-300 transition"
            >
              ← Back
            </button>
          </div>
        )}

        {step === 'revision' && revisionPlan && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b-4 border-purple-500 pb-4">
                📅 Your Personalized Revision Plan
              </h2>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl mb-6">
                <p className="text-gray-700 text-lg">{revisionPlan.overview}</p>
                <p className="text-purple-700 font-semibold mt-2">
                  Difficulty Level: <span className="capitalize">{revisionPlan.difficulty}</span>
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">🎯 Learning Techniques</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {revisionPlan.techniques.map((technique, idx) => (
                    <div key={idx} className="bg-blue-50 p-5 rounded-xl border-2 border-blue-200">
                      <h4 className="font-bold text-blue-800 mb-2">{technique.name}</h4>
                      <p className="text-gray-700 text-sm mb-2">{technique.description}</p>
                      <p className="text-blue-600 text-sm font-semibold">📆 {technique.schedule}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">📆 Weekly Schedule</h3>
                {revisionPlan.weeklyPlan.map((week, idx) => (
                  <div key={idx} className="mb-6">
                    <h4 className="text-xl font-bold text-purple-700 mb-3 bg-purple-100 px-4 py-2 rounded-lg">
                      {week.week}
                    </h4>
                    <div className="space-y-3">
                      {week.days.map((day, dayIdx) => (
                        <div key={dayIdx} className="bg-gray-50 p-4 rounded-lg border-l-4 border-purple-500">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-bold text-gray-800">{day.day}</span>
                            <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full">
                              Active Recall
                            </span>
                          </div>
                          <p className="text-gray-700 mb-1">
                            <strong>Activity:</strong> {day.activity}
                          </p>
                          <p className="text-purple-700">
                            <strong>Recall Practice:</strong> {day.recall}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">💡 Pro Tips for Success</h3>
                <ul className="space-y-2">
                  {revisionPlan.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-600 mr-2 text-xl">✓</span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep('options')}
                className="flex-1 bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-300 transition"
              >
                ← Back to Options
              </button>
              <button
                onClick={resetApp}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition"
              >
                🏠 Start New Session
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
