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
      answer: 'Tejas Vanjari is an AI master’s student at Northeastern University in Boston, concentrating in computer vision. He builds computer vision that detects, tracks and counts, then tests it where it breaks: overlapping fish, low sun and crowded frames. He is open to <b>2027 co-ops (Spring, Summer or Fall)</b> in applied AI and ML.',
      more: 'He is a Research Assistant with MIT Sea Grant and Northeastern (counting river herring in underwater video), a Teaching Assistant for EECE 5639 Computer Vision, and before grad school he worked for about a year and a half as a manufacturing engineer in Pune, India. Off the clock he races 5Ks in Boston and runs a YouTube vlog.',
      chips: ['Projects', 'Education', 'Is he open to co-ops?'] },

    { id: 'education', keys: ['education', 'study', 'studying', 'university', 'college', 'degree', 'masters', 'master', 'ms in', 'northeastern', 'graduate', 'graduation', 'graduating', 'coursework', 'courses', 'undergrad', 'bachelor', 'pune university', 'savitribai', 'automobile engineering'],
      answer: 'Tejas is doing an <b>MS in Artificial Intelligence</b> (Computer Vision concentration) at Northeastern University in Boston, expected <b>December 2027</b>. His coursework includes Machine Learning, Computer Vision, Natural Language Processing, and Applied Programming & Data Processing for AI.',
      more: 'Before that he earned a <b>BE in Automobile Engineering</b> from Savitribai Phule Pune University in India (April 2024).',
      chips: ['GPA', 'Research', 'Skills'] },

    { id: 'gpa', keys: ['gpa', 'cgpa', 'grades', 'grade', 'marks', 'score in masters'],
      answer: 'Tejas has a <b>3.6 / 4.0</b> GPA in his MS in Artificial Intelligence at Northeastern.' },

    { id: 'coop', keys: ['co-op', 'coop', 'co op', 'internship', 'intern', 'available', 'availability', 'start date', 'when can he start', 'open to work', 'looking for', 'hiring', 'job', 'jobs', 'role', 'roles', 'position', 'opportunity', 'spring 2027', 'full time', 'full-time'],
      answer: 'Yes, Tejas is open to <b>2027 co-ops: Spring, Summer or Fall</b> in applied AI and machine learning, especially computer vision. He’s based in Boston and open to co-ops anywhere in the US.',
      more: 'Roles that fit him best: computer vision (detection, tracking, counting), model evaluation (finding where models fail and measuring why), and ML engineering (PyTorch pipelines from raw data to a working demo). He has also built LLM agents with LangGraph, RAG and MCP.',
      chips: ['Work authorization', 'Contact', 'Resume'] },

    { id: 'workauth', keys: ['visa', 'sponsorship', 'sponsor', 'work authorization', 'authorization', 'authorized', 'f1', 'f-1', 'cpt', 'opt', 'stem opt', 'h1b', 'h-1b', 'citizen', 'green card', 'eligible to work', 'legally'],
      answer: WORK_AUTHORIZATION },

    { id: 'pay', keys: ['salary', 'pay', 'paid', 'compensation', 'stipend', 'hourly', 'per hour', 'rate', 'expected salary', 'expectations', 'ctc', 'money'],
      answer: PAY_EXPECTATIONS },

    { id: 'location', keys: ['location', 'where does he live', 'where is he based', 'where does he stay', 'based', 'relocate', 'relocating', 'relocation', 'remote', 'hybrid', 'onsite', 'on-site', 'boston', 'move'],
      answer: 'Tejas is based in <b>Boston, MA</b> and is open to co-ops <b>anywhere in the US</b>, including relocating.' },

    { id: 'hometown', keys: ['where is he from', 'where are you from', 'hometown', 'home town', 'india', 'indian', 'pune', 'grew up', 'native', 'nationality', 'born', 'birthplace', 'birth place', 'where was he born', 'where he born', 'roots'],
      answer: ['Made in <b>India</b>, fine-tuned in <b>Pune</b> (engineering degree and his first job), now deployed in <b>Boston</b>. Still installing the winter update.',
        'Origin story: <b>India</b>. Training data: <b>Pune</b>, where he studied and worked as an engineer. Current deployment: <b>Boston</b>, where the herring are.',
        'He’s from <b>India</b> and spent his <b>Pune</b> years studying and working as an engineer. Then he moved to Boston and swapped monsoons for snowstorms.'] },

    { id: 'skills', keys: ['skills', 'skill', 'tech stack', 'stack', 'technologies', 'tools', 'languages', 'programming', 'python', 'pytorch', 'opencv', 'yolo', 'vit', 'transformers', 'sql', 'docker', 'fastapi', 'tableau', 'mlflow', 'prometheus', 'grafana', 'clip', 'good at', 'expertise'],
      answer: '<b>Languages:</b> Python, SQL.<br><b>ML & vision:</b> PyTorch, YOLO, Vision Transformers, OpenCV, scikit-learn, BoT-SORT/ByteTrack, Roboflow, Hugging Face.<br><b>AI & agents:</b> LangGraph, RAG, MCP, OpenAI API, Pinecone, Tavily.<br><b>MLOps:</b> MLflow, Prometheus, Grafana, Docker, GitHub Actions.<br><b>Backend & tools:</b> FastAPI, Streamlit, PostgreSQL, Pandas, NumPy, Git, Tableau.',
      chips: ['Projects', 'Research'] },

    { id: 'projects', keys: ['~projects', '~project', 'portfolio', '~built', '~build', 'work samples', 'what has he made', 'github projects', '~demos', '~demo', 'latest project', 'recent project', 'new project'],
      answer: 'Tejas has built 14 projects. The newest computer vision ones:<br>• <b>Fish passage: YOLO vs ViT</b>: on a camera it never saw, the Vision Transformer (RF-DETR) beats YOLO11 by up to +10.8 mAP50:95. ' + link('https://github.com/vanjaritejas/fish-passage-yolo-vs-vit', 'Code') + '<br>• <b>Motion deblur for number plates</b>: plate reads go from 38% to 98% with no neural network. ' + link('https://vanjaritejas.github.io/motion-deblur-plates/', 'Try it') + '<br>• <b>Zero-shot defect finder</b>: CLIP finds factory defects without seeing one (91.2 AUROC). ' + link('https://github.com/vanjaritejas/clip-anomaly-mvtec', 'Code') + '<br>• <b>VisionOps</b>: a detector that predicts its own failures (0.943 AUROC). ' + link('https://visionops.streamlit.app', 'Live demo') + '<br>Also: Camera Health Monitor, Customer 360, RiskLens, Restock, Trustcheck, TripMate AI, FrameSong and more.',
      chips: ['Fish passage', 'Motion deblur', 'VisionOps'] },
    { id: 'fishpassage', keys: ['fish passage', 'fishway', 'rf-detr', 'rfdetr', 'rf detr', 'dinov2', 'yolo vs vit', 'yolo vs transformer'],
      answer: '<b>Fish passage: YOLO vs Vision Transformer</b> detects, tracks and counts fish in fishway video, comparing YOLO11s with RF-DETR (a DINOv2 ViT) under one protocol. On cameras they have seen they are nearly tied (0.967 vs 0.975 mAP50). On a camera they never saw, the ViT is +8.7 to +10.8 mAP50:95 ahead, while YOLO is about 3× faster (71 FPS) and 3.4× smaller. ' + link('https://github.com/vanjaritejas/fish-passage-yolo-vs-vit', 'Code') },
    { id: 'deblur', keys: ['deblur', 'deblurring', 'motion blur', 'blur', 'blurry', 'number plate', 'license plate', 'licence plate', 'plates', 'ocr', 'wiener', 'cepstrum', 'unblur'],
      answer: '<b>Motion deblur for number plates</b> estimates the blur from the image itself (cepstrum), undoes it with a Wiener filter and reads the plate with OCR. Exact plate reads go from <b>38% to 98%</b> on 320 test images (99.7% on a held-out set), in about 76 ms per image, with no neural network. ' + link('https://vanjaritejas.github.io/motion-deblur-plates/', 'Try it') + ' ' + link('https://github.com/vanjaritejas/motion-deblur-plates', 'Code') },
    { id: 'clip', keys: ['clip', 'anomaly', 'anomalies', 'defect', 'defects', 'mvtec', 'zero-shot', 'zero shot', 'patchcore', 'industrial', 'factory', 'inspection'],
      answer: 'The <b>zero-shot defect finder</b> uses a frozen CLIP model to spot defects on industrial parts without training on any defect images. Across all 15 MVTec-AD categories it reaches <b>91.2 image AUROC</b> zero-shot, and with just 4 normal images, 96.7 pixel AUROC, close to PatchCore trained on about 240. ' + link('https://github.com/vanjaritejas/clip-anomaly-mvtec', 'Code') },
    { id: 'risk', keys: ['credit', 'credit risk', 'risklens', 'risk lens', 'default', 'loan', 'loans', 'bank', 'shap', 'fairness', 'xgboost', 'finance'],
      answer: '<b>RiskLens</b> predicts which borrowers will miss a payment, picks the decision threshold by business cost, explains each decision with SHAP and audits the model for bias. XGBoost reaches <b>0.782 ROC-AUC</b> on 30,000 Taiwan credit card clients. ' + link('https://credit-risk-model07.streamlit.app', 'Live app') + ' ' + link('https://github.com/vanjaritejas/credit-risk-model', 'Code') },
    { id: 'restock', keys: ['restock', 'forecast', 'forecasting', 'demand', 'inventory', 'retail', 'lightgbm', 'small shop', 'small shops'],
      answer: '<b>Restock</b> tells small shops how much to order next week, in plain words, with a normal-week and busy-week range. Its forecasts are 11% closer to real sales than the “last 4 weeks” rule, with about 18% less leftover stock. ' + link('https://restock-demand-forecasting.streamlit.app', 'Live app') + ' ' + link('https://github.com/vanjaritejas/restock-demand-forecasting', 'Code') },
    { id: 'c360', keys: ['customer 360', 'customer360', 'dbt', 'duckdb', 'marketing', 'attribution', 'identity resolution', 'data engineering', 'snowflake', 'data platform'],
      answer: 'The <b>Customer 360 data platform</b> is a dbt + DuckDB project that links one customer across eleven systems, compares attribution models, measures lift with a holdout test and only exports consented audiences: 100% identity precision, +11.4 pt holdout lift and 98 data tests in CI. ' + link('https://vanjaritejas.github.io/customer360-marketing-data-platform/', 'Live results') + ' ' + link('https://github.com/vanjaritejas/customer360-marketing-data-platform', 'Code') },

    { id: 'visionops', keys: ['visionops', 'vision ops', 'failure monitor', 'failing', 'failure', 'active learning', 'mlops', 'yolo11', 'knows when it'],
      answer: '<b>VisionOps</b> is an object detector that knows when it’s failing. It checks camera health on every frame, predicts with no labels whether YOLO11n is missing objects (from its confidence and embedding drift), and picks frames for active learning. On 3,200 degraded COCO frames the monitor reached <b>0.943 AUROC</b> and caught <b>78% of failures at 6.9% false alarms</b>. Served with FastAPI, Prometheus and Grafana. ' + link('https://visionops.streamlit.app', 'Live demo') + ' · ' + link('https://github.com/vanjaritejas/visionops', 'Code') },

    { id: 'trust', keys: ['trustcheck', 'trust check', 'hotel', 'hotels', 'rating', 'ratings', 'reviews', 'fake review', 'fake reviews', 'booking', 'multimodal'],
      answer: '<b>Trustcheck</b> asks: can you trust that hotel rating? It reads every review, compares the listed score with what recent guests say, looks for fake-review patterns and matches listing photos to guest photos with CLIP, then gives one 0–100 trust score with the evidence. Its review-text model has a <b>0.50★ average error</b>, 38% lower than the baseline, on 2,000 held-out reviews. ' + link('https://trustcheck-q7kw.onrender.com', 'Live demo') + ' ' + link('https://github.com/vanjaritejas/hotel-multimodal-rating', 'Code') },

    { id: 'camera', keys: ['camera health', 'camera health monitor', 'camera', 'fog', 'glare', 'lens', 'degradation', 'dashcam', 'health monitor'],
      answer: '<b>Camera Health Monitor</b> knows when a camera can’t see, and why. It scores every frame from 0 to 100 and names the cause: fog, glare, rain, lens dirt, darkness or blur, and raises stable early alerts. Built with PyTorch, OpenCV, scikit-learn, ONNX and Streamlit. ' + link('https://camera-health-monitor.streamlit.app', 'Try the live demo') + ' · ' + link('https://github.com/vanjaritejas/camera-health-monitor', 'Code') },

    { id: 'herring', keys: ['herring', 'fish', 'mit sea grant', 'sea grant', 'underwater', 'research', 'research assistant', 'ra', 'counting fish'],
      answer: 'From July to December 2026 Tejas was a <b>Research Assistant with MIT Sea Grant and Northeastern</b>. His question: <b>can a Vision Transformer beat YOLO at spotting river herring</b> (and telling them from other fish) in underwater video? He built a fair test set of <b>190 videos the models never trained on</b> (24,357 frames) and compared three approaches: the lab’s YOLO11-L, YOLO plus a ViT that relabels each box, and a ViTDet detector.',
      more: 'Results on the 190 unseen videos: <b>ViTDet was best overall</b> (mAP50 0.49 vs 0.38 for YOLO) and found 77% of herring vs 55%. But YOLO is far more precise (90% vs 43% when it says herring) and much better on crowded schools, and the ViT crop classifier didn’t beat YOLO alone. Next: fixing ViTDet on crowds and comparing fish counts on new Milford fish-passage video. The YOLO models were trained by labmates; Tejas built the test set, the ViT models and the evaluation. The code is private.' },

    { id: 'lane', keys: ['lane', 'lanes', 'lane detection', 'object detection', 'driver', 'self driving', 'autonomous', 'adas', 'road'],
      answer: '<b>Lane and object detection</b> is a dashcam driver-assistance prototype: OpenCV lane detection with a last-good-lane fallback, YOLO detection and tracking of cars and people, and a decision layer that raises a “front object near” alert. On the hardest of three test videos (1,199 frames) YOLO plus tracking ran at a median 20.2 ms per frame. ' + link('https://github.com/vanjaritejas/lane-and-object-detection', 'Code') },

    { id: 'framesong', keys: ['framesong', 'frame song', 'film', 'movie', 'song from photos', 'video generation'],
      answer: '<b>FrameSong</b> turns a few photos into a short film with its own song. Claude plans the story, shots and lyrics, and each photo is redrawn and animated shot by shot. Built with Next.js, Supabase, fal.ai and the Claude API. Five photos become a 24-second film for about $1.40. ' + link('https://framesong.vercel.app', 'Live app') + ' · ' + link('https://github.com/vanjaritejas/framesong', 'Code') },

    { id: 'rag', keys: ['rag', 'copilot', 'it support', 'retrieval', 'pinecone', 'agentic rag', 'question answering'],
      answer: 'The <b>Agentic RAG Copilot for IT Support</b> answers questions over documents: OpenAI embeddings, Pinecone retrieval and LangGraph orchestration, with LLM relevance grading and a self-correcting loop that rewrites the query and searches the web (Tavily) instead of giving a low-confidence answer. A FastAPI backend and web UI show answers, sources and the workflow trace.' },

    { id: 'travel', keys: ['travel', 'tripmate', 'trip', 'multi-agent', 'multi agent', 'multiagent', 'agents', 'agent', 'langgraph', 'mcp server'],
      answer: '<b>TripMate AI</b> is a multi-agent travel planner in LangGraph. Describe a trip in plain words and a supervisor sends it to flight, hotel and weather agents, then budget and itinerary agents build a day-by-day plan that <b>pauses for your approval</b>. Running the agents in parallel cut planning time from 22 s to 8 s, and it has 65 tests. Revisions re-run only the agents your feedback affects, and every trip is checkpointed. It now plans multi-city trips, remembers how you usually travel, and comes with a map, packing list, PDF and calendar export; an evaluation suite runs in CI. ' + link('https://tripmate-ai-wje7.onrender.com', 'Live demo') + ' · ' + link('https://github.com/vanjaritejas/TripMate-AI---A-Multi-Agent-Travel-Planner-with-LangGraph', 'Code') },

    { id: 'vqa', keys: ['vqa', 'visual question', 'question answering bot', 'distilbert'],
      answer: '<b>Visual question answering</b> (in progress) asks whether the model actually looks at the image: a ViT + DistilBERT model against a question-only baseline on VQA v2. ' + link('https://github.com/vanjaritejas/Visual-Question-Answering-Bot', 'Code') },

    { id: 'verify', keys: ['verification', 'financial advisory', 'verifier', 'llm verification'],
      answer: 'Tejas contributed to a 4-person research project comparing four LLM verification strategies (none, self, peer, dedicated verifier) for reliability in a multi-agent financial advisory system. He wrote the documentation and reviewed code and evaluation design.' },

    { id: 'experience', keys: ['experience', 'work experience', 'worked', 'previous job', 'industry', 'vedkalp', 'junior engineer', 'manufacturing', 'company', 'employer', 'career'],
      answer: 'Tejas’s experience so far:<br>• <b>Research Assistant</b>, MIT Sea Grant & Northeastern (Jul – Dec 2026): computer vision for detecting, tracking and counting river herring.<br>• <b>Teaching Assistant</b>, EECE 5639 Computer Vision, Northeastern (Sep – Dec 2026): gave a lecture on linear regression and supported final projects.<br>• <b>Junior Engineer, Manufacturing & Equipment Ops</b>, Vedkalp Techno Plast, Pune (Apr 2024 – Oct 2025): diagnosed equipment failures, built Tableau KPI dashboards, and trained and supervised 10+ colleagues.<br>• <b>Internship Trainee</b>, Vedkalp Techno Plast (Mar – Apr 2023): CNC machines and CNC programming.',
      chips: ['Research', 'Teaching'] },

    { id: 'teaching', keys: ['teaching', 'ta', 'teaching assistant', 'course assistant', 'eece 5639', '5639', 'mentor', 'mentorship'],
      answer: 'From September to December 2026 Tejas was a <b>Teaching Assistant for EECE 5639, Computer Vision</b> at Northeastern, under Prof. Dipanjan Saha. He gave a lecture on linear regression and supported students through their final course projects.' },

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
      answer: 'Tejas runs <b>Tejas Vlog in USA</b> on YouTube: student life in Boston and trips around the US (Las Vegas, Antelope Canyon and, most recently, Akshardham in New Jersey), filmed and edited by him. 48 videos so far, Shorts included. ' + link(facts.youtube, 'Watch on YouTube') },

    { id: 'hobbies', keys: ['hobby', 'hobbies', 'free time', 'fun', 'interests', 'passion', 'passions', 'weekend', 'outside work'],
      answer: 'Outside of work Tejas runs Boston road races with the Cambridge Running Club and makes vlogs about life in Boston for his YouTube channel.',
      chips: ['Running', 'Vlog'] },

    { id: 'site', keys: ['website', 'this site', 'this website', 'how was this built', 'who made this', 'built this site', 'edge detection'],
      answer: 'This site is plain HTML, CSS and JavaScript, hosted on GitHub Pages. The hero video is the Charles River, filmed by Tejas, and moving your cursor over it runs live edge detection in your browser.' }
  ];

  /* Small talk and questions that aren't about Tejas, so friends get a sensible answer too. */
  /* Tiny looping clips from Tejas's own herring footage, used like reaction GIFs. */
  function gif(name, caption) {
    return '<span class="rgif"><video src="video/react-' + name + '.mp4" autoplay muted loop playsinline aria-hidden="true"></video>' + (caption ? '<small>' + caption + '</small>' : '') + '</span>';
  }
  var smalltalk = [
    { keys: ['hi', 'hello', 'hey', 'hii', 'hiii', 'yo', 'namaste', 'hola', 'good morning', 'good evening', 'good afternoon', 'sup', 'whats up', 'what s up', 'wassup'],
      answer: ['Hi! I’m Tejas’s assistant. Ask me about his projects, research, co-op plans, or what he does for fun.',
        'Hey! You found the one bot on the internet that only knows about one person. Ask me anything about Tejas.',
        'Hello! I’ve been trained on exactly one dataset: Tejas. Projects, research, running, co-ops, go ahead.'] },
    { keys: ['how are you', 'how r u', 'how are u', 'how is it going', 'hows it going', 'how you doing', 'how are things'],
      answer: ['Running at 100% confidence, unlike some fish detectors I know. What would you like to know about Tejas?',
        'Doing great. No GPU queue, no fog, no overlapping herring. What can I tell you about Tejas?',
        'Better now that someone’s talking to me. Ask me about Tejas’s work!'] },
    { keys: ['are you a bot', 'are you ai', 'are you real', 'are you human', 'is this tejas', 'are you tejas', 'chatgpt', 'gpt', 'what are you', 'who made you', 'who built you', 'smarter than'],
      answer: ['I’m a small assistant Tejas built for his site. No live AI, just facts he wrote down, so I can’t make things up. If I don’t know something, I can pass your question to him.',
        'Not ChatGPT, not Tejas, just his homemade bot. I answer from notes he wrote, which means zero hallucinations and a very narrow worldview.',
        'Tejas built me. I’m basically a well-organised notebook that talks back. Ask me about him and I’m surprisingly good.'] },
    { keys: ['what can you do', 'what do you know', 'help', 'options', 'menu', 'what should i ask', 'commands'],
      answer: 'I know Tejas’s projects, research, skills, résumé, co-op plans, running and vlog. Tap a suggestion below or just ask in your own words.' },
    { keys: ['thank', 'thanks', 'thank you', 'thx', 'ty', 'appreciate', 'tysm'],
      answer: ['You’re welcome! Anything else?', 'Anytime. I’ll be here, not counting fish.', 'Happy to help. Tejas says thanks too (probably).'] },
    { keys: ['bye', 'goodbye', 'see you', 'see ya', 'cya', 'later', 'gtg'],
      answer: ['Bye! If you’d like to talk to Tejas himself, email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.',
        'See you! And if you’re hiring co-ops for 2027, you know where to find him: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.'] },
    { keys: ['joke', 'funny', 'make me laugh', 'another one', 'lol', 'lmao', 'haha', 'hahaha'],
      answer: ['Why did the computer vision model break up with the camera? Too much noise in the relationship. Tejas would have tested it on fog first.',
        'Why don’t herring play cards? Too many of them in one school, and YOLO keeps counting two of them as one.' + gif('twofish', 'Exhibit A: two fish, one box.'),
        'Tejas’s detector drove into fog. Its confidence went from 0.94 to “is that a car?”. That’s literally why he built VisionOps.',
        'A ViT and YOLO walk into a bar. The ViT sees the whole room, YOLO spots the bartender first, and nobody can count the fish.',
        'How does a computer vision student flirt? “Are you a bounding box? Because I’ve been drawn to you.”'] },
    { keys: ['girlfriend', 'gf', 'boyfriend', 'bf', 'single', 'married', 'wife', 'husband', 'crush', 'dating', 'relationship', 'love life', 'girl friend', 'partner', 'lover', 'taken'],
      answer: ['Relationship status: in a long-term relationship with his GPU queue. Anything more personal, you’ll have to ask Tejas yourself.',
        'He’s fully committed… to 2027 co-op applications. That’s all I’m cleared to share.',
        'Classified. Even I don’t have labels for that dataset.',
        'The only thing he’s been chasing lately is a faster 5K. The rest is above my pay grade.'] },
    { keys: ['love you', 'love u', 'i love you', 'marry me', 'date me', 'be mine', 'will you marry'],
      answer: ['Flattered, but I’m a JavaScript file. If it’s Tejas you’re after, his inbox is <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.',
        'Aww. I’d blush, but I don’t have a GPU for that.'] },
    { keys: ['handsome', 'cute', 'good looking', 'smart', 'genius', 'legend', 'cool guy', 'goat', 'talented', 'impressive'],
      answer: ['I’ll pass that along. He’ll pretend he isn’t smiling.',
        'Agreed. Smart enough to build me, humble enough to let me do the talking.',
        'Noted with 0.99 confidence. Want to see the projects that back it up?' + gif('herring', 'Confidence, visualised.')] },
    { keys: ['fuck', 'fck', 'fuk', 'shit', 'bitch', 'wtf', 'damn', 'asshole', 'bastard', 'crap', 'bullshit', 'motherfucker', 'stfu', 'hell'],
      answer: ['Whoa, that went straight into my “non-herring” bin. Want to try a question about Tejas instead?',
        'I’ll pretend my detector missed that one. Ask me about his projects, research or 5K times.',
        'Language! Recruiters read this chat too. Ask me something about Tejas and I’ll make it worth your while.',
        'Rough day? Same energy as a YOLO model staring at a crowded fish school. Ask me something and I’ll try to cheer you up.'] },
    { keys: ['stupid', 'dumb', 'useless', 'idiot', 'shut up', 'trash', 'bad bot', 'worst', 'sucks', 'boring'],
      answer: ['Ouch. I’m a few hundred lines of JavaScript doing my best. Ask about Tejas’s projects and let me redeem myself.',
        'Harsh but fair: I’m not a live AI. I do know a lot about Tejas though, so try me on his research or projects.',
        'Feedback logged, right next to “make the bot smarter”. Meanwhile you can email Tejas directly at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.'] },
    { keys: ['roast', 'roast him', 'roast tejas', 'make fun'],
      answer: ['Roast mode: he spent an evening teaching a bot to answer “gf?” instead of training another model. Also, his 5K pace is 11:09 a mile. He’s working on both.',
        'Roast: he built a model that predicts when other models fail, and his own website bot still can’t tell you the weather.'] },
    { keys: ['age', 'how old', 'birthday', 'birth date', 'date of birth', 'dob'],
      answer: ['Age is the one metric he doesn’t publish. Old enough to have shipped 7 projects, young enough to still run 5Ks for fun.',
        'Classified, like his favourite hyperparameters. Ask me about his projects instead!',
        'Somewhere between “first YOLO model” and “first half marathon”. That’s all the precision I’ve got.'] },
    { keys: ['weather', 'temperature', 'snow', 'rain today', 'cold', 'forecast'],
      answer: ['I can’t check the weather, but it’s Boston, so: probably cold. Tejas runs in it anyway.',
        'Weather data isn’t in my training set. His Camera Health Monitor can tell you if it’s foggy, though, if you point a camera outside.'] },
    { keys: ['food', 'hungry', 'pizza', 'biryani', 'paneer', 'cook', 'cooking', 'favorite food', 'eat', 'dinner', 'lunch'],
      answer: 'He makes homemade paneer, and there’s literally a vlog about it on his YouTube channel. Boston pizza is still under evaluation.' },
    { keys: ['cricket', 'ipl', 'football', 'soccer', 'nba', 'nfl', 'sports', 'virat', 'messi', 'ronaldo'],
      answer: 'The only sport in my data is running: 5Ks with the Cambridge Running Club and a first half marathon coming up. His cricket takes are not in my training set.' },
    { keys: ['politics', 'election', 'trump', 'biden', 'modi', 'religion', 'god', 'war'],
      answer: 'I stay out of politics. Counting fish is controversial enough.' },
    { keys: ['write code', 'code for me', 'homework', 'assignment', 'leetcode', 'debug', 'solve this', 'python code', 'fix my code'],
      answer: 'I only know Tejas, not your bug. If it’s EECE 5639 Computer Vision, he was a TA there, and office hours beat chatbots.' },
    { keys: ['ok', 'okay', 'cool', 'nice', 'great', 'awesome', 'wow', 'good', 'hmm', 'k', 'interesting', 'sure'],
      answer: ['Glad that helped. Want to see his projects or how to contact him?', 'Right? Want the research next, or his projects?', 'Cool cool. Anything else about Tejas?'] }
  ];
  /* Replies for questions that aren't about Tejas at all. One is picked at random. */
  var offTopic = [
    'That one’s outside my training data. I was trained on exactly one person: Tejas. Ask me about his projects, research or co-op plans.' + gif('twofish', 'Me, trying to answer that.'),
    'My confidence on that is about 0.02, below my 0.25 threshold, so no box drawn. Ask me something about Tejas instead.',
    'Out of distribution! I only saw Tejas during training. Try his work, his research or how to reach him.' + gif('twofish', 'Live footage of my brain right now.'),
    'I’d love to help, but my whole world is one guy in Boston who counts fish with AI. Ask about his projects, skills or running.',
    'I’m a one-topic model, and the topic is Tejas. Projects, research, co-ops and 5Ks are all fair game.'
  ];
  var gibberish = ['That looks like a keyboard smash. My tokenizer flinched. Try “projects” or “Is he open to co-ops?”',
    'Even YOLO couldn’t detect a question in that. Try asking about Tejas’s projects or research.' + gif('twofish', 'YOLO, also confused.')];


  var starters = ['Who is Tejas?', 'Is he open to co-ops?', 'Projects', 'Skills', 'Contact'];
  var chipMap = { 'Projects': 'projects', 'Education': 'education', 'GPA': 'gpa', 'Research': 'herring', 'Skills': 'skills', 'Contact': 'contact', 'Resume': 'resume',
    'Work authorization': 'workauth', 'Is he open to co-ops?': 'coop', 'Camera Health Monitor': 'camera', 'River herring': 'herring', 'RAG Copilot': 'rag',
    'Teaching': 'teaching', 'VisionOps': 'visionops', 'Fish passage': 'fishpassage', 'Motion deblur': 'deblur', 'Trustcheck': 'trust', 'Running': 'running', 'Vlog': 'vlog', 'Who is Tejas?': 'about' };

  return { facts: facts, topics: topics, smalltalk: smalltalk, offTopic: offTopic, gibberish: gibberish, starters: starters, chipMap: chipMap };
})();
