# It's Me — Local AI lab and open-source ecosystem

## Mission
Reduce barriers to communication, not autistic behavior. The communicator owns their words, refusal, privacy and pace. The experimental AI may suggest options; it cannot choose or speak a message. No model, network, account or permission is required for core AAC.

## First lab implementation
Optional local AI picture search ideas in the adaptive picture editor and personal phrase editor. Uses the browser's ready LanguageModel runtime only, on an explicit click. It suggests at most four bounded search labels from a user-chosen search expression. No history, camera, microphone, photo access or cloud fallback. No automatic model downloads. Every candidate is selected manually and all image saves remain explicit. This is an experimental adapter, not a validated clinical system. Simulated runtime tests are not real inference tests.

## Repository discovery and evaluation queue
The following public projects were located; their capabilities are research leads, not claims of completed integrations. Before importing any code or model, pin the commit, verify the precise license (including model and artwork licenses), audit dependencies, and test in a disposable branch.

| Project | Evaluation target |
|---|---|
| [Cboard](https://github.com/cboard-org/cboard) | AAC architecture, localization, symbol selection and switch access |
| [AsTeRICS Grid](https://github.com/asterics/AsTeRICS-AAC) | Flexible offline access and navigation |
| [SweetSuite](https://github.com/open-aac/sweet-suite-aac) | Board interchange and portability |
| [Sprout AAC](https://github.com/sproutaac/app) | Offline-first child-accessible design and stable motor planning |
| [LibreAAC](https://github.com/libretastic/libreaac) | Native Open Board Format handling |
| [Open Board Format](https://github.com/open-aac/openboardformat) | OBF/OBZ interoperability |
| [FreeAAC](https://github.com/sonicbaume/FreeAAC) | Cross-platform AAC |
| [OpenSpeak](https://github.com/KylerD/open-speak) | Local word suggestions |
| [OTTAA](https://github.com/OTTAA-Project/ottaa_project_flutter) | Predictive AAC research |
| [Mulberry Symbols](https://github.com/mulberrysymbols/mulberry-symbols) | Existing pinned picture collection; retain artwork credits |
| [ARASAAC](https://github.com/Arasaac) | Optional noncommercial visual resources |
| [Open Language Processing API](https://github.com/InteraactionGroup/olpapi) | Pictogram mapping research |
| [Transformers.js](https://github.com/huggingface/transformers.js) | Small on-device text embeddings for semantic retrieval |
| [ONNX Runtime](https://github.com/microsoft/onnxruntime) | WASM/WebGPU and native model execution |
| [WebLLM](https://github.com/mlc-ai/web-llm) | Optional larger local models, only if resource budgets permit |
| [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) | Offline neural voices and optional speech input |
| [MediaPipe web samples](https://github.com/google-ai-edge/mediapipe-samples-web) | Optional explicit gesture input, never emotional or intention inference |
| [Iris](https://github.com/AventureStudio/iris) | Gaze-based selection research |
| [Awesome Assistive Tech](https://github.com/openassistive/awesome-assistivetech) | Further discovery |

## Integration order
1. Make semantic image retrieval work on low-memory iPhones/iPads and Android using a small pinned embedding model and precomputed public catalog vectors. Compare against lexical search. No private prompts sent to a server.
2. Add import/export interoperability via OBF/OBZ; do not rearrange existing boards.
3. Test optional local neural speech, with a device voice fallback and model download controls.
4. Co-design explicit gesture or gaze selection with AAC users. No surveillance, no automatic claims about a person's intent, no automatic speech.
5. Add more licensed picture packs in small resumable chunks. Keep source attribution.
6. Invite autistic AAC users and SLPs to review accessibility and usability; compensate contributors where possible. No real child data collection in this lab.

## Release gates
- Existing communication continues even if the model fails or is absent.
- No silent edits to established vocabulary or tile positions.
- Real-device offline, touch, switch, speech and memory tests on iOS and Android.
- Compare retrieval usefulness, intentional selections and correction effort against the existing search; do not claim clinical efficacy from engineering tests.
- Consent, privacy and license review before new data collection or redistribution.
- No production rollout until these gates pass.

Clinical reference: https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/
Browser model API: https://developer.chrome.com/docs/ai/prompt-api
