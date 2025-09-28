# AI Interview Assistant - Configuration Guide

## API Configuration

The application uses the following APIs and services:

### 1. OpenRouter API (Required)
- **Purpose**: AI question generation and response analysis
- **API Key**: Set your OpenRouter API key in environment variables
- **Model**: `mistralai/mistral-7b-instruct`
- **Endpoint**: `https://openrouter.ai/api/v1/chat/completions`

### 2. Azure Speech Services (Optional)
- **Purpose**: Enhanced text-to-speech and speech recognition
- **Speech Key**: Set your Azure Speech key in environment variables
- **Region**: `westus`

## Configuration Settings

All settings are defined in `config.js`:

```javascript
const CONFIG = {
    // API Keys
    LLM_KEY: 'your_openrouter_api_key',
    SPEECH_KEY: 'your_azure_speech_key',
    
    // Interview Settings
    MAX_QUESTIONS: 10,
    MAX_FOLLOW_UPS: 2,
    SILENCE_TIMEOUT: 12000, // 12 seconds
    
    // File Upload
    MAX_FILE_SIZE: 10485760, // 10MB
};
```

## Environment Variables (Optional)

You can create a `.env` file in the project root with:

```
OPENROUTER_API_KEY=your_key_here
AZURE_SPEECH_KEY=your_key_here
MAX_QUESTIONS=10
SILENCE_TIMEOUT=12000
```

## API Requirements

### OpenRouter API
1. Sign up at [OpenRouter.ai](https://openrouter.ai)
2. Get your API key from the dashboard
3. Update `LLM_KEY` in `config.js`

### Azure Speech Services (Optional)
1. Create Azure account
2. Set up Speech Services
3. Get your subscription key and region
4. Update `SPEECH_KEY` and `SPEECH_REGION` in `config.js`

## Testing APIs

### Test OpenRouter API
```javascript
// Test in browser console
fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        model: 'mistralai/mistral-7b-instruct',
        messages: [{ role: 'user', content: 'Hello' }]
    })
});
```

### Test Speech Recognition
- Open the application
- Click "Generate Questions"
- Allow microphone access when prompted
- Speak into the microphone

## Troubleshooting

### Common Issues

1. **API Key Invalid**
   - Check your OpenRouter API key
   - Ensure you have credits in your account

2. **Speech Recognition Not Working**
   - Check microphone permissions
   - Use HTTPS for production
   - Test in Chrome/Firefox

3. **File Upload Issues**
   - Check file size (max 10MB)
   - Ensure file is PDF or DOC format
   - Check browser console for errors

### Debug Mode

Set `DEBUG_MODE: true` in `config.js` for detailed logging.

## Production Deployment

1. **HTTPS Required**: Speech recognition requires HTTPS
2. **API Keys**: Store securely, never commit to version control
3. **CORS**: Configure if deploying to different domain
4. **File Size**: Consider increasing `MAX_FILE_SIZE` for larger resumes

## Security Notes

- Never expose API keys in client-side code for production
- Use environment variables or server-side proxy
- Implement rate limiting for API calls
- Validate all user inputs
