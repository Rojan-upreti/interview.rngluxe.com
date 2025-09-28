# Security Configuration Guide

## API Keys Setup

This application requires API keys to function. For security reasons, actual API keys are not included in the repository.

### Required API Keys:

1. **OpenRouter API Key**
   - Get from: https://openrouter.ai
   - Set in environment variable: `OPENROUTER_API_KEY`

2. **Azure Speech Services Key** (Optional)
   - Get from: Azure Portal
   - Set in environment variable: `AZURE_SPEECH_KEY`

### Setup Instructions:

1. **For Development:**
   ```bash
   # Create .env file in project root
   echo "OPENROUTER_API_KEY=your_actual_key_here" > .env
   echo "AZURE_SPEECH_KEY=your_actual_key_here" >> .env
   ```

2. **For Production:**
   - Set environment variables in your hosting platform
   - Never commit actual API keys to version control

### Configuration:

The application will automatically use environment variables if available, otherwise it will use placeholder values that need to be updated.

### Security Best Practices:

- ✅ Never commit API keys to version control
- ✅ Use environment variables for sensitive data
- ✅ Rotate API keys regularly
- ✅ Monitor API usage and costs
- ✅ Use HTTPS in production

### Testing:

Use the included `test-apis.html` to verify your API keys are working correctly.
