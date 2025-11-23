<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# XploreKōdo - Gateway to Japan

**A comprehensive EdTech and HRTech platform helping Nepali students and workers prepare for opportunities in Japan through AI-powered learning, AR/VR simulations, and smart job matching.**

> ⚠️ **Preliminary Version Notice**: This is a preliminary version of XploreKōdo with placeholder functionalities. Future versions will include detailed, secure, and production-ready implementations. Current features demonstrate the platform's capabilities and user experience flow.

## 🚀 Features

### 📚 **Japanese Language Learning**
- **JLPT Preparation**: N5, N4, and N3 level courses with structured curriculum
- **SSW Sector Training**: Specialized vocabulary for Caregiving, Food Service, Agriculture, and Construction
- **Interactive Learning**: AR/VR-enhanced lessons with object recognition
- **AI Tutor**: 24/7 chat assistant for questions and practice
- **PDF Integration**: Upload learning materials and interact with them through chat

### 🎓 **AR/VR Learning Experiences**
- **AR Object Recognition**: Point camera at objects to learn Japanese vocabulary in real-time
- **Virtual Classroom**: Multi-user simulation with video, chat, and interactive features
- **Workplace Simulations**: Practice caregiving, food service, and other SSW scenarios
- **Interview Simulator**: AI-driven mock interviews with pronunciation feedback

### 💼 **Job Placement & Applications**
- **Student Applications**: Apply for study programs and language courses
- **Worker Placement**: Submit applications for SSW positions in Japan
- **Employer Portal**: Japanese companies can submit job demands
- **AI Job Matching**: Smart algorithm matching candidates with opportunities
- **Application Tracking**: Real-time status updates (pending/approved/rejected)

### 🤖 **AI-Powered Features**
- **Chat Widget**: Text and voice conversations with AI assistant
- **Voice Interface**: Real-time voice conversations with TTS responses
- **PDF Processing**: Upload and query Japanese learning PDFs
- **Knowledge Base**: Searchable database of learning materials
- **Japanese Elderly Care Knowledge**: Comprehensive guide to caring for Japanese elderly, including:
  - Cultural practices and respect for elders
  - Specified Skilled Worker system requirements
  - Caregiving vocabulary and essential phrases
  - Career progression paths
  - Support systems for foreign caregivers
  - Based on official Japan Care Worker Guide and industry resources
- **Job Description Generator**: AI-generated job descriptions for employers

### 📊 **User Dashboard**
- **Application Management**: View and track all submitted applications
- **Profile Management**: Update personal information and preferences
- **Chat History**: Access previous conversations with AI tutor
- **Statistics**: View learning progress and application status

### 🔐 **Database & Security**
- **Local Storage Database**: Secure localStorage-based data persistence
- **User Authentication**: Role-based access (Admin, Student, Worker, Employer)
- **Session Management**: Track user sessions and activities
- **Data Export**: Export database for backup (Admin only)
- **Admin Dashboard**: Full database management interface

## 🛠️ Technology Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **AI**: Google Gemini 2.5 Flash & Pro
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Storage**: LocalStorage (IndexedDB wrapper)

