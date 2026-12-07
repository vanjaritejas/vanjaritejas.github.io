/* What the assistant knows about Tejas.
   Edit this file to change what it says. Each topic has:
     id       a short name
     keys     words or phrases that point to it (lowercase; phrases count more)
     answer   what the assistant says (HTML allowed for links)
     more     optional follow-up for "tell me more"
     chips    optional follow-up suggestions
   Leave an answer as null to make the assistant say it doesn't know yet and offer to pass the question to Tejas. */
window.TEJAS_KB = (function () {
  var EMAIL = 'vanjari.t@northeastern.edu';
  var PHONE = '(617) 648-6010';
  var link = function (href, text) { return '<a href="' + href + '" target="_blank" rel="noopener">' + text + '</a>'; };

  /* ---- Fill these in when you're ready. While they are null, the assistant says it doesn't know. ---- */
  var WORK_AUTHORIZATION = 'Tejas is an international student on an <b>F-1 visa</b>. He is eligible for co-op through <b>CPT</b>, so he does <b>not need sponsorship</b> for a co-op.';
  var PAY_EXPECTATIONS = 'Tejas is <b>flexible on pay</b> for a co-op and happy to discuss it based on the role and location.';

  var facts = {
    name: 'Tejas Prashant Vanjari',
    email: EMAIL,
    phone: PHONE,
    linkedin: 'https://www.linkedin.com/in/tejas-vanjari-p/',
    github: 'https://github.com/vanjaritejas',
    youtube: 'https://www.youtube.com/@32tejasvanjari87',
    resume: 'Tejas_Vanjari_Resume.pdf'
  };

  var topics = [
    { id: 'about', keys: ['who is tejas', 'who is he', 'about tejas', 'tell me about tejas', 'introduce', 'yourself', 'summary', 'background', 'who are you talking about', 'about him', 'tell me about him'],
      answer: 'Tejas Vanjari is an AI master’s student at Northeastern University in Boston, concentrating in computer vision. He builds computer vision that detects, tracks and counts, then tests it where it breaks: overlapping fish, low sun and crowded frames. He is open to <b>Spring 2027 co-ops</b> in applied AI and ML.',
      more: 'He is a Research Assistant with MIT Sea Grant and Northeastern (counting river herring in underwater video), a Course Assistant for EECE 5639 Computer Vision, and before grad school he worked for about a year and a half as a manufacturing engineer in Pune, India. Off the clock he races 5Ks in Boston and runs a YouTube vlog.',
      chips: ['Projects', 'Education', 'Is he open to co-ops?'] },

    { id: 'education', keys: ['education', 'study', 'studying', 'university', 'college', 'degree', 'masters', 'master', 'ms in', 'northeastern', 'graduate', 'graduation', 'graduating', 'coursework', 'courses', 'undergrad', 'bachelor', 'pune university', 'savitribai', 'automobile engineering'],
      answer: 'Tejas is doing an <b>MS in Artificial Intelligence</b> (Computer Vision concentration) at Northeastern University in Boston, expected <b>December 2027</b>. His coursework includes Machine Learning, Computer Vision, Natural Language Processing, and Applied Programming & Data Processing for AI.',
      more: 'Before that he earned a <b>BE in Automobile Engineering</b> from Savitribai Phule Pune University in India (April 2024).',
      chips: ['GPA', 'Research', 'Skills'] },

    { id: 'gpa', keys: ['gpa', 'cgpa', 'grades', 'grade', 'marks', 'score in masters'],
      answer: 'Tejas has a <b>3.6 / 4.0</b> GPA in his MS in Artificial Intelligence at Northeastern.' },

    { id: 'coop', keys: ['co-op', 'coop', 'co op', 'internship', 'intern', 'available', 'availability', 'start date', 'when can he start', 'open to work', 'looking for', 'hiring', 'job', 'jobs', 'role', 'roles', 'position', 'opportunity', 'spring 2027', 'full time', 'full-time'],
      answer: 'Yes, Tejas is open to <b>Spring 2027 co-ops</b> in applied AI and machine learning, especially computer vision. He’s based in Boston and open to co-ops anywhere in the US.',
      more: 'Roles that fit him best: computer vision (detection, tracking, counting), model evaluation (finding where models fail and measuring why), and ML engineering (PyTorch pipelines from raw data to a working demo). He has also built LLM agents with LangGraph, RAG and MCP.',
      chips: ['Work authorization', 'Contact', 'Resume'] },

    { id: 'workauth', keys: ['visa', 'sponsorship', 'sponsor', 'work authorization', 'authorization', 'authorized', 'f1', 'f-1', 'cpt', 'opt', 'stem opt', 'h1b', 'h-1b', 'citizen', 'green card', 'eligible to work', 'legally'],
      answer: WORK_AUTHORIZATION },

    { id: 'pay', keys: ['salary', 'pay', 'paid', 'compensation', 'stipend', 'hourly', 'per hour', 'rate', 'expected salary', 'expectations', 'ctc', 'money'],
      answer: PAY_EXPECTATIONS },

    { id: 'location', keys: ['location', 'where does he live', 'where is he based', 'where does he stay', 'based', 'relocate', 'relocating', 'relocation', 'remote', 'hybrid', 'onsite', 'on-site', 'boston', 'move'],
      answer: 'Tejas is based in <b>Boston, MA</b> and is open to co-ops <b>anywhere in the US</b>, including relocating.' },

    { id: 'hometown', keys: ['where is he from', 'where are you from', 'hometown', 'home town', 'india', 'indian', 'pune', 'grew up', 'native', 'nationality'],
      answer: 'Tejas is from India. He studied and worked in <b>Pune</b> before moving to Boston for his master’s at Northeastern.' },

    { id: 'skills', keys: ['skills', 'skill', 'tech stack', 'stack', 'technologies', 'tools', 'languages', 'programming', 'python', 'pytorch', 'opencv', 'yolo', 'vit', 'transformers', 'sql', 'docker', 'fastapi', 'tableau', 'mlflow', 'prometheus', 'grafana', 'clip', 'good at', 'expertise'],
      answer: '<b>Languages:</b> Python, SQL.<br><b>ML & vision:</b> PyTorch, YOLO, Vision Transformers, OpenCV, scikit-learn, BoT-SORT/ByteTrack, Roboflow, Hugging Face.<br><b>AI & agents:</b> LangGraph, RAG, MCP, OpenAI API, Pinecone, Tavily.<br><b>MLOps:</b> MLflow, Prometheus, Grafana, Docker, GitHub Actions.<br><b>Backend & tools:</b> FastAPI, Streamlit, PostgreSQL, Pandas, NumPy, Git, Tableau.',
      chips: ['Projects', 'Research'] },

    { id: 'projects', keys: ['~projects', '~project', 'portfolio', '~built', '~build', 'work samples', 'what has he made', 'github projects', '~demos', '~demo'],
      answer: 'A few highlights:<br>• <b>VisionOps</b>: a detector that predicts its own failures (0.943 AUROC). ' + link('https://visionops.streamlit.app', 'Live demo') + '<br>• <b>Camera Health Monitor</b>: scores every camera frame 0–100 and names the cause. ' + link('https://camera-health-monitor.streamlit.app', 'Live demo') + '<br>• <b>Counting river herring</b>: YOLO + BoT-SORT + ViT on crowded underwater video, with MIT Sea Grant.<br>• <b>Trustcheck</b>: a 0–100 trust score for hotel ratings from reviews and photos.<br>• <b>TripMate AI</b>: a multi-agent trip planner that waits for your approval. ' + link('https://tripmate-ai-wje7.onrender.com', 'Live demo') + '<br>• Also: lane & object detection, FrameSong, and an Agentic RAG Copilot.',
      chips: ['VisionOps', 'River herring', 'Trustcheck'] },

    { id: 'visionops', keys: ['visionops', 'vision ops', 'failure monitor', 'failing', 'failure', 'active learning', 'mlops', 'yolo11', 'knows when it'],
      answer: '<b>VisionOps</b> is an object detector that knows when it’s failing. It checks camera health on every frame, predicts with no labels whether YOLO11n is missing objects (from its confidence and embedding drift), and picks frames for active learning. On 3,200 degraded COCO frames the monitor reached <b>0.943 AUROC</b> and caught <b>78% of failures at 6.9% false alarms</b>. Served with FastAPI, Prometheus and Grafana. ' + link('https://visionops.streamlit.app', 'Live demo') + ' · ' + link('https://github.com/vanjaritejas/visionops', 'Code') },

    { id: 'trust', keys: ['trustcheck', 'trust check', 'hotel', 'hotels', 'rating', 'ratings', 'reviews', 'fake review', 'fake reviews', 'booking', 'multimodal'],
      answer: '<b>Trustcheck</b> asks: can you trust that hotel rating? It reads every review, compares the listed score with what recent guests say, looks for fake-review patterns and matches listing photos to guest photos with CLIP, then gives one 0–100 trust score with the evidence. Its review-text model has a <b>0.50★ average error</b>, 38% lower than the baseline, on 2,000 held-out reviews. ' + link('https://github.com/vanjaritejas/hotel-multimodal-rating', 'Code') },

    { id: 'camera', keys: ['camera health', 'camera health monitor', 'camera', 'fog', 'glare', 'lens', 'degradation', 'dashcam', 'health monitor'],
      answer: '<b>Camera Health Monitor</b> knows when a camera can’t see, and why. It scores every frame from 0 to 100 and names the cause: fog, glare, rain, lens dirt, darkness or blur, and raises stable early alerts. Built with PyTorch, OpenCV, scikit-learn, ONNX and Streamlit. ' + link('https://camera-health-monitor.streamlit.app', 'Try the live demo') + ' · ' + link('https://github.com/vanjaritejas/camera-health-monitor', 'Code') },

    { id: 'herring', keys: ['herring', 'fish', 'mit sea grant', 'sea grant', 'underwater', 'research', 'research assistant', 'ra', 'counting fish'],
      answer: 'Since Summer 2026 Tejas has been a <b>Research Assistant with MIT Sea Grant and Northeastern</b>. His question: <b>can a Vision Transformer beat YOLO at spotting river herring</b> (and telling them from other fish) in underwater video? He built a fair test set of <b>190 videos the models never trained on</b> (24,357 frames) and compared three approaches: the lab’s YOLO11-L, YOLO plus a ViT that relabels each box, and a ViTDet detector.',
      more: 'Results on the 190 unseen videos: <b>ViTDet was best overall</b> (mAP50 0.49 vs 0.38 for YOLO) and found 77% of herring vs 55%. But YOLO is far more precise (90% vs 43% when it says herring) and much better on crowded schools, and the ViT crop classifier didn’t beat YOLO alone. Next: fixing ViTDet on crowds and comparing fish counts on new Milford fish-passage video. The YOLO models were trained by labmates; Tejas built the test set, the ViT models and the evaluation. The code is private.' },

    { id: 'lane', keys: ['lane', 'lanes', 'lane detection', 'object detection', 'driver', 'self driving', 'autonomous', 'adas', 'road'],
      answer: '<b>Lane and object detection</b> is a dashcam driver-assistance prototype: OpenCV lane detection with a last-good-lane fallback, YOLO detection and tracking of cars and people, and a decision layer that raises a “front object near” alert. On the hardest of three test videos (1,199 frames) YOLO plus tracking ran at a median 20.2 ms per frame. ' + link('https://github.com/vanjaritejas/lane-and-object-detection', 'Code') },

    { id: 'framesong', keys: ['framesong', 'frame song', 'film', 'movie', 'song from photos', 'video generation'],
      answer: '<b>FrameSong</b> turns a few photos into a short film with its own song. Claude plans the story, shots and lyrics, and each photo is redrawn and animated shot by shot. Built with Next.js, Supabase, fal.ai and the Claude API. ' + link('https://framesong.vercel.app', 'Live app') + ' · ' + link('https://github.com/vanjaritejas/framesong', 'Code') },

    { id: 'rag', keys: ['rag', 'copilot', 'it support', 'retrieval', 'pinecone', 'agentic rag', 'question answering'],
      answer: 'The <b>Agentic RAG Copilot for IT Support</b> answers questions over documents: OpenAI embeddings, Pinecone retrieval and LangGraph orchestration, with LLM relevance grading and a self-correcting loop that rewrites the query and searches the web (Tavily) instead of giving a low-confidence answer. A FastAPI backend and web UI show answers, sources and the workflow trace.' },

    { id: 'travel', keys: ['travel', 'tripmate', 'trip', 'multi-agent', 'multi agent', 'multiagent', 'agents', 'agent', 'langgraph', 'mcp server'],
      answer: '<b>TripMate AI</b> is a multi-agent travel planner in LangGraph. Describe a trip in plain words and a supervisor sends it to flight, hotel and weather agents, then budget and itinerary agents build a day-by-day plan that <b>pauses for your approval</b>. Revisions re-run only the agents your feedback affects, and every trip is checkpointed. ' + link('https://tripmate-ai-wje7.onrender.com', 'Live demo') + ' · ' + link('https://github.com/vanjaritejas/TripMate-AI---A-Multi-Agent-Travel-Planner-with-LangGraph', 'Code') },

    { id: 'vqa', keys: ['vqa', 'visual question', 'question answering bot', 'distilbert'],
      answer: '<b>Visual question answering</b> (in progress) asks whether the model actually looks at the image: a ViT + DistilBERT model against a question-only baseline on VQA v2. ' + link('https://github.com/vanjaritejas/Visual-Question-Answering-Bot', 'Code') },

    { id: 'verify', keys: ['verification', 'financial advisory', 'verifier', 'llm verification'],
      answer: 'Tejas contributed to a 4-person research project comparing four LLM verification strategies (none, self, peer, dedicated verifier) for reliability in a multi-agent financial advisory system. He wrote the documentation and reviewed code and evaluation design.' },

    { id: 'experience', keys: ['experience', 'work experience', 'worked', 'previous job', 'industry', 'vedkalp', 'junior engineer', 'manufacturing', 'company', 'employer', 'career'],
      answer: 'Tejas has two kinds of experience:<br>• <b>Research Assistant</b>, MIT Sea Grant & Northeastern (Summer 2026 – present): computer vision for counting river herring.<br>• <b>Junior Engineer, Manufacturing & Equipment Ops</b>, Vedkalp Techno Plast, Pune (Apr 2024 – Oct 2025): diagnosed equipment failures, built Tableau KPI dashboards, and trained and supervised 10+ colleagues.',
      chips: ['Research', 'Teaching'] },

    { id: 'teaching', keys: ['teaching', 'ta', 'teaching assistant', 'course assistant', 'eece 5639', '5639', 'mentor', 'mentorship'],
      answer: 'In Fall 2026 Tejas is an <b>Hourly Course Assistant (TA) for EECE 5639, Computer Vision</b> at Northeastern, helping students work through hard concepts with hands-on YOLO and Vision Transformer experience. He is also a mentee in the OGS Global Student Mentor Program (2026).' },

    { id: 'community', keys: ['volunteer', 'volunteering', 'aixed', 'conference', 'harvard', 'summit', 'events', 'community', 'hbs'],
      answer: 'Tejas volunteered with the <b>AIxEd team</b> to run their two-day [Connect] 2026 conference at Northeastern (May 8–9, 2026) on AI in teaching and hiring, and volunteered at the Harvard AI Summit. He also attended the 34th Annual Technology Conference at Harvard Business School.' },

    { id: 'certs', keys: ['certification', 'certifications', 'certificate', 'cs50', 'coursera'],
      answer: 'Certifications: <b>CS50: Introduction to Computer Science</b> (HarvardX) and <b>Machine Learning with Python</b> (Coursera, 2024).' },

    { id: 'contact', keys: ['contact', 'email', 'mail', 'reach', 'phone', 'number', 'call', 'text him', 'linkedin', 'github', 'connect', 'get in touch', 'talk to him', 'message him'],
      answer: 'You can reach Tejas at:<br>• Email: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a><br>• Phone: <a href="tel:+16176486010">' + PHONE + '</a><br>• ' + link(facts.linkedin, 'LinkedIn') + ' · ' + link(facts.github, 'GitHub') },

    { id: 'resume', keys: ['resume', 'cv', 'résumé', 'curriculum vitae', 'download'],
      answer: 'Here’s Tejas’s resume: ' + link(facts.resume, 'Open the PDF') + '. It covers his MS in AI at Northeastern, research with MIT Sea Grant, his projects and skills.' },

    { id: 'strengths', keys: ['why hire', 'why should', 'strength', 'strengths', 'best at', 'stand out', 'unique', 'what makes him'],
      answer: 'What stands out: Tejas doesn’t stop at a working model, he looks for where it breaks and measures why (glare, fog, occlusion, crowded frames). He ships working demos (two of his projects are live), he has real research experience with MIT Sea Grant, and his manufacturing background means he’s used to production constraints and training teams.' },

    { id: 'weakness', keys: ['weakness', 'weaknesses', 'improve', 'working on'],
      answer: 'Honest answer: Tejas is still early in industry ML work. Most of his ML experience comes from research and projects rather than a full-time ML role, which is exactly why he wants a co-op.' },

    { id: 'running', keys: ['run', 'running', 'runner', '5k', 'marathon', 'half marathon', 'race', 'races', 'crc', 'cambridge running club', 'fitness', 'sport', 'sports', 'exercise'],
      answer: 'Tejas races Boston 5Ks with the <b>Cambridge Running Club</b>. His personal best is <b>34:39</b> at the Cambridgeside Cambridge 5K, 1:45 faster than the Mission Hill Road Race (36:24). Next goal: his first half marathon.' },

    { id: 'vlog', keys: ['vlog', 'youtube', 'channel', 'videos', 'video', 'filming', 'editing', 'content'],
      answer: 'Tejas runs <b>Tejas Vlog in USA</b> on YouTube: student life in Boston, food, day trips, roommates and the big days, filmed and edited by him. 30 videos so far. ' + link(facts.youtube, 'Watch on YouTube') },

    { id: 'hobbies', keys: ['hobby', 'hobbies', 'free time', 'fun', 'interests', 'passion', 'passions', 'weekend', 'outside work'],
      answer: 'Outside of work Tejas runs Boston road races with the Cambridge Running Club and makes vlogs about life in Boston for his YouTube channel.',
      chips: ['Running', 'Vlog'] },

    { id: 'site', keys: ['website', 'this site', 'this website', 'how was this built', 'who made this', 'built this site', 'edge detection'],
      answer: 'This site is plain HTML, CSS and JavaScript, hosted on GitHub Pages. The hero video is the Charles River, filmed by Tejas, and moving your cursor over it runs live edge detection in your browser.' }
  ];

  /* Small talk and questions that aren't about Tejas, so friends get a sensible answer too. */
  var smalltalk = [
    { keys: ['hi', 'hello', 'hey', 'hii', 'hiii', 'yo', 'namaste', 'hola', 'good morning', 'good evening', 'good afternoon', 'sup', 'whats up', 'what s up'],
      answer: 'Hi! I’m Tejas’s assistant. Ask me about his projects, research, education, co-op availability, or what he does for fun.' },
    { keys: ['how are you', 'how r u', 'how are u', 'how is it going', 'hows it going', 'how you doing'],
      answer: 'Doing well, thanks for asking! What would you like to know about Tejas?' },
    { keys: ['are you a bot', 'are you ai', 'are you real', 'are you human', 'is this tejas', 'are you tejas', 'chatgpt', 'gpt', 'what are you', 'who made you', 'who built you'],
      answer: 'I’m a simple assistant Tejas built for his website. I answer from facts he wrote down, so I’m not a live AI and I don’t make things up. If I don’t know something, I can pass your question to him.' },
    { keys: ['thank', 'thanks', 'thank you', 'thx', 'ty', 'appreciate'],
      answer: 'You’re welcome! Anything else you’d like to know?' },
    { keys: ['bye', 'goodbye', 'see you', 'see ya', 'cya', 'later'],
      answer: 'Bye! If you’d like to talk to Tejas himself, email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.' },
    { keys: ['joke', 'funny', 'make me laugh'],
      answer: 'Why did the computer vision model break up with the camera? It said there was too much noise in the relationship. Tejas would have tested it on fog first.' },
    { keys: ['girlfriend', 'boyfriend', 'single', 'married', 'crush', 'dating', 'relationship', 'love life'],
      answer: 'Ha, that’s one for Tejas to answer himself! I stick to his work, studies and hobbies.' },
    { keys: ['age', 'how old', 'birthday', 'born'],
      answer: 'I don’t share personal details like age. Happy to talk about his work, studies or running though!' },
    { keys: ['weather', 'temperature', 'snow', 'rain today'],
      answer: 'I can’t check the weather, but it’s probably cold in Boston. Tejas runs in it anyway.' },
    { keys: ['stupid', 'dumb', 'useless', 'idiot', 'shut up', 'trash'],
      answer: 'Fair, I’m a simple bot! Try asking about Tejas’s projects, skills or co-op availability, or email him directly at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.' },
    { keys: ['ok', 'okay', 'cool', 'nice', 'great', 'awesome', 'wow', 'good', 'hmm', 'k'],
      answer: 'Glad that helped. Want to see his projects or how to contact him?' }
  ];

  var starters = ['Who is Tejas?', 'Is he open to co-ops?', 'Projects', 'Skills', 'Contact'];
  var chipMap = { 'Projects': 'projects', 'Education': 'education', 'GPA': 'gpa', 'Research': 'herring', 'Skills': 'skills', 'Contact': 'contact', 'Resume': 'resume',
    'Work authorization': 'workauth', 'Is he open to co-ops?': 'coop', 'Camera Health Monitor': 'camera', 'River herring': 'herring', 'RAG Copilot': 'rag',
    'Teaching': 'teaching', 'VisionOps': 'visionops', 'Trustcheck': 'trust', 'Running': 'running', 'Vlog': 'vlog', 'Who is Tejas?': 'about' };

  return { facts: facts, topics: topics, smalltalk: smalltalk, starters: starters, chipMap: chipMap };
})();
