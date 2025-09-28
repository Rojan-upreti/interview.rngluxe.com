// API Configuration
const CONFIG = {
    // Azure Speech Services
    SPEECH_KEY: process.env.AZURE_SPEECH_KEY || 'your_azure_speech_key_here',
    SPEECH_REGION: process.env.AZURE_SPEECH_REGION || 'westus',
    
    // OpenRouter API
    LLM_KEY: process.env.OPENROUTER_API_KEY || 'your_openrouter_api_key_here',
    MODEL_NAME: process.env.OPENROUTER_MODEL || 'mistralai/mistral-7b-instruct',
    
    // API Endpoints
    OPENROUTER_API_URL: 'https://openrouter.ai/api/v1/chat/completions',
    
    // Interview Settings
    MAX_QUESTIONS: 10,
    MAX_FOLLOW_UPS: 2,
    SILENCE_TIMEOUT: 12000,
    MAX_FILE_SIZE: 10485760, // 10MB in bytes
    
    // Question Types
    QUESTION_TYPES: [
        'technical',
        'behavioral',
        'situational',
        'cultural_fit',
        'experience_based'
    ],
    
    // Application Settings
    APP_NAME: 'AI Interview Assistant',
    APP_VERSION: '1.0.0',
    DEBUG_MODE: false
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
