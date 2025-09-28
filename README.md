# AI Interview Assistant

A comprehensive web application that conducts intelligent interviews using AI-powered question generation, text-to-speech, and speech recognition.

## Features

- **Smart Question Generation**: Uses OpenRouter API with Mistral 7B to generate relevant interview questions based on candidate resume and job description
- **Text-to-Speech**: Converts questions to speech for natural interview flow
- **Speech Recognition**: Records and transcribes candidate responses
- **Real-time Transcript**: Live transcript display during the interview
- **Dynamic Conversation**: Adapts questions based on candidate information
- **Export Functionality**: Download complete interview transcripts

## How to Use

### 1. Setup Interview
- Enter the candidate's name
- Paste the candidate's resume (as text)
- Enter the job description and requirements
- Click "Generate Interview Questions"

### 2. Review Questions
- Review the 10 AI-generated questions
- Questions are categorized by type (technical, behavioral, situational, etc.)
- Click "Start Interview" to begin

### 3. Conduct Interview
- Click "Ask Question" to have the AI speak the question
- The system will automatically start recording the candidate's response
- Use "Next Question" to move to the next question
- Monitor the live transcript on the right side

### 4. Complete Interview
- Click "End Interview" when finished
- Review the complete transcript
- Download the transcript as a text file

## Technical Implementation

### APIs Used
- **OpenRouter API**: For AI question generation using Mistral 7B
- **Web Speech API**: For text-to-speech and speech recognition
- **Browser APIs**: For file downloads and transcript management

### File Structure
```
ai_agent/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # Main JavaScript application logic
├── config.js           # API configuration and keys
└── README.md           # This documentation
```

### Key Features
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Comprehensive error handling for API calls
- **Loading States**: Visual feedback during API operations
- **Transcript Management**: Real-time and complete transcript views
- **File Export**: Download transcripts in text format

## Browser Requirements

- Modern browser with Web Speech API support
- Microphone access for speech recognition
- Internet connection for API calls

## Security Notes

- API keys are stored in the client-side config file
- For production use, consider moving API calls to a backend server
- Ensure HTTPS for speech recognition functionality

## Customization

You can modify the following in `config.js`:
- Number of questions generated
- Question types and categories
- API endpoints and models
- Speech recognition language settings

## Troubleshooting

### Speech Recognition Issues
- Ensure microphone permissions are granted
- Use HTTPS for production deployment
- Check browser compatibility

### API Issues
- Verify API keys are correct
- Check network connectivity
- Review browser console for error messages

### Question Generation
- Ensure resume and job description are detailed
- Check API quota and rate limits
- Verify OpenRouter API key is valid

## Future Enhancements

- Integration with Azure Speech Services for better TTS
- Advanced conversation flow based on responses
- Interview scoring and evaluation
- Multiple language support
- Video recording capabilities
- Integration with HR systems
