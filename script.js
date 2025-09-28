// AI Interview Assistant - Main Application
class InterviewAssistant {
    constructor() {
        this.candidateInfo = null;
        this.jobDescription = null;
        this.generatedQuestions = [];
        this.currentQuestionIndex = 0;
        this.transcript = [];
        this.isInterviewActive = false;
        this.isRecording = false;
        this.recognition = null;
        this.synthesis = null;
        this.uploadedResumeText = null;
        this.silenceTimer = null;
        this.consecutiveFollowUps = 0;
        this.maxFollowUps = CONFIG.MAX_FOLLOW_UPS;
        
        this.initializeElements();
        this.initializeSpeechServices();
        this.bindEvents();
    }

    // ==================== INITIALIZATION ====================
    
    initializeElements() {
        // Sections
        this.setupSection = document.getElementById('setup-section');
        this.questionsSection = document.getElementById('questions-section');
        this.interviewSection = document.getElementById('interview-section');
        this.resultsSection = document.getElementById('results-section');
        
        // Form elements
        this.candidateNameInput = document.getElementById('candidate-name');
        this.candidateResumeInput = document.getElementById('candidate-resume');
        this.jobDescriptionInput = document.getElementById('job-description');
        
        // Buttons
        this.generateQuestionsBtn = document.getElementById('generate-questions');
        this.startInterviewBtn = document.getElementById('start-interview');
        this.regenerateQuestionsBtn = document.getElementById('regenerate-questions');
        this.askQuestionBtn = document.getElementById('ask-question');
        this.nextQuestionBtn = document.getElementById('next-question');
        this.pauseInterviewBtn = document.getElementById('pause-interview');
        this.endInterviewBtn = document.getElementById('end-interview');
        this.downloadTranscriptBtn = document.getElementById('download-transcript');
        this.newInterviewBtn = document.getElementById('new-interview');
        
        // File upload elements
        this.fileUploadArea = document.getElementById('file-upload-area');
        this.resumeFileInput = document.getElementById('resume-file');
        this.browseFilesBtn = document.getElementById('browse-files');
        this.uploadStatus = document.getElementById('upload-status');
        this.resumePreview = document.getElementById('resume-preview');
        this.removeFileBtn = document.getElementById('remove-file');
        this.toggleManualInputBtn = document.getElementById('toggle-manual-input');
        this.manualInput = document.getElementById('manual-input');
        
        // Avatar elements
        this.interviewerSvg = document.querySelector('.interviewer-svg');
        this.avatarStatusText = document.getElementById('avatar-status-text');
        
        // Display elements
        this.questionsList = document.getElementById('questions-list');
        this.currentQuestionText = document.getElementById('current-question-text');
        this.interviewStatus = document.getElementById('interview-status');
        this.transcriptContainer = document.getElementById('transcript');
        this.fullTranscript = document.getElementById('full-transcript');
    }