## 📋 Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- **Google Gemini API Key** ([Get one here](https://aistudio.google.com/apikey))

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/ArioShabani/XploreKodo.git
cd XploreKodo
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Replace `your_gemini_api_key_here` with your actual Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
```

### 6. Preview Production Build

```bash
npm run preview
```

## 📖 How Features Work

### **Registration & Login**
1. Click "Login" or any "Apply" button
2. Enter your email (use `admin@xplorekodo.com` for admin access)
3. Click "Login" - you'll be automatically registered if new
4. Dashboard opens automatically for regular users
5. Admin users can access Database Dashboard

### **Uploading PDF Files**
1. **Login first** (required for PDF upload)
2. Click **"Upload PDFs"** button in the bottom-left status bar
3. Select your PDF files (max 50MB each)
4. Click **"Upload"** - files are processed by AI
5. PDF content is added to knowledge base
6. Ask questions about PDFs in the chat widget

### **Using Chat Widget**
1. Click the chat icon in bottom-right corner
2. **Text Chat**: Type messages, upload files, get AI responses
3. **Voice Chat**: 
   - Switch to "Voice" tab
   - Click "Start Live Session"
   - Allow microphone permission when prompted
   - Speak naturally - AI responds with voice
4. **File Uploads**: Click paperclip icon to upload images, PDFs, videos
5. **TTS**: Enable text-to-speech to hear responses
6. **Japanese Elderly Care**: Ask questions like:
   - "How do I care for Japanese elderly?"
   - "What is the Specified Skilled Worker system?"
   - "What Japanese phrases do I need for caregiving?"
   - "What cultural practices should I know?"
   - "How can I become a certified care worker in Japan?"
6. **Japanese Elderly Care**: Ask questions like:
   - "How do I care for Japanese elderly?"
   - "What is the Specified Skilled Worker system?"
   - "What Japanese phrases do I need for caregiving?"
   - "What cultural practices should I know?"
   - "How can I become a certified care worker in Japan?"

### **AR Object Recognition**
1. Navigate to "Technology" section
2. Click **"AR Recognition"** button
3. Allow camera permission
4. Point camera at objects
5. Click **"Recognize Objects"**
6. See Japanese vocabulary with English translations

### **Virtual Classroom**
1. Go to "Technology" section
2. Click **"Classroom"** button
3. Join simulated classroom with multiple students
4. Use chat, mute/video controls
5. Enable TTS for Japanese pronunciation
6. Practice conversations in virtual environment

### **Submitting Applications**
1. Click any "Apply" button (Student/Worker/Employer)
2. Fill in the form fields
3. Click "Submit" - data is saved to database
4. View application status in your Dashboard
5. Admin can view all applications in Database Dashboard

### **Course Enrollment**
1. Browse courses in "Courses" section
2. Click "View Details" on any course
3. See full course information and syllabus
4. Click "Enroll Now" (requires login)
5. Course added to your dashboard

### **Database Admin Access**
1. Login with email containing "admin" (e.g., `admin@xplorekodo.com`)
2. Click **"DB Admin"** button in status bar
3. View all users, sessions, messages, applications
4. Export data as JSON
5. Switch storage types (Local/Google Sheets)

## 🗂️ Project Structure

```
XploreKodo/
├── components/                    # React components
│   ├── ChatWidget.tsx            # AI chat interface with voice
│   ├── ARVRShowcase.tsx          # AR/VR features showcase
│   ├── ARObjectRecognition.tsx   # Camera-based AR object recognition
│   ├── VirtualClassroom.tsx     # Multi-user virtual classroom
│   ├── ARVRSimulation.tsx       # Interactive 3D simulations
│   ├── UserDashboard.tsx        # User dashboard and profile
│   ├── PDFUpload.tsx            # PDF upload modal
│   ├── DatabaseView.tsx         # Admin database dashboard
│   └── ...                      # Other UI components
├── lib/
│   ├── ai.ts                    # Gemini AI integration
│   ├── database.ts              # LocalStorage database with full CRUD
│   ├── knowledgeBase.ts         # Japanese learning knowledge base
│   ├── loadDefaultPDFs.ts       # Auto-load default PDFs on startup
│   └── japaneseElderlyCareKnowledge.ts # Elderly care knowledge base
├── utils/
│   ├── pdf.ts                   # PDF processing with AI
│   ├── audio.ts                 # Audio utilities for voice features
│   └── file.ts                  # File handling utilities
├── public/                       # Static assets
│   ├── default-japanese-learning-1.pdf  # Nihongo Sou Matome N3
│   ├── default-japanese-learning-2.pdf  # Minna No Nihongo Part 1
│   └── VIDEO_README.md          # Video upload guide
├── App.tsx                       # Main app component
├── index.tsx                     # Entry point
├── constants.tsx                 # App constants and data
├── types.ts                      # TypeScript type definitions
├── UPLOAD_PDFS_GUIDE.md         # PDF upload instructions
└── vite.config.ts               # Vite configuration
```

## 🔧 Configuration

### Environment Variables

- `GEMINI_API_KEY`: Your Google Gemini API key (required)

### Database

The app uses localStorage for data persistence. All data is stored locally in the browser:
- Users and authentication
- Applications and submissions
- Chat history and messages
- Knowledge base content
- Session logs

**Note**: Data is browser-specific and not synced across devices. Future versions will include cloud sync.

## 📚 Default Learning Materials

The app includes two default Japanese learning PDFs that are automatically loaded:

1. **Nihongo Sou Matome N3 - Bunpou** (Grammar)
   - Located in `public/default-japanese-learning-1.pdf`
   - Automatically processed and added to knowledge base on app start
   - Accessible through chat and voice interface

2. **Minna No Nihongo Part 1**
   - Located in `public/default-japanese-learning-2.pdf`
   - Automatically processed and added to knowledge base on app start
   - Accessible through chat and voice interface

These PDFs are processed on app initialization and their content is available for questions in the chat widget.

## 🏥 Japanese Elderly Care Resources

The app includes comprehensive knowledge about Japanese elderly care based on official and academic sources:

### **Knowledge Base Includes:**
- **Specified Skilled Worker System**: Complete guide to working as a caregiver in Japan
- **Cultural Practices**: Understanding Japanese respect for elders (敬老 - keirou) and cultural sensitivity
- **Caregiving Vocabulary**: Essential Japanese phrases and terms for caregiving
- **Career Paths**: From SSW to certified care worker progression
- **Support Systems**: Resources available for foreign caregivers
- **Official Resources**: Content from [Japan Care Worker Guide](https://japancwg.com/) (Official MHLW program)

### **How to Access:**
1. **Chat Widget**: Ask questions about elderly care, culture, or career paths
2. **Worker Placement Section**: Click "Learn About Elderly Care in Japan" link
3. **Voice Interface**: Speak questions about caregiving in Japanese or English

### **Example Questions:**
- "How do I care for Japanese elderly?"
- "What is the Specified Skilled Worker system?"
- "What Japanese phrases do I need for caregiving?"
- "What cultural practices should I know when working with Japanese elderly?"
- "How can I become a certified care worker in Japan?"
- "What support is available for foreign caregivers?"

### **Sources:**
- [Japan Care Worker Guide](https://japancwg.com/) - Official Ministry of Health, Labour and Welfare program
- Academic research on Japanese social care system
- Cultural research on elderly treatment in Japan
- Industry best practices and comprehensive guides

## 🎯 Current Limitations (Preliminary Version)

- **PDF Processing**: Uses AI for extraction - may have limitations with complex PDFs
- **Voice Features**: Requires browser permissions and may vary by browser
- **AR Recognition**: Camera access required, works best on mobile devices
- **Data Storage**: LocalStorage only - no cloud sync yet
- **Authentication**: Simplified demo authentication - not production-ready
- **File Uploads**: Limited to 50MB per file
- **Video Features**: Sample videos - custom videos need to be added to `public/` folder
- **Default PDFs**: Automatically loaded on app start - may take a few seconds to process
- **Default PDFs**: Automatically loaded on app start - may take a few seconds to process

## 📚 Default Learning Materials

The app includes two default Japanese learning PDFs that are automatically loaded:

1. **Nihongo Sou Matome N3 - Bunpou** (Grammar)
   - Located in `public/default-japanese-learning-1.pdf`
   - Automatically processed and added to knowledge base
   - Accessible through chat and voice interface

2. **Minna No Nihongo Part 1**
   - Located in `public/default-japanese-learning-2.pdf`
   - Automatically processed and added to knowledge base
   - Accessible through chat and voice interface

These PDFs are processed on app initialization and their content is available for questions in the chat widget.

## 🏥 Japanese Elderly Care Resources

The app includes comprehensive knowledge about Japanese elderly care:

- **Specified Skilled Worker System**: Complete guide to working as a caregiver in Japan
- **Cultural Practices**: Understanding Japanese respect for elders and cultural sensitivity
- **Caregiving Vocabulary**: Essential Japanese phrases and terms for caregiving
- **Career Paths**: From SSW to certified care worker progression
- **Support Systems**: Resources available for foreign caregivers
- **Official Resources**: Content from Japan Care Worker Guide (japancwg.com)

Access this knowledge through:
- Chat widget (text or voice)
- "Learn About Elderly Care in Japan" link in Worker Placement section
- Direct questions about caregiving, culture, or career paths

## 🚧 Future Enhancements

- [ ] Production-ready authentication system
- [ ] Cloud database integration
- [ ] Advanced PDF parsing with pdf.js
- [ ] Real-time collaboration features
- [ ] Mobile app (iOS/Android)
- [ ] Payment integration
- [ ] Email notifications
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Enhanced AR/VR with WebXR

## 📝 License

This project is part of the XploreKōdo platform. All rights reserved.

## 🤝 Contributing

This is a preliminary version. Contributions and feedback are welcome for future versions.

## 📧 Contact

For questions or support, please open an issue in this repository.

## 🙏 Acknowledgments

- Built with [Google AI Studio](https://ai.studio.google.com/)
- Powered by [Google Gemini AI](https://deepmind.google/technologies/gemini/)
- UI components with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)

---

**View the original app in AI Studio**: https://ai.studio/apps/drive/1uSVSx_Qat99sR1v-CkIOaSz1xehNYJup

**⚠️ Remember**: This is a preliminary version with placeholder functionalities. Production-ready features will be implemented in future releases.
