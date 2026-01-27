# Derma-AI

January Month Progress Report –
Derma-AI Project
Project Title
Derma-AI – AI Powered Skin Analysis System
Introduction
During the month of January, our team focused on project planning, basic implementation,
and setting up the complete project structure for the Derma-AI system. The main goal for
this month was to build a strong foundation for both frontend and backend and to understand
how AI-based skin analysis can be implemented practically.
Objectives for January
● Finalize project idea and problem statement
● Design a professional UI similar to real-world applications
● Set up frontend and backend separately
● Integrate AI model files (initial stage)
● Maintain project on GitHub with proper structure
● Learn real-world development workflow (Git, commits, pushes)
Work Done in January
1. Problem Understanding & Planning
● Studied common skin problems like acne, pigmentation, dark spots, redness, fungal
infections, etc.
● Understood how AI can be used to analyze skin images.
● Finalized Derma-AI as a learning-based AI skin analysis system (educational purpose).
2. Frontend Development
● Used React + Vite for fast frontend development.
● Designed a professional UI inspired by real products (Minimalist-style layout).
● Implemented:
○ Navbar (DermaAI branding)
○ Hero section with description
○ “How it works” steps
○ Image upload card
○ Call-to-action buttons
○ Footer with disclaimer
● Added smooth scrolling and basic animations for better user experience.
● Followed clean UI principles (minimal colors, spacing, readability).
3. Backend Setup
● Created backend using Python.
● Structured backend properly with folders like:
○ model/
○ utils/
○ preprocess.py
○ app.py
● Added requirements.txt for dependency management.
● Prepared backend to later connect AI model with frontend.
4. AI Model Integration (Initial Stage)
● Added trained model file (.h5) for future skin analysis.
● Studied preprocessing techniques for image input.
● Currently focused on integration and testing phase, not final accuracy.
○
○ Avoiding pushing virtual environments and heavy AI files
6. Project Structure
Our final project structure looks like:
Derma-AI/
│
├── backend/
│ ├── app.py
│ ├── preprocess.py
│ ├── requirements.txt
│ └── model/
│
├── frontend/
│ ├── src/
│ ├── public/
│ ├── App.jsx
│ ├── App.css
│ └── package.json
│
├── README.md
├── LICENSE
└── .gitignore
Challenges Faced
● GitHub push errors due to large AI files and virtual environment.
● Understanding how frontend and backend communicate.
● Managing project structure properly.
● Fixing npm and React run issues due to wrong directory usage.
How We Solved Them
● Used .gitignore to exclude unwanted files.
● Learned correct workflow:
○ Run frontend inside frontend/
○ Run backend separately
● Used Git pull and merge correctly.
● Understood real development practices instead of shortcuts.
Current Project Status
● Frontend UI: ✅ Completed (basic professional version)
● Backend structure: ✅ Ready
● AI model: ✅ Added (initial stage)
● GitHub repository: ✅ Active
● Full integration & prediction logic: 🔄 In progress
Learning Outcomes
● Learned full-stack project workflow
● Gained hands-on experience with:
○ React
○ Python backend
○ Git & GitHub
○ Project structuring
● Understood how AI projects are built step-by-step, not in one go.
Next Month Plan (February)
● Connect frontend image upload to backend API
● Implement image preprocessing pipeline
● Test AI model predictions
● Improve UI with results page
● Add proper documentation
● Optimize GitHub workflow
Conclusion
January month was mainly focused on foundation building and learning phase. Instead of
rushing into AI predictions, we concentrated on correct architecture, clean UI, and real-world
development practices, which will help us build a stable and scalable project in upcoming
months.
