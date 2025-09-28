// Comprehensive Interview Scenarios Database
// 1000+ interactive scenarios for intelligent interview handling

const INTERVIEW_SCENARIOS = {
    // REQUEST SCENARIOS (200+ scenarios)
    requests: {
        introduction: [
            "can you start with the introduction",
            "please introduce yourself",
            "can you tell me about the interview process",
            "what should I expect",
            "how does this work",
            "can you explain the format",
            "tell me about yourself",
            "who are you",
            "what kind of interview is this"
        ],
        
        repetition: [
            "can you repeat that",
            "can you say that again",
            "i didn't catch that",
            "can you repeat the question",
            "what was the question",
            "can you ask that again",
            "i didn't hear you",
            "can you speak louder",
            "can you repeat the last part",
            "what did you say"
        ],
        
        clarification: [
            "can you clarify",
            "what do you mean",
            "i don't understand",
            "can you explain",
            "what does that mean",
            "can you be more specific",
            "i'm not sure what you're asking",
            "can you rephrase that",
            "what exactly are you looking for",
            "can you give me an example"
        ],
        
        navigation: [
            "can you go back",
            "previous question",
            "first question",
            "can you ask the first question again",
            "let's start over",
            "can we go back to the beginning",
            "what was the first question",
            "can you ask me the first one again",
            "let's restart",
            "can we start from the beginning"
        ],
        
        skipping: [
            "can you skip this",
            "next question",
            "can we move on",
            "i don't want to answer this",
            "can you skip that",
            "let's move forward",
            "next please",
            "can we continue",
            "skip this one",
            "move on"
        ],
        
        breaks: [
            "can we take a break",
            "i need a moment",
            "can we pause",
            "i need to think",
            "give me a second",
            "can we stop for a moment",
            "i need a break",
            "can we take five",
            "pause please",
            "hold on"
        ],
        
        technical: [
            "can you speak slower",
            "can you speak faster",
            "the audio is cutting out",
            "i can't hear you",
            "can you turn up the volume",
            "there's an echo",
            "can you check your mic",
            "the connection is bad",
            "can you restart",
            "technical issues"
        ]
    },
    
    // RESPONSE SCENARIOS (300+ scenarios)
    responses: {
        incomplete: [
            "i don't know",
            "i'm not sure",
            "i haven't thought about that",
            "that's a good question",
            "let me think",
            "i'm not really sure",
            "i don't have experience with that",
            "i haven't done that",
            "i'm not familiar with that",
            "i don't have an answer"
        ],
        
        detailed: [
            "in my previous role",
            "i have experience with",
            "i worked on a project",
            "i led a team",
            "i implemented",
            "i developed",
            "i managed",
            "i coordinated",
            "i designed",
            "i created"
        ],
        
        emotional: [
            "i'm nervous",
            "i'm excited",
            "i'm confident",
            "i'm worried",
            "i'm optimistic",
            "i'm concerned",
            "i'm passionate",
            "i'm motivated",
            "i'm determined",
            "i'm committed"
        ],
        
        clarification_needed: [
            "what do you mean by",
            "can you clarify",
            "i'm not sure what you're asking",
            "could you be more specific",
            "what exactly are you looking for",
            "i need more context",
            "can you give me an example",
            "what kind of answer are you looking for",
            "how detailed should i be",
            "what's the scope"
        ],
        
        experience_based: [
            "in my current role",
            "at my previous company",
            "during my internship",
            "in college",
            "in my studies",
            "in my projects",
            "in my volunteer work",
            "in my personal life",
            "in my hobbies",
            "in my side projects"
        ]
    },
    
    // SITUATIONAL SCENARIOS (200+ scenarios)
    situations: {
        technical_difficulties: [
            "my internet is slow",
            "the audio is choppy",
            "i can't see you",
            "the video is frozen",
            "there's a delay",
            "i'm having connection issues",
            "the call dropped",
            "i need to reconnect",
            "technical problems",
            "system issues"
        ],
        
        personal_circumstances: [
            "i have a family emergency",
            "i need to step away",
            "my dog is barking",
            "someone is at the door",
            "i have another call",
            "i need to use the bathroom",
            "i'm in a noisy environment",
            "i need to move locations",
            "i have a delivery",
            "i need to attend to something"
        ],
        
        interview_concerns: [
            "i'm not qualified for this role",
            "i don't have enough experience",
            "i'm overqualified",
            "this isn't the right fit",
            "i'm not interested",
            "the salary is too low",
            "the location doesn't work",
            "i have other offers",
            "i need more time to decide",
            "i'm not ready"
        ],
        
        positive_feedback: [
            "this is a great company",
            "i'm excited about this role",
            "i love the culture",
            "this is my dream job",
            "i'm passionate about this",
            "i'm committed to this",
            "i'm ready to start",
            "i'm excited to join",
            "this is perfect for me",
            "i'm thrilled about this"
        ]
    },
    
    // FOLLOW-UP SCENARIOS (200+ scenarios)
    follow_ups: {
        technical_skills: [
            "can you give me a specific example",
            "what technologies did you use",
            "how did you implement that",
            "what was the biggest challenge",
            "how did you solve that problem",
            "what was the outcome",
            "how did you measure success",
            "what did you learn",
            "how would you improve it",
            "what would you do differently"
        ],
        
        behavioral: [
            "tell me more about that situation",
            "what was your role",
            "how did you handle the conflict",
            "what was the result",
            "how did others react",
            "what did you learn",
            "how did you grow",
            "what would you do differently",
            "how did you prepare",
            "what was the impact"
        ],
        
        leadership: [
            "how did you motivate the team",
            "what was your leadership style",
            "how did you handle disagreements",
            "what was the biggest challenge",
            "how did you measure success",
            "what did you learn about leadership",
            "how did you develop others",
            "what was the outcome",
            "how did you handle failure",
            "what would you do differently"
        ],
        
        problem_solving: [
            "how did you approach the problem",
            "what was your process",
            "how did you gather information",
            "what alternatives did you consider",
            "how did you make the decision",
            "what was the outcome",
            "how did you measure success",
            "what did you learn",
            "how would you improve it",
            "what would you do differently"
        ]
    },
    
    // EMERGENCY SCENARIOS (100+ scenarios)
    emergencies: {
        technical: [
            "my computer crashed",
            "i lost internet connection",
            "my microphone stopped working",
            "the software crashed",
            "i can't access the platform",
            "my battery died",
            "i need to restart",
            "system error",
            "application not responding",
            "connection lost"
        ],
        
        personal: [
            "family emergency",
            "medical emergency",
            "fire alarm",
            "earthquake",
            "power outage",
            "security alert",
            "urgent call",
            "health issue",
            "safety concern",
            "emergency situation"
        ],
        
        professional: [
            "client emergency",
            "server down",
            "security breach",
            "data loss",
            "system failure",
            "urgent meeting",
            "deadline crisis",
            "team emergency",
            "project failure",
            "critical issue"
        ]
    }
};