    initializeSpeechServices() {
        // Initialize Azure Speech Services
        if (typeof SpeechSynthesisUtterance !== 'undefined') {
            this.synthesis = window.speechSynthesis;
        }
        
        // Initialize Speech Recognition
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.lang = 'en-US';
            
            this.recognition.onresult = (event) => this.handleSpeechResult(event);
            this.recognition.onerror = (event) => this.handleSpeechError(event);
            this.recognition.onend = () => this.handleSpeechEnd();
        }
    }

    bindEvents() {
        // Main interview events
        this.generateQuestionsBtn.addEventListener('click', () => this.generateQuestions());
        this.startInterviewBtn.addEventListener('click', () => this.startInterview());
        this.regenerateQuestionsBtn.addEventListener('click', () => this.generateQuestions());
        this.askQuestionBtn.addEventListener('click', () => this.askCurrentQuestion());
        this.nextQuestionBtn.addEventListener('click', () => this.nextQuestion());
        this.pauseInterviewBtn.addEventListener('click', () => this.pauseInterview());
        this.endInterviewBtn.addEventListener('click', () => this.endInterview());
        this.downloadTranscriptBtn.addEventListener('click', () => this.downloadTranscript());
        this.newInterviewBtn.addEventListener('click', () => this.startNewInterview());
        
        // File upload event listeners
        this.browseFilesBtn.addEventListener('click', () => this.resumeFileInput.click());
        this.resumeFileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        this.removeFileBtn.addEventListener('click', () => this.removeFile());
        this.toggleManualInputBtn.addEventListener('click', () => this.toggleManualInput());
        
        // Drag and drop functionality
        this.fileUploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.fileUploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.fileUploadArea.addEventListener('drop', (e) => this.handleDrop(e));
    }

    // ==================== QUESTION GENERATION ====================
    
    async generateQuestions() {
        const candidateName = this.candidateNameInput.value.trim();
        const candidateResume = this.getResumeText();
        const jobDescription = this.jobDescriptionInput.value.trim();

        if (!candidateName || !candidateResume || !jobDescription) {
            this.showError('Please fill in all fields before generating questions.');
            return;
        }

        this.candidateInfo = { name: candidateName, resume: candidateResume };
        this.jobDescription = jobDescription;

        this.showLoading(this.generateQuestionsBtn, 'Generating Questions...');

        try {
            const questions = await this.callOpenRouterAPI(candidateName, candidateResume, jobDescription);
            this.generatedQuestions = questions;
            this.showSection('interview-section');
            this.showSuccess('Questions generated successfully! Starting interview...');
            
            // Automatically start the interview after a short delay
            setTimeout(() => {
                this.startInterview();
            }, 2000);
        } catch (error) {
            this.showError(`Failed to generate questions: ${error.message}`);
        } finally {
            this.hideLoading(this.generateQuestionsBtn, 'Generate Interview Questions');
        }
    }

    async callOpenRouterAPI(candidateName, candidateResume, jobDescription) {
        // Validate API configuration
        if (!CONFIG.LLM_KEY || CONFIG.LLM_KEY === 'your_openrouter_api_key') {
            throw new Error('OpenRouter API key not configured. Please check your configuration.');
        }

        if (!CONFIG.OPENROUTER_API_URL) {
            throw new Error('OpenRouter API URL not configured.');
        }

        const prompt = `
You are an expert interviewer. Generate exactly 10 relevant interview questions based on the following information:

CANDIDATE NAME: ${candidateName}

CANDIDATE RESUME:
${candidateResume}

JOB DESCRIPTION:
${jobDescription}

Generate a mix of:
- Technical questions relevant to the role
- Behavioral questions based on their experience
- Situational questions
- Questions about their specific background
- Cultural fit questions

Format your response as a JSON array of objects, where each object has:
- "question": the interview question
- "type": the question type (technical, behavioral, situational, cultural_fit, experience_based)
- "follow_up": a suggested follow-up question if needed

Example format:
[
  {
    "question": "Can you tell me about a challenging project you worked on?",
    "type": "behavioral",
    "follow_up": "How did you handle the most difficult aspect of that project?"
  }
]

Return ONLY the JSON array, no other text.
        `;

        try {
            const response = await fetch(CONFIG.OPENROUTER_API_URL, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${CONFIG.LLM_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': window.location.origin,
                    'X-Title': 'AI Interview Assistant'
                },
                body: JSON.stringify({
                    model: CONFIG.MODEL_NAME,
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    max_tokens: 2000,
                    temperature: 0.7
                })
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`OpenRouter API request failed: ${response.status} ${response.statusText}. ${errorText}`);
            }

            const data = await response.json();
            
            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                throw new Error('Invalid response format from OpenRouter API');
            }

            const content = data.choices[0].message.content;
            
            if (!content) {
                throw new Error('Empty response from OpenRouter API');
            }
            
            try {
                const questions = JSON.parse(content);
                
                // Validate questions format
                if (!Array.isArray(questions)) {
                    throw new Error('Response is not an array');
                }
                
                if (questions.length === 0) {
                    throw new Error('No questions generated');
                }
                
                // Validate each question
                for (let i = 0; i < questions.length; i++) {
                    const question = questions[i];
                    if (!question.question || !question.type) {
                        throw new Error(`Invalid question format at index ${i}`);
                    }
                }
                
                return questions;
            } catch (parseError) {
                // If JSON parsing fails, try to extract JSON from the response
                const jsonMatch = content.match(/\[[\s\S]*\]/);
                if (jsonMatch) {
                    return JSON.parse(jsonMatch[0]);
                }
                throw new Error(`Failed to parse questions from API response: ${parseError.message}`);
            }
        } catch (error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('Network error: Unable to connect to OpenRouter API. Please check your internet connection.');
            }
            throw error;
        }
    }

    // ==================== INTERVIEW FLOW ====================
    
    startInterview() {
        this.isInterviewActive = true;
        this.currentQuestionIndex = 0;
        this.transcript = [];
        this.silenceTimer = null;
        this.updateInterviewStatus('Interview starting...');
        this.updateCurrentQuestion();
        
        // Start with greeting and job information
        this.greetCandidate();
    }

    async greetCandidate() {
        const greeting = `Hello ${this.candidateInfo.name}! Welcome to your interview. I'll be conducting this interview today. The position we're discussing is for the role described in the job description. Let's begin with our first question.`;
        
        this.addToTranscript('Interviewer', greeting);
        
        // Set avatar to speaking state
        this.setAvatarState('speaking');
        this.updateAvatarStatus('Greeting you...');
        
        await this.speakText(greeting);
        
        // Set avatar to neutral state
        this.setAvatarState('neutral');
        this.updateAvatarStatus('Ready to start');
        
        // Automatically start asking the first question
        setTimeout(() => {
            this.askCurrentQuestion();
        }, 1000);
    }

    async askCurrentQuestion() {
        if (!this.isInterviewActive || this.currentQuestionIndex >= this.generatedQuestions.length) {
            this.endInterview();
            return;
        }

        const question = this.generatedQuestions[this.currentQuestionIndex];
        this.currentQuestionText.textContent = question.question;
        
        // Add to transcript
        this.addToTranscript('Interviewer', question.question);
        
        // Set avatar to speaking state
        this.setAvatarState('speaking');
        this.updateAvatarStatus('Asking question...');
        
        // Speak the question
        await this.speakText(question.question);
        
        // Set avatar to listening state
        this.setAvatarState('listening');
        this.updateAvatarStatus('Listening to your response...');
        
        // Start recording candidate response
        this.startRecording();
        
        // Set up silence timer for 12 seconds
        this.setupSilenceTimer();
        
        this.updateInterviewStatus('Listening for candidate response...');
    }

    setupSilenceTimer() {
        // Clear any existing timer
        if (this.silenceTimer) {
            clearTimeout(this.silenceTimer);
        }
        
        // Set timer for silence timeout
        this.silenceTimer = setTimeout(() => {
            if (this.isInterviewActive) {
                this.addToTranscript('System', 'No response detected - moving to next question');
                this.nextQuestion();
            }
        }, CONFIG.SILENCE_TIMEOUT);
    }

    nextQuestion() {
        this.stopRecording();
        
        // Clear silence timer
        if (this.silenceTimer) {
            clearTimeout(this.silenceTimer);
            this.silenceTimer = null;
        }
        
        if (this.currentQuestionIndex < this.generatedQuestions.length - 1) {
            this.currentQuestionIndex++;
            this.updateCurrentQuestion();
            this.updateInterviewStatus('Moving to next question...');
            
            // Automatically ask the next question after a short delay
            setTimeout(() => {
                this.askCurrentQuestion();
            }, 1500);
        } else {
            this.endInterview();
        }
    }

    updateCurrentQuestion() {
        if (this.currentQuestionIndex < this.generatedQuestions.length) {
            const question = this.generatedQuestions[this.currentQuestionIndex];
            this.currentQuestionText.textContent = question.question;
        }
    }

    pauseInterview() {
        this.stopRecording();
        this.isInterviewActive = false;
        
        // Clear silence timer
        if (this.silenceTimer) {
            clearTimeout(this.silenceTimer);
            this.silenceTimer = null;
        }
        
        this.updateInterviewStatus('Interview paused');
    }

    endInterview() {
        this.stopRecording();
        this.isInterviewActive = false;
        
        // Clear silence timer
        if (this.silenceTimer) {
            clearTimeout(this.silenceTimer);
            this.silenceTimer = null;
        }
        
        this.showSection('results-section');
        this.displayFullTranscript();
        this.updateInterviewStatus('Interview completed');
    }

    // ==================== SPEECH PROCESSING ====================
    
    async speakText(text) {
        return new Promise((resolve) => {
            if (this.synthesis) {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.rate = 0.9;
                utterance.pitch = 1;
                utterance.volume = 1;
                
                utterance.onend = () => resolve();
                this.synthesis.speak(utterance);
            } else {
                // Fallback if speech synthesis is not available
                setTimeout(resolve, 1000);
            }
        });
    }

    startRecording() {
        if (this.recognition && !this.isRecording) {
            this.isRecording = true;
            this.recognition.start();
        }
    }

    stopRecording() {
        if (this.recognition && this.isRecording) {
            this.isRecording = false;
            this.recognition.stop();
        }
    }

    handleSpeechResult(event) {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
                finalTranscript += transcript;
            } else {
                interimTranscript += transcript;
            }
        }

        if (finalTranscript) {
            // Clear silence timer when candidate responds
            if (this.silenceTimer) {
                clearTimeout(this.silenceTimer);
                this.silenceTimer = null;
            }
            
            this.addToTranscript('Candidate', finalTranscript);
            
            // Let AI analyze the response and decide what to do
            this.analyzeCandidateResponse(finalTranscript);
        }
    }

    handleSpeechError(event) {
        console.error('Speech recognition error:', event.error);
        this.showError(`Speech recognition error: ${event.error}`);
        this.isRecording = false;
    }

    handleSpeechEnd() {
        this.isRecording = false;
    }

    // ==================== AI ANALYSIS ====================
    
    async analyzeCandidateResponse(response) {
        this.updateInterviewStatus('Analyzing your response...');
        this.setAvatarState('thinking');
        this.updateAvatarStatus('Processing your answer...');
        
        // Check if this is a very short or unclear response that might cause loops
        if (response.trim().length < 10) {
            this.addToTranscript('System', 'Short response detected - asking for more detail');
            this.setAvatarState('speaking');
            this.updateAvatarStatus('Asking for more detail...');
            await this.speakText("Could you please provide a bit more detail about that?");
            this.setAvatarState('listening');
            this.updateAvatarStatus('Waiting for more detail...');
            this.startRecording();
            this.setupSilenceTimer();
            return;
        }
        
        try {
            const analysis = await this.callOpenRouterForAnalysis(response);
            await this.handleAIResponse(analysis);
        } catch (error) {
            console.error('Error analyzing response:', error);
            this.showError('Failed to analyze response. Moving to next question.');
            setTimeout(() => {
                this.nextQuestion();
            }, 2000);
        }
    }

    async callOpenRouterForAnalysis(candidateResponse) {
        // Validate API configuration
        if (!CONFIG.LLM_KEY || CONFIG.LLM_KEY === 'your_openrouter_api_key') {
            throw new Error('OpenRouter API key not configured. Please check your configuration.');
        }

        const currentQuestion = this.generatedQuestions[this.currentQuestionIndex];
        const interviewContext = this.transcript.slice(-5).map(entry => `${entry.speaker}: ${entry.text}`).join('\n');
        
        const prompt = `
You are an expert interviewer conducting a live interview. Analyze the candidate's response and decide what to do next.

IMPORTANT RULES:
1. After the interviewer speaks, the system will ALWAYS wait for the candidate's response before moving to the next question.
2. Only use "next_question" action if the candidate has given a complete, satisfactory answer.
3. Be decisive - avoid asking multiple follow-up questions for the same response.
4. If the response is adequate (even if not perfect), consider moving to next question.
5. Maximum 2 follow-up questions per response to prevent loops.

INTERVIEW CONTEXT:
Current Question: ${currentQuestion.question}
Question Type: ${currentQuestion.type}
Question Number: ${this.currentQuestionIndex + 1} of ${this.generatedQuestions.length}

RECENT CONVERSATION:
${interviewContext}

CANDIDATE'S RESPONSE: "${candidateResponse}"

Based on the candidate's response, decide what to do next. Consider:
1. Is the response complete and satisfactory? (Only then use "next_question")
2. Does the candidate need clarification or want to repeat a question?
3. Should you ask ONE follow-up question? (Be decisive)
4. Is the candidate asking to go back to a previous question?
5. Is the response adequate enough to move on?

Respond with ONLY a JSON object in this exact format:
{
  "action": "next_question|repeat_current|go_back|follow_up|clarify",
  "reason": "Brief explanation of why this action was chosen",
  "response": "What the interviewer should say to the candidate",
  "follow_up_question": "Optional follow-up question if action is 'follow_up'"
}

Examples:
- If response is complete and good: {"action": "next_question", "reason": "Complete answer provided", "response": "Thank you for that detailed response. Let's move on to the next question."}
- If candidate asks to repeat: {"action": "repeat_current", "reason": "Candidate requested repetition", "response": "Of course, let me repeat that question for you."}
- If response is incomplete but has some content: {"action": "next_question", "reason": "Adequate response provided", "response": "Thank you for sharing that. Let's move on to the next question."}
- If response is very incomplete: {"action": "follow_up", "reason": "Answer needs more detail", "response": "That's a good start. Can you tell me more about...", "follow_up_question": "Can you provide a specific example of when you demonstrated this skill?"}
- If candidate asks to go back: {"action": "go_back", "reason": "Candidate requested previous question", "response": "Sure, let me ask you the first question again."}
- If response is unclear: {"action": "clarify", "reason": "Response needs clarification", "response": "I'd like to understand better. Can you elaborate on that point?"}

Return ONLY the JSON object, no other text.
        `;

        try {
            const response = await fetch(CONFIG.OPENROUTER_API_URL, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${CONFIG.LLM_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': window.location.origin,
                    'X-Title': 'AI Interview Assistant'
                },
                body: JSON.stringify({
                    model: CONFIG.MODEL_NAME,
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    max_tokens: 500,
                    temperature: 0.7
                })
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`OpenRouter API request failed: ${response.status} ${response.statusText}. ${errorText}`);
            }

            const data = await response.json();
            
            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                throw new Error('Invalid response format from OpenRouter API');
            }

            const content = data.choices[0].message.content;
            
            if (!content) {
                throw new Error('Empty response from OpenRouter API');
            }
            
            try {
                const analysis = JSON.parse(content);
                
                // Validate analysis format
                if (!analysis.action || !analysis.reason || !analysis.response) {
                    throw new Error('Invalid analysis format - missing required fields');
                }
                
                const validActions = ['next_question', 'repeat_current', 'go_back', 'follow_up', 'clarify'];
                if (!validActions.includes(analysis.action)) {
                    throw new Error(`Invalid action: ${analysis.action}`);
                }
                
                return analysis;
            } catch (parseError) {
                // If JSON parsing fails, try to extract JSON from the response
                const jsonMatch = content.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    return JSON.parse(jsonMatch[0]);
                }
                throw new Error(`Failed to parse AI analysis response: ${parseError.message}`);
            }
        } catch (error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('Network error: Unable to connect to OpenRouter API. Please check your internet connection.');
            }
            throw error;
        }
    }

    async handleAIResponse(analysis) {
        this.addToTranscript('System', `AI Analysis: ${analysis.reason}`);
        
        // Check for loop prevention
        if (analysis.action === 'follow_up' || analysis.action === 'clarify') {
            this.consecutiveFollowUps++;
            if (this.consecutiveFollowUps >= this.maxFollowUps) {
                this.addToTranscript('System', 'Maximum follow-ups reached - moving to next question');
                this.setAvatarState('speaking');
                this.updateAvatarStatus('Moving to next question...');
                await this.speakText("Thank you for your response. Let's move on to the next question.");
                this.consecutiveFollowUps = 0;
                setTimeout(() => {
                    this.nextQuestion();
                }, 1500);
                return;
            }
        } else {
            // Reset counter when moving to next question or other actions
            this.consecutiveFollowUps = 0;
        }
        
        // Set avatar to speaking state
        this.setAvatarState('speaking');
        this.updateAvatarStatus('Responding...');
        
        // Speak the AI's response
        await this.speakText(analysis.response);
        
        // Handle the action
        switch (analysis.action) {
            case 'next_question':
                // For next_question, we should wait for candidate's response first
                this.setAvatarState('listening');
                this.updateAvatarStatus('Waiting for your response...');
                this.startRecording();
                this.setupSilenceTimer();
                this.updateInterviewStatus('Listening for your response...');
                break;
                
            case 'repeat_current':
                this.setAvatarState('listening');
                this.updateAvatarStatus('Repeating question...');
                setTimeout(async () => {
                    await this.askCurrentQuestion();
                }, 1500);
                break;
                
            case 'go_back':
                this.currentQuestionIndex = 0;
                this.setAvatarState('listening');
                this.updateAvatarStatus('Going back to first question...');
                setTimeout(async () => {
                    this.updateCurrentQuestion();
                    await this.askCurrentQuestion();
                }, 1500);
                break;
                
            case 'follow_up':
                if (analysis.follow_up_question) {
                    this.addToTranscript('Interviewer', analysis.follow_up_question);
                    this.setAvatarState('listening');
                    this.updateAvatarStatus('Asking follow-up question...');
                    await this.speakText(analysis.follow_up_question);
                    this.startRecording();
                    this.setupSilenceTimer();
                    this.updateInterviewStatus('Listening for your response...');
                } else {
                    // If no follow-up question, wait for candidate response
                    this.setAvatarState('listening');
                    this.updateAvatarStatus('Waiting for your response...');
                    this.startRecording();
                    this.setupSilenceTimer();
                    this.updateInterviewStatus('Listening for your response...');
                }
                break;
                
            case 'clarify':
                this.setAvatarState('listening');
                this.updateAvatarStatus('Waiting for clarification...');
                this.startRecording();
                this.setupSilenceTimer();
                this.updateInterviewStatus('Listening for your response...');
                break;
                
            default:
                // Default case: wait for candidate response
                this.setAvatarState('listening');
                this.updateAvatarStatus('Waiting for your response...');
                this.startRecording();
                this.setupSilenceTimer();
                this.updateInterviewStatus('Listening for your response...');
        }
    }

    // ==================== TRANSCRIPT MANAGEMENT ====================
    
    addToTranscript(speaker, text) {
        const timestamp = new Date().toLocaleTimeString();
        const entry = {
            timestamp,
            speaker,
            text,
            id: Date.now()
        };
        
        this.transcript.push(entry);
        this.updateTranscriptDisplay();
    }

    updateTranscriptDisplay() {
        this.transcriptContainer.innerHTML = '';
        
        this.transcript.forEach(entry => {
            const entryDiv = document.createElement('div');
            entryDiv.className = `transcript-entry ${entry.speaker.toLowerCase()}`;
            entryDiv.innerHTML = `
                <div class="timestamp">${entry.timestamp}</div>
                <div class="speaker">${entry.speaker}:</div>
                <div>${entry.text}</div>
            `;
            this.transcriptContainer.appendChild(entryDiv);
        });
        
        // Scroll to bottom
        this.transcriptContainer.scrollTop = this.transcriptContainer.scrollHeight;
    }

    displayFullTranscript() {
        this.fullTranscript.innerHTML = '';
        
        this.transcript.forEach(entry => {
            const entryDiv = document.createElement('div');
            entryDiv.className = `transcript-entry ${entry.speaker.toLowerCase()}`;
            entryDiv.innerHTML = `
                <div class="timestamp">${entry.timestamp}</div>
                <div class="speaker">${entry.speaker}:</div>
                <div>${entry.text}</div>
            `;
            this.fullTranscript.appendChild(entryDiv);
        });
    }

    downloadTranscript() {
        const candidateName = this.candidateInfo.name;
        const timestamp = new Date().toISOString().split('T')[0];
        const filename = `interview_transcript_${candidateName.replace(/\s+/g, '_')}_${timestamp}.txt`;
        
        let transcriptText = `Interview Transcript\n`;
        transcriptText += `Candidate: ${candidateName}\n`;
        transcriptText += `Date: ${new Date().toLocaleDateString()}\n`;
        transcriptText += `Generated Questions: ${this.generatedQuestions.length}\n\n`;
        transcriptText += `--- TRANSCRIPT ---\n\n`;
        
        this.transcript.forEach(entry => {
            transcriptText += `[${entry.timestamp}] ${entry.speaker}: ${entry.text}\n\n`;
        });
        
        const blob = new Blob([transcriptText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // ==================== FILE UPLOAD ====================
    
    getResumeText() {
        // Get resume text from either uploaded file or manual input
        if (this.uploadedResumeText) {
            return this.uploadedResumeText;
        }
        return this.candidateResumeInput.value.trim();
    }

    handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        this.fileUploadArea.parentElement.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        e.stopPropagation();
        this.fileUploadArea.parentElement.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        this.fileUploadArea.parentElement.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.processFile(file);
        }
    }

    async processFile(file) {
        // Validate file type
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!allowedTypes.includes(file.type)) {
            this.showError('Please upload a PDF or DOC file.');
            return;
        }

        // Validate file size
        if (file.size > CONFIG.MAX_FILE_SIZE) {
            this.showError(`File size must be less than ${Math.round(CONFIG.MAX_FILE_SIZE / 1024 / 1024)}MB.`);
            return;
        }

        this.showUploadStatus();
        
        try {
            const text = await this.extractTextFromFile(file);
            this.uploadedResumeText = text;
            this.showResumePreview(file.name, text);
            this.hideUploadStatus();
        } catch (error) {
            this.hideUploadStatus();
            this.showError(`Failed to process file: ${error.message}`);
        }
    }

    async extractTextFromFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = async (e) => {
                try {
                    let text = '';
                    
                    if (file.type === 'application/pdf') {
                        text = await this.extractTextFromPDF(e.target.result);
                    } else if (file.type === 'application/msword' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                        text = await this.extractTextFromDOC(e.target.result);
                    }
                    
                    resolve(text);
                } catch (error) {
                    reject(error);
                }
            };
            
            reader.onerror = () => reject(new Error('Failed to read file'));
            
            if (file.type === 'application/pdf') {
                reader.readAsArrayBuffer(file);
            } else {
                reader.readAsArrayBuffer(file);
            }
        });
    }

    async extractTextFromPDF(arrayBuffer) {
        // Simple PDF text extraction using a basic approach
        const uint8Array = new Uint8Array(arrayBuffer);
        const text = new TextDecoder('utf-8').decode(uint8Array);
        
        // Basic text extraction - this is a simplified approach
        const textMatch = text.match(/BT[\s\S]*?ET/g);
        if (textMatch) {
            return textMatch.join(' ').replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
        }
        
        // Fallback: extract readable text from the PDF
        return text.replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
    }

    async extractTextFromDOC(arrayBuffer) {
        // Simple DOC text extraction
        const uint8Array = new Uint8Array(arrayBuffer);
        const text = new TextDecoder('utf-8').decode(uint8Array);
        
        // Basic text extraction for DOC files
        return text.replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
    }

    showUploadStatus() {
        this.uploadStatus.style.display = 'block';
        this.fileUploadArea.style.display = 'none';
    }

    hideUploadStatus() {
        this.uploadStatus.style.display = 'none';
    }

    showResumePreview(fileName, text) {
        this.resumePreview.style.display = 'block';
        this.resumePreview.querySelector('.file-name').textContent = fileName;
        this.resumePreview.querySelector('.preview-content').textContent = text.substring(0, 500) + (text.length > 500 ? '...' : '');
        this.fileUploadArea.style.display = 'none';
    }

    removeFile() {
        this.uploadedResumeText = null;
        this.resumePreview.style.display = 'none';
        this.fileUploadArea.style.display = 'block';
        this.resumeFileInput.value = '';
    }

    toggleManualInput() {
        const isManualVisible = this.manualInput.style.display !== 'none';
        
        if (isManualVisible) {
            this.manualInput.style.display = 'none';
            this.toggleManualInputBtn.textContent = 'Add as Text Instead';
        } else {
            this.manualInput.style.display = 'block';
            this.toggleManualInputBtn.textContent = 'Upload File Instead';
            this.removeFile();
        }
    }

    // ==================== AVATAR CONTROL ====================
    
    setAvatarState(state) {
        if (!this.interviewerSvg) return;
        
        // Remove all state classes
        this.interviewerSvg.classList.remove('speaking', 'listening', 'thinking', 'neutral');
        
        // Add the new state class
        this.interviewerSvg.classList.add(state);
    }

    updateAvatarStatus(text) {
        if (this.avatarStatusText) {
            this.avatarStatusText.textContent = text;
        }
    }

    // ==================== UI MANAGEMENT ====================
    
    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.add('hidden');
        });
        
        // Show target section
        document.getElementById(sectionId).classList.remove('hidden');
    }

    updateInterviewStatus(status) {
        this.interviewStatus.textContent = status;
    }

    showLoading(button, text) {
        button.disabled = true;
        button.innerHTML = `<span class="loading"></span>${text}`;
    }

    hideLoading(button, originalText) {
        button.disabled = false;
        button.innerHTML = originalText;
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    showMessage(message, type) {
        // Remove existing messages
        document.querySelectorAll('.error, .success').forEach(msg => msg.remove());
        
        const messageDiv = document.createElement('div');
        messageDiv.className = type;
        messageDiv.textContent = message;
        
        const currentSection = document.querySelector('.section:not(.hidden)');
        currentSection.insertBefore(messageDiv, currentSection.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }

    startNewInterview() {
        // Reset all data
        this.candidateInfo = null;
        this.jobDescription = null;
        this.generatedQuestions = [];
        this.currentQuestionIndex = 0;
        this.transcript = [];
        this.isInterviewActive = false;
        this.isRecording = false;
        this.uploadedResumeText = null;
        
        // Clear form inputs
        this.candidateNameInput.value = '';
        this.candidateResumeInput.value = '';
        this.jobDescriptionInput.value = '';
        
        // Show setup section
        this.showSection('setup-section');
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new InterviewAssistant();
});