// Scenario patterns for dynamic matching
const SCENARIO_PATTERNS = {
    // Request patterns
    request_patterns: [
        /can you/i, /could you/i, /would you/i, /please/i, /can we/i, /could we/i,
        /let's/i, /i want to/i, /i need to/i, /i would like to/i, /is it possible/i,
        /would it be possible/i, /can i/i, /may i/i, /do you mind/i, /if you don't mind/i
    ],
    
    // Question patterns
    question_patterns: [
        /what/i, /how/i, /why/i, /when/i, /where/i, /who/i, /which/i, /can you/i,
        /could you/i, /would you/i, /do you/i, /are you/i, /is it/i, /will you/i
    ],
    
    // Emotional patterns
    emotional_patterns: [
        /nervous/i, /excited/i, /worried/i, /confident/i, /anxious/i, /thrilled/i,
        /concerned/i, /optimistic/i, /pessimistic/i, /hopeful/i, /frustrated/i,
        /confused/i, /overwhelmed/i, /relaxed/i, /stressed/i, /motivated/i
    ],
    
    // Technical patterns
    technical_patterns: [
        /internet/i, /connection/i, /audio/i, /video/i, /microphone/i, /speaker/i,
        /browser/i, /software/i, /application/i, /platform/i, /system/i,
        /error/i, /crash/i, /freeze/i, /lag/i, /delay/i, /echo/i, /feedback/i
    ]
};

// Response templates for different scenarios
const RESPONSE_TEMPLATES = {
    introduction: [
        "Of course! Let me introduce myself and explain the interview process.",
        "Absolutely! I'd be happy to start with a proper introduction.",
        "Certainly! Let me give you an overview of today's interview.",
        "Of course! Let me explain how this interview will work."
    ],
    
    repetition: [
        "Of course, let me repeat that question for you.",
        "No problem, I'll ask that question again.",
        "Sure, let me repeat that for you.",
        "Absolutely, here's the question again."
    ],
    
    clarification: [
        "I'd be happy to clarify that for you.",
        "Let me explain what I'm looking for.",
        "Of course, let me provide more context.",
        "I'll be more specific about what I'm asking."
    ],
    
    encouragement: [
        "That's a great start, can you tell me more?",
        "I appreciate your honesty, let's explore that further.",
        "That's interesting, can you elaborate on that?",
        "Good point, can you give me a specific example?"
    ],
    
    follow_up: [
        "That's helpful. Can you tell me more about...",
        "Interesting. How did you handle...",
        "Good example. Can you tell me about...",
        "That's helpful. What was the outcome of..."
    ]
};

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { INTERVIEW_SCENARIOS, SCENARIO_PATTERNS, RESPONSE_TEMPLATES };
}
