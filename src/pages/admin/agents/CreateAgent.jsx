    // import React, { useState, useRef, useEffect } from "react";
    // import axios from "axios";
    // import { useNavigate } from "react-router-dom";
    // import {
    //   ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
    //   Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
    //   BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
    //   ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
    //   PhoneForwarded, KeyRound, Trash2, X,
    //   ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
    //   MicOff, PhoneOff,
    // } from "lucide-react";
    // import { motion, AnimatePresence } from "framer-motion";
    // import { toast } from "react-toastify";
    // import { Room, RoomEvent, Track } from "livekit-client";

    // import ThemeToggle from "../../../components/ThemeToggle";
    // import config from "../../../config/Config";

    // // ============================================================
    // // STATIC DATA
    // // ============================================================
    // const MODELS = [
    //   { name: "Agni Premium Lite", credits: "0.7 credits/min" },
    //   { name: "Agni Duplex", credits: "1 credits/min" },
    //   { name: "Agni 5.0 Lite", credits: "0.5 credits/min" },
    //   { name: "Agni 5.0", credits: "0.6 credits/min" },
    // ];

    // const DEFAULT_VOICE_COLORS = [
    //   "from-rose-400 to-pink-500", "from-orange-400 to-red-500",
    //   "from-blue-400 to-indigo-500", "from-emerald-400 to-teal-500",
    //   "from-purple-400 to-pink-500", "from-amber-400 to-orange-500",
    // ];

    // const TIMEZONES = [
    //   "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
    //   "America/New_York", "Europe/London", "Australia/Sydney",
    // ];

    // const FUNCTION_OPTIONS = [
    //   { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
    //   { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
    //   { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
    //   { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
    // ];

    // const EXTRACTION_FIELD_TYPES = [
    //   { id: "text", label: "Text", icon: Equal },
    //   { id: "selector", label: "Selector", icon: List },
    //   { id: "yesno", label: "Yes/No", icon: CircleDot },
    //   { id: "number", label: "Number", icon: Hash },
    // ];

    // const COUNTRIES = [
    //   { name: "India", code: "+91", iso: "IN" },
    //   { name: "United States", code: "+1", iso: "US" },
    //   { name: "United Kingdom", code: "+44", iso: "GB" },
    //   { name: "Australia", code: "+61", iso: "AU" },
    // ];

    // // ============================================================
    // // TEST SESSION (WEB CALL) CONSTANTS
    // // ============================================================
    // const TEST_CALLER_NAME = "test";
    // const TEST_CALLER_NUMBER = "+919876243210";
    // const SESSION_POLL_INTERVAL_MS = 2000;

    // const getAuthHeaders = () => {
    //   const token = localStorage.getItem("access_token") || localStorage.getItem("accessToken");
    //   return {
    //     "Content-Type": "application/json",
    //     Accept: "application/json",
    //     ...(token ? { Authorization: `Bearer ${token}` } : {}),
    //   };
    // };

    // const parseApiError = (error, fallback) => {
    //   const responseData = error?.response?.data;
    //   const detail = responseData?.detail;
    //   if (Array.isArray(detail)) {
    //     return detail
    //       .map((item) => {
    //         const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
    //         return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
    //       })
    //       .join("; ");
    //   }
    //   if (typeof detail === "string") return detail;
    //   if (typeof responseData?.message === "string") return responseData.message;
    //   if (typeof error?.message === "string") return error.message;
    //   return fallback;
    // };

    // // ============================================================
    // // MAIN COMPONENT
    // // ============================================================
    // export default function CreateAgent() {
    //   const navigate = useNavigate();

    //   const [theme, setTheme] = useState(() => {
    //     const saved = localStorage.getItem("ravanai-theme");
    //     return saved === "light" ? "light" : "dark";
    //   });

    //   const handleThemeToggle = () => {
    //     const next = theme === "dark" ? "light" : "dark";
    //     setTheme(next);
    //     localStorage.setItem("ravanai-theme", next);
    //     document.documentElement.classList.toggle("dark", next === "dark");
    //     document.documentElement.style.colorScheme = next;
    //   };

    //   const [agentName, setAgentName] = useState("Unnamed Agent");
    //   const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
    //   const [knowledgeBases, setKnowledgeBases] = useState([]);
    //   const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
    //   const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);
    //   const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || "e28286da-9abd-4882-babb-696dd40e5635";
    //   const [isEditingName, setIsEditingName] = useState(false);
    //   const [functionSearch, setFunctionSearch] = useState("");

    //   const [model, setModel] = useState("Agni Premium Lite");
    //   const [showModelPicker, setShowModelPicker] = useState(false);
    //   const [showProviderSettings, setShowProviderSettings] = useState(false);
    //   const [providerModel, setProviderModel] = useState("Agni Premium Lite");
    //   const [providerAdvanced, setProviderAdvanced] = useState("Advanced");
    //   const [temperature, setTemperature] = useState(0.7);

    //   const [voice, setVoice] = useState("aarav");
    //   const [showVoicePicker, setShowVoicePicker] = useState(false);
    //   const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
    //   const [catalogLoading, setCatalogLoading] = useState(false);
    //   const [catalogError, setCatalogError] = useState("");
    //   const [selectedLanguage, setSelectedLanguage] = useState("english");

    //   const [memoryEnabled, setMemoryEnabled] = useState(false);
    //   const [showMemoryMenu, setShowMemoryMenu] = useState(false);
    //   const [emotionEnabled, setEmotionEnabled] = useState(false);
    //   const [showEmotionMenu, setShowEmotionMenu] = useState(false);

    //   const [accent, setAccent] = useState("indian");
    //   const [showAccentPanel, setShowAccentPanel] = useState(false);

    //   const [welcomeOpen, setWelcomeOpen] = useState(true);
    //   const [welcomeMode, setWelcomeMode] = useState("User speaks first");

    //   const [systemPrompt, setSystemPrompt] = useState("");
    //   const [timezone, setTimezone] = useState("UTC");
    //   const [showTimezonePicker, setShowTimezonePicker] = useState(false);

    //   // CALENDAR
    //   const [calendarTimezone, setCalendarTimezone] = useState("UTC");
    //   const [selectedCalendar, setSelectedCalendar] = useState("");

    //   // CRM
    //   const [salesforce, setSalesforce] = useState(false);
    //   const [gohighlevel, setGohighlevel] = useState(false);

    //   // SPEECH SETTINGS
    //   const [transcriptionLanguage, setTranscriptionLanguage] = useState("Auto-detect (default)");
    //   const [backgroundSound, setBackgroundSound] = useState("None");
    //   const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
    //   const [speechSpeed, setSpeechSpeed] = useState(1.0);
    //   const [reminderSeconds, setReminderSeconds] = useState(10);
    //   const [reminderTimes, setReminderTimes] = useState(1);
    //   const [reminderMessage, setReminderMessage] = useState("");

    //   // CALL SETTINGS
    //   const [voicemailDetection, setVoicemailDetection] = useState(false);
    //   const [endOnSilence, setEndOnSilence] = useState(false);
    //   const [silenceTimeout, setSilenceTimeout] = useState(10);
    //   const [durationLimit, setDurationLimit] = useState(30);
    //   const [emergencyFallback, setEmergencyFallback] = useState(false);
    //   const [advancedOpen, setAdvancedOpen] = useState(true);
    //   const [ringDuration, setRingDuration] = useState(30);

    //   // POST-CALL EXTRACTION
    //   const [extractionFields, setExtractionFields] = useState([]);
    //   const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
    //   const [extractionModel, setExtractionModel] = useState("GPT-4o mini");
    //   const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
    //   const addFieldRef = useRef(null);
    //   const extractionModelRef = useRef(null);

    //   // WEBHOOK SETTINGS
    //   const [webhookUrl, setWebhookUrl] = useState("");
    //   const [webhookHeaderName, setWebhookHeaderName] = useState("");
    //   const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
    //   const [webhookRetries, setWebhookRetries] = useState(0);
    //   const [webhooks, setWebhooks] = useState([]);

    //   const handleAddWebhook = () => {
    //     if (!webhookUrl.trim()) {
    //       toast.error("Please enter a webhook URL");
    //       return;
    //     }

    //     const newWebhook = {
    //       id: `wh-${Date.now()}`,
    //       url: webhookUrl.trim(),
    //       headers: webhookHeaderName.trim() && webhookHeaderValue.trim()
    //         ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() }
    //         : {},
    //       retries: webhookRetries,
    //     };

    //     setWebhooks((prev) => [...prev, newWebhook]);
    //     setWebhookUrl("");
    //     setWebhookHeaderName("");
    //     setWebhookHeaderValue("");
    //     setWebhookRetries(0);
    //     toast.success("Webhook added successfully!");
    //   };

    //   const handleRemoveWebhook = (id) => {
    //     setWebhooks((prev) => prev.filter((w) => w.id !== id));
    //   };

    //   useEffect(() => {
    //     const handler = (e) => {
    //       if (addFieldRef.current && !addFieldRef.current.contains(e.target)) {
    //         setShowAddFieldDropdown(false);
    //       }
    //       if (extractionModelRef.current && !extractionModelRef.current.contains(e.target)) {
    //         setShowExtractionModelDropdown(false);
    //       }
    //     };
    //     document.addEventListener("mousedown", handler);
    //     return () => document.removeEventListener("mousedown", handler);
    //   }, []);

    //   const handleAddExtractionField = (type) => {
    //     setShowAddFieldDropdown(false);
    //     const newField = {
    //       id: `field-${Date.now()}`,
    //       type,
    //       name: `field_${extractionFields.length + 1}`,
    //       description: "",
    //       required: false,
    //     };
    //     setExtractionFields((prev) => [...prev, newField]);
    //   };

    //   const handleRemoveExtractionField = (id) => {
    //     setExtractionFields((prev) => prev.filter((f) => f.id !== id));
    //   };

    //   const handleCopyExtraction = () => {
    //     const json = JSON.stringify(extractionFields, null, 2);
    //     navigator.clipboard.writeText(json);
    //     toast.success("Copied to clipboard");
    //   };

    //   const handlePasteExtraction = async () => {
    //     try {
    //       const text = await navigator.clipboard.readText();
    //       const parsed = JSON.parse(text);
    //       if (Array.isArray(parsed)) {
    //         setExtractionFields(parsed);
    //         toast.success("Pasted successfully");
    //       } else {
    //         toast.error("Invalid format");
    //       }
    //     } catch {
    //       toast.error("Nothing to paste");
    //     }
    //   };

    //   // ⭐ ALL SECTIONS COLLAPSED BY DEFAULT (matches screenshot)
    //   const [openSections, setOpenSections] = useState({
    //     functions: false,
    //     calendars: false,
    //     crm: false,
    //     knowledge: false,
    //     speech: false,
    //     call: false,
    //     postcall: false,
    //     webhook: false,
    //   });

    //   const toggleSection = (key) =>
    //     setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

    //   // FUNCTIONS STATE
    //   const [functions, setFunctions] = useState([]);
    //   const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
    //   const [activeModal, setActiveModal] = useState(null);
    //   const functionDropdownRef = useRef(null);

    //   useEffect(() => {
    //     const handler = (e) => {
    //       if (functionDropdownRef.current && !functionDropdownRef.current.contains(e.target)) {
    //         setShowFunctionDropdown(false);
    //       }
    //     };
    //     document.addEventListener("mousedown", handler);
    //     return () => document.removeEventListener("mousedown", handler);
    //   }, []);

    //   const handleSelectFunctionType = (type) => {
    //     setShowFunctionDropdown(false);
    //     setActiveModal(type);
    //   };

    //   const handleAddFunction = (newFunction) => {
    //     setFunctions((prev) => [...prev, newFunction]);
    //     setActiveModal(null);
    //     toast.success(`${newFunction.name} added successfully!`);
    //   };

    //   const handleRemoveFunction = (id) => {
    //     setFunctions((prev) => prev.filter((fn) => fn.id !== id));
    //   };

    //   const handleAddKnowledgeBase = () => {
    //     navigate("/knowledge-base");
    //   };

    //   const filteredFunctions = functions.filter((fn) => {
    //     const q = functionSearch.trim().toLowerCase();
    //     if (!q) return true;
    //     return (
    //       fn.name?.toLowerCase().includes(q) ||
    //       fn.type?.toLowerCase().includes(q) ||
    //       fn.description?.toLowerCase().includes(q)
    //     );
    //   });

    //   const [isSaving, setIsSaving] = useState(false);
    //   const [saveMessage, setSaveMessage] = useState("");
    //   const [saveError, setSaveError] = useState("");
    //   const [createdAgent, setCreatedAgent] = useState(null);

    //   // ============================================================
    //   // TEST AGENT — SESSION API + LIVEKIT
    //   // ============================================================
    //   // testStatus: "idle" | "connecting" | "live" | "ending"
    //   const [testStatus, setTestStatus] = useState("idle");
    //   const [testSession, setTestSession] = useState(null);
    //   const [testReady, setTestReady] = useState(false);
    //   const [testMuted, setTestMuted] = useState(false);
    //   const [testError, setTestError] = useState("");
    //   const [testTranscript, setTestTranscript] = useState([]);
    //   const [agentSpeaking, setAgentSpeaking] = useState(false);
    //   const [testElapsed, setTestElapsed] = useState(0);

    //   const roomRef = useRef(null);
    //   const sessionIdRef = useRef(null);
    //   const pollRef = useRef(null);
    //   const timerRef = useRef(null);
    //   const audioContainerRef = useRef(null);
    //   const transcriptEndRef = useRef(null);
    //   const tearingDownRef = useRef(false);

    //   const stopPolling = () => {
    //     if (pollRef.current) {
    //       clearInterval(pollRef.current);
    //       pollRef.current = null;
    //     }
    //     if (timerRef.current) {
    //       clearInterval(timerRef.current);
    //       timerRef.current = null;
    //     }
    //   };

    //   // Disconnect LiveKit, stop polling, optionally DELETE the session on the server.
    //   const teardownTest = async ({ deleteSession = true } = {}) => {
    //     if (tearingDownRef.current) return;
    //     tearingDownRef.current = true;
    //     setTestStatus("ending");
    //     stopPolling();

    //     const room = roomRef.current;
    //     roomRef.current = null;
    //     if (room) {
    //       try {
    //         await room.disconnect();
    //       } catch (e) {
    //         console.error("LiveKit disconnect failed:", e);
    //       }
    //     }
    //     if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

    //     const sessionId = sessionIdRef.current;
    //     sessionIdRef.current = null;
    //     if (deleteSession && sessionId) {
    //       try {
    //         await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
    //       } catch (error) {
    //         console.error("Delete session failed:", error?.response?.data || error);
    //       }
    //     }

    //     setTestSession(null);
    //     setTestReady(false);
    //     setTestMuted(false);
    //     setAgentSpeaking(false);
    //     setTestElapsed(0);
    //     setTestStatus("idle");
    //     tearingDownRef.current = false;
    //   };

    //   const pollSession = async () => {
    //     const sessionId = sessionIdRef.current;
    //     if (!sessionId) return;
    //     try {
    //       const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
    //       const data = response.data || {};
    //       setTestReady(Boolean(data.ready));
    //       if (Array.isArray(data.transcript)) setTestTranscript(data.transcript);

    //       const ended =
    //         data.status === "ended" ||
    //         ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
    //       if (ended) {
    //         toast.info("Test call ended.");
    //         teardownTest({ deleteSession: false });
    //       }
    //     } catch (error) {
    //       console.error("Poll session failed:", error?.response?.data || error);
    //     }
    //   };

    //   const handleStartTest = async () => {
    //     if (testStatus !== "idle") return;

    //     const agentId =
    //       createdAgent?.id ||
    //       createdAgent?.agent_id ||
    //       import.meta.env.VITE_TEST_AGENT_ID;
    //     if (!agentId) {
    //       toast.error("Please save the agent first, then start the test.");
    //       return;
    //     }

    //     setTestError("");
    //     setTestTranscript([]);
    //     setTestStatus("connecting");

    //     try {
    //       const languageLabel =
    //         catalog.languages.find((item) => item.id === selectedLanguage)?.label || "English";

    //       // 1) Create session
    //       const response = await axios.post(
    //         `${config.BASE_URL}/sessions`,
    //         {
    //           agent_id: agentId,
    //           caller_name: TEST_CALLER_NAME,
    //           caller_number: TEST_CALLER_NUMBER,
    //           language: languageLabel,
    //         },
    //         { headers: getAuthHeaders() }
    //       );
    //       const data = response.data;
    //       sessionIdRef.current = data.session_id;
    //       setTestSession(data);

    //       // 2) Join the LiveKit room
    //       const room = new Room({ adaptiveStream: true, dynacast: true });
    //       roomRef.current = room;

    //       room.on(RoomEvent.TrackSubscribed, (track) => {
    //         if (track.kind === Track.Kind.Audio) {
    //           const el = track.attach();
    //           if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
    //         }
    //       });
    //       room.on(RoomEvent.TrackUnsubscribed, (track) => {
    //         track.detach().forEach((el) => el.remove());
    //       });
    //       room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
    //         setAgentSpeaking(speakers.some((s) => !s.isLocal));
    //       });
    //       room.on(RoomEvent.Disconnected, () => {
    //         if (!tearingDownRef.current && roomRef.current) teardownTest();
    //       });

    //       await room.connect(data.livekit.url, data.livekit.token);
    //       await room.localParticipant.setMicrophoneEnabled(true);
    //       try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

    //       setTestStatus("live");

    //       // 3) Poll session status + transcript, and run a call timer
    //       pollSession();
    //       pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
    //       timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
    //     } catch (error) {
    //       console.error("Start test failed:", error?.response?.data || error);
    //       const message = parseApiError(error, "Unable to start the test call.");
    //       setTestError(message);
    //       toast.error(message);
    //       await teardownTest();
    //     }
    //   };

    //   const handleEndTest = () => teardownTest();

    //   const handleToggleMute = async () => {
    //     const room = roomRef.current;
    //     if (!room) return;
    //     const nextMuted = !testMuted;
    //     try {
    //       await room.localParticipant.setMicrophoneEnabled(!nextMuted);
    //       setTestMuted(nextMuted);
    //     } catch (error) {
    //       console.error("Toggle mic failed:", error);
    //       toast.error("Unable to change microphone state.");
    //     }
    //   };

    //   // Auto-scroll transcript
    //   useEffect(() => {
    //     transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    //   }, [testTranscript]);

    //   // Clean up if the user leaves the page mid-call
    //   useEffect(() => {
    //     return () => {
    //       stopPolling();
    //       const room = roomRef.current;
    //       roomRef.current = null;
    //       if (room) room.disconnect();
    //       const sessionId = sessionIdRef.current;
    //       sessionIdRef.current = null;
    //       if (sessionId) {
    //         axios
    //           .delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() })
    //           .catch(() => {});
    //       }
    //     };
    //     // eslint-disable-next-line react-hooks/exhaustive-deps
    //   }, []);

    //   const formatElapsed = (total) => {
    //     const m = String(Math.floor(total / 60)).padStart(2, "0");
    //     const s = String(total % 60).padStart(2, "0");
    //     return `${m}:${s}`;
    //   };

    //   const normalizeTranscriptItem = (item) => {
    //     if (typeof item === "string") return { role: "", text: item };
    //     const role = String(item?.role || item?.speaker || item?.type || "").toLowerCase();
    //     const text = item?.text || item?.content || item?.message || "";
    //     return { role, text: typeof text === "string" ? text : JSON.stringify(text) };
    //   };

    //   useEffect(() => {
    //     let cancelled = false;
    //     const loadCatalog = async () => {
    //       setCatalogLoading(true);
    //       setCatalogError("");
    //       try {
    //         const token = localStorage.getItem("access_token") || localStorage.getItem("accessToken");
    //         const response = await axios.get(`${config.BASE_URL}/catalog`, {
    //           headers: {
    //             Accept: "application/json",
    //             ...(token ? { Authorization: `Bearer ${token}` } : {}),
    //           },
    //         });
    //         const data = response.data || {};
    //         const nextCatalog = {
    //           languages: Array.isArray(data.languages) ? data.languages : [],
    //           accents: Array.isArray(data.accents) ? data.accents : [],
    //           voices: Array.isArray(data.voices) ? data.voices : [],
    //         };
    //         if (!cancelled) {
    //           setCatalog(nextCatalog);
    //           if (nextCatalog.languages.length) {
    //             setSelectedLanguage((current) => nextCatalog.languages.some((item) => item.id === current) ? current : nextCatalog.languages[0].id);
    //           }
    //           if (nextCatalog.accents.length) {
    //             setAccent((current) => nextCatalog.accents.some((item) => item.id === current) ? current : nextCatalog.accents[0].id);
    //           }
    //           if (nextCatalog.voices.length) {
    //             setVoice((current) => nextCatalog.voices.some((item) => item.id === current) ? current : nextCatalog.voices[0].id);
    //           }
    //         }
    //       } catch (error) {
    //         const responseData = error?.response?.data;
    //         console.error("Failed to load catalog:", responseData || error);
    //         const detail = responseData?.detail;
    //         const message = Array.isArray(detail)
    //           ? detail.map((item) => {
    //               const field = Array.isArray(item?.loc) ? item.loc.slice(1).join(".") : "Field";
    //               return `${field}: ${item?.msg || "Invalid value"}`;
    //             }).filter(Boolean).join("; ")
    //           : typeof detail === "string"
    //             ? detail
    //             : typeof responseData?.message === "string"
    //               ? responseData.message
    //               : "Unable to load languages, accents and voices.";
    //         if (!cancelled) setCatalogError(message);
    //       } finally {
    //         if (!cancelled) setCatalogLoading(false);
    //       }
    //     };
    //     loadCatalog();
    //     return () => { cancelled = true; };
    //   }, []);

    //   useEffect(() => {
    //     let cancelled = false;
    //     const loadKnowledgeBases = async () => {
    //       const token = localStorage.getItem("access_token");
    //       setKnowledgeBasesLoading(true);
    //       try {
    //         const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, {
    //           headers: token ? { Authorization: `Bearer ${token}` } : {},
    //         });
    //         const items = Array.isArray(response.data?.items) ? response.data.items : [];
    //         if (!cancelled) setKnowledgeBases(items);
    //       } catch (error) {
    //         console.error("Failed to load knowledge bases:", error);
    //         if (!cancelled) setKnowledgeBases([]);
    //       } finally {
    //         if (!cancelled) setKnowledgeBasesLoading(false);
    //       }
    //     };
    //     loadKnowledgeBases();
    //     return () => { cancelled = true; };
    //   }, []);

    //   const handleSaveAgent = async () => {
    //     setSaveMessage("");
    //     setSaveError("");

    //     const trimmedName = agentName.trim();
    //     if (!trimmedName || trimmedName === "Unnamed Agent") {
    //       setSaveError("Please enter an agent name before saving.");
    //       return;
    //     }

    //     const accessToken = localStorage.getItem("access_token");
    //     if (!accessToken) {
    //       setSaveError("Authentication token not found. Please login again.");
    //       navigate("/login", { replace: true });
    //       return;
    //     }

    //     try {
    //       setIsSaving(true);
    //       const voiceMeta = catalog.voices.find((item) => item.id === voice);
    //       const selectedAccent = catalog.accents.find((item) => item.id === accent);
    //       const selectedLanguageMeta = catalog.languages.find((item) => item.id === selectedLanguage);
    //       const selectedModel = MODELS.find((item) => item.name === model) || MODELS[0];
    //       const voiceLanguages = voiceMeta?.languages || [selectedLanguage];
    //       const selectedCalendarIds = selectedCalendar && !["ghl", "calcom"].includes(selectedCalendar)
    //         ? [selectedCalendar]
    //         : [];
    //       const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;
    //       const payload = {
    //         name: trimmedName,
    //         status: "active",
    //         client_id: CLIENT_ID,
    //         timezone,
    //         model: {
    //           id: model === "Agni Premium Lite" ? "agni-premium-lite" : model.toLowerCase().replaceAll(" ", "-"),
    //           name: model,
    //           gender: "female",
    //         },
    //         voice: {
    //           id: voiceMeta?.id || voice,
    //           name: voiceMeta?.name || voice,
    //           gender: (voiceMeta?.gender || "unknown").toLowerCase(),
    //         },
    //         memory: { enabled: memoryEnabled },
    //         emotion: { enabled: emotionEnabled },
    //         accent: {
    //           country: selectedAccent?.label || accent,
    //           language: selectedLanguageMeta?.label || "English",
    //           languages: (selectedAccent?.languages || []).map((id) => catalog.languages.find((item) => item.id === id)?.label || id),
    //         },
    //         welcome_message: {
    //           enabled: welcomeMode !== "Silent",
    //           message: welcomeMessage,
    //         },
    //         system_prompt: {
    //           role: "customer_support",
    //           instruction: systemPrompt,
    //           behavior: "Be polite, clear and concise.",
    //         },
    //         functions: functions.map(({ id, ...fn }) => ({
    //           type: fn.type === "custom_function" ? "custom" : fn.type,
    //           name: fn.name,
    //           description: fn.description || "",
    //           enabled: fn.enabled !== false,
    //           configuration: {
    //             ...(fn.url ? { url: fn.url } : {}),
    //             ...(fn.method ? { method: fn.method } : {}),
    //             ...(fn.configuration || {}),
    //           },
    //         })),
    //         calendar: {
    //           enabled: selectedCalendarIds.length > 0,
    //           calendar_ids: selectedCalendarIds,
    //         },
    //         crm_sync: {
    //           enabled: Boolean(crmProvider),
    //           provider: crmProvider,
    //           configuration: {},
    //         },
    //         knowledge_base: {
    //           enabled: selectedKnowledgeBaseIds.length > 0,
    //           knowledge_base_ids: selectedKnowledgeBaseIds,
    //         },
    //         speech_settings: {
    //           language: selectedLanguage === "english" ? "en-IN" : selectedLanguage,
    //           speed: speechSpeed,
    //           pitch: 0,
    //           silence: { enabled: endOnSilence, timeout_seconds: silenceTimeout },
    //           transcription_language: transcriptionLanguage === "Auto-detect (default)" ? null : transcriptionLanguage,
    //           background_sound: backgroundSound === "None" ? null : backgroundSound,
    //           interruption_sensitivity: interruptionSensitivity,
    //           reminder_message: {
    //             enabled: Boolean(reminderMessage.trim()),
    //             message: reminderMessage || null,
    //             max_reminders: reminderTimes,
    //             interval_seconds: reminderSeconds,
    //           },
    //         },
    //         call_settings: {
    //           recording_enabled: true,
    //           transcription_enabled: true,
    //           max_duration: { enabled: true, seconds: durationLimit * 60 },
    //           fallback: {
    //             enabled: true,
    //             message: "Sorry, I am unable to help with that right now. Please try again later.",
    //           },
    //           voicemail_detection: voicemailDetection,
    //           end_call_on_silence: { enabled: endOnSilence, timeout_seconds: endOnSilence ? silenceTimeout : null },
    //           emergency_fallback: { enabled: emergencyFallback, phone_number: null },
    //           advanced: { ring_duration_seconds: ringDuration },
    //         },
    //         post_call_data_extraction: {
    //           enabled: extractionFields.length > 0,
    //           fields: extractionFields.map(({ id, type, ...field }) => ({
    //             name: field.name,
    //             description: field.description || "",
    //             type: type === "text" ? "string" : type === "yesno" ? "boolean" : type === "number" ? "number" : "string",
    //             required: Boolean(field.required),
    //           })),
    //         },
    //         webhook_settings: {
    //           enabled: webhooks.length > 0 || Boolean(webhookUrl.trim()),
    //           events: ["call_started", "call_ended"],
    //           configuration: {
    //             url: webhooks[0]?.url || webhookUrl || "",
    //             method: webhooks[0]?.method || "POST",
    //             headers: webhooks[0]?.headers || {},
    //             timeout_seconds: 10,
    //             retries: webhookRetries,
    //           },
    //         },
    //         prompt_variables: {
    //           company_name: "Agni AI",
    //           support_email: "support@example.com",
    //           language: selectedLanguageMeta?.label || "English",
    //         },
    //         metadata: { department: "customer_support", environment: "development" },
    //       };

    //       const response = await axios.post(`${config.BASE_URL}/agents`, payload, {
    //         headers: {
    //           "Content-Type": "application/json",
    //           Accept: "application/json",
    //           Authorization: `Bearer ${accessToken}`,
    //         },
    //       });

    //       setCreatedAgent(response.data);
    //       setSaveMessage("Agent created successfully.");
    //       localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

    //       // Show a success snackbar in the top-right, then return to the agents list.
    //       toast.success("Agent created successfully!", {
    //         position: "top-right",
    //         autoClose: 1800,
    //       });
    //       window.setTimeout(() => {
    //         navigate("/agents", { replace: true });
    //       }, 1200);
    //     } catch (error) {
    //       const responseData = error?.response?.data;
    //       console.error("Create Agent API failed:", {
    //         status: error?.response?.status,
    //         response: responseData,
    //         payload,
    //       });

    //       const detail = responseData?.detail;
    //       let apiError = "Unable to create the agent. Please try again.";

    //       if (Array.isArray(detail)) {
    //         apiError = detail.map((item) => {
    //           const field = Array.isArray(item?.loc)
    //             ? item.loc.filter((part) => part !== "body").join(".")
    //             : "Field";
    //           const reason = typeof item?.msg === "string" ? item.msg : "Invalid value";
    //           return `${field || "Field"}: ${reason}`;
    //         }).filter(Boolean).join("; ");
    //       } else if (typeof detail === "string") {
    //         apiError = detail;
    //       } else if (typeof responseData?.message === "string") {
    //         apiError = responseData.message;
    //       } else if (typeof responseData?.error === "string") {
    //         apiError = responseData.error;
    //       } else if (typeof error?.message === "string") {
    //         apiError = error.message;
    //       } else if (responseData && typeof responseData === "object") {
    //         apiError = JSON.stringify(responseData);
    //       }

    //       setSaveError(apiError);
    //       toast.error(apiError);
    //     } finally {
    //       setIsSaving(false);
    //     }
    //   };

    //   return (
    //     <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-zinc-100 text-zinc-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
    //       <style>{`
    //         .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
    //         .thin-scroll::-webkit-scrollbar-track { background: transparent; }
    //         .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
    //         .thin-scroll { scrollbar-width: thin; }
    //       `}</style>

    //       {/* TOP BAR */}
    //       <div className="z-20 shrink-0 border-b border-black/[0.06] bg-zinc-100/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#09090B]/95">
    //         <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
    //           <div className="flex min-w-0 items-center gap-3">
    //             <button
    //               onClick={() => navigate("/agents")}
    //               className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
    //             >
    //               <ArrowLeft size={14} /> Back
    //             </button>

    //             <div className="min-w-0">
    //               <div className="flex items-center gap-2">
    //                 <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
    //                 {isEditingName ? (
    //                   <input
    //                     autoFocus
    //                     value={agentName}
    //                     onChange={(e) => setAgentName(e.target.value)}
    //                     onBlur={() => setIsEditingName(false)}
    //                     onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
    //                     className="bg-transparent text-sm font-semibold outline-none"
    //                   />
    //                 ) : (
    //                   <span className="text-sm font-semibold">{agentName}</span>
    //                 )}
    //                 <HelpCircle size={13} className="text-zinc-400" />
    //                 <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
    //                   <Pencil size={13} />
    //                 </button>
    //               </div>
    //               <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
    //                 <span>ag01...5ec</span>
    //                 <Copy size={11} />
    //               </div>
    //             </div>
    //           </div>

    //           <div className="flex shrink-0 flex-col items-end gap-1">
    //             <div className="flex items-center gap-2">
    //               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
    //               <button
    //                 onClick={handleSaveAgent}
    //                 disabled={isSaving}
    //                 className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
    //               >
    //                 {isSaving ? "Saving..." : "Save"}
    //               </button>
    //             </div>
    //             <div className="text-[10px]">
    //               {saveError ? (
    //                 <span className="whitespace-pre-wrap text-red-500">{typeof saveError === "string" ? saveError : JSON.stringify(saveError)}</span>
    //               ) : saveMessage ? (
    //                 <span className="text-emerald-500">{saveMessage}</span>
    //               ) : (
    //                 <span className="text-zinc-500">Auto saved at 16:08</span>
    //               )}
    //             </div>
    //           </div>
    //         </div>
    //       </div>

    //       {/* 3-COLUMN */}
    //       <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-4 sm:p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)_minmax(320px,0.85fr)]">
    //         {/* LEFT */}
    //         <div className="thin-scroll flex h-full min-h-0 flex-col gap-3 overflow-y-auto pr-2 pb-4">
    //           <div className="flex flex-wrap items-center gap-2">
    //             <div className="relative flex items-center gap-1">
    //               <button
    //                 onClick={() => setShowModelPicker((v) => !v)}
    //                 className="flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
    //               >
    //                 <span className="truncate">{model}</span>
    //                 <ChevronDown size={11} className="text-zinc-400" />
    //               </button>
    //               <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-400 dark:border-white/[0.08] dark:bg-[#101012]">
    //                 <HelpCircle size={12} />
    //               </button>
    //               <button
    //                 onClick={() => setShowProviderSettings((v) => !v)}
    //                 className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
    //                   showProviderSettings
    //                     ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
    //                     : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
    //                 }`}
    //               >
    //                 <SlidersHorizontal size={12} />
    //               </button>
    //               {showModelPicker && (
    //                 <ModelDropdown
    //                   current={model}
    //                   onSelect={(m) => { setModel(m); setShowModelPicker(false); }}
    //                   onClose={() => setShowModelPicker(false)}
    //                 />
    //               )}
    //               {showProviderSettings && (
    //                 <AIProviderSettings
    //                   model={providerModel}
    //                   onModelChange={setProviderModel}
    //                   advanced={providerAdvanced}
    //                   onAdvancedChange={setProviderAdvanced}
    //                   temperature={temperature}
    //                   onTemperatureChange={setTemperature}
    //                   onClose={() => setShowProviderSettings(false)}
    //                 />
    //               )}
    //             </div>

    //             <div className="relative flex items-center gap-1">
    //               <button
    //                 onClick={() => setShowVoicePicker(true)}
    //                 className="flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
    //               >
    //                 <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-slate-900">
    //                   {(catalog.voices.find((item) => item.id === voice)?.name || voice)[0]}
    //                 </span>
    //                 <span>{catalog.voices.find((item) => item.id === voice)?.name || voice}</span>
    //                 <ChevronDown size={11} className="text-zinc-400" />
    //               </button>
    //               <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-400 dark:border-white/[0.08] dark:bg-[#101012]">
    //                 <HelpCircle size={12} />
    //               </button>
    //             </div>

    //             <div className="relative">
    //               <button
    //                 onClick={() => setShowMemoryMenu((v) => !v)}
    //                 className="flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
    //               >
    //                 <span>Memory</span>
    //                 <HelpCircle size={11} className="text-zinc-400" />
    //                 <ChevronDown size={11} className="text-zinc-400" />
    //               </button>
    //               {showMemoryMenu && (
    //                 <ToggleMenu
    //                   onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
    //                   onClose={() => setShowMemoryMenu(false)}
    //                   selected={memoryEnabled ? "Enable" : "Disable"}
    //                 />
    //               )}
    //             </div>

    //             <div className="relative">
    //               <button
    //                 onClick={() => setShowEmotionMenu((v) => !v)}
    //                 className="flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
    //               >
    //                 <span>Emotion</span>
    //                 <HelpCircle size={11} className="text-zinc-400" />
    //                 <ChevronDown size={11} className="text-zinc-400" />
    //               </button>
    //               {showEmotionMenu && (
    //                 <ToggleMenu
    //                   onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
    //                   onClose={() => setShowEmotionMenu(false)}
    //                   selected={emotionEnabled ? "Enable" : "Disable"}
    //                 />
    //               )}
    //             </div>

    //             <div className="relative">
    //               <button
    //                 onClick={() => setShowAccentPanel((v) => !v)}
    //                 className="flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
    //               >
    //                 <span>Accent</span>
    //                 <HelpCircle size={11} className="text-zinc-400" />
    //                 <span className="text-zinc-500">{(catalog.accents.find((item) => item.id === accent)?.label || accent)[0]}.</span>
    //                 <ChevronDown size={11} className="text-zinc-400" />
    //               </button>
    //               {showAccentPanel && (
    //                 <AccentPanel
    //                   accents={catalog.accents}
    //                   languages={catalog.languages}
    //                   current={accent}
    //                   selectedLanguage={selectedLanguage}
    //                   onSelect={(accentId) => {
    //                     setAccent(accentId);
    //                     const chosenAccent = catalog.accents.find((item) => item.id === accentId);
    //                     if (chosenAccent?.languages?.length && !chosenAccent.languages.includes(selectedLanguage)) {
    //                       setSelectedLanguage(chosenAccent.languages[0]);
    //                     }
    //                   }}
    //                   onLanguageSelect={setSelectedLanguage}
    //                   loading={catalogLoading}
    //                   onClose={() => setShowAccentPanel(false)}
    //                 />
    //               )}
    //             </div>
    //           </div>

    //           {/* Welcome Message */}
    //           <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
    //             <button
    //               onClick={() => setWelcomeOpen((v) => !v)}
    //               className="flex w-full items-center justify-between px-4 py-3"
    //             >
    //               <div className="flex items-center gap-2">
    //                 <MessageSquare size={12} className="text-zinc-500" />
    //                 <span className="text-xs font-medium">Welcome Message</span>
    //               </div>
    //               {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
    //             </button>
    //             {welcomeOpen && (
    //               <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
    //                 <select
    //                   value={welcomeMode}
    //                   onChange={(e) => setWelcomeMode(e.target.value)}
    //                   className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
    //                 >
    //                   <option>User speaks first</option>
    //                   <option>Agent speaks first</option>
    //                   <option>Silent</option>
    //                 </select>
    //                 <textarea
    //                   value={welcomeMessage}
    //                   onChange={(e) => setWelcomeMessage(e.target.value)}
    //                   rows={3}
    //                   disabled={welcomeMode === "Silent"}
    //                   placeholder="Enter the welcome message..."
    //                   className="mt-3 w-full resize-y rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
    //                 />
    //               </div>
    //             )}
    //           </div>

    //           {/* System Prompt */}
    //           <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
    //             <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.06]">
    //               <div className="flex items-center gap-2">
    //                 <div className="flex items-center gap-1">
    //                   <span className="h-2 w-2 rounded-full bg-red-400" />
    //                   <span className="h-2 w-2 rounded-full bg-amber-400" />
    //                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
    //                 </div>
    //                 <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
    //                 <HelpCircle size={11} className="text-zinc-400" />
    //               </div>
    //               <div className="flex items-center gap-1.5">
    //                 <div className="relative">
    //                   <button
    //                     onClick={() => setShowTimezonePicker((v) => !v)}
    //                     className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
    //                   >
    //                     <Clock size={10} /> {timezone} <ChevronDown size={10} />
    //                   </button>
    //                   {showTimezonePicker && (
    //                     <TimezonePicker
    //                       current={timezone}
    //                       onSelect={setTimezone}
    //                       onClose={() => setShowTimezonePicker(false)}
    //                     />
    //                   )}
    //                 </div>
    //                 <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
    //                   <span className="text-cyan-500">✱</span> ≈0 tokens
    //                 </span>
    //                 <span className="rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
    //                   {"{var}"} for variables
    //                 </span>
    //               </div>
    //             </div>
    //             <textarea
    //               value={systemPrompt}
    //               onChange={(e) => setSystemPrompt(e.target.value)}
    //               placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
    //               className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
    //             />
    //           </div>
    //         </div>

    //         {/* MIDDLE — ALL SECTIONS COLLAPSED */}
    //         <div className="thin-scroll h-full min-h-0 space-y-2.5 overflow-y-auto pr-2 pb-4">
    //           {/* FUNCTIONS */}
    //           <Section
    //             icon={Braces}
    //             title="Functions"
    //             badge={String(functions.length)}
    //             open={openSections.functions}
    //             onToggle={() => toggleSection("functions")}
    //           >
    //             <div className="relative mb-3" ref={functionDropdownRef}>
    //               <button
    //                 type="button"
    //                 onClick={() => setShowFunctionDropdown((v) => !v)}
    //                 className="flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950"
    //               >
    //                 <Plus size={12} />
    //                 Add Function
    //                 <ChevronDown
    //                   size={12}
    //                   className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`}
    //                 />
    //               </button>

    //               <AnimatePresence>
    //                 {showFunctionDropdown && (
    //                   <motion.div
    //                     initial={{ opacity: 0, y: -6, scale: 0.98 }}
    //                     animate={{ opacity: 1, y: 0, scale: 1 }}
    //                     exit={{ opacity: 0, y: -4, scale: 0.98 }}
    //                     transition={{ type: "spring", stiffness: 400, damping: 28 }}
    //                     className="absolute left-0 top-full z-50 mt-2 w-[320px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] dark:border-white/[0.08] dark:bg-[#161618]"
    //                   >
    //                     {FUNCTION_OPTIONS.map((option, index) => {
    //                       const Icon = option.icon;
    //                       return (
    //                         <button
    //                           key={option.id}
    //                           type="button"
    //                           onClick={() => handleSelectFunctionType(option.id)}
    //                           className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
    //                             index !== FUNCTION_OPTIONS.length - 1
    //                               ? "border-b border-black/[0.05] dark:border-white/[0.05]"
    //                               : ""
    //                           }`}
    //                         >
    //                           <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
    //                             <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
    //                           </div>
    //                           <div className="min-w-0 flex-1">
    //                             <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">
    //                               {option.title}
    //                             </p>
    //                             <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">
    //                               {option.description}
    //                             </p>
    //                           </div>
    //                         </button>
    //                       );
    //                     })}
    //                   </motion.div>
    //                 )}
    //               </AnimatePresence>
    //             </div>

    //             <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
    //               <Search size={13} className="shrink-0 text-zinc-500" />
    //               <input
    //                 type="text"
    //                 value={functionSearch}
    //                 onChange={(e) => setFunctionSearch(e.target.value)}
    //                 placeholder="Search functions..."
    //                 className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
    //               />
    //               {functionSearch && (
    //                 <button
    //                   type="button"
    //                   onClick={() => setFunctionSearch("")}
    //                   className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300"
    //                 >
    //                   <X size={12} />
    //                 </button>
    //               )}
    //             </div>

    //             {functions.length === 0 ? (
    //               <div className="rounded-lg border border-dashed border-black/[0.12] py-5 text-center text-[12px] text-zinc-500 dark:border-white/[0.10]">
    //                 No functions available yet.
    //               </div>
    //             ) : filteredFunctions.length === 0 ? (
    //               <div className="rounded-lg border border-dashed border-black/[0.12] py-5 text-center text-[12px] text-zinc-500 dark:border-white/[0.10]">
    //                 No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
    //               </div>
    //             ) : (
    //               <div className="space-y-2">
    //                 {filteredFunctions.map((fn) => (
    //                   <div
    //                     key={fn.id}
    //                     className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]"
    //                   >
    //                     <div className="min-w-0">
    //                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                         {fn.name}
    //                       </p>
    //                       <p className="text-[10px] text-zinc-500">{fn.type}</p>
    //                     </div>
    //                     <button
    //                       onClick={() => handleRemoveFunction(fn.id)}
    //                       className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500"
    //                     >
    //                       <Trash2 size={13} />
    //                     </button>
    //                   </div>
    //                 ))}
    //               </div>
    //             )}
    //           </Section>

    //           {/* CALENDARS */}
    //           <Section
    //             icon={Calendar}
    //             title="Calendars"
    //             open={openSections.calendars}
    //             onToggle={() => toggleSection("calendars")}
    //           >
    //             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //               <Globe size={12} className="text-zinc-500" />
    //               Calendar Time Zone
    //               <HelpCircle size={11} className="text-zinc-400" />
    //             </p>
    //             <select
    //               value={calendarTimezone}
    //               onChange={(e) => setCalendarTimezone(e.target.value)}
    //               className="mb-3 h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
    //             >
    //               <option value="UTC">UTC</option>
    //               <option value="Asia/Kolkata">Asia/Kolkata</option>
    //               <option value="America/New_York">America/New_York</option>
    //               <option value="Europe/London">Europe/London</option>
    //             </select>

    //             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
    //               Select a calendar integration. Only one can be active at a time.
    //             </p>

    //             <div className="space-y-2">
    //               <RadioOption
    //                 label="GoHighLevel (GHL)"
    //                 sub="GoHighLevel / Lead Connector calendar"
    //                 name="calendar"
    //                 value="ghl"
    //                 selected={selectedCalendar}
    //                 onSelect={setSelectedCalendar}
    //               />
    //               <RadioOption
    //                 label="Cal.com"
    //                 sub="Cal.com appointment scheduling"
    //                 name="calendar"
    //                 value="calcom"
    //                 selected={selectedCalendar}
    //                 onSelect={setSelectedCalendar}
    //               />
    //             </div>
    //           </Section>

    //           {/* CRM SYNC */}
    //           <Section
    //             icon={RefreshCw}
    //             title="CRM Sync"
    //             badge="Connect a CRM to sync leads"
    //             open={openSections.crm}
    //             onToggle={() => toggleSection("crm")}
    //           >
    //             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
    //               Pick the CRMs that should receive leads from this agent. With none
    //               selected, leads sync to all connected CRMs.
    //             </p>

    //             <div className="space-y-2">
    //               <ToggleRow
    //                 label="Salesforce"
    //                 sub="Sync leads to Salesforce"
    //                 badge="NOT CONNECTED"
    //                 value={salesforce}
    //                 onChange={setSalesforce}
    //               />
    //               <ToggleRow
    //                 label="GoHighLevel"
    //                 sub="Sync leads to GoHighLevel / Lead Connector"
    //                 badge="NOT CONNECTED"
    //                 value={gohighlevel}
    //                 onChange={setGohighlevel}
    //               />
    //             </div>
    //           </Section>

    //           {/* KNOWLEDGE BASE */}
    //           <Section
    //             icon={BookOpen}
    //             title="Knowledge Base"
    //             open={openSections.knowledge}
    //             onToggle={() => toggleSection("knowledge")}
    //           >
    //             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
    //               Select a knowledge base for this agent
    //             </p>

    //             <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
    //               <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
    //               {knowledgeBasesLoading ? (
    //                 <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
    //               ) : knowledgeBases.length === 0 ? (
    //                 <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
    //               ) : (
    //                 <div className="max-h-48 space-y-2 overflow-y-auto">
    //                   {knowledgeBases.map((kb) => (
    //                     <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
    //                       <input
    //                         type="checkbox"
    //                         checked={selectedKnowledgeBaseIds.includes(kb.id)}
    //                         onChange={(e) => setSelectedKnowledgeBaseIds((current) => e.target.checked ? [...current, kb.id] : current.filter((id) => id !== kb.id))}
    //                         className="mt-0.5 accent-cyan-500"
    //                       />
    //                       <span className="min-w-0 flex-1">
    //                         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
    //                         <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
    //                       </span>
    //                     </label>
    //                   ))}
    //                 </div>
    //               )}
    //               <button
    //                 type="button"
    //                 onClick={handleAddKnowledgeBase}
    //                 className="inline-flex items-center gap-2 rounded-lg border border-black/[0.10] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.10] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
    //               >
    //                 <ExternalLink size={13} /> Manage Knowledge Bases
    //               </button>
    //             </div>
    //           </Section>

    //           {/* SPEECH SETTINGS */}
    //           <Section
    //             icon={Mic2}
    //             title="Speech Settings"
    //             open={openSections.speech}
    //             onToggle={() => toggleSection("speech")}
    //           >
    //             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //               Transcription Language
    //               <HelpCircle size={11} className="text-zinc-400" />
    //             </p>
    //             <select
    //               value={transcriptionLanguage}
    //               onChange={(e) => setTranscriptionLanguage(e.target.value)}
    //               className="mb-4 h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
    //             >
    //               <option value="Auto-detect (default)">Auto-detect (default)</option>
    //               {catalog.languages.map((language) => (
    //                 <option key={language.id} value={language.label}>{language.label}</option>
    //               ))}
    //             </select>

    //             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //               Background Sound
    //               <HelpCircle size={11} className="text-zinc-400" />
    //             </p>
    //             <div className="mb-4 flex items-center gap-2">
    //               <select
    //                 value={backgroundSound}
    //                 onChange={(e) => setBackgroundSound(e.target.value)}
    //                 className="h-10 flex-1 rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
    //               >
    //                 <option>None</option>
    //                 <option>Office</option>
    //                 <option>Restaurant</option>
    //                 <option>Cafe</option>
    //                 <option>Street</option>
    //               </select>
    //               <button
    //                 type="button"
    //                 className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-500 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-400 dark:hover:bg-white/[0.04]"
    //               >
    //                 <SlidersHorizontal size={15} />
    //               </button>
    //             </div>

    //             <div className="mb-4">
    //               <div className="mb-2 flex items-center justify-between">
    //                 <span className="flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //                   Interruption Sensitivity
    //                   <HelpCircle size={11} className="text-zinc-400" />
    //                 </span>
    //                 <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
    //                   {interruptionSensitivity.toFixed(1)}
    //                 </span>
    //               </div>
    //               <input
    //                 type="range" min={0} max={1} step={0.1}
    //                 value={interruptionSensitivity}
    //                 onChange={(e) => setInterruptionSensitivity(parseFloat(e.target.value))}
    //                 className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
    //                 style={{ background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${interruptionSensitivity * 100}%, rgb(228 228 231) ${interruptionSensitivity * 100}%, rgb(228 228 231) 100%)` }}
    //               />
    //             </div>

    //             <div className="mb-4">
    //               <div className="mb-2 flex items-center justify-between">
    //                 <span className="flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //                   Speech Speed
    //                   <HelpCircle size={11} className="text-zinc-400" />
    //                 </span>
    //                 <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
    //                   {speechSpeed.toFixed(1)}
    //                 </span>
    //               </div>
    //               <input
    //                 type="range" min={0.5} max={2} step={0.1}
    //                 value={speechSpeed}
    //                 onChange={(e) => setSpeechSpeed(parseFloat(e.target.value))}
    //                 className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
    //                 style={{ background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${((speechSpeed - 0.5) / 1.5) * 100}%, rgb(228 228 231) ${((speechSpeed - 0.5) / 1.5) * 100}%, rgb(228 228 231) 100%)` }}
    //               />
    //             </div>

    //             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
    //               <div className="mb-1 flex items-start justify-between gap-2">
    //                 <div>
    //                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                     Reminder Message Frequency
    //                   </p>
    //                   <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
    //                     Control how often AI sends a reminder message.
    //                   </p>
    //                 </div>
    //                 <HelpCircle size={12} className="mt-0.5 shrink-0 text-zinc-400" />
    //               </div>

    //               <div className="mt-4 flex items-center gap-3">
    //                 <input
    //                   type="number" min="0"
    //                   value={reminderSeconds}
    //                   onChange={(e) => setReminderSeconds(Number(e.target.value))}
    //                   className="h-10 w-[80px] rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
    //                 />
    //                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>

    //                 <input
    //                   type="number" min="0"
    //                   value={reminderTimes}
    //                   onChange={(e) => setReminderTimes(Number(e.target.value))}
    //                   className="h-10 w-[70px] rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
    //                 />
    //                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
    //               </div>

    //               <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //                 Reminder Message
    //               </p>
    //               <textarea
    //                 value={reminderMessage}
    //                 onChange={(e) => setReminderMessage(e.target.value)}
    //                 placeholder="Enter reminder message..."
    //                 rows={4}
    //                 className="w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500"
    //               />
    //             </div>
    //           </Section>

    //           {/* CALL SETTINGS */}
    //           <Section
    //             icon={Phone}
    //             title="Call Settings"
    //             open={openSections.call}
    //             onToggle={() => toggleSection("call")}
    //           >
    //             <div className="mb-2 flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
    //               <div className="min-w-0 flex-1">
    //                 <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                   Voicemail detection
    //                 </p>
    //                 <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">
    //                   Detect and handle voicemail automatically.
    //                 </p>
    //               </div>
    //               <HelpCircle size={12} className="shrink-0 text-zinc-400" />
    //               <button
    //                 type="button"
    //                 onClick={() => setVoicemailDetection(!voicemailDetection)}
    //                 className={`relative h-6 w-11 shrink-0 rounded-full transition ${voicemailDetection ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
    //               >
    //                 <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${voicemailDetection ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    //               </button>
    //             </div>

    //             <div className="mb-2 rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
    //               <div className="flex items-center justify-between gap-3">
    //                 <div className="min-w-0 flex-1">
    //                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                     End call on silence
    //                   </p>
    //                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">
    //                     End call when prolonged silence is detected.
    //                   </p>
    //                 </div>
    //                 <HelpCircle size={12} className="shrink-0 text-zinc-400" />
    //                 <button
    //                   type="button"
    //                   onClick={() => setEndOnSilence(!endOnSilence)}
    //                   className={`relative h-6 w-11 shrink-0 rounded-full transition ${endOnSilence ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
    //                 >
    //                   <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${endOnSilence ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    //                 </button>
    //               </div>

    //               {endOnSilence && (
    //                 <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
    //                   <div className="mb-2 flex items-center justify-between">
    //                     <span className="flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //                       Silence timeout
    //                       <HelpCircle size={11} className="text-zinc-400" />
    //                     </span>
    //                     <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
    //                       {silenceTimeout} s
    //                     </span>
    //                   </div>
    //                   <input
    //                     type="range" min={5} max={30} step={1}
    //                     value={silenceTimeout}
    //                     onChange={(e) => setSilenceTimeout(Number(e.target.value))}
    //                     className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
    //                     style={{ background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${((silenceTimeout - 5) / 25) * 100}%, rgb(228 228 231) ${((silenceTimeout - 5) / 25) * 100}%, rgb(228 228 231) 100%)` }}
    //                   />
    //                 </div>
    //               )}
    //             </div>

    //             <div className="mb-2 rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
    //               <div className="mb-3 flex items-start justify-between gap-2">
    //                 <div>
    //                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                     Max duration
    //                   </p>
    //                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">
    //                     Set a maximum call duration.
    //                   </p>
    //                 </div>
    //                 <HelpCircle size={12} className="mt-0.5 shrink-0 text-zinc-400" />
    //               </div>

    //               <div className="mb-2 flex items-center justify-between">
    //                 <span className="flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //                   Duration limit
    //                   <HelpCircle size={11} className="text-zinc-400" />
    //                 </span>
    //                 <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
    //                   {durationLimit} min
    //                 </span>
    //               </div>
    //               <input
    //                 type="range" min={5} max={60} step={1}
    //                 value={durationLimit}
    //                 onChange={(e) => setDurationLimit(Number(e.target.value))}
    //                 className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
    //                 style={{ background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${((durationLimit - 5) / 55) * 100}%, rgb(228 228 231) ${((durationLimit - 5) / 55) * 100}%, rgb(228 228 231) 100%)` }}
    //               />
    //             </div>

    //             <div className="mb-2 flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
    //               <div className="min-w-0 flex-1">
    //                 <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                   Emergency fallback
    //                 </p>
    //                 <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">
    //                   Transfer the call to a backup number on failure.
    //                 </p>
    //               </div>
    //               <HelpCircle size={12} className="shrink-0 text-zinc-400" />
    //               <button
    //                 type="button"
    //                 onClick={() => setEmergencyFallback(!emergencyFallback)}
    //                 className={`relative h-6 w-11 shrink-0 rounded-full transition ${emergencyFallback ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
    //               >
    //                 <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${emergencyFallback ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    //               </button>
    //             </div>

    //             <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
    //               <button
    //                 type="button"
    //                 onClick={() => setAdvancedOpen((v) => !v)}
    //                 className="flex w-full items-center justify-between gap-2 px-3.5 py-3"
    //               >
    //                 <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                   Advanced
    //                   <HelpCircle size={11} className="text-zinc-400" />
    //                 </span>
    //                 {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
    //               </button>

    //               {advancedOpen && (
    //                 <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
    //                   <div className="mb-2 flex items-center justify-between">
    //                     <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //                       Ring duration
    //                     </span>
    //                     <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">
    //                       {ringDuration} s
    //                     </span>
    //                   </div>
    //                   <input
    //                     type="range" min={5} max={60} step={1}
    //                     value={ringDuration}
    //                     onChange={(e) => setRingDuration(Number(e.target.value))}
    //                     className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
    //                     style={{ background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${((ringDuration - 5) / 55) * 100}%, rgb(228 228 231) ${((ringDuration - 5) / 55) * 100}%, rgb(228 228 231) 100%)` }}
    //                   />
    //                 </div>
    //               )}
    //             </div>
    //           </Section>

    //           {/* POST-CALL DATA EXTRACTION */}
    //           <Section
    //             icon={BarChart3}
    //             title="Post-Call Data Extraction"
    //             open={openSections.postcall}
    //             onToggle={() => toggleSection("postcall")}
    //           >
    //             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
    //               <div className="flex items-start justify-between gap-3">
    //                 <div className="min-w-0 flex-1">
    //                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                     Post Call Data Retrieval
    //                   </p>
    //                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">
    //                     Define the information you need to extract from the call.
    //                   </p>
    //                 </div>

    //                 <div className="flex shrink-0 items-center gap-2">
    //                   <button
    //                     type="button"
    //                     onClick={handleCopyExtraction}
    //                     className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-600 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.04]"
    //                   >
    //                     <ClipboardCopy size={12} />
    //                     Copy
    //                   </button>
    //                   <button
    //                     type="button"
    //                     onClick={handlePasteExtraction}
    //                     className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-600 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-300 dark:hover:bg-white/[0.04]"
    //                   >
    //                     <ClipboardPaste size={12} />
    //                     Paste
    //                   </button>
    //                 </div>
    //               </div>

    //               {extractionFields.length === 0 ? (
    //                 <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">
    //                   No fields yet. Add one below.
    //                 </p>
    //               ) : (
    //                 <div className="mt-4 space-y-2">
    //                   {extractionFields.map((field) => {
    //                     const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
    //                     const TypeIcon = typeMeta?.icon || Equal;
    //                     return (
    //                       <div
    //                         key={field.id}
    //                         className="flex items-center gap-2 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]"
    //                       >
    //                         <TypeIcon size={13} className="shrink-0 text-zinc-500" />
    //                         <input
    //                           value={field.name}
    //                           onChange={(e) =>
    //                             setExtractionFields((prev) =>
    //                               prev.map((f) => (f.id === field.id ? { ...f, name: e.target.value } : f))
    //                             )
    //                           }
    //                           className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none dark:text-zinc-200"
    //                         />
    //                         <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
    //                           {typeMeta?.label}
    //                         </span>
    //                         <button
    //                           type="button"
    //                           onClick={() => handleRemoveExtractionField(field.id)}
    //                           className="shrink-0 rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500"
    //                         >
    //                           <Trash2 size={12} />
    //                         </button>
    //                       </div>
    //                     );
    //                   })}
    //                 </div>
    //               )}

    //               <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
    //                 <div className="relative" ref={addFieldRef}>
    //                   <button
    //                     type="button"
    //                     onClick={() => setShowAddFieldDropdown((v) => !v)}
    //                     className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
    //                   >
    //                     <Plus size={12} />
    //                     Add
    //                   </button>

    //                   <AnimatePresence>
    //                     {showAddFieldDropdown && (
    //                       <motion.div
    //                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
    //                         animate={{ opacity: 1, y: 0, scale: 1 }}
    //                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
    //                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
    //                         className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    //                       >
    //                         {EXTRACTION_FIELD_TYPES.map((type) => {
    //                           const Icon = type.icon;
    //                           return (
    //                             <button
    //                               key={type.id}
    //                               type="button"
    //                               onClick={() => handleAddExtractionField(type.id)}
    //                               className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]"
    //                             >
    //                               <Icon size={14} className="text-zinc-500" />
    //                               {type.label}
    //                             </button>
    //                           );
    //                         })}
    //                       </motion.div>
    //                     )}
    //                   </AnimatePresence>
    //                 </div>

    //                 <div className="relative" ref={extractionModelRef}>
    //                   <button
    //                     type="button"
    //                     onClick={() => setShowExtractionModelDropdown((v) => !v)}
    //                     className="flex items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
    //                   >
    //                     <SlidersHorizontal size={12} className="text-zinc-500" />
    //                     {extractionModel}
    //                     <ChevronDown size={12} className="text-zinc-400" />
    //                   </button>

    //                   <AnimatePresence>
    //                     {showExtractionModelDropdown && (
    //                       <motion.div
    //                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
    //                         animate={{ opacity: 1, y: 0, scale: 1 }}
    //                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
    //                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
    //                         className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    //                       >
    //                         {["GPT-4o mini", "GPT-4o", "GPT-4 turbo", "Claude 3.5 Sonnet"].map((m) => (
    //                           <button
    //                             key={m}
    //                             type="button"
    //                             onClick={() => {
    //                               setExtractionModel(m);
    //                               setShowExtractionModelDropdown(false);
    //                             }}
    //                             className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
    //                               extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
    //                             }`}
    //                           >
    //                             {m}
    //                             {extractionModel === m && <Check size={13} className="text-cyan-500" />}
    //                           </button>
    //                         ))}
    //                       </motion.div>
    //                     )}
    //                   </AnimatePresence>
    //                 </div>
    //               </div>
    //             </div>
    //           </Section>

    //           {/* WEBHOOK SETTINGS */}
    //           <Section
    //             icon={Webhook}
    //             title="Webhook Settings"
    //             open={openSections.webhook}
    //             onToggle={() => toggleSection("webhook")}
    //           >
    //             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
    //               Add webhook URLs to receive event notifications when calls are completed.
    //             </p>

    //             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
    //               <input
    //                 type="text"
    //                 value={webhookUrl}
    //                 onChange={(e) => setWebhookUrl(e.target.value)}
    //                 placeholder="Enter webhook URL"
    //                 className="h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500"
    //               />

    //               <div className="mt-3 grid grid-cols-2 gap-3">
    //                 <input
    //                   type="text"
    //                   value={webhookHeaderName}
    //                   onChange={(e) => setWebhookHeaderName(e.target.value)}
    //                   placeholder="Header name"
    //                   className="h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500"
    //                 />
    //                 <input
    //                   type="text"
    //                   value={webhookHeaderValue}
    //                   onChange={(e) => setWebhookHeaderValue(e.target.value)}
    //                   placeholder="Header value"
    //                   className="h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500"
    //                 />
    //               </div>

    //               <div className="mt-3 flex items-center justify-between gap-3">
    //                 <div className="flex items-center gap-2">
    //                   <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
    //                   <input
    //                     type="number"
    //                     min="0"
    //                     value={webhookRetries}
    //                     onChange={(e) => setWebhookRetries(Number(e.target.value))}
    //                     className="h-10 w-[80px] rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
    //                   />
    //                 </div>

    //                 <button
    //                   type="button"
    //                   onClick={handleAddWebhook}
    //                   className="flex items-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950"
    //                 >
    //                   <Plus size={13} />
    //                   Add
    //                 </button>
    //               </div>
    //             </div>

    //             {webhooks.length === 0 ? (
    //               <div className="mt-3 rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
    //                 No webhooks added yet. Add a URL above to get started.
    //               </div>
    //             ) : (
    //               <div className="mt-3 space-y-2">
    //                 {webhooks.map((wh) => (
    //                   <div
    //                     key={wh.id}
    //                     className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]"
    //                   >
    //                     <div className="min-w-0 flex-1">
    //                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">
    //                         {wh.url}
    //                       </p>
    //                       <p className="mt-0.5 text-[10px] text-zinc-500">
    //                         {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
    //                         Retries: {wh.retries}
    //                       </p>
    //                     </div>
    //                     <button
    //                       type="button"
    //                       onClick={() => handleRemoveWebhook(wh.id)}
    //                       className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500"
    //                     >
    //                       <Trash2 size={13} />
    //                     </button>
    //                   </div>
    //                 ))}
    //               </div>
    //             )}
    //           </Section>
    //         </div>

    //         {/* RIGHT — TEST AGENT (connected to /sessions API + LiveKit) */}
    //         <div className="thin-scroll flex h-full min-h-0 flex-col overflow-y-auto rounded-xl border border-black/[0.06] bg-white pb-4 dark:border-white/[0.08] dark:bg-[#101012]">
    //           <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
    //             <div className="flex items-center gap-2">
    //               <Mic size={13} className="text-cyan-500" />
    //               <span className="text-xs font-semibold">Test Agent</span>
    //             </div>
    //             {testStatus === "live" && (
    //               <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
    //                 <span className="relative flex h-2 w-2">
    //                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
    //                   <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
    //                 </span>
    //                 {formatElapsed(testElapsed)}
    //               </div>
    //             )}
    //           </div>

    //           {/* Hidden container where LiveKit attaches the agent's audio */}
    //           <div ref={audioContainerRef} className="hidden" />

    //           {testStatus === "idle" ? (
    //             <div className="flex flex-col items-center px-5 py-10 text-center">
    //               <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/[0.03]">
    //                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
    //                   <Mic size={22} className="text-cyan-500" />
    //                 </div>
    //               </div>
    //               <h4 className="mt-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Test your agent</h4>
    //               <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
    //                 Run a live call to test your agent's voice, prompt, and functions.
    //               </p>

    //               <div className="mt-5 flex w-full items-start gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] px-3 py-2.5 text-left">
    //                 <HelpCircle size={12} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
    //                 <p className="text-[11px] leading-relaxed text-cyan-700 dark:text-cyan-300">
    //                   Please note memory is not supported in Webcall.
    //                 </p>
    //               </div>

    //               {testError && (
    //                 <p className="mt-3 w-full whitespace-pre-wrap rounded-lg border border-red-500/20 bg-red-500/[0.05] px-3 py-2 text-left text-[11px] text-red-500">
    //                   {testError}
    //                 </p>
    //               )}

    //               <button
    //                 type="button"
    //                 onClick={handleStartTest}
    //                 className="mt-5 flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950"
    //               >
    //                 <Mic size={13} /> Start Test
    //               </button>
    //             </div>
    //           ) : (
    //             <div className="flex min-h-0 flex-1 flex-col px-5 py-6">
    //               <div className="flex flex-col items-center text-center">
    //                 <div
    //                   className={`relative flex h-24 w-24 items-center justify-center rounded-full border bg-cyan-500/[0.03] transition ${
    //                     agentSpeaking ? "border-cyan-500/60 shadow-[0_0_30px_rgba(6,182,212,0.35)]" : "border-cyan-500/20"
    //                   }`}
    //                 >
    //                   {agentSpeaking && (
    //                     <span className="absolute inset-0 animate-ping rounded-full border border-cyan-500/30" />
    //                   )}
    //                   <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
    //                     {testMuted ? (
    //                       <MicOff size={22} className="text-red-500" />
    //                     ) : (
    //                       <Mic size={22} className="text-cyan-500" />
    //                     )}
    //                   </div>
    //                 </div>
    //                 <h4 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
    //                   {testStatus === "connecting"
    //                     ? "Connecting..."
    //                     : testStatus === "ending"
    //                       ? "Ending call..."
    //                       : !testReady
    //                         ? "Waiting for agent..."
    //                         : agentSpeaking
    //                           ? "Agent is speaking"
    //                           : testMuted
    //                             ? "Microphone muted"
    //                             : "Listening..."}
    //                 </h4>
    //                 {testSession?.session_id && (
    //                   <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
    //                 )}
    //               </div>

    //               {/* Live transcript */}
    //               <div className="mt-5 flex min-h-[160px] flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
    //                 <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
    //                   Live Transcript
    //                 </div>
    //                 <div className="thin-scroll flex-1 space-y-2 overflow-y-auto p-3">
    //                   {testTranscript.length === 0 ? (
    //                     <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
    //                   ) : (
    //                     testTranscript.map((raw, index) => {
    //                       const item = normalizeTranscriptItem(raw);
    //                       const isAgent = ["agent", "assistant", "ai", "bot"].includes(item.role);
    //                       return (
    //                         <div key={index} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
    //                           <div
    //                             className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug ${
    //                               isAgent
    //                                 ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
    //                                 : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
    //                             }`}
    //                           >
    //                             {item.text}
    //                           </div>
    //                         </div>
    //                       );
    //                     })
    //                   )}
    //                   <div ref={transcriptEndRef} />
    //                 </div>
    //               </div>

    //               {/* Call controls */}
    //               <div className="mt-4 flex items-center justify-center gap-3">
    //                 <button
    //                   type="button"
    //                   onClick={handleToggleMute}
    //                   disabled={testStatus !== "live"}
    //                   className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
    //                     testMuted
    //                       ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
    //                       : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
    //                   }`}
    //                 >
    //                   {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
    //                   {testMuted ? "Unmute" : "Mute"}
    //                 </button>
    //                 <button
    //                   type="button"
    //                   onClick={handleEndTest}
    //                   disabled={testStatus === "ending"}
    //                   className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
    //                 >
    //                   <PhoneOff size={13} /> End Call
    //                 </button>
    //               </div>
    //             </div>
    //           )}
    //         </div>
    //       </div>

    //       {/* MODALS */}
    //       {activeModal === "end_call" && (
    //         <EndCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />
    //       )}
    //       {activeModal === "transfer_call" && (
    //         <TransferCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />
    //       )}
    //       {activeModal === "press_digit" && (
    //         <IVRModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />
    //       )}
    //       {activeModal === "custom_function" && (
    //         <CustomFunctionModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />
    //       )}

    //       {showVoicePicker && (
    //         <VoicePickerModal
    //           current={voice}
    //           voices={catalog.voices}
    //           loading={catalogLoading}
    //           error={catalogError}
    //           onClose={() => setShowVoicePicker(false)}
    //           onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
    //         />
    //       )}
    //     </div>
    //   );
    // }

    // // ============================================================
    // // MODAL COMPONENTS
    // // ============================================================

    // function EndCallModal({ onClose, onAddFunction }) {
    //   const [name, setName] = useState("end_call");
    //   const [description, setDescription] = useState("");
    //   const [executionMessage, setExecutionMessage] = useState("");

    //   const handleAddFunction = () => {
    //     if (!name.trim()) return toast.error("Please enter a function name.");
    //     if (!description.trim()) return toast.error("Please enter a description.");

    //     onAddFunction({
    //       id: `fn-${Date.now()}`,
    //       name: name.trim(),
    //       type: "end_call",
    //       description: description.trim(),
    //       execution_message: executionMessage.trim(),
    //       enabled: true,
    //     });
    //     onClose();
    //   };

    //   return (
    //     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
    //       <div className="w-full max-w-[520px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181b] shadow-2xl">
    //         <div className="flex items-start justify-between px-5 py-4">
    //           <div>
    //             <h2 className="text-[18px] font-semibold text-zinc-100">End Call</h2>
    //             <p className="mt-1 text-[12px] text-zinc-400">Define when the agent should end the call.</p>
    //           </div>
    //           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-200">×</button>
    //         </div>
    //         <div className="px-5 pb-5">
    //           <div className="mb-4">
    //             <label className="mb-2 block text-[12px] font-semibold text-zinc-300">Name <span className="text-red-400">*</span></label>
    //             <input value={name} onChange={(e) => setName(e.target.value)} className="h-10 w-full rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 text-[13px] text-zinc-200 outline-none focus:border-cyan-500/50" />
    //           </div>
    //           <div className="mb-4">
    //             <label className="mb-2 block text-[12px] font-semibold text-zinc-300">Description <span className="text-red-400">*</span></label>
    //             <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className="min-h-[106px] w-full resize-none rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 py-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50" />
    //           </div>
    //           <div>
    //             <label className="mb-2 block text-[12px] font-semibold text-zinc-300">Execution Message</label>
    //             <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className="h-10 w-full rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50" />
    //           </div>
    //         </div>
    //         <div className="flex justify-end gap-2 border-t border-white/[0.08] px-5 py-3.5">
    //           <button onClick={onClose} className="rounded-lg px-4 py-2 text-[13px] font-medium text-zinc-400 hover:bg-white/[0.05]">Cancel</button>
    //           <button onClick={handleAddFunction} className="rounded-lg bg-cyan-500 px-4 py-2 text-[13px] font-semibold text-slate-950 hover:bg-cyan-400">Add Function</button>
    //         </div>
    //       </div>
    //     </div>
    //   );
    // }

    // function TransferCallModal({ onClose, onAddFunction }) {
    //   const [name, setName] = useState("transfer_call");
    //   const [description, setDescription] = useState("Transfer the call to a human agent");
    //   const [executionMessage, setExecutionMessage] = useState("");
    //   const [transferMode, setTransferMode] = useState("cold");
    //   const [transferTo, setTransferTo] = useState("static");
    //   const [phoneNumber, setPhoneNumber] = useState("");
    //   const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
    //   const [prompt, setPrompt] = useState("");
    //   const [onHoldMusic, setOnHoldMusic] = useState(true);

    //   const handleSave = () => {
    //     if (!name.trim()) return toast.error("Please enter a function name.");
    //     if (transferTo === "static") {
    //       if (!phoneNumber.trim()) return toast.error("Please enter a phone number.");
    //       if (!/^\d{10}$/.test(phoneNumber)) return toast.error("Phone must be 10 digits.");
    //     }
    //     if (transferTo === "dynamic" && !prompt.trim()) return toast.error("Please enter a prompt.");

    //     onAddFunction({
    //       id: `fn-${Date.now()}`,
    //       name: name.trim(),
    //       type: "transfer_call",
    //       description: description.trim(),
    //       execution_message: executionMessage.trim(),
    //       transfer_mode: transferMode,
    //       transfer_to: transferTo,
    //       phone_number: transferTo === "static" ? `${selectedCountry.code}${phoneNumber}` : null,
    //       prompt: transferTo === "dynamic" ? prompt.trim() : null,
    //       on_hold_music: onHoldMusic,
    //       enabled: true,
    //     });
    //     onClose();
    //   };

    //   return (
    //     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
    //       <div className="flex max-h-[90vh] w-full max-w-[720px] flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#101012] shadow-2xl">
    //         <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
    //           <h2 className="text-[18px] font-semibold text-zinc-100">Transfer Call</h2>
    //           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-200">×</button>
    //         </div>

    //         <div className="thin-scroll flex-1 overflow-y-auto p-6 space-y-4">
    //           <div className="grid grid-cols-[1fr_auto] items-end gap-4">
    //             <div>
    //               <label className="mb-2 block text-[12px] font-medium text-zinc-300">Name <span className="text-red-400">*</span></label>
    //               <input value={name} onChange={(e) => setName(e.target.value)} className="h-10 w-full rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 text-[13px] text-zinc-200 outline-none" />
    //             </div>
    //             <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-300">
    //               <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
    //               On Hold Music
    //             </label>
    //           </div>

    //           <div>
    //             <label className="mb-2 block text-[12px] font-medium text-zinc-300">Description</label>
    //             <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full resize-none rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 py-2.5 text-[13px] text-zinc-200 outline-none" />
    //           </div>

    //           <div>
    //             <label className="mb-2 block text-[12px] font-medium text-zinc-300">Transfer Mode</label>
    //             <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
    //               {["cold", "warm"].map((m) => (
    //                 <button key={m} onClick={() => setTransferMode(m)} className={`rounded-md px-4 py-2 text-[12px] font-semibold capitalize ${transferMode === m ? "bg-[#252529] text-zinc-100" : "text-zinc-500"}`}>
    //                   {m} Transfer
    //                 </button>
    //               ))}
    //             </div>
    //           </div>

    //           <div>
    //             <label className="mb-2 block text-[12px] font-medium text-zinc-300">Transfer To</label>
    //             <div className="mb-3 inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
    //               {["static", "dynamic"].map((t) => (
    //                 <button key={t} onClick={() => setTransferTo(t)} className={`rounded-md px-4 py-2 text-[12px] font-semibold capitalize ${transferTo === t ? "bg-[#252529] text-zinc-100" : "text-zinc-500"}`}>
    //                   {t}
    //                 </button>
    //               ))}
    //             </div>

    //             {transferTo === "static" ? (
    //               <div className="flex h-10 overflow-hidden rounded-lg border border-white/[0.10] bg-[#0b0b0d]">
    //                 <select value={selectedCountry.iso} onChange={(e) => setSelectedCountry(COUNTRIES.find(c => c.iso === e.target.value))} className="w-[125px] shrink-0 border-r border-white/[0.08] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none">
    //                   {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
    //                 </select>
    //                 <input type="tel" value={phoneNumber} maxLength={10} onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Enter destination number" className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600" />
    //               </div>
    //             ) : (
    //               <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className="w-full resize-none rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 py-2.5 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600" />
    //             )}
    //           </div>
    //         </div>

    //         <div className="flex justify-end gap-2 border-t border-white/[0.08] px-6 py-3.5">
    //           <button onClick={onClose} className="rounded-lg border border-white/[0.08] px-4 py-2 text-[13px] text-zinc-400">Cancel</button>
    //           <button onClick={handleSave} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-slate-950">Save</button>
    //         </div>
    //       </div>
    //     </div>
    //   );
    // }

    // function IVRModal({ onClose, onAddFunction }) {
    //   const [name, setName] = useState("press_digit");
    //   const [description, setDescription] = useState("Press a digit to navigate the IVR menu");
    //   const [pauseDetectionDelay, setPauseDetectionDelay] = useState(1000);

    //   const handleAddFunction = () => {
    //     if (!name.trim()) return toast.error("Please enter a function name.");

    //     onAddFunction({
    //       id: `fn-${Date.now()}`,
    //       name: name.trim(),
    //       type: "press_digit",
    //       description: description.trim(),
    //       pause_detection_delay: pauseDetectionDelay,
    //       enabled: true,
    //     });
    //     onClose();
    //   };

    //   return (
    //     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
    //       <div className="w-full max-w-[560px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181b] shadow-2xl">
    //         <div className="flex items-start justify-between px-5 pt-5">
    //           <div>
    //             <h2 className="text-[18px] font-semibold text-zinc-100">IVR / Press Digit</h2>
    //             <p className="mt-1 text-[13px] text-zinc-400">Configure the digit-press IVR navigation function.</p>
    //           </div>
    //           <button onClick={onClose} className="text-lg text-zinc-500 hover:text-zinc-200">×</button>
    //         </div>
    //         <div className="px-5 py-5">
    //           <div className="mb-4">
    //             <label className="mb-2 block text-[12px] font-medium text-zinc-300">Name <span className="text-red-400">*</span></label>
    //             <input value={name} onChange={(e) => setName(e.target.value)} className="h-11 w-full rounded-lg border border-white/[0.10] bg-[#0d0d0f] px-3 text-[13px] text-zinc-200 outline-none focus:border-cyan-500/50" />
    //           </div>
    //           <div className="mb-5">
    //             <label className="mb-2 block text-[12px] font-medium text-zinc-300">Description</label>
    //             <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full resize-none rounded-lg border border-white/[0.10] bg-[#0d0d0f] px-3 py-2.5 text-[13px] text-zinc-200 outline-none" />
    //           </div>
    //           <div className="rounded-lg border border-white/[0.08] bg-[#1b1b1e] p-4">
    //             <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-400">Press Digit Config</p>
    //             <label className="mb-2 block text-[12px] font-medium text-zinc-300">Pause Detection Delay (ms)</label>
    //             <input type="number" min="0" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(Number(e.target.value))} className="h-11 w-full rounded-lg border border-white/[0.10] bg-[#0d0d0f] px-3 text-[13px] text-zinc-200 outline-none focus:border-cyan-500/50" />
    //             <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
    //           </div>
    //         </div>
    //         <div className="flex justify-end gap-2 border-t border-white/[0.08] px-5 py-4">
    //           <button onClick={onClose} className="rounded-lg border border-white/[0.08] px-4 py-2 text-[13px] text-zinc-400">Cancel</button>
    //           <button onClick={handleAddFunction} className="rounded-lg bg-cyan-400 px-5 py-2 text-[13px] font-semibold text-slate-950">Add Function</button>
    //         </div>
    //       </div>
    //     </div>
    //   );
    // }

    // function CustomFunctionModal({ onClose, onAddFunction }) {
    //   const [functionType, setFunctionType] = useState("custom");
    //   const [method, setMethod] = useState("POST");
    //   const [name, setName] = useState("");
    //   const [description, setDescription] = useState("");
    //   const [url, setUrl] = useState("");

    //   const handleSave = () => {
    //     if (!name.trim()) return toast.error("Please enter the function name.");
    //     if (!description.trim()) return toast.error("Please enter the description.");
    //     if (functionType === "custom" && !url.trim()) return toast.error("Please enter the API URL.");

    //     onAddFunction({
    //       id: `fn-${Date.now()}`,
    //       name: name.trim(),
    //       type: functionType,
    //       description: description.trim(),
    //       url: functionType === "custom" ? url.trim() : null,
    //       method: functionType === "custom" ? method : null,
    //       enabled: true,
    //     });
    //     onClose();
    //   };

    //   return (
    //     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
    //       <div className="flex max-h-[90vh] w-full max-w-[720px] flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#101012] shadow-2xl">
    //         <div className="flex items-start justify-between border-b border-white/[0.08] px-6 py-5">
    //           <div>
    //             <h2 className="text-[19px] font-semibold text-zinc-100">
    //               {functionType === "custom" ? "Custom Function" : "Client Function"}
    //             </h2>
    //             <p className="mt-1 text-[12px] text-zinc-500">Configure endpoint details and execution options.</p>
    //           </div>
    //           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-200">×</button>
    //         </div>

    //         <div className="thin-scroll flex-1 overflow-y-auto p-6 space-y-4">
    //           <div className="flex gap-2">
    //             <button onClick={() => setFunctionType("custom")} className={`rounded-lg border px-4 py-2 text-[12px] font-semibold ${functionType === "custom" ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-white/[0.10] text-zinc-400"}`}>Custom</button>
    //             <button onClick={() => setFunctionType("client")} className={`rounded-lg border px-4 py-2 text-[12px] font-semibold ${functionType === "client" ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-white/[0.10] text-zinc-400"}`}>Client Function</button>
    //           </div>

    //           <div>
    //             <label className="mb-2 block text-[12px] font-medium text-zinc-300">Name</label>
    //             <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className="h-10 w-full rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50" />
    //           </div>

    //           <div>
    //             <label className="mb-2 block text-[12px] font-medium text-zinc-300">Description</label>
    //             <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className="w-full resize-none rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 py-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50" />
    //           </div>

    //           {functionType === "custom" && (
    //             <div>
    //               <label className="mb-2 block text-[12px] font-medium text-zinc-300">API Endpoint</label>
    //               <div className="flex gap-2">
    //                 <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none">
    //                   <option>GET</option><option>POST</option><option>PUT</option><option>PATCH</option><option>DELETE</option>
    //                 </select>
    //                 <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className="h-10 flex-1 rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50" />
    //               </div>
    //             </div>
    //           )}
    //         </div>

    //         <div className="flex justify-end gap-2 border-t border-white/[0.08] px-6 py-3.5">
    //           <button onClick={onClose} className="rounded-lg border border-white/[0.08] px-5 py-2 text-[13px] text-zinc-400">Cancel</button>
    //           <button onClick={handleSave} className="rounded-lg bg-cyan-500 px-6 py-2 text-[13px] font-semibold text-slate-950 hover:bg-cyan-400">Save</button>
    //         </div>
    //       </div>
    //     </div>
    //   );
    // }

    // // ============================================================
    // // SMALL UI COMPONENTS
    // // ============================================================

    // function AIProviderSettings({ model, onModelChange, temperature, onTemperatureChange, onClose }) {
    //   const ref = useRef(null);
    //   useEffect(() => {
    //     const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    //     document.addEventListener("mousedown", handler);
    //     return () => document.removeEventListener("mousedown", handler);
    //   }, [onClose]);

    //   return (
    //     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[400px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
    //       <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
    //         <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
    //         <p className="mt-0.5 text-[11px] text-zinc-500">Configure model and response behavior.</p>
    //       </div>
    //       <div className="space-y-4 p-4">
    //         <div>
    //           <label className="mb-1.5 block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Model</label>
    //           <select value={model} onChange={(e) => onModelChange(e.target.value)} className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100">
    //             <option>Agni Premium Lite — 0.7 credits/min</option>
    //             <option>Agni Duplex — 1 credits/min</option>
    //             <option>Agni 5.0 Lite — 0.5 credits/min</option>
    //           </select>
    //         </div>
    //         <div>
    //           <label className="mb-2 flex items-center justify-between text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //             Temperature <span className="text-[11px] font-semibold">{temperature.toFixed(1)}</span>
    //           </label>
    //           <input type="range" min={0} max={1} step={0.1} value={temperature} onChange={(e) => onTemperatureChange(parseFloat(e.target.value))} className="h-1.5 w-full accent-cyan-500" />
    //         </div>
    //       </div>
    //     </div>
    //   );
    // }

    // function ToggleMenu({ selected, onSelect, onClose }) {
    //   const ref = useRef(null);
    //   useEffect(() => {
    //     const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    //     document.addEventListener("mousedown", handler);
    //     return () => document.removeEventListener("mousedown", handler);
    //   }, [onClose]);

    //   return (
    //     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
    //       {["Enable", "Disable"].map((option) => (
    //         <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
    //           <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
    //           {option}
    //         </button>
    //       ))}
    //     </div>
    //   );
    // }

    // function TimezonePicker({ current, onSelect, onClose }) {
    //   const ref = useRef(null);
    //   useEffect(() => {
    //     const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    //     document.addEventListener("mousedown", handler);
    //     return () => document.removeEventListener("mousedown", handler);
    //   }, [onClose]);

    //   return (
    //     <div ref={ref} className="absolute right-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
    //       {TIMEZONES.map((tz) => (
    //         <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
    //           {current === tz && <Check size={11} className="text-cyan-500" />}
    //           {tz}
    //         </button>
    //       ))}
    //     </div>
    //   );
    // }

    // function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
    //   const ref = useRef(null);
    //   const selectedAccent = accents.find((item) => item.id === current);
    //   useEffect(() => {
    //     const handler = (event) => { if (ref.current && !ref.current.contains(event.target)) onClose(); };
    //     document.addEventListener("mousedown", handler);
    //     return () => document.removeEventListener("mousedown", handler);
    //   }, [onClose]);
    //   const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
    //   return (
    //     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[320px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
    //       <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
    //         <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
    //         {loading ? <p className="text-xs text-zinc-500">Loading catalog...</p> : accents.length ? (
    //           <div className="flex flex-wrap gap-1.5">
    //             {accents.map((item) => (
    //               <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
    //                 {item.label}
    //               </button>
    //             ))}
    //           </div>
    //         ) : <p className="text-xs text-amber-600">No accents returned by /catalog.</p>}
    //       </div>
    //       <div className="p-3">
    //         <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
    //         {languages.filter((item) => allowedLanguages.includes(item.id)).map((item) => (
    //           <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
    //             <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>{selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}</span>
    //             {item.label}
    //           </button>
    //         ))}
    //         {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
    //       </div>
    //     </div>
    //   );
    // }

    // function ModelDropdown({ current, onSelect, onClose }) {
    //   const ref = useRef(null);
    //   useEffect(() => {
    //     const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    //     document.addEventListener("mousedown", handler);
    //     return () => document.removeEventListener("mousedown", handler);
    //   }, [onClose]);

    //   return (
    //     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
    //       <div className="max-h-[320px] overflow-y-auto py-1">
    //         {MODELS.map((m) => (
    //           <button key={m.name} onClick={() => onSelect(m.name)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.name ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
    //             <span className="flex items-center gap-2">
    //               {current === m.name && <Check size={13} className="text-cyan-500" />}
    //               <span className={current === m.name ? "font-semibold" : "font-medium"}>{m.name}</span>
    //             </span>
    //             <span className="text-[11px] text-zinc-400">{m.credits}</span>
    //           </button>
    //         ))}
    //       </div>
    //     </div>
    //   );
    // }

    // function VoicePickerModal({ current, voices = [], loading, error, onClose, onSelect }) {
    //   const [query, setQuery] = useState("");
    //   const [filter, setFilter] = useState("All");

    //   const filtered = voices.filter((voiceItem) => {
    //     const searchText = [voiceItem.name, voiceItem.id, voiceItem.gender, voiceItem.accent_label, voiceItem.accent, ...(voiceItem.languages || [])]
    //       .filter(Boolean)
    //       .join(" ")
    //       .toLowerCase();
    //     const matchesQuery = searchText.includes(query.trim().toLowerCase());
    //     const gender = String(voiceItem.gender || "").toLowerCase();
    //     const matchesGender = filter === "All" || gender === filter.toLowerCase();
    //     return matchesQuery && matchesGender;
    //   });

    //   const handlePreview = (voiceItem) => {
    //     // The /catalog response does not include an audio preview URL.
    //     toast.info(`Preview audio is not available for ${voiceItem.name || voiceItem.id} in the catalog response.`);
    //   };

    //   return (
    //     <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
    //       <button
    //         type="button"
    //         aria-label="Close voice picker"
    //         className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]"
    //         onClick={onClose}
    //       />

    //       <section
    //         role="dialog"
    //         aria-modal="true"
    //         aria-labelledby="voice-picker-title"
    //         className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl"
    //       >
    //         {/* Header */}
    //         <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
    //           <div>
    //             <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900">
    //               Choose a Voice
    //             </h3>
    //             <p className="mt-1 text-[12px] text-zinc-500">
    //               {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
    //             </p>
    //           </div>
    //           <button
    //             type="button"
    //             aria-label="Close"
    //             onClick={onClose}
    //             className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
    //           >
    //             <X size={17} />
    //           </button>
    //         </header>

    //         {/* Search + gender filters */}
    //         <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px]">
    //           <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100">
    //             <Search size={15} className="shrink-0 text-zinc-400" />
    //             <input
    //               type="text"
    //               placeholder="Search voices..."
    //               value={query}
    //               onChange={(event) => setQuery(event.target.value)}
    //               className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400"
    //             />
    //             {query && (
    //               <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700">
    //                 <X size={13} />
    //               </button>
    //             )}
    //           </div>
    //           <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1">
    //             {["All", "Female", "Male"].map((item) => (
    //               <button
    //                 type="button"
    //                 key={item}
    //                 onClick={() => setFilter(item)}
    //                 className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${
    //                   filter === item ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800"
    //                 }`}
    //               >
    //                 {item}
    //               </button>
    //             ))}
    //           </div>
    //         </div>

    //         {/* Voice cards */}
    //         <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4 sm:px-[18px]">
    //           {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600">{error}</p>}
    //           {loading ? (
    //             <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500">
    //               <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700" />
    //               Loading voices...
    //             </div>
    //           ) : filtered.length === 0 ? (
    //             <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
    //               <Mic2 size={24} className="mb-2 text-zinc-300" />
    //               <p className="text-[13px] font-medium text-zinc-700">No voices found</p>
    //               <p className="mt-1 text-[11px] text-zinc-500">Try another search or gender filter.</p>
    //             </div>
    //           ) : (
    //             <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
    //               {filtered.map((item, index) => {
    //                 const isSelected = current === item.id;
    //                 const isFemale = String(item.gender || "").toLowerCase() === "female";
    //                 const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
    //                 return (
    //                   <article
    //                     key={item.id}
    //                     onClick={() => onSelect(item.id)}
    //                     onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(item.id); } }}
    //                     role="button"
    //                     tabIndex={0}
    //                     aria-pressed={isSelected}
    //                     className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
    //                       isSelected
    //                         ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100"
    //                         : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm"
    //                     }`}
    //                   >
    //                     <div className="flex min-w-0 items-center gap-3">
    //                       <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600">
    //                         {item.avatar_url || item.image_url ? (
    //                           <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
    //                         ) : initials}
    //                         <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
    //                       </div>
    //                       <div className="min-w-0 flex-1">
    //                         <div className="flex items-center gap-1.5">
    //                           <p className="truncate text-[13px] font-semibold text-zinc-900">{item.name || item.id}</p>
    //                           {isSelected && <Check size={13} className="shrink-0 text-cyan-600" />}
    //                         </div>
    //                         <p className="mt-0.5 text-[11px] capitalize text-zinc-500">{item.gender || "Gender not specified"}</p>
    //                       </div>
    //                     </div>
    //                     <button
    //                       type="button"
    //                       onClick={(event) => { event.stopPropagation(); handlePreview(item); }}
    //                       className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900"
    //                     >
    //                       <Play size={12} /> Preview
    //                     </button>
    //                   </article>
    //                 );
    //               })}
    //             </div>
    //           )}
    //         </div>

    //         {/* Footer */}
    //         <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px]">
    //           <span className="text-[11px] text-zinc-400">
    //             {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
    //           </span>
    //           <button
    //             type="button"
    //             onClick={onClose}
    //             className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900"
    //           >
    //             Close
    //           </button>
    //         </footer>
    //       </section>
    //     </div>
    //   );
    // }

    // function Section({ icon: Icon, title, badge, open, onToggle, children }) {
    //   return (
    //     <div className="relative overflow-visible rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
    //       <button onClick={onToggle} className="flex w-full items-center gap-3 rounded-t-xl px-4 py-3.5 text-left transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
    //         <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-black/[0.04] dark:bg-white/[0.05]">
    //           <Icon size={14} className="text-zinc-600 dark:text-zinc-400" />
    //         </div>
    //         <div className="min-w-0 flex-1">
    //           <div className="flex items-center gap-2">
    //             <span className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</span>
    //             {badge && (
    //               <span className="rounded bg-black/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
    //                 {badge}
    //               </span>
    //             )}
    //           </div>
    //         </div>
    //         <HelpCircle size={12} className="shrink-0 text-zinc-400" />
    //         {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
    //       </button>
    //       {open && (
    //         <div className="rounded-b-xl border-t border-black/[0.06] px-4 py-4 dark:border-white/[0.06]">
    //           {children}
    //         </div>
    //       )}
    //     </div>
    //   );
    // }

    // function RadioOption({ label, sub, name, value, selected, onSelect }) {
    //   const isSelected = selected === value;
    //   return (
    //     <label
    //       className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition ${
    //         isSelected
    //           ? "border-cyan-500/40 bg-cyan-500/[0.03] dark:border-cyan-500/40 dark:bg-cyan-500/[0.05]"
    //           : "border-black/[0.06] bg-white hover:border-black/[0.12] dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.14]"
    //       }`}
    //     >
    //       <input
    //         type="radio"
    //         name={name}
    //         value={value}
    //         checked={isSelected}
    //         onChange={() => onSelect(value)}
    //         className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-cyan-500"
    //       />
    //       <div className="min-w-0 flex-1">
    //         <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //           {label}
    //         </p>
    //         <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">
    //           {sub}
    //         </p>
    //       </div>
    //     </label>
    //   );
    // }

    // function ToggleRow({ label, sub, badge, value, onChange }) {
    //   return (
    //     <div className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
    //       <div className="min-w-0 flex-1">
    //         <div className="flex flex-wrap items-center gap-2">
    //           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
    //             {label}
    //           </p>
    //           {badge && (
    //             <span className="rounded bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-500 dark:bg-white/[0.08] dark:text-zinc-400">
    //               {badge}
    //             </span>
    //           )}
    //         </div>
    //         <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">
    //           {sub}
    //         </p>
    //       </div>

    //       <button
    //         type="button"
    //         onClick={() => onChange(!value)}
    //         className={`relative h-6 w-11 shrink-0 rounded-full transition ${
    //           value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"
    //         }`}
    //       >
    //         <span
    //           className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
    //             value ? "translate-x-[22px]" : "translate-x-0.5"
    //           }`}
    //         />
    //       </button>
    //     </div>
    //   );
    // }

    // function SliderRow({ label, value, min, max, step, display, onChange }) {
    //   return (
    //     <div className="mb-3">
    //       <div className="mb-2 flex items-center justify-between">
    //         <span className="flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
    //           {label}
    //         </span>
    //         <span className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">{display}</span>
    //       </div>
    //       <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800" />
    //     </div>
    //   );
    // }



// import React, { useState, useRef, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
//   Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
//   BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
//   ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
//   PhoneForwarded, KeyRound, Trash2, X,
//   ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
//   MicOff, PhoneOff, Variable,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-toastify";
// import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";

// import ThemeToggle from "../../../components/ThemeToggle";
// import config from "../../../config/Config";

// // ============================================================
// // STATIC DATA
// // ============================================================
// const TIMEZONES = [
//   "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
//   "America/New_York", "Europe/London", "Australia/Sydney",
// ];

// // `id` = UI type. Mapped to backend type in BACKEND_FUNCTION_TYPE.
// const FUNCTION_OPTIONS = [
//   { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
//   { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
//   { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
//   { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
// ];

// const BACKEND_FUNCTION_TYPE = {
//   end_call: "end_call",
//   transfer_call: "transfer_call",
//   press_digit: "ivr_press_digit",
//   custom_function: "custom_function",
// };

// // ids match backend PostCall field types
// const EXTRACTION_FIELD_TYPES = [
//   { id: "text", label: "Text", icon: Equal },
//   { id: "selector", label: "Selector", icon: List },
//   { id: "yes_no", label: "Yes/No", icon: CircleDot },
//   { id: "number", label: "Number", icon: Hash },
// ];

// const EXTRACTION_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

// const COUNTRIES = [
//   { name: "India", code: "+91", iso: "IN" },
//   { name: "United States", code: "+1", iso: "US" },
//   { name: "United Kingdom", code: "+44", iso: "GB" },
//   { name: "Australia", code: "+61", iso: "AU" },
// ];

// const BACKGROUND_SOUNDS = ["none", "office", "restaurant", "cafe", "street"];

// // ============================================================
// // TEST SESSION (WEB CALL) CONSTANTS
// // ============================================================
// const TEST_CALLER_NAME = "test";
// const TEST_CALLER_NUMBER = "+919876243210";
// const SESSION_POLL_INTERVAL_MS = 2000;
// const AUDIO_CONTROL_TOPIC = "agni/audio-control";

// // ============================================================
// // SHARED STYLES
// // ============================================================
// const inputCls =
//   "h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const textareaCls =
//   "w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const cardCls =
//   "rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]";
// const btnPrimary =
//   "flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950";
// const btnGhost =
//   "flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]";
// const pillBtn =
//   "flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300";

// // ============================================================
// // HELPERS
// // ============================================================
// const getToken = () => localStorage.getItem("access_token") || localStorage.getItem("accessToken");

// const getAuthHeaders = () => {
//   const token = getToken();
//   return {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//   };
// };

// const parseApiError = (error, fallback) => {
//   const responseData = error?.response?.data;
//   const detail = responseData?.detail;
//   if (Array.isArray(detail)) {
//     return detail
//       .map((item) => {
//         const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
//         return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
//       })
//       .join("; ");
//   }
//   if (typeof detail === "string") return detail;
//   if (typeof responseData?.message === "string") return responseData.message;
//   if (typeof error?.message === "string") return error.message;
//   return fallback;
// };

// const langCode = (id) => (id === "english" ? "en-IN" : id);
// const splitList = (text) => String(text || "").split(",").map((s) => s.trim()).filter(Boolean);
// const gradient = (pct) =>
//   `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, rgb(228 228 231) ${pct}%, rgb(228 228 231) 100%)`;

// function useClickOutside(ref, handler) {
//   useEffect(() => {
//     const listener = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) handler();
//     };
//     document.addEventListener("mousedown", listener);
//     return () => document.removeEventListener("mousedown", listener);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);
// }

// // ============================================================
// // MAIN COMPONENT
// // ============================================================
// export default function CreateAgent() {
//   const navigate = useNavigate();

//   const [theme, setTheme] = useState(() => {
//     const saved = localStorage.getItem("ravanai-theme");
//     return saved === "light" ? "light" : "dark";
//   });

//   const handleThemeToggle = () => {
//     const next = theme === "dark" ? "light" : "dark";
//     setTheme(next);
//     localStorage.setItem("ravanai-theme", next);
//     document.documentElement.classList.toggle("dark", next === "dark");
//     document.documentElement.style.colorScheme = next;
//   };

//   // Optional: superadmin must send client_id. Admins are resolved by the backend.
//   const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || null;

//   // BASIC
//   const [agentName, setAgentName] = useState("Unnamed Agent");
//   const [isEditingName, setIsEditingName] = useState(false);
//   const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
//   const [welcomeOpen, setWelcomeOpen] = useState(true);
//   const [welcomeMode, setWelcomeMode] = useState("User speaks first");
//   const [systemPrompt, setSystemPrompt] = useState("");
//   const [timezone, setTimezone] = useState("UTC");
//   const [showTimezonePicker, setShowTimezonePicker] = useState(false);

//   // MODEL
//   const [models, setModels] = useState([]);
//   const [model, setModel] = useState("");
//   const [showModelPicker, setShowModelPicker] = useState(false);
//   const [showProviderSettings, setShowProviderSettings] = useState(false);
//   const [temperature, setTemperature] = useState(0.7);

//   // VOICE / CATALOG
//   const [voice, setVoice] = useState("aarav");
//   const [showVoicePicker, setShowVoicePicker] = useState(false);
//   const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
//   const [catalogLoading, setCatalogLoading] = useState(false);
//   const [catalogError, setCatalogError] = useState("");
//   const [selectedLanguage, setSelectedLanguage] = useState("english");
//   const [accent, setAccent] = useState("indian");
//   const [showAccentPanel, setShowAccentPanel] = useState(false);

//   const [memoryEnabled, setMemoryEnabled] = useState(false);
//   const [showMemoryMenu, setShowMemoryMenu] = useState(false);
//   const [emotionEnabled, setEmotionEnabled] = useState(false);
//   const [showEmotionMenu, setShowEmotionMenu] = useState(false);

//   // KNOWLEDGE BASE
//   const [knowledgeBases, setKnowledgeBases] = useState([]);
//   const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
//   const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);

//   // CALENDAR
//   const [calendarTimezone, setCalendarTimezone] = useState("UTC");
//   const [selectedCalendar, setSelectedCalendar] = useState("");

//   // CRM
//   const [salesforce, setSalesforce] = useState(false);
//   const [gohighlevel, setGohighlevel] = useState(false);

//   // SPEECH SETTINGS
//   const [transcriptionLanguage, setTranscriptionLanguage] = useState("auto");
//   const [backgroundSound, setBackgroundSound] = useState("none");
//   const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
//   const [speechSpeed, setSpeechSpeed] = useState(1.0);
//   const [reminderSeconds, setReminderSeconds] = useState(10);
//   const [reminderTimes, setReminderTimes] = useState(1);
//   const [reminderMessage, setReminderMessage] = useState("");

//   // CALL SETTINGS
//   const [voicemailDetection, setVoicemailDetection] = useState(false);
//   const [endOnSilence, setEndOnSilence] = useState(false);
//   const [silenceTimeout, setSilenceTimeout] = useState(10);
//   const [durationLimit, setDurationLimit] = useState(30);
//   const [emergencyFallback, setEmergencyFallback] = useState(false);
//   const [emergencyNumber, setEmergencyNumber] = useState("");
//   const [advancedOpen, setAdvancedOpen] = useState(true);
//   const [ringDuration, setRingDuration] = useState(30);

//   // POST-CALL EXTRACTION
//   const [extractionFields, setExtractionFields] = useState([]);
//   const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
//   const [extractionModel, setExtractionModel] = useState("gpt-4o-mini");
//   const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
//   const addFieldRef = useRef(null);
//   const extractionModelRef = useRef(null);
//   useClickOutside(addFieldRef, () => setShowAddFieldDropdown(false));
//   useClickOutside(extractionModelRef, () => setShowExtractionModelDropdown(false));

//   // WEBHOOKS
//   const [webhookUrl, setWebhookUrl] = useState("");
//   const [webhookHeaderName, setWebhookHeaderName] = useState("");
//   const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
//   const [webhookRetries, setWebhookRetries] = useState(0);
//   const [webhooks, setWebhooks] = useState([]);

//   // PROMPT VARIABLES
//   const [promptVars, setPromptVars] = useState([]);

//   // FUNCTIONS
//   const [functions, setFunctions] = useState([]);
//   const [functionSearch, setFunctionSearch] = useState("");
//   const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
//   const [activeModal, setActiveModal] = useState(null);
//   const functionDropdownRef = useRef(null);
//   useClickOutside(functionDropdownRef, () => setShowFunctionDropdown(false));

//   // SECTIONS (all collapsed by default)
//   const [openSections, setOpenSections] = useState({
//     functions: false, calendars: false, crm: false, knowledge: false,
//     speech: false, call: false, postcall: false, webhook: false, vars: false,
//   });
//   const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

//   // SAVE
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveMessage, setSaveMessage] = useState("");
//   const [saveError, setSaveError] = useState("");
//   const [createdAgent, setCreatedAgent] = useState(null);

//   // ------------------------------------------------------------
//   // Webhook handlers
//   // ------------------------------------------------------------
//   const handleAddWebhook = () => {
//     if (!webhookUrl.trim()) return toast.error("Please enter a webhook URL");
//     const hasHeader = webhookHeaderName.trim() && webhookHeaderValue.trim();
//     setWebhooks((prev) => [
//       ...prev,
//       {
//         id: `wh-${Date.now()}`,
//         url: webhookUrl.trim(),
//         headers: hasHeader ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() } : {},
//         retries: webhookRetries,
//       },
//     ]);
//     setWebhookUrl("");
//     setWebhookHeaderName("");
//     setWebhookHeaderValue("");
//     setWebhookRetries(0);
//     toast.success("Webhook added successfully!");
//   };
//   const handleRemoveWebhook = (id) => setWebhooks((prev) => prev.filter((w) => w.id !== id));

//   // ------------------------------------------------------------
//   // Extraction handlers
//   // ------------------------------------------------------------
//   const handleAddExtractionField = (type) => {
//     setShowAddFieldDropdown(false);
//     setExtractionFields((prev) => [
//       ...prev,
//       {
//         id: `field-${Date.now()}`,
//         type,
//         name: `field_${prev.length + 1}`,
//         description: "",
//         choicesText: "",
//         examplesText: "",
//       },
//     ]);
//   };
//   const updateExtractionField = (id, patch) =>
//     setExtractionFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
//   const handleRemoveExtractionField = (id) =>
//     setExtractionFields((prev) => prev.filter((f) => f.id !== id));

//   const buildExtractionPayload = () =>
//     extractionFields.map((f) => {
//       const base = { name: f.name.trim(), description: (f.description || "").trim(), type: f.type };
//       if (f.type === "text") return { ...base, format_examples: splitList(f.examplesText) };
//       if (f.type === "selector") return { ...base, choices: splitList(f.choicesText) };
//       return base;
//     });

//   const handleCopyExtraction = () => {
//     navigator.clipboard.writeText(JSON.stringify(buildExtractionPayload(), null, 2));
//     toast.success("Copied to clipboard");
//   };

//   const handlePasteExtraction = async () => {
//     try {
//       const text = await navigator.clipboard.readText();
//       const parsed = JSON.parse(text);
//       if (!Array.isArray(parsed)) return toast.error("Invalid format");
//       const valid = EXTRACTION_FIELD_TYPES.map((t) => t.id);
//       setExtractionFields(
//         parsed
//           .filter((f) => f && valid.includes(f.type))
//           .map((f, i) => ({
//             id: `field-${Date.now()}-${i}`,
//             type: f.type,
//             name: f.name || `field_${i + 1}`,
//             description: f.description || "",
//             choicesText: (f.choices || []).join(", "),
//             examplesText: (f.format_examples || []).join(", "),
//           }))
//       );
//       toast.success("Pasted successfully");
//     } catch {
//       toast.error("Nothing to paste");
//     }
//   };

//   // ------------------------------------------------------------
//   // Function handlers
//   // ------------------------------------------------------------
//   const handleSelectFunctionType = (type) => {
//     setShowFunctionDropdown(false);
//     setActiveModal(type);
//   };
//   const handleAddFunction = (fn) => {
//     setFunctions((prev) => [...prev, fn]);
//     setActiveModal(null);
//     toast.success(`${fn.name} added successfully!`);
//   };
//   const handleRemoveFunction = (id) => setFunctions((prev) => prev.filter((fn) => fn.id !== id));

//   const filteredFunctions = functions.filter((fn) => {
//     const q = functionSearch.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       fn.name?.toLowerCase().includes(q) ||
//       fn.type?.toLowerCase().includes(q) ||
//       fn.description?.toLowerCase().includes(q)
//     );
//   });

//   // ============================================================
//   // TEST AGENT — SESSION API + LIVEKIT
//   // ============================================================
//   const [testStatus, setTestStatus] = useState("idle"); // idle | connecting | live | ending
//   const [testSession, setTestSession] = useState(null);
//   const [testReady, setTestReady] = useState(false);
//   const [testMuted, setTestMuted] = useState(false);
//   const [testError, setTestError] = useState("");
//   const [testTranscript, setTestTranscript] = useState([]);
//   const [agentSpeaking, setAgentSpeaking] = useState(false);
//   const [testElapsed, setTestElapsed] = useState(0);

//   const roomRef = useRef(null);
//   const sessionIdRef = useRef(null);
//   const pollRef = useRef(null);
//   const timerRef = useRef(null);
//   const audioContainerRef = useRef(null);
//   const transcriptEndRef = useRef(null);
//   const tearingDownRef = useRef(false);

//   const stopPolling = () => {
//     if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
//     if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
//   };

//   const teardownTest = async ({ deleteSession = true } = {}) => {
//     if (tearingDownRef.current) return;
//     tearingDownRef.current = true;
//     setTestStatus("ending");
//     stopPolling();

//     const room = roomRef.current;
//     roomRef.current = null;
//     if (room) {
//       try { await room.disconnect(); } catch (e) { console.error("LiveKit disconnect failed:", e); }
//     }
//     if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

//     const sessionId = sessionIdRef.current;
//     sessionIdRef.current = null;
//     if (deleteSession && sessionId) {
//       try {
//         await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//       } catch (error) {
//         console.error("Delete session failed:", error?.response?.data || error);
//       }
//     }

//     setTestSession(null);
//     setTestReady(false);
//     setTestMuted(false);
//     setAgentSpeaking(false);
//     setTestElapsed(0);
//     setTestStatus("idle");
//     tearingDownRef.current = false;
//   };

//   const pollSession = async () => {
//     const sessionId = sessionIdRef.current;
//     if (!sessionId) return;
//     try {
//       const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//       const data = response.data || {};
//       setTestReady(Boolean(data.ready));
//       if (Array.isArray(data.transcript)) setTestTranscript(data.transcript);

//       const ended =
//         data.status === "ended" ||
//         ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
//       if (ended) {
//         toast.info("Test call ended.");
//         teardownTest({ deleteSession: false });
//       }
//     } catch (error) {
//       // The backend removes the session once the call finishes -> 404 means "ended".
//       if (error?.response?.status === 404) {
//         toast.info("Test call ended.");
//         teardownTest({ deleteSession: false });
//         return;
//       }
//       console.error("Poll session failed:", error?.response?.data || error);
//     }
//   };

//   const handleStartTest = async () => {
//     if (testStatus !== "idle") return;

//     const agentId = createdAgent?.id || createdAgent?.agent_id || import.meta.env.VITE_TEST_AGENT_ID;
//     if (!agentId) {
//       toast.error("Please save the agent first, then start the test.");
//       return;
//     }

//     setTestError("");
//     setTestTranscript([]);
//     setTestStatus("connecting");

//     try {
//       // 1) Create session. `language` is intentionally omitted:
//       //    the backend validates it and derives it from the agent config.
//       const response = await axios.post(
//         `${config.BASE_URL}/sessions`,
//         {
//           agent_id: agentId,
//           caller_name: TEST_CALLER_NAME,
//           caller_number: TEST_CALLER_NUMBER,
//         },
//         { headers: getAuthHeaders() }
//       );
//       const data = response.data;
//       sessionIdRef.current = data.session_id;
//       setTestSession(data);

//       // 2) Join the LiveKit room
//       const room = new Room({ adaptiveStream: true, dynacast: true });
//       roomRef.current = room;

//       room.on(RoomEvent.TrackSubscribed, (track, publication) => {
//         if (track.kind !== Track.Kind.Audio) return;
//         const expected = data.tracks?.agent_audio || "voice-output";
//         if (publication?.trackName && publication.trackName !== expected) return;
//         const el = track.attach();
//         if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
//       });
//       room.on(RoomEvent.TrackUnsubscribed, (track) => {
//         track.detach().forEach((el) => el.remove());
//       });
//       room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
//         setAgentSpeaking(speakers.some((s) => !s.isLocal));
//       });
//       // Barge-in: the worker tells the client to stop / resume agent playback
//       room.on(RoomEvent.DataReceived, (payload, _participant, _kind, topic) => {
//         if (topic !== AUDIO_CONTROL_TOPIC) return;
//         const msg = new TextDecoder().decode(payload);
//         if (msg !== "stop" && msg !== "resume") return;
//         audioContainerRef.current?.querySelectorAll("audio").forEach((el) => {
//           el.muted = msg === "stop";
//         });
//       });
//       room.on(RoomEvent.Disconnected, () => {
//         if (!tearingDownRef.current && roomRef.current) teardownTest();
//       });

//       await room.connect(data.livekit.url, data.livekit.token);

//       // Publish the mic under the track name the backend worker expects
//       const micTrack = await createLocalAudioTrack({
//         echoCancellation: true,
//         noiseSuppression: false,
//         autoGainControl: false,
//       });
//       await room.localParticipant.publishTrack(micTrack, {
//         name: data.tracks?.microphone || "microphone",
//         source: Track.Source.Microphone,
//       });
//       try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

//       setTestStatus("live");

//       // 3) Poll session status + transcript, and run a call timer
//       pollSession();
//       pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
//       timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
//     } catch (error) {
//       console.error("Start test failed:", error?.response?.data || error);
//       const message = parseApiError(error, "Unable to start the test call.");
//       setTestError(message);
//       toast.error(message);
//       await teardownTest();
//     }
//   };

//   const handleEndTest = () => teardownTest();

//   const handleToggleMute = async () => {
//     const room = roomRef.current;
//     if (!room) return;
//     const nextMuted = !testMuted;
//     try {
//       await room.localParticipant.setMicrophoneEnabled(!nextMuted);
//       setTestMuted(nextMuted);
//     } catch (error) {
//       console.error("Toggle mic failed:", error);
//       toast.error("Unable to change microphone state.");
//     }
//   };

//   useEffect(() => {
//     transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
//   }, [testTranscript]);

//   // Clean up if the user leaves the page mid-call
//   useEffect(() => {
//     return () => {
//       stopPolling();
//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) room.disconnect();
//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;
//       if (sessionId) {
//         axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() }).catch(() => {});
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const formatElapsed = (total) => {
//     const m = String(Math.floor(total / 60)).padStart(2, "0");
//     const s = String(total % 60).padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   // Backend transcript items are { role, content, created_at, interrupted }
//   const normalizeTranscriptItem = (item) => {
//     if (typeof item === "string") return { role: "", text: item };
//     const role = String(item?.role || item?.speaker || item?.type || "").toLowerCase();
//     const text = item?.content || item?.text || item?.message || "";
//     return { role, text: typeof text === "string" ? text : JSON.stringify(text) };
//   };

//   // ------------------------------------------------------------
//   // Load catalog (languages / accents / voices)
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadCatalog = async () => {
//       setCatalogLoading(true);
//       setCatalogError("");
//       try {
//         const response = await axios.get(`${config.BASE_URL}/catalog`, { headers: getAuthHeaders() });
//         const data = response.data || {};
//         const next = {
//           languages: Array.isArray(data.languages) ? data.languages : [],
//           accents: Array.isArray(data.accents) ? data.accents : [],
//           voices: Array.isArray(data.voices) ? data.voices : [],
//         };
//         if (cancelled) return;
//         setCatalog(next);
//         if (next.languages.length)
//           setSelectedLanguage((cur) => (next.languages.some((i) => i.id === cur) ? cur : next.languages[0].id));
//         if (next.accents.length)
//           setAccent((cur) => (next.accents.some((i) => i.id === cur) ? cur : next.accents[0].id));
//         if (next.voices.length)
//           setVoice((cur) => (next.voices.some((i) => i.id === cur) ? cur : next.voices[0].id));
//       } catch (error) {
//         console.error("Failed to load catalog:", error?.response?.data || error);
//         if (!cancelled) setCatalogError(parseApiError(error, "Unable to load languages, accents and voices."));
//       } finally {
//         if (!cancelled) setCatalogLoading(false);
//       }
//     };
//     loadCatalog();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load LLM models (GET /models)
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadModels = async () => {
//       try {
//         const response = await axios.get(`${config.BASE_URL}/models`, { headers: getAuthHeaders() });
//         const list = Array.isArray(response.data?.models) ? response.data.models : [];
//         if (cancelled) return;
//         setModels(list);
//         if (list.length) setModel((cur) => (list.some((m) => m.id === cur) ? cur : list[0].id));
//         // If /catalog returned no voices, fall back to the model's voices
//         const modelVoices = list[0]?.voices;
//         if (Array.isArray(modelVoices) && modelVoices.length) {
//           setCatalog((c) => (c.voices.length ? c : { ...c, voices: modelVoices }));
//           setVoice((cur) => (modelVoices.some((v) => v.id === cur) ? cur : modelVoices[0].id));
//         }
//       } catch (error) {
//         console.error("Failed to load models:", error?.response?.data || error);
//         if (!cancelled) toast.error("Unable to load models.");
//       }
//     };
//     loadModels();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load knowledge bases
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadKnowledgeBases = async () => {
//       setKnowledgeBasesLoading(true);
//       try {
//         const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, { headers: getAuthHeaders() });
//         const items = Array.isArray(response.data?.items) ? response.data.items : [];
//         if (!cancelled) setKnowledgeBases(items);
//       } catch (error) {
//         console.error("Failed to load knowledge bases:", error);
//         if (!cancelled) setKnowledgeBases([]);
//       } finally {
//         if (!cancelled) setKnowledgeBasesLoading(false);
//       }
//     };
//     loadKnowledgeBases();
//     return () => { cancelled = true; };
//   }, []);

//   // ============================================================
//   // SAVE  →  POST /agents
//   // ============================================================
//   const handleSaveAgent = async () => {
//     // Already created: the button now acts as "Done"
//     if (createdAgent) {
//       if (testStatus !== "idle") await teardownTest();
//       navigate("/agents");
//       return;
//     }

//     setSaveMessage("");
//     setSaveError("");

//     const trimmedName = agentName.trim();
//     if (!trimmedName || trimmedName === "Unnamed Agent") {
//       setSaveError("Please enter an agent name before saving.");
//       return;
//     }
//     if (!systemPrompt.trim()) {
//       setSaveError("Please write a system prompt before saving.");
//       return;
//     }
//     if (!getToken()) {
//       setSaveError("Authentication token not found. Please login again.");
//       navigate("/login", { replace: true });
//       return;
//     }
//     if (webhookUrl.trim()) {
//       setSaveError("You typed a webhook URL but did not click Add. Add it or clear the field.");
//       return;
//     }
//     if (extractionFields.some((f) => !f.name.trim())) {
//       setSaveError("Every post-call extraction field needs a name.");
//       return;
//     }
//     if (emergencyFallback && !emergencyNumber.trim()) {
//       setSaveError("Enter a phone number for the emergency fallback or turn it off.");
//       return;
//     }

//     try {
//       setIsSaving(true);

//       const voiceMeta = catalog.voices.find((item) => item.id === voice);
//       const selectedAccent = catalog.accents.find((item) => item.id === accent);
//       const modelMeta = models.find((m) => m.id === model);

//       // Calendar
//       const calendarIds = selectedCalendar ? [selectedCalendar] : [];

//       // CRM
//       const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;

//       // Webhooks
//       const webhookList = webhooks.map(({ id, ...w }) => ({
//         url: w.url,
//         method: "POST",
//         headers: w.headers || {},
//         retries: Math.max(0, Number(w.retries) || 0),
//         timeout_seconds: 10,
//       }));

//       // Prompt variables
//       const promptVariables = {};
//       promptVars.forEach(({ key, value }) => {
//         if (key.trim()) promptVariables[key.trim()] = value ?? "";
//       });

//       const payload = {
//         name: trimmedName,
//         status: "active",
//         ...(CLIENT_ID ? { client_id: CLIENT_ID } : {}),
//         timezone,

//         model: model ? { id: model, name: modelMeta?.id || model } : null,
//         voice: {
//           id: voiceMeta?.id || voice,
//           name: voiceMeta?.name || voice,
//           gender: (voiceMeta?.gender || "unknown").toLowerCase(),
//         },
//         memory: { enabled: memoryEnabled },
//         emotion: { enabled: emotionEnabled },
//         accent: {
//           country: selectedAccent?.label || accent,
//           language: langCode(selectedLanguage),
//           languages: selectedAccent?.languages?.length
//             ? selectedAccent.languages
//             : [selectedLanguage],
//         },
//         welcome_message: {
//           enabled: welcomeMode !== "Silent",
//           message: welcomeMode === "Silent" ? null : welcomeMessage,
//         },

//         // Backend reads system_prompt["content"]
//         system_prompt: { content: systemPrompt },

//         functions: functions.map((fn) => ({
//           type: BACKEND_FUNCTION_TYPE[fn.type] || fn.type,
//           name: fn.name,
//           description: fn.description || "",
//           enabled: fn.enabled !== false,
//           configuration: fn.configuration || {},
//         })),

//         calendar: {
//           enabled: calendarIds.length > 0,
//           calendar_id: calendarIds[0] || null,
//           calendar_ids: calendarIds,
//         },
//         crm_sync: {
//           enabled: Boolean(crmProvider),
//           provider: crmProvider,
//           connection_id: null,
//           sync_leads: Boolean(crmProvider),
//           configuration: {},
//         },
//         knowledge_base: {
//           enabled: selectedKnowledgeBaseIds.length > 0,
//           knowledge_base_ids: selectedKnowledgeBaseIds,
//         },

//         speech_settings: {
//           language: langCode(selectedLanguage),
//           speed: speechSpeed,
//           speech_speed: speechSpeed,
//           pitch: 0,
//           silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           transcription_language: transcriptionLanguage === "auto" ? null : langCode(transcriptionLanguage),
//           background_sound: backgroundSound === "none" ? null : backgroundSound,
//           interruption_sensitivity: interruptionSensitivity,
//           reminder_message: {
//             enabled: Boolean(reminderMessage.trim()),
//             message: reminderMessage.trim() || null,
//             max_reminders: Math.max(0, Number(reminderTimes) || 0),
//             interval_seconds: Math.max(1, Number(reminderSeconds) || 1),
//           },
//         },

//         call_settings: {
//           recording_enabled: true,
//           transcription_enabled: true,
//           voicemail_detection: voicemailDetection,
//           max_duration: { enabled: true, duration_minutes: durationLimit },
//           end_call_on_silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           emergency_fallback: {
//             enabled: emergencyFallback,
//             phone_number: emergencyFallback ? emergencyNumber.trim() : null,
//           },
//           fallback: {
//             enabled: true,
//             message: "Sorry, I am unable to help with that right now. Please try again later.",
//           },
//           advanced: { ring_duration_seconds: ringDuration },
//         },

//         post_call_data_extraction: {
//           model: extractionModel,
//           fields: buildExtractionPayload(),
//         },

//         webhook_settings: {
//           enabled: webhookList.length > 0,
//           webhooks: webhookList,
//           events: ["call_started", "call_ended"],
//           configuration: webhookList[0] || {
//             url: null, method: "POST", headers: {}, retries: 0, timeout_seconds: 10,
//           },
//         },

//         prompt_variables: promptVariables,
//         metadata: { temperature },
//       };

//       const response = await axios.post(`${config.BASE_URL}/agents`, payload, { headers: getAuthHeaders() });

//       setCreatedAgent(response.data);
//       setSaveMessage("Agent created. You can now run Start Test, then click Done.");
//       localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

//       // Stay on this page so the Test Agent panel can be used.
//       toast.success("Agent created successfully!", { position: "top-right", autoClose: 1800 });
//     } catch (error) {
//       console.error("Create Agent API failed:", {
//         status: error?.response?.status,
//         response: error?.response?.data,
//       });
//       const apiError = parseApiError(error, "Unable to create the agent. Please try again.");
//       setSaveError(apiError);
//       toast.error(apiError);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const currentVoice = catalog.voices.find((item) => item.id === voice);
//   const voiceLabel = currentVoice?.name || voice;
//   const accentLabel = catalog.accents.find((item) => item.id === accent)?.label || accent;

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-zinc-100 text-zinc-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
//       <style>{`
//         .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
//         .thin-scroll::-webkit-scrollbar-track { background: transparent; }
//         .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
//         .thin-scroll { scrollbar-width: thin; }
//       `}</style>

//       {/* TOP BAR */}
//       <div className="z-20 shrink-0 border-b border-black/[0.06] bg-zinc-100/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#09090B]/95">
//         <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
//           <div className="flex min-w-0 items-center gap-3">
//             <button
//               onClick={() => navigate("/agents")}
//               className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} /> Back
//             </button>

//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
//                 {isEditingName && !createdAgent ? (
//                   <input
//                     autoFocus
//                     value={agentName}
//                     onChange={(e) => setAgentName(e.target.value)}
//                     onBlur={() => setIsEditingName(false)}
//                     onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                     className="bg-transparent text-sm font-semibold outline-none"
//                   />
//                 ) : (
//                   <span className="text-sm font-semibold">{agentName}</span>
//                 )}
//                 <HelpCircle size={13} className="text-zinc-400" />
//                 {!createdAgent && (
//                   <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                     <Pencil size={13} />
//                   </button>
//                 )}
//               </div>
//               <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
//                 <span>{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : "Not saved yet"}</span>
//                 {createdAgent?.id && (
//                   <button onClick={() => { navigator.clipboard.writeText(createdAgent.id); toast.success("Agent ID copied"); }}>
//                     <Copy size={11} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="flex shrink-0 flex-col items-end gap-1">
//             <div className="flex items-center gap-2">
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving}
//                 className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent ? "Done" : "Save"}
//               </button>
//             </div>
//             <div className="max-w-[420px] text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : saveMessage ? (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               ) : null}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 3-COLUMN */}
//       <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-4 sm:p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)_minmax(320px,0.85fr)]">
//         {/* LEFT */}
//         <div className="thin-scroll flex h-full min-h-0 flex-col gap-3 overflow-y-auto pr-2 pb-4">
//           <div className="flex flex-wrap items-center gap-2">
//             {/* Model */}
//             <div className="relative flex items-center gap-1">
//               <button onClick={() => setShowModelPicker((v) => !v)} className={pillBtn}>
//                 <span className="max-w-[160px] truncate">{model || "Select model"}</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               <button
//                 onClick={() => setShowProviderSettings((v) => !v)}
//                 className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
//                   showProviderSettings
//                     ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
//                     : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
//                 }`}
//               >
//                 <SlidersHorizontal size={12} />
//               </button>
//               {showModelPicker && (
//                 <ModelDropdown
//                   models={models}
//                   current={model}
//                   onSelect={(id) => {
//                     setModel(id);
//                     setShowModelPicker(false);
//                     const m = models.find((x) => x.id === id);
//                     if (Array.isArray(m?.voices) && m.voices.length) {
//                       setCatalog((c) => ({ ...c, voices: m.voices }));
//                       setVoice((cur) => (m.voices.some((v) => v.id === cur) ? cur : m.voices[0].id));
//                     }
//                   }}
//                   onClose={() => setShowModelPicker(false)}
//                 />
//               )}
//               {showProviderSettings && (
//                 <AIProviderSettings
//                   temperature={temperature}
//                   onTemperatureChange={setTemperature}
//                   onClose={() => setShowProviderSettings(false)}
//                 />
//               )}
//             </div>

//             {/* Voice */}
//             <div className="relative flex items-center gap-1">
//               <button onClick={() => setShowVoicePicker(true)} className={pillBtn}>
//                 <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-slate-900">
//                   {String(voiceLabel)[0]?.toUpperCase()}
//                 </span>
//                 <span>{voiceLabel}</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//             </div>

//             {/* Memory */}
//             <div className="relative">
//               <button onClick={() => setShowMemoryMenu((v) => !v)} className={pillBtn}>
//                 <span>Memory</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showMemoryMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
//                   onClose={() => setShowMemoryMenu(false)}
//                   selected={memoryEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Emotion */}
//             <div className="relative">
//               <button onClick={() => setShowEmotionMenu((v) => !v)} className={pillBtn}>
//                 <span>Emotion</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showEmotionMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
//                   onClose={() => setShowEmotionMenu(false)}
//                   selected={emotionEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Accent */}
//             <div className="relative">
//               <button onClick={() => setShowAccentPanel((v) => !v)} className={pillBtn}>
//                 <span>Accent</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <span className="text-zinc-500">{String(accentLabel)[0]}.</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showAccentPanel && (
//                 <AccentPanel
//                   accents={catalog.accents}
//                   languages={catalog.languages}
//                   current={accent}
//                   selectedLanguage={selectedLanguage}
//                   onSelect={(accentId) => {
//                     setAccent(accentId);
//                     const chosen = catalog.accents.find((item) => item.id === accentId);
//                     if (chosen?.languages?.length && !chosen.languages.includes(selectedLanguage)) {
//                       setSelectedLanguage(chosen.languages[0]);
//                     }
//                   }}
//                   onLanguageSelect={setSelectedLanguage}
//                   loading={catalogLoading}
//                   onClose={() => setShowAccentPanel(false)}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Welcome Message */}
//           <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <button onClick={() => setWelcomeOpen((v) => !v)} className="flex w-full items-center justify-between px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <MessageSquare size={12} className="text-zinc-500" />
//                 <span className="text-xs font-medium">Welcome Message</span>
//               </div>
//               {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//             </button>
//             {welcomeOpen && (
//               <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//                 <select
//                   value={welcomeMode}
//                   onChange={(e) => setWelcomeMode(e.target.value)}
//                   className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 >
//                   <option>User speaks first</option>
//                   <option>Agent speaks first</option>
//                   <option>Silent</option>
//                 </select>
//                 <textarea
//                   value={welcomeMessage}
//                   onChange={(e) => setWelcomeMessage(e.target.value)}
//                   rows={3}
//                   disabled={welcomeMode === "Silent"}
//                   placeholder="Enter the welcome message..."
//                   className="mt-3 w-full resize-y rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 />
//               </div>
//             )}
//           </div>

//           {/* System Prompt */}
//           <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.06]">
//               <div className="flex items-center gap-2">
//                 <div className="flex items-center gap-1">
//                   <span className="h-2 w-2 rounded-full bg-red-400" />
//                   <span className="h-2 w-2 rounded-full bg-amber-400" />
//                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 </div>
//                 <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               <div className="flex items-center gap-1.5">
//                 <div className="relative">
//                   <button
//                     onClick={() => setShowTimezonePicker((v) => !v)}
//                     className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
//                   >
//                     <Clock size={10} /> {timezone} <ChevronDown size={10} />
//                   </button>
//                   {showTimezonePicker && (
//                     <TimezonePicker current={timezone} onSelect={setTimezone} onClose={() => setShowTimezonePicker(false)} />
//                   )}
//                 </div>
//                 <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   <span className="text-cyan-500">✱</span> ≈{Math.ceil(systemPrompt.length / 4)} tokens
//                 </span>
//                 <span className="rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   {"{var}"} for variables
//                 </span>
//               </div>
//             </div>
//             <textarea
//               value={systemPrompt}
//               onChange={(e) => setSystemPrompt(e.target.value)}
//               placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
//               className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//             />
//           </div>
//         </div>

//         {/* MIDDLE */}
//         <div className="thin-scroll h-full min-h-0 space-y-2.5 overflow-y-auto pr-2 pb-4">
//           {/* FUNCTIONS */}
//           <Section icon={Braces} title="Functions" badge={String(functions.length)} open={openSections.functions} onToggle={() => toggleSection("functions")}>
//             <div className="relative mb-3" ref={functionDropdownRef}>
//               <button type="button" onClick={() => setShowFunctionDropdown((v) => !v)} className={btnPrimary}>
//                 <Plus size={12} />
//                 Add Function
//                 <ChevronDown size={12} className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`} />
//               </button>

//               <AnimatePresence>
//                 {showFunctionDropdown && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -6, scale: 0.98 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: -4, scale: 0.98 }}
//                     transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                     className="absolute left-0 top-full z-50 mt-2 w-[320px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] dark:border-white/[0.08] dark:bg-[#161618]"
//                   >
//                     {FUNCTION_OPTIONS.map((option, index) => {
//                       const Icon = option.icon;
//                       return (
//                         <button
//                           key={option.id}
//                           type="button"
//                           onClick={() => handleSelectFunctionType(option.id)}
//                           className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                             index !== FUNCTION_OPTIONS.length - 1 ? "border-b border-black/[0.05] dark:border-white/[0.05]" : ""
//                           }`}
//                         >
//                           <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
//                             <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
//                           </div>
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">{option.title}</p>
//                             <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{option.description}</p>
//                           </div>
//                         </button>
//                       );
//                     })}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

//             <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
//               <Search size={13} className="shrink-0 text-zinc-500" />
//               <input
//                 type="text"
//                 value={functionSearch}
//                 onChange={(e) => setFunctionSearch(e.target.value)}
//                 placeholder="Search functions..."
//                 className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//               />
//               {functionSearch && (
//                 <button type="button" onClick={() => setFunctionSearch("")} className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300">
//                   <X size={12} />
//                 </button>
//               )}
//             </div>

//             {functions.length === 0 ? (
//               <EmptyBox>No functions available yet.</EmptyBox>
//             ) : filteredFunctions.length === 0 ? (
//               <EmptyBox>
//                 No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
//               </EmptyBox>
//             ) : (
//               <div className="space-y-2">
//                 {filteredFunctions.map((fn) => (
//                   <div key={fn.id} className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{fn.name}</p>
//                       <p className="text-[10px] text-zinc-500">{fn.type}</p>
//                     </div>
//                     <button onClick={() => handleRemoveFunction(fn.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* CALENDARS */}
//           <Section icon={Calendar} title="Calendars" open={openSections.calendars} onToggle={() => toggleSection("calendars")}>
//             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//               <Globe size={12} className="text-zinc-500" />
//               Calendar Time Zone
//               <HelpCircle size={11} className="text-zinc-400" />
//             </p>
//             <select value={calendarTimezone} onChange={(e) => setCalendarTimezone(e.target.value)} className={`${inputCls} mb-3`}>
//               {TIMEZONES.map((tz) => (<option key={tz} value={tz}>{tz}</option>))}
//             </select>

//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Select a calendar integration. Only one can be active at a time.
//             </p>

//             <div className="space-y-2">
//               <RadioOption label="GoHighLevel (GHL)" sub="GoHighLevel / Lead Connector calendar" name="calendar" value="ghl" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//               <RadioOption label="Cal.com" sub="Cal.com appointment scheduling" name="calendar" value="calcom" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//             </div>
//             {selectedCalendar && (
//               <button type="button" onClick={() => setSelectedCalendar("")} className="mt-2 text-[11px] text-zinc-500 underline">
//                 Clear selection
//               </button>
//             )}
//           </Section>

//           {/* CRM SYNC */}
//           <Section icon={RefreshCw} title="CRM Sync" badge="Connect a CRM to sync leads" open={openSections.crm} onToggle={() => toggleSection("crm")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Pick the CRM that should receive leads from this agent. Only one provider can be selected.
//             </p>
//             <div className="space-y-2">
//               <ToggleRow label="Salesforce" sub="Sync leads to Salesforce" badge="NOT CONNECTED" value={salesforce} onChange={(v) => { setSalesforce(v); if (v) setGohighlevel(false); }} />
//               <ToggleRow label="GoHighLevel" sub="Sync leads to GoHighLevel / Lead Connector" badge="NOT CONNECTED" value={gohighlevel} onChange={(v) => { setGohighlevel(v); if (v) setSalesforce(false); }} />
//             </div>
//           </Section>

//           {/* KNOWLEDGE BASE */}
//           <Section icon={BookOpen} title="Knowledge Base" open={openSections.knowledge} onToggle={() => toggleSection("knowledge")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">Select a knowledge base for this agent</p>
//             <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
//               <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
//               {knowledgeBasesLoading ? (
//                 <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
//               ) : knowledgeBases.length === 0 ? (
//                 <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
//               ) : (
//                 <div className="max-h-48 space-y-2 overflow-y-auto">
//                   {knowledgeBases.map((kb) => (
//                     <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
//                       <input
//                         type="checkbox"
//                         checked={selectedKnowledgeBaseIds.includes(kb.id)}
//                         onChange={(e) =>
//                           setSelectedKnowledgeBaseIds((cur) => (e.target.checked ? [...cur, kb.id] : cur.filter((id) => id !== kb.id)))
//                         }
//                         className="mt-0.5 accent-cyan-500"
//                       />
//                       <span className="min-w-0 flex-1">
//                         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
//                         <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               )}
//               <button type="button" onClick={() => navigate("/knowledge-base")} className={btnGhost}>
//                 <ExternalLink size={13} /> Manage Knowledge Bases
//               </button>
//             </div>
//           </Section>

//           {/* SPEECH SETTINGS */}
//           <Section icon={Mic2} title="Speech Settings" open={openSections.speech} onToggle={() => toggleSection("speech")}>
//             <Label>Transcription Language</Label>
//             <select value={transcriptionLanguage} onChange={(e) => setTranscriptionLanguage(e.target.value)} className={`${inputCls} mb-4`}>
//               <option value="auto">Auto-detect (default)</option>
//               {catalog.languages.map((language) => (
//                 <option key={language.id} value={language.id}>{language.label}</option>
//               ))}
//             </select>

//             <Label>Background Sound</Label>
//             <select value={backgroundSound} onChange={(e) => setBackgroundSound(e.target.value)} className={`${inputCls} mb-4 capitalize`}>
//               {BACKGROUND_SOUNDS.map((s) => (<option key={s} value={s}>{s}</option>))}
//             </select>

//             <SliderRow label="Interruption Sensitivity" value={interruptionSensitivity} min={0} max={1} step={0.1} display={interruptionSensitivity.toFixed(1)} onChange={setInterruptionSensitivity} />
//             <SliderRow label="Speech Speed" value={speechSpeed} min={0.5} max={2} step={0.1} display={speechSpeed.toFixed(1)} onChange={setSpeechSpeed} />

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Reminder Message Frequency</p>
//               <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Control how often AI sends a reminder message.</p>

//               <div className="mt-4 flex items-center gap-3">
//                 <input type="number" min="1" value={reminderSeconds} onChange={(e) => setReminderSeconds(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>
//                 <input type="number" min="0" value={reminderTimes} onChange={(e) => setReminderTimes(Number(e.target.value))} className={`${inputCls} !w-[70px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
//               </div>

//               <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Reminder Message</p>
//               <textarea value={reminderMessage} onChange={(e) => setReminderMessage(e.target.value)} placeholder="Enter reminder message..." rows={4} className={textareaCls} />
//             </div>
//           </Section>

//           {/* CALL SETTINGS */}
//           <Section icon={Phone} title="Call Settings" open={openSections.call} onToggle={() => toggleSection("call")}>
//             <SwitchCard title="Voicemail detection" sub="Detect and handle voicemail automatically." value={voicemailDetection} onChange={setVoicemailDetection} />

//             <SwitchCard title="End call on silence" sub="End call when prolonged silence is detected." value={endOnSilence} onChange={setEndOnSilence}>
//               {endOnSilence && (
//                 <SliderRow label="Silence timeout" value={silenceTimeout} min={5} max={30} step={1} display={`${silenceTimeout} s`} onChange={setSilenceTimeout} integer />
//               )}
//             </SwitchCard>

//             <div className={`mb-2 ${cardCls}`}>
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Max duration</p>
//               <p className="mb-3 mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Set a maximum call duration.</p>
//               <SliderRow label="Duration limit" value={durationLimit} min={5} max={60} step={1} display={`${durationLimit} min`} onChange={setDurationLimit} integer />
//             </div>

//             <SwitchCard title="Emergency fallback" sub="Transfer the call to a backup number on failure." value={emergencyFallback} onChange={setEmergencyFallback}>
//               {emergencyFallback && (
//                 <input value={emergencyNumber} onChange={(e) => setEmergencyNumber(e.target.value)} placeholder="+919876543210" className={inputCls} />
//               )}
//             </SwitchCard>

//             <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <button type="button" onClick={() => setAdvancedOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3">
//                 <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
//                   Advanced <HelpCircle size={11} className="text-zinc-400" />
//                 </span>
//                 {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//               </button>
//               {advancedOpen && (
//                 <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
//                   <SliderRow label="Ring duration" value={ringDuration} min={5} max={60} step={1} display={`${ringDuration} s`} onChange={setRingDuration} integer />
//                 </div>
//               )}
//             </div>
//           </Section>

//           {/* POST-CALL DATA EXTRACTION */}
//           <Section icon={BarChart3} title="Post-Call Data Extraction" open={openSections.postcall} onToggle={() => toggleSection("postcall")}>
//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <div className="flex items-start justify-between gap-3">
//                 <div className="min-w-0 flex-1">
//                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Post Call Data Retrieval</p>
//                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Define the information you need to extract from the call.</p>
//                 </div>
//                 <div className="flex shrink-0 items-center gap-2">
//                   <button type="button" onClick={handleCopyExtraction} className={btnGhost}><ClipboardCopy size={12} />Copy</button>
//                   <button type="button" onClick={handlePasteExtraction} className={btnGhost}><ClipboardPaste size={12} />Paste</button>
//                 </div>
//               </div>

//               {extractionFields.length === 0 ? (
//                 <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">No fields yet. Add one below.</p>
//               ) : (
//                 <div className="mt-4 space-y-2">
//                   {extractionFields.map((field) => {
//                     const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
//                     const TypeIcon = typeMeta?.icon || Equal;
//                     return (
//                       <div key={field.id} className="space-y-2 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                         <div className="flex items-center gap-2">
//                           <TypeIcon size={13} className="shrink-0 text-zinc-500" />
//                           <input
//                             value={field.name}
//                             maxLength={100}
//                             onChange={(e) => updateExtractionField(field.id, { name: e.target.value })}
//                             className="min-w-0 flex-1 bg-transparent text-[12px] font-medium text-zinc-800 outline-none dark:text-zinc-200"
//                           />
//                           <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-zinc-400">{typeMeta?.label}</span>
//                           <button type="button" onClick={() => handleRemoveExtractionField(field.id)} className="shrink-0 rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                             <Trash2 size={12} />
//                           </button>
//                         </div>
//                         <input
//                           value={field.description}
//                           maxLength={500}
//                           onChange={(e) => updateExtractionField(field.id, { description: e.target.value })}
//                           placeholder="Description"
//                           className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                         />
//                         {field.type === "selector" && (
//                           <input
//                             value={field.choicesText}
//                             onChange={(e) => updateExtractionField(field.id, { choicesText: e.target.value })}
//                             placeholder="Choices, comma separated (e.g. Cardiology, Neurology)"
//                             className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                           />
//                         )}
//                         {field.type === "text" && (
//                           <input
//                             value={field.examplesText}
//                             onChange={(e) => updateExtractionField(field.id, { examplesText: e.target.value })}
//                             placeholder="Format examples, comma separated (optional)"
//                             className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                           />
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}

//               <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
//                 <div className="relative" ref={addFieldRef}>
//                   <button type="button" onClick={() => setShowAddFieldDropdown((v) => !v)} className={btnGhost}>
//                     <Plus size={12} />Add
//                   </button>
//                   <AnimatePresence>
//                     {showAddFieldDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_FIELD_TYPES.map((type) => {
//                           const Icon = type.icon;
//                           return (
//                             <button key={type.id} type="button" onClick={() => handleAddExtractionField(type.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]">
//                               <Icon size={14} className="text-zinc-500" />
//                               {type.label}
//                             </button>
//                           );
//                         })}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>

//                 <div className="relative" ref={extractionModelRef}>
//                   <button type="button" onClick={() => setShowExtractionModelDropdown((v) => !v)} className={btnGhost}>
//                     <SlidersHorizontal size={12} className="text-zinc-500" />
//                     {extractionModel}
//                     <ChevronDown size={12} className="text-zinc-400" />
//                   </button>
//                   <AnimatePresence>
//                     {showExtractionModelDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_MODELS.map((m) => (
//                           <button
//                             key={m}
//                             type="button"
//                             onClick={() => { setExtractionModel(m); setShowExtractionModelDropdown(false); }}
//                             className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                               extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
//                             }`}
//                           >
//                             {m}
//                             {extractionModel === m && <Check size={13} className="text-cyan-500" />}
//                           </button>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
//           </Section>

//           {/* WEBHOOK SETTINGS */}
//           <Section icon={Webhook} title="Webhook Settings" open={openSections.webhook} onToggle={() => toggleSection("webhook")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Add webhook URLs to receive event notifications when calls are completed.
//             </p>

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="Enter webhook URL" className={inputCls} />
//               <div className="mt-3 grid grid-cols-2 gap-3">
//                 <input type="text" value={webhookHeaderName} onChange={(e) => setWebhookHeaderName(e.target.value)} placeholder="Header name" className={inputCls} />
//                 <input type="text" value={webhookHeaderValue} onChange={(e) => setWebhookHeaderValue(e.target.value)} placeholder="Header value" className={inputCls} />
//               </div>
//               <div className="mt-3 flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
//                   <input type="number" min="0" value={webhookRetries} onChange={(e) => setWebhookRetries(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 </div>
//                 <button type="button" onClick={handleAddWebhook} className={`${btnPrimary} !px-4 !py-2.5 !text-[13px]`}>
//                   <Plus size={13} />Add
//                 </button>
//               </div>
//             </div>

//             {webhooks.length === 0 ? (
//               <div className="mt-3"><EmptyBox>No webhooks added yet. Add a URL above to get started.</EmptyBox></div>
//             ) : (
//               <div className="mt-3 space-y-2">
//                 {webhooks.map((wh) => (
//                   <div key={wh.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{wh.url}</p>
//                       <p className="mt-0.5 text-[10px] text-zinc-500">
//                         {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
//                         Retries: {wh.retries}
//                       </p>
//                     </div>
//                     <button type="button" onClick={() => handleRemoveWebhook(wh.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* PROMPT VARIABLES */}
//           <Section icon={Variable} title="Prompt Variables" badge={String(promptVars.length)} open={openSections.vars} onToggle={() => toggleSection("vars")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Use these in the system prompt as {"{key}"}, e.g. {"{hospital_name}"}.
//             </p>
//             <div className="space-y-2">
//               {promptVars.map((v, i) => (
//                 <div key={i} className="flex items-center gap-2">
//                   <input
//                     value={v.key}
//                     onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
//                     placeholder="key"
//                     className={`${inputCls} !w-[40%]`}
//                   />
//                   <input
//                     value={v.value}
//                     onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
//                     placeholder="value"
//                     className={inputCls}
//                   />
//                   <button type="button" onClick={() => setPromptVars((prev) => prev.filter((_, idx) => idx !== i))} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                     <Trash2 size={13} />
//                   </button>
//                 </div>
//               ))}
//             </div>
//             <button type="button" onClick={() => setPromptVars((prev) => [...prev, { key: "", value: "" }])} className={`${btnGhost} mt-3`}>
//               <Plus size={12} />Add variable
//             </button>
//           </Section>
//         </div>

//         {/* RIGHT — TEST AGENT */}
//         <div className="thin-scroll flex h-full min-h-0 flex-col overflow-y-auto rounded-xl border border-black/[0.06] bg-white pb-4 dark:border-white/[0.08] dark:bg-[#101012]">
//           <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//             <div className="flex items-center gap-2">
//               <Mic size={13} className="text-cyan-500" />
//               <span className="text-xs font-semibold">Test Agent</span>
//             </div>
//             {testStatus === "live" && (
//               <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
//                 <span className="relative flex h-2 w-2">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
//                   <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
//                 </span>
//                 {formatElapsed(testElapsed)}
//               </div>
//             )}
//           </div>

//           <div ref={audioContainerRef} className="hidden" />

//           {testStatus === "idle" ? (
//             <div className="flex flex-col items-center px-5 py-10 text-center">
//               <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/[0.03]">
//                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                   <Mic size={22} className="text-cyan-500" />
//                 </div>
//               </div>
//               <h4 className="mt-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Test your agent</h4>
//               <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">Run a live call to test your agent's voice, prompt, and functions.</p>

//               {!createdAgent && (
//                 <p className="mt-3 text-[11px] text-amber-500">Save the agent first to enable testing.</p>
//               )}

//               <div className="mt-5 flex w-full items-start gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] px-3 py-2.5 text-left">
//                 <HelpCircle size={12} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
//                 <p className="text-[11px] leading-relaxed text-cyan-700 dark:text-cyan-300">Please note memory is not supported in Webcall.</p>
//               </div>

//               {testError && (
//                 <p className="mt-3 w-full whitespace-pre-wrap rounded-lg border border-red-500/20 bg-red-500/[0.05] px-3 py-2 text-left text-[11px] text-red-500">
//                   {testError}
//                 </p>
//               )}

//               <button type="button" onClick={handleStartTest} className={`${btnPrimary} mt-5 !px-6 !py-2.5`}>
//                 <Mic size={13} /> Start Test
//               </button>
//             </div>
//           ) : (
//             <div className="flex min-h-0 flex-1 flex-col px-5 py-6">
//               <div className="flex flex-col items-center text-center">
//                 <div
//                   className={`relative flex h-24 w-24 items-center justify-center rounded-full border bg-cyan-500/[0.03] transition ${
//                     agentSpeaking ? "border-cyan-500/60 shadow-[0_0_30px_rgba(6,182,212,0.35)]" : "border-cyan-500/20"
//                   }`}
//                 >
//                   {agentSpeaking && <span className="absolute inset-0 animate-ping rounded-full border border-cyan-500/30" />}
//                   <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                     {testMuted ? <MicOff size={22} className="text-red-500" /> : <Mic size={22} className="text-cyan-500" />}
//                   </div>
//                 </div>
//                 <h4 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
//                   {testStatus === "connecting"
//                     ? "Connecting..."
//                     : testStatus === "ending"
//                       ? "Ending call..."
//                       : !testReady
//                         ? "Waiting for agent..."
//                         : agentSpeaking
//                           ? "Agent is speaking"
//                           : testMuted
//                             ? "Microphone muted"
//                             : "Listening..."}
//                 </h4>
//                 {testSession?.session_id && (
//                   <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
//                 )}
//               </div>

//               <div className="mt-5 flex min-h-[160px] flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
//                 <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
//                   Live Transcript
//                 </div>
//                 <div className="thin-scroll flex-1 space-y-2 overflow-y-auto p-3">
//                   {testTranscript.length === 0 ? (
//                     <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
//                   ) : (
//                     testTranscript.map((raw, index) => {
//                       const item = normalizeTranscriptItem(raw);
//                       const isAgent = ["agent", "assistant", "ai", "bot"].includes(item.role);
//                       return (
//                         <div key={index} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
//                           <div
//                             className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug ${
//                               isAgent
//                                 ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
//                                 : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
//                             }`}
//                           >
//                             {item.text}
//                           </div>
//                         </div>
//                       );
//                     })
//                   )}
//                   <div ref={transcriptEndRef} />
//                 </div>
//               </div>

//               <div className="mt-4 flex items-center justify-center gap-3">
//                 <button
//                   type="button"
//                   onClick={handleToggleMute}
//                   disabled={testStatus !== "live"}
//                   className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
//                     testMuted
//                       ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
//                       : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
//                   }`}
//                 >
//                   {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
//                   {testMuted ? "Unmute" : "Mute"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleEndTest}
//                   disabled={testStatus === "ending"}
//                   className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
//                 >
//                   <PhoneOff size={13} /> End Call
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MODALS */}
//       {activeModal === "end_call" && <EndCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "transfer_call" && <TransferCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "press_digit" && <IVRModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "custom_function" && <CustomFunctionModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}

//       {showVoicePicker && (
//         <VoicePickerModal
//           current={voice}
//           voices={catalog.voices}
//           loading={catalogLoading}
//           error={catalogError}
//           onClose={() => setShowVoicePicker(false)}
//           onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================
// // FUNCTION MODALS
// // Each modal produces: { id, name, type (UI type), description, enabled, configuration }
// // `configuration` contains ONLY keys accepted by the backend config schemas.
// // ============================================================

// const modalInput =
//   "h-10 w-full rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50";
// const modalTextarea =
//   "w-full resize-none rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 py-2.5 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50";

// function ModalShell({ title, subtitle, onClose, onSave, saveLabel = "Add Function", maxWidth = "max-w-[560px]", children }) {
//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
//       <div className={`flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181b] shadow-2xl`}>
//         <div className="flex items-start justify-between border-b border-white/[0.08] px-5 py-4">
//           <div>
//             <h2 className="text-[18px] font-semibold text-zinc-100">{title}</h2>
//             {subtitle && <p className="mt-1 text-[12px] text-zinc-400">{subtitle}</p>}
//           </div>
//           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-200">×</button>
//         </div>
//         <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
//         <div className="flex justify-end gap-2 border-t border-white/[0.08] px-5 py-3.5">
//           <button onClick={onClose} className="rounded-lg border border-white/[0.08] px-4 py-2 text-[13px] text-zinc-400 hover:bg-white/[0.05]">Cancel</button>
//           <button onClick={onSave} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-slate-950 hover:bg-cyan-400">{saveLabel}</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MField({ label, required, children }) {
//   return (
//     <div>
//       <label className="mb-2 block text-[12px] font-semibold text-zinc-300">
//         {label} {required && <span className="text-red-400">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// function EndCallModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("end_call");
//   const [description, setDescription] = useState("");
//   const [executionMessage, setExecutionMessage] = useState("");

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (!description.trim()) return toast.error("Please enter a description.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "end_call",
//       description: description.trim(),
//       enabled: true,
//       configuration: executionMessage.trim() ? { execution_message: executionMessage.trim() } : {},
//     });
//   };

//   return (
//     <ModalShell title="End Call" subtitle="Define when the agent should end the call." onClose={onClose} onSave={handleSave}>
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className={`${modalTextarea} min-h-[106px]`} />
//       </MField>
//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// function TransferCallModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("transfer_call");
//   const [description, setDescription] = useState("Transfer the call to a human agent");
//   const [executionMessage, setExecutionMessage] = useState("");
//   const [transferMode, setTransferMode] = useState("cold_transfer");
//   const [transferTo, setTransferTo] = useState("static");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
//   const [prompt, setPrompt] = useState("");
//   const [onHoldMusic, setOnHoldMusic] = useState(true);

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (transferTo === "static") {
//       if (!phoneNumber.trim()) return toast.error("Please enter a phone number.");
//       if (!/^\d{6,15}$/.test(phoneNumber)) return toast.error("Enter a valid phone number (digits only).");
//     }
//     if (transferTo === "dynamic" && !prompt.trim()) return toast.error("Please enter a prompt.");

//     // TransferCallConfig has no `prompt` field, so for dynamic transfers the
//     // instruction is appended to the function description the LLM reads.
//     const finalDescription =
//       transferTo === "dynamic"
//         ? `${description.trim()}\n\nDynamic transfer instruction: ${prompt.trim()}`.slice(0, 1000)
//         : description.trim();

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "transfer_call",
//       description: finalDescription,
//       enabled: true,
//       configuration: {
//         on_hold_music: onHoldMusic,
//         execution_message: executionMessage.trim() || null,
//         transfer_mode: transferMode,
//         transfer_to: transferTo,
//         country_code: selectedCountry.code,
//         ...(transferTo === "static" ? { phone_number: phoneNumber } : {}),
//       },
//     });
//   };

//   const segBtn = (active) =>
//     `rounded-md px-4 py-2 text-[12px] font-semibold ${active ? "bg-[#252529] text-zinc-100" : "text-zinc-500"}`;

//   return (
//     <ModalShell title="Transfer Call" onClose={onClose} onSave={handleSave} saveLabel="Save" maxWidth="max-w-[720px]">
//       <div className="grid grid-cols-[1fr_auto] items-end gap-4">
//         <MField label="Name" required>
//           <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//         </MField>
//         <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-300">
//           <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
//           On Hold Music
//         </label>
//       </div>

//       <MField label="Description">
//         <textarea value={description} maxLength={900} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while transferring" className={modalInput} />
//       </MField>

//       <MField label="Transfer Mode">
//         <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
//           <button type="button" onClick={() => setTransferMode("cold_transfer")} className={segBtn(transferMode === "cold_transfer")}>Cold Transfer</button>
//           <button type="button" onClick={() => setTransferMode("warm_transfer")} className={segBtn(transferMode === "warm_transfer")}>Warm Transfer</button>
//         </div>
//       </MField>

//       <MField label="Transfer To">
//         <div className="mb-3 inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
//           {["static", "dynamic"].map((t) => (
//             <button key={t} type="button" onClick={() => setTransferTo(t)} className={`${segBtn(transferTo === t)} capitalize`}>{t}</button>
//           ))}
//         </div>

//         {transferTo === "static" ? (
//           <div className="flex h-10 overflow-hidden rounded-lg border border-white/[0.10] bg-[#0b0b0d]">
//             <select
//               value={selectedCountry.iso}
//               onChange={(e) => setSelectedCountry(COUNTRIES.find((c) => c.iso === e.target.value))}
//               className="w-[125px] shrink-0 border-r border-white/[0.08] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none"
//             >
//               {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
//             </select>
//             <input
//               type="tel"
//               value={phoneNumber}
//               maxLength={15}
//               onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
//               placeholder="Enter destination number"
//               className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600"
//             />
//           </div>
//         ) : (
//           <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className={modalTextarea} />
//         )}
//       </MField>
//     </ModalShell>
//   );
// }

// function IVRModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("press_digit");
//   const [description, setDescription] = useState("Press a digit to navigate the IVR menu");
//   const [digit, setDigit] = useState("1");
//   const [pauseDetectionDelay, setPauseDetectionDelay] = useState(1000);

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (!/^[0-9*#]$/.test(digit)) return toast.error("Digit must be a single character: 0-9, * or #.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "press_digit",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         digit,
//         pause_detection_delay_ms: Math.min(60000, Math.max(0, Number(pauseDetectionDelay) || 0)),
//       },
//     });
//   };

//   return (
//     <ModalShell title="IVR / Press Digit" subtitle="Configure the digit-press IVR navigation function." onClose={onClose} onSave={handleSave}>
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description">
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>
//       <div className="rounded-lg border border-white/[0.08] bg-[#1b1b1e] p-4">
//         <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-400">Press Digit Config</p>
//         <MField label="Digit" required>
//           <input value={digit} maxLength={1} onChange={(e) => setDigit(e.target.value.slice(0, 1))} className={`${modalInput} !w-[80px] text-center`} />
//         </MField>
//         <div className="mt-4">
//           <MField label="Pause Detection Delay (ms)">
//             <input type="number" min="0" max="60000" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(e.target.value)} className={modalInput} />
//           </MField>
//         </div>
//         <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
//       </div>
//     </ModalShell>
//   );
// }

// function CustomFunctionModal({ onClose, onAddFunction }) {
//   const [functionType, setFunctionType] = useState("custom");
//   const [method, setMethod] = useState("POST");
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [url, setUrl] = useState("");
//   const [executionMessage, setExecutionMessage] = useState("");

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter the function name.");
//     if (!description.trim()) return toast.error("Please enter the description.");
//     if (functionType === "custom" && !url.trim()) return toast.error("Please enter the API URL.");

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "custom_function",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         function_type: functionType,
//         ...(functionType === "custom" ? { method, url: url.trim() } : {}),
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//       },
//     });
//   };

//   const typeBtn = (active) =>
//     `rounded-lg border px-4 py-2 text-[12px] font-semibold ${active ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-white/[0.10] text-zinc-400"}`;

//   return (
//     <ModalShell
//       title={functionType === "custom" ? "Custom Function" : "Client Function"}
//       subtitle="Configure endpoint details and execution options."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[720px]"
//     >
//       <div className="flex gap-2">
//         <button type="button" onClick={() => setFunctionType("custom")} className={typeBtn(functionType === "custom")}>Custom</button>
//         <button type="button" onClick={() => setFunctionType("client")} className={typeBtn(functionType === "client")}>Client Function</button>
//       </div>

//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className={modalTextarea} />
//       </MField>

//       {functionType === "custom" && (
//         <MField label="API Endpoint">
//           <div className="flex gap-2">
//             <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none">
//               {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (<option key={m}>{m}</option>))}
//             </select>
//             <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className={`${modalInput} flex-1`} />
//           </div>
//         </MField>
//       )}

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// // ============================================================
// // SMALL UI COMPONENTS
// // ============================================================

// function EmptyBox({ children }) {
//   return (
//     <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
//       {children}
//     </div>
//   );
// }

// function Label({ children }) {
//   return (
//     <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//       {children}
//       <HelpCircle size={11} className="text-zinc-400" />
//     </p>
//   );
// }

// function Switch({ value, onChange }) {
//   return (
//     <button
//       type="button"
//       onClick={() => onChange(!value)}
//       className={`relative h-6 w-11 shrink-0 rounded-full transition ${value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
//     >
//       <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${value ? "translate-x-[22px]" : "translate-x-0.5"}`} />
//     </button>
//   );
// }

// function SwitchCard({ title, sub, value, onChange, children }) {
//   return (
//     <div className={`mb-2 ${cardCls}`}>
//       <div className="flex items-center justify-between gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</p>
//           <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//         </div>
//         <Switch value={value} onChange={onChange} />
//       </div>
//       {children && <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function SliderRow({ label, value, min, max, step, display, onChange, integer }) {
//   const pct = ((value - min) / (max - min)) * 100;
//   return (
//     <div className="mb-4">
//       <div className="mb-2 flex items-center justify-between">
//         <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
//         <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">{display}</span>
//       </div>
//       <input
//         type="range" min={min} max={max} step={step} value={value}
//         onChange={(e) => onChange(integer ? parseInt(e.target.value, 10) : parseFloat(e.target.value))}
//         className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
//         style={{ background: gradient(pct) }}
//       />
//     </div>
//   );
// }

// function AIProviderSettings({ temperature, onTemperatureChange, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[360px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//         <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
//         <p className="mt-0.5 text-[11px] text-zinc-500">Configure response behavior.</p>
//       </div>
//       <div className="p-4">
//         <SliderRow label="Temperature" value={temperature} min={0} max={1} step={0.1} display={temperature.toFixed(1)} onChange={onTemperatureChange} />
//       </div>
//     </div>
//   );
// }

// function ToggleMenu({ selected, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {["Enable", "Disable"].map((option) => (
//         <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
//           {option}
//         </button>
//       ))}
//     </div>
//   );
// }

// function TimezonePicker({ current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute right-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {TIMEZONES.map((tz) => (
//         <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           {current === tz && <Check size={11} className="text-cyan-500" />}
//           {tz}
//         </button>
//       ))}
//     </div>
//   );
// }

// function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   const selectedAccent = accents.find((item) => item.id === current);
//   const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[320px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//         {loading ? (
//           <p className="text-xs text-zinc-500">Loading catalog...</p>
//         ) : accents.length ? (
//           <div className="flex flex-wrap gap-1.5">
//             {accents.map((item) => (
//               <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
//                 {item.label}
//               </button>
//             ))}
//           </div>
//         ) : (
//           <p className="text-xs text-amber-600">No accents returned by /catalog.</p>
//         )}
//       </div>
//       <div className="p-3">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//         {languages.filter((item) => allowedLanguages.includes(item.id)).map((item) => (
//           <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
//             <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//               {selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}
//             </span>
//             {item.label}
//           </button>
//         ))}
//         {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
//       </div>
//     </div>
//   );
// }

// function ModelDropdown({ models, current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="max-h-[320px] overflow-y-auto py-1">
//         {models.length === 0 && <p className="px-4 py-3 text-[12px] text-zinc-500">No models available.</p>}
//         {models.map((m) => (
//           <button key={m.id} onClick={() => onSelect(m.id)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.id ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//             <span className="flex items-center gap-2">
//               {current === m.id && <Check size={13} className="text-cyan-500" />}
//               <span className={current === m.id ? "font-semibold" : "font-medium"}>{m.id}</span>
//             </span>
//             {m.provider && <span className="text-[11px] text-zinc-400">{m.provider}</span>}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// function VoicePickerModal({ current, voices = [], loading, error, onClose, onSelect }) {
//   const [query, setQuery] = useState("");
//   const [filter, setFilter] = useState("All");

//   const filtered = voices.filter((v) => {
//     const searchText = [v.name, v.id, v.gender, v.accent_label, v.accent, ...(v.languages || [])]
//       .filter(Boolean).join(" ").toLowerCase();
//     const matchesQuery = searchText.includes(query.trim().toLowerCase());
//     const gender = String(v.gender || "").toLowerCase();
//     const matchesGender = filter === "All" || gender === filter.toLowerCase();
//     return matchesQuery && matchesGender;
//   });

//   const handlePreview = (v) => {
//     toast.info(`Preview audio is not available for ${v.name || v.id} in the catalog response.`);
//   };

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
//       <button type="button" aria-label="Close voice picker" className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]" onClick={onClose} />

//       <section role="dialog" aria-modal="true" aria-labelledby="voice-picker-title" className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl">
//         <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
//           <div>
//             <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900">Choose a Voice</h3>
//             <p className="mt-1 text-[12px] text-zinc-500">
//               {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
//             </p>
//           </div>
//           <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900">
//             <X size={17} />
//           </button>
//         </header>

//         <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px]">
//           <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100">
//             <Search size={15} className="shrink-0 text-zinc-400" />
//             <input type="text" placeholder="Search voices..." value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400" />
//             {query && (
//               <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700">
//                 <X size={13} />
//               </button>
//             )}
//           </div>
//           <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1">
//             {["All", "Female", "Male"].map((item) => (
//               <button type="button" key={item} onClick={() => setFilter(item)} className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${filter === item ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800"}`}>
//                 {item}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4">
//           {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600">{error}</p>}
//           {loading ? (
//             <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500">
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700" />
//               Loading voices...
//             </div>
//           ) : filtered.length === 0 ? (
//             <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
//               <Mic2 size={24} className="mb-2 text-zinc-300" />
//               <p className="text-[13px] font-medium text-zinc-700">No voices found</p>
//               <p className="mt-1 text-[11px] text-zinc-500">Try another search or gender filter.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
//               {filtered.map((item) => {
//                 const isSelected = current === item.id;
//                 const isFemale = String(item.gender || "").toLowerCase() === "female";
//                 const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
//                 return (
//                   <article
//                     key={item.id}
//                     onClick={() => onSelect(item.id)}
//                     onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item.id); } }}
//                     role="button"
//                     tabIndex={0}
//                     aria-pressed={isSelected}
//                     className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
//                       isSelected ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100" : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm"
//                     }`}
//                   >
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600">
//                         {item.avatar_url || item.image_url ? (
//                           <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
//                         ) : initials}
//                         <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center gap-1.5">
//                           <p className="truncate text-[13px] font-semibold text-zinc-900">{item.name || item.id}</p>
//                           {isSelected && <Check size={13} className="shrink-0 text-cyan-600" />}
//                         </div>
//                         <p className="mt-0.5 text-[11px] capitalize text-zinc-500">{item.gender || "Gender not specified"}</p>
//                       </div>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={(e) => { e.stopPropagation(); handlePreview(item); }}
//                       className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900"
//                     >
//                       <Play size={12} /> Preview
//                     </button>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px]">
//           <span className="text-[11px] text-zinc-400">
//             {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
//           </span>
//           <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900">
//             Close
//           </button>
//         </footer>
//       </section>
//     </div>
//   );
// }

// function Section({ icon: Icon, title, badge, open, onToggle, children }) {
//   return (
//     <div className="relative overflow-visible rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//       <button onClick={onToggle} className="flex w-full items-center gap-3 rounded-t-xl px-4 py-3.5 text-left transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
//         <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-black/[0.04] dark:bg-white/[0.05]">
//           <Icon size={14} className="text-zinc-600 dark:text-zinc-400" />
//         </div>
//         <div className="min-w-0 flex-1">
//           <div className="flex items-center gap-2">
//             <span className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</span>
//             {badge && (
//               <span className="rounded bg-black/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
//                 {badge}
//               </span>
//             )}
//           </div>
//         </div>
//         <HelpCircle size={12} className="shrink-0 text-zinc-400" />
//         {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
//       </button>
//       {open && <div className="rounded-b-xl border-t border-black/[0.06] px-4 py-4 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function RadioOption({ label, sub, name, value, selected, onSelect }) {
//   const isSelected = selected === value;
//   return (
//     <label
//       className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition ${
//         isSelected
//           ? "border-cyan-500/40 bg-cyan-500/[0.03] dark:border-cyan-500/40 dark:bg-cyan-500/[0.05]"
//           : "border-black/[0.06] bg-white hover:border-black/[0.12] dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.14]"
//       }`}
//     >
//       <input type="radio" name={name} value={value} checked={isSelected} onChange={() => onSelect(value)} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-cyan-500" />
//       <div className="min-w-0 flex-1">
//         <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
//         <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//       </div>
//     </label>
//   );
// }

// function ToggleRow({ label, sub, badge, value, onChange }) {
//   return (
//     <div className={`flex items-center justify-between gap-3 ${cardCls}`}>
//       <div className="min-w-0 flex-1">
//         <div className="flex flex-wrap items-center gap-2">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
//           {badge && (
//             <span className="rounded bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-500 dark:bg-white/[0.08] dark:text-zinc-400">
//               {badge}
//             </span>
//           )}
//         </div>
//         <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//       </div>
//       <Switch value={value} onChange={onChange} />
//     </div>
//   );
// }


// import React, { useState, useRef, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
//   Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
//   BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
//   ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
//   PhoneForwarded, KeyRound, Trash2, X,
//   ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
//   MicOff, PhoneOff, Variable,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-toastify";
// import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";

// import ThemeToggle from "../../../components/ThemeToggle";
// import config from "../../../config/Config";

// // ============================================================
// // STATIC DATA
// // ============================================================
// const TIMEZONES = [
//   "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
//   "America/New_York", "Europe/London", "Australia/Sydney",
// ];

// // `id` = UI type. Mapped to backend type in BACKEND_FUNCTION_TYPE.
// const FUNCTION_OPTIONS = [
//   { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
//   { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
//   { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
//   { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
// ];

// const BACKEND_FUNCTION_TYPE = {
//   end_call: "end_call",
//   transfer_call: "transfer_call",
//   press_digit: "ivr_press_digit",
//   custom_function: "custom_function",
// };

// // ids match backend PostCall field types
// const EXTRACTION_FIELD_TYPES = [
//   { id: "text", label: "Text", icon: Equal },
//   { id: "selector", label: "Selector", icon: List },
//   { id: "yes_no", label: "Yes/No", icon: CircleDot },
//   { id: "number", label: "Number", icon: Hash },
// ];

// const EXTRACTION_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

// const COUNTRIES = [
//   { name: "India", code: "+91", iso: "IN" },
//   { name: "United States", code: "+1", iso: "US" },
//   { name: "United Kingdom", code: "+44", iso: "GB" },
//   { name: "Australia", code: "+61", iso: "AU" },
// ];

// const BACKGROUND_SOUNDS = ["none", "office", "restaurant", "cafe", "street"];

// // ============================================================
// // TEST SESSION (WEB CALL) CONSTANTS
// // ============================================================
// const TEST_CALLER_NAME = "test";
// const TEST_CALLER_NUMBER = "+919876243210";
// const SESSION_POLL_INTERVAL_MS = 2000;
// const AUDIO_CONTROL_TOPIC = "agni/audio-control";

// // ============================================================
// // SHARED STYLES
// // ============================================================
// const inputCls =
//   "h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const textareaCls =
//   "w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const cardCls =
//   "rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]";
// const btnPrimary =
//   "flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950";
// const btnGhost =
//   "flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]";
// const pillBtn =
//   "flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300";

// // ============================================================
// // HELPERS
// // ============================================================
// const getToken = () => localStorage.getItem("access_token") || localStorage.getItem("accessToken");

// const getAuthHeaders = () => {
//   const token = getToken();
//   return {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//   };
// };

// const parseApiError = (error, fallback) => {
//   const responseData = error?.response?.data;
//   const detail = responseData?.detail;
//   if (Array.isArray(detail)) {
//     return detail
//       .map((item) => {
//         const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
//         return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
//       })
//       .join("; ");
//   }
//   if (typeof detail === "string") return detail;
//   if (typeof responseData?.message === "string") return responseData.message;
//   if (typeof error?.message === "string") return error.message;
//   return fallback;
// };

// const langCode = (id) => (id === "english" ? "en-IN" : id);
// const splitList = (text) => String(text || "").split(",").map((s) => s.trim()).filter(Boolean);
// const gradient = (pct) =>
//   `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, rgb(228 228 231) ${pct}%, rgb(228 228 231) 100%)`;

// function useClickOutside(ref, handler) {
//   useEffect(() => {
//     const listener = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) handler();
//     };
//     document.addEventListener("mousedown", listener);
//     return () => document.removeEventListener("mousedown", listener);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);
// }

// // ============================================================
// // MAIN COMPONENT
// // ============================================================
// export default function CreateAgent() {
//   const navigate = useNavigate();

//   const [theme, setTheme] = useState(() => {
//     const saved = localStorage.getItem("ravanai-theme");
//     return saved === "light" ? "light" : "dark";
//   });

//   const handleThemeToggle = () => {
//     const next = theme === "dark" ? "light" : "dark";
//     setTheme(next);
//     localStorage.setItem("ravanai-theme", next);
//     document.documentElement.classList.toggle("dark", next === "dark");
//     document.documentElement.style.colorScheme = next;
//   };

//   // Optional: superadmin must send client_id. Admins are resolved by the backend.
//   const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || null;

//   // BASIC
//   const [agentName, setAgentName] = useState("Unnamed Agent");
//   const [isEditingName, setIsEditingName] = useState(false);
//   const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
//   const [welcomeOpen, setWelcomeOpen] = useState(true);
//   const [welcomeMode, setWelcomeMode] = useState("User speaks first");
//   const [systemPrompt, setSystemPrompt] = useState("");
//   const [timezone, setTimezone] = useState("UTC");
//   const [showTimezonePicker, setShowTimezonePicker] = useState(false);

//   // MODEL
//   const [models, setModels] = useState([]);
//   const [model, setModel] = useState("");
//   const [showModelPicker, setShowModelPicker] = useState(false);
//   const [showProviderSettings, setShowProviderSettings] = useState(false);
//   const [temperature, setTemperature] = useState(0.7);

//   // VOICE / CATALOG
//   const [voice, setVoice] = useState("aarav");
//   const [showVoicePicker, setShowVoicePicker] = useState(false);
//   const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
//   const [catalogLoading, setCatalogLoading] = useState(false);
//   const [catalogError, setCatalogError] = useState("");
//   const [selectedLanguage, setSelectedLanguage] = useState("english");
//   const [accent, setAccent] = useState("indian");
//   const [showAccentPanel, setShowAccentPanel] = useState(false);

//   const [memoryEnabled, setMemoryEnabled] = useState(false);
//   const [showMemoryMenu, setShowMemoryMenu] = useState(false);
//   const [emotionEnabled, setEmotionEnabled] = useState(false);
//   const [showEmotionMenu, setShowEmotionMenu] = useState(false);

//   // KNOWLEDGE BASE
//   const [knowledgeBases, setKnowledgeBases] = useState([]);
//   const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
//   const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);

//   // CALENDAR
//   const [calendarTimezone, setCalendarTimezone] = useState("UTC");
//   const [selectedCalendar, setSelectedCalendar] = useState("");

//   // CRM
//   const [salesforce, setSalesforce] = useState(false);
//   const [gohighlevel, setGohighlevel] = useState(false);

//   // SPEECH SETTINGS
//   const [transcriptionLanguage, setTranscriptionLanguage] = useState("auto");
//   const [backgroundSound, setBackgroundSound] = useState("none");
//   const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
//   const [speechSpeed, setSpeechSpeed] = useState(1.0);
//   const [reminderSeconds, setReminderSeconds] = useState(10);
//   const [reminderTimes, setReminderTimes] = useState(1);
//   const [reminderMessage, setReminderMessage] = useState("");

//   // CALL SETTINGS
//   const [voicemailDetection, setVoicemailDetection] = useState(false);
//   const [endOnSilence, setEndOnSilence] = useState(false);
//   const [silenceTimeout, setSilenceTimeout] = useState(10);
//   const [durationLimit, setDurationLimit] = useState(30);
//   const [emergencyFallback, setEmergencyFallback] = useState(false);
//   const [emergencyNumber, setEmergencyNumber] = useState("");
//   const [advancedOpen, setAdvancedOpen] = useState(true);
//   const [ringDuration, setRingDuration] = useState(30);

//   // POST-CALL EXTRACTION
//   const [extractionFields, setExtractionFields] = useState([]);
//   const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
//   const [extractionModel, setExtractionModel] = useState("gpt-4o-mini");
//   const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
//   const addFieldRef = useRef(null);
//   const extractionModelRef = useRef(null);
//   useClickOutside(addFieldRef, () => setShowAddFieldDropdown(false));
//   useClickOutside(extractionModelRef, () => setShowExtractionModelDropdown(false));

//   // WEBHOOKS
//   const [webhookUrl, setWebhookUrl] = useState("");
//   const [webhookHeaderName, setWebhookHeaderName] = useState("");
//   const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
//   const [webhookRetries, setWebhookRetries] = useState(0);
//   const [webhooks, setWebhooks] = useState([]);

//   // PROMPT VARIABLES
//   const [promptVars, setPromptVars] = useState([]);

//   // FUNCTIONS
//   const [functions, setFunctions] = useState([]);
//   const [functionSearch, setFunctionSearch] = useState("");
//   const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
//   const [activeModal, setActiveModal] = useState(null);
//   const functionDropdownRef = useRef(null);
//   useClickOutside(functionDropdownRef, () => setShowFunctionDropdown(false));

//   // SECTIONS (all collapsed by default)
//   const [openSections, setOpenSections] = useState({
//     functions: false, calendars: false, crm: false, knowledge: false,
//     speech: false, call: false, postcall: false, webhook: false, vars: false,
//   });
//   const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

//   // SAVE
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveMessage, setSaveMessage] = useState("");
//   const [saveError, setSaveError] = useState("");
//   const [createdAgent, setCreatedAgent] = useState(null);

//   // ------------------------------------------------------------
//   // Webhook handlers
//   // ------------------------------------------------------------
//   const handleAddWebhook = () => {
//     if (!webhookUrl.trim()) return toast.error("Please enter a webhook URL");
//     const hasHeader = webhookHeaderName.trim() && webhookHeaderValue.trim();
//     setWebhooks((prev) => [
//       ...prev,
//       {
//         id: `wh-${Date.now()}`,
//         url: webhookUrl.trim(),
//         headers: hasHeader ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() } : {},
//         retries: webhookRetries,
//       },
//     ]);
//     setWebhookUrl("");
//     setWebhookHeaderName("");
//     setWebhookHeaderValue("");
//     setWebhookRetries(0);
//     toast.success("Webhook added successfully!");
//   };
//   const handleRemoveWebhook = (id) => setWebhooks((prev) => prev.filter((w) => w.id !== id));

//   // ------------------------------------------------------------
//   // Extraction handlers
//   // ------------------------------------------------------------
//   const handleAddExtractionField = (type) => {
//     setShowAddFieldDropdown(false);
//     setExtractionFields((prev) => [
//       ...prev,
//       {
//         id: `field-${Date.now()}`,
//         type,
//         name: `field_${prev.length + 1}`,
//         description: "",
//         choicesText: "",
//         examplesText: "",
//       },
//     ]);
//   };
//   const updateExtractionField = (id, patch) =>
//     setExtractionFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
//   const handleRemoveExtractionField = (id) =>
//     setExtractionFields((prev) => prev.filter((f) => f.id !== id));

//   const buildExtractionPayload = () =>
//     extractionFields.map((f) => {
//       const base = { name: f.name.trim(), description: (f.description || "").trim(), type: f.type };
//       if (f.type === "text") return { ...base, format_examples: splitList(f.examplesText) };
//       if (f.type === "selector") return { ...base, choices: splitList(f.choicesText) };
//       return base;
//     });

//   const handleCopyExtraction = () => {
//     navigator.clipboard.writeText(JSON.stringify(buildExtractionPayload(), null, 2));
//     toast.success("Copied to clipboard");
//   };

//   const handlePasteExtraction = async () => {
//     try {
//       const text = await navigator.clipboard.readText();
//       const parsed = JSON.parse(text);
//       if (!Array.isArray(parsed)) return toast.error("Invalid format");
//       const valid = EXTRACTION_FIELD_TYPES.map((t) => t.id);
//       setExtractionFields(
//         parsed
//           .filter((f) => f && valid.includes(f.type))
//           .map((f, i) => ({
//             id: `field-${Date.now()}-${i}`,
//             type: f.type,
//             name: f.name || `field_${i + 1}`,
//             description: f.description || "",
//             choicesText: (f.choices || []).join(", "),
//             examplesText: (f.format_examples || []).join(", "),
//           }))
//       );
//       toast.success("Pasted successfully");
//     } catch {
//       toast.error("Nothing to paste");
//     }
//   };

//   // ------------------------------------------------------------
//   // Function handlers
//   // ------------------------------------------------------------
//   const handleSelectFunctionType = (type) => {
//     setShowFunctionDropdown(false);
//     setActiveModal(type);
//   };
//   const handleAddFunction = (fn) => {
//     setFunctions((prev) => [...prev, fn]);
//     setActiveModal(null);
//     toast.success(`${fn.name} added successfully!`);
//   };
//   const handleRemoveFunction = (id) => setFunctions((prev) => prev.filter((fn) => fn.id !== id));

//   const filteredFunctions = functions.filter((fn) => {
//     const q = functionSearch.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       fn.name?.toLowerCase().includes(q) ||
//       fn.type?.toLowerCase().includes(q) ||
//       fn.description?.toLowerCase().includes(q)
//     );
//   });

//   // ============================================================
//   // TEST AGENT — SESSION API + LIVEKIT
//   // ============================================================
//   const [testStatus, setTestStatus] = useState("idle"); // idle | connecting | live | ending
//   const [testSession, setTestSession] = useState(null);
//   const [testReady, setTestReady] = useState(false);
//   const [testMuted, setTestMuted] = useState(false);
//   const [testError, setTestError] = useState("");
//   const [testTranscript, setTestTranscript] = useState([]);
//   const [agentSpeaking, setAgentSpeaking] = useState(false);
//   const [testElapsed, setTestElapsed] = useState(0);

//   const roomRef = useRef(null);
//   const sessionIdRef = useRef(null);
//   const pollRef = useRef(null);
//   const timerRef = useRef(null);
//   const audioContainerRef = useRef(null);
//   const transcriptEndRef = useRef(null);
//   const tearingDownRef = useRef(false);

//   const stopPolling = () => {
//     if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
//     if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
//   };

//   const teardownTest = async ({ deleteSession = true } = {}) => {
//     if (tearingDownRef.current) return;
//     tearingDownRef.current = true;
//     setTestStatus("ending");
//     stopPolling();

//     const room = roomRef.current;
//     roomRef.current = null;
//     if (room) {
//       try { await room.disconnect(); } catch (e) { console.error("LiveKit disconnect failed:", e); }
//     }
//     if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

//     const sessionId = sessionIdRef.current;
//     sessionIdRef.current = null;
//     if (deleteSession && sessionId) {
//       try {
//         await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//       } catch (error) {
//         console.error("Delete session failed:", error?.response?.data || error);
//       }
//     }

//     setTestSession(null);
//     setTestReady(false);
//     setTestMuted(false);
//     setAgentSpeaking(false);
//     setTestElapsed(0);
//     setTestStatus("idle");
//     tearingDownRef.current = false;
//   };

//   const pollSession = async () => {
//     const sessionId = sessionIdRef.current;
//     if (!sessionId) return;
//     try {
//       const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//       const data = response.data || {};
//       setTestReady(Boolean(data.ready));
//       if (Array.isArray(data.transcript)) setTestTranscript(data.transcript);

//       const ended =
//         data.status === "ended" ||
//         ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
//       if (ended) {
//         toast.info("Test call ended.");
//         teardownTest({ deleteSession: false });
//       }
//     } catch (error) {
//       // The backend removes the session once the call finishes -> 404 means "ended".
//       if (error?.response?.status === 404) {
//         toast.info("Test call ended.");
//         teardownTest({ deleteSession: false });
//         return;
//       }
//       console.error("Poll session failed:", error?.response?.data || error);
//     }
//   };

//   const handleStartTest = async () => {
//     if (testStatus !== "idle") return;

//     const agentId = createdAgent?.id || createdAgent?.agent_id || import.meta.env.VITE_TEST_AGENT_ID;
//     if (!agentId) {
//       toast.error("Please save the agent first, then start the test.");
//       return;
//     }

//     setTestError("");
//     setTestTranscript([]);
//     setTestStatus("connecting");

//     try {
//       // 1) Create session. `language` is intentionally omitted:
//       //    the backend validates it and derives it from the agent config.
//       const response = await axios.post(
//         `${config.BASE_URL}/sessions`,
//         {
//           agent_id: agentId,
//           caller_name: TEST_CALLER_NAME,
//           caller_number: TEST_CALLER_NUMBER,
//         },
//         { headers: getAuthHeaders() }
//       );
//       const data = response.data;
//       sessionIdRef.current = data.session_id;
//       setTestSession(data);

//       // 2) Join the LiveKit room
//       const room = new Room({ adaptiveStream: true, dynacast: true });
//       roomRef.current = room;

//       room.on(RoomEvent.TrackSubscribed, (track, publication) => {
//         if (track.kind !== Track.Kind.Audio) return;
//         const expected = data.tracks?.agent_audio || "voice-output";
//         if (publication?.trackName && publication.trackName !== expected) return;
//         const el = track.attach();
//         if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
//       });
//       room.on(RoomEvent.TrackUnsubscribed, (track) => {
//         track.detach().forEach((el) => el.remove());
//       });
//       room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
//         setAgentSpeaking(speakers.some((s) => !s.isLocal));
//       });
//       // Barge-in: the worker tells the client to stop / resume agent playback
//       room.on(RoomEvent.DataReceived, (payload, _participant, _kind, topic) => {
//         if (topic !== AUDIO_CONTROL_TOPIC) return;
//         const msg = new TextDecoder().decode(payload);
//         if (msg !== "stop" && msg !== "resume") return;
//         audioContainerRef.current?.querySelectorAll("audio").forEach((el) => {
//           el.muted = msg === "stop";
//         });
//       });
//       room.on(RoomEvent.Disconnected, () => {
//         if (!tearingDownRef.current && roomRef.current) teardownTest();
//       });

//       await room.connect(data.livekit.url, data.livekit.token);

//       // Publish the mic under the track name the backend worker expects
//       const micTrack = await createLocalAudioTrack({
//         echoCancellation: true,
//         noiseSuppression: false,
//         autoGainControl: false,
//       });
//       await room.localParticipant.publishTrack(micTrack, {
//         name: data.tracks?.microphone || "microphone",
//         source: Track.Source.Microphone,
//       });
//       try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

//       setTestStatus("live");

//       // 3) Poll session status + transcript, and run a call timer
//       pollSession();
//       pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
//       timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
//     } catch (error) {
//       console.error("Start test failed:", error?.response?.data || error);
//       const message = parseApiError(error, "Unable to start the test call.");
//       setTestError(message);
//       toast.error(message);
//       await teardownTest();
//     }
//   };

//   const handleEndTest = () => teardownTest();

//   const handleToggleMute = async () => {
//     const room = roomRef.current;
//     if (!room) return;
//     const nextMuted = !testMuted;
//     try {
//       await room.localParticipant.setMicrophoneEnabled(!nextMuted);
//       setTestMuted(nextMuted);
//     } catch (error) {
//       console.error("Toggle mic failed:", error);
//       toast.error("Unable to change microphone state.");
//     }
//   };

//   useEffect(() => {
//     transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
//   }, [testTranscript]);

//   // Clean up if the user leaves the page mid-call
//   useEffect(() => {
//     return () => {
//       stopPolling();
//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) room.disconnect();
//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;
//       if (sessionId) {
//         axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() }).catch(() => {});
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const formatElapsed = (total) => {
//     const m = String(Math.floor(total / 60)).padStart(2, "0");
//     const s = String(total % 60).padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   // Backend transcript items are { role, content, created_at, interrupted }
//   const normalizeTranscriptItem = (item) => {
//     if (typeof item === "string") return { role: "", text: item };
//     const role = String(item?.role || item?.speaker || item?.type || "").toLowerCase();
//     const text = item?.content || item?.text || item?.message || "";
//     return { role, text: typeof text === "string" ? text : JSON.stringify(text) };
//   };

//   // ------------------------------------------------------------
//   // Load catalog (languages / accents / voices)
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadCatalog = async () => {
//       setCatalogLoading(true);
//       setCatalogError("");
//       try {
//         const response = await axios.get(`${config.BASE_URL}/catalog`, { headers: getAuthHeaders() });
//         const data = response.data || {};
//         const next = {
//           languages: Array.isArray(data.languages) ? data.languages : [],
//           accents: Array.isArray(data.accents) ? data.accents : [],
//           voices: Array.isArray(data.voices) ? data.voices : [],
//         };
//         if (cancelled) return;
//         setCatalog(next);
//         if (next.languages.length)
//           setSelectedLanguage((cur) => (next.languages.some((i) => i.id === cur) ? cur : next.languages[0].id));
//         if (next.accents.length)
//           setAccent((cur) => (next.accents.some((i) => i.id === cur) ? cur : next.accents[0].id));
//         if (next.voices.length)
//           setVoice((cur) => (next.voices.some((i) => i.id === cur) ? cur : next.voices[0].id));
//       } catch (error) {
//         console.error("Failed to load catalog:", error?.response?.data || error);
//         if (!cancelled) setCatalogError(parseApiError(error, "Unable to load languages, accents and voices."));
//       } finally {
//         if (!cancelled) setCatalogLoading(false);
//       }
//     };
//     loadCatalog();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load LLM models (GET /models)
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadModels = async () => {
//       try {
//         const response = await axios.get(`${config.BASE_URL}/models`, { headers: getAuthHeaders() });
//         const list = Array.isArray(response.data?.models) ? response.data.models : [];
//         if (cancelled) return;
//         setModels(list);
//         if (list.length) setModel((cur) => (list.some((m) => m.id === cur) ? cur : list[0].id));
//         // If /catalog returned no voices, fall back to the model's voices
//         const modelVoices = list[0]?.voices;
//         if (Array.isArray(modelVoices) && modelVoices.length) {
//           setCatalog((c) => (c.voices.length ? c : { ...c, voices: modelVoices }));
//           setVoice((cur) => (modelVoices.some((v) => v.id === cur) ? cur : modelVoices[0].id));
//         }
//       } catch (error) {
//         console.error("Failed to load models:", error?.response?.data || error);
//         if (!cancelled) toast.error("Unable to load models.");
//       }
//     };
//     loadModels();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load knowledge bases
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadKnowledgeBases = async () => {
//       setKnowledgeBasesLoading(true);
//       try {
//         const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, { headers: getAuthHeaders() });
//         const items = Array.isArray(response.data?.items) ? response.data.items : [];
//         if (!cancelled) setKnowledgeBases(items);
//       } catch (error) {
//         console.error("Failed to load knowledge bases:", error);
//         if (!cancelled) setKnowledgeBases([]);
//       } finally {
//         if (!cancelled) setKnowledgeBasesLoading(false);
//       }
//     };
//     loadKnowledgeBases();
//     return () => { cancelled = true; };
//   }, []);

//   // ============================================================
//   // SAVE  →  POST /agents
//   // ============================================================
//   const handleSaveAgent = async () => {
//     // Already created: the button now acts as "Done"
//     if (createdAgent) {
//       if (testStatus !== "idle") await teardownTest();
//       navigate("/agents");
//       return;
//     }

//     setSaveMessage("");
//     setSaveError("");

//     const trimmedName = agentName.trim();
//     if (!trimmedName || trimmedName === "Unnamed Agent") {
//       setSaveError("Please enter an agent name before saving.");
//       return;
//     }
//     if (!systemPrompt.trim()) {
//       setSaveError("Please write a system prompt before saving.");
//       return;
//     }
//     if (!getToken()) {
//       setSaveError("Authentication token not found. Please login again.");
//       navigate("/login", { replace: true });
//       return;
//     }
//     if (webhookUrl.trim()) {
//       setSaveError("You typed a webhook URL but did not click Add. Add it or clear the field.");
//       return;
//     }
//     if (extractionFields.some((f) => !f.name.trim())) {
//       setSaveError("Every post-call extraction field needs a name.");
//       return;
//     }
//     if (emergencyFallback && !emergencyNumber.trim()) {
//       setSaveError("Enter a phone number for the emergency fallback or turn it off.");
//       return;
//     }

//     try {
//       setIsSaving(true);

//       const voiceMeta = catalog.voices.find((item) => item.id === voice);
//       const selectedAccent = catalog.accents.find((item) => item.id === accent);
//       const modelMeta = models.find((m) => m.id === model);

//       // Calendar
//       const calendarIds = selectedCalendar ? [selectedCalendar] : [];

//       // CRM
//       const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;

//       // Webhooks
//       const webhookList = webhooks.map(({ id, ...w }) => ({
//         url: w.url,
//         method: "POST",
//         headers: w.headers || {},
//         retries: Math.max(0, Number(w.retries) || 0),
//         timeout_seconds: 10,
//       }));

//       // Prompt variables
//       const promptVariables = {};
//       promptVars.forEach(({ key, value }) => {
//         if (key.trim()) promptVariables[key.trim()] = value ?? "";
//       });

//       const payload = {
//         name: trimmedName,
//         status: "active",
//         ...(CLIENT_ID ? { client_id: CLIENT_ID } : {}),
//         timezone,

//         model: model ? { id: model, name: modelMeta?.id || model } : null,
//         voice: {
//           id: voiceMeta?.id || voice,
//           name: voiceMeta?.name || voice,
//           gender: (voiceMeta?.gender || "unknown").toLowerCase(),
//         },
//         memory: { enabled: memoryEnabled },
//         emotion: { enabled: emotionEnabled },
//         accent: {
//           country: selectedAccent?.label || accent,
//           language: langCode(selectedLanguage),
//           languages: selectedAccent?.languages?.length
//             ? selectedAccent.languages
//             : [selectedLanguage],
//         },
//         welcome_message: {
//           enabled: welcomeMode !== "Silent",
//           message: welcomeMode === "Silent" ? null : welcomeMessage,
//         },

//         // Backend reads system_prompt["content"]
//         system_prompt: { content: systemPrompt },

//         functions: functions.map((fn) => ({
//           type: BACKEND_FUNCTION_TYPE[fn.type] || fn.type,
//           name: fn.name,
//           description: fn.description || "",
//           enabled: fn.enabled !== false,
//           configuration: fn.configuration || {},
//         })),

//         calendar: {
//           enabled: calendarIds.length > 0,
//           calendar_id: calendarIds[0] || null,
//           calendar_ids: calendarIds,
//         },
//         crm_sync: {
//           enabled: Boolean(crmProvider),
//           provider: crmProvider,
//           connection_id: null,
//           sync_leads: Boolean(crmProvider),
//           configuration: {},
//         },
//         knowledge_base: {
//           enabled: selectedKnowledgeBaseIds.length > 0,
//           knowledge_base_ids: selectedKnowledgeBaseIds,
//         },

//         speech_settings: {
//           language: langCode(selectedLanguage),
//           speed: speechSpeed,
//           speech_speed: speechSpeed,
//           pitch: 0,
//           silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           transcription_language: transcriptionLanguage === "auto" ? null : langCode(transcriptionLanguage),
//           background_sound: backgroundSound === "none" ? null : backgroundSound,
//           interruption_sensitivity: interruptionSensitivity,
//           reminder_message: {
//             enabled: Boolean(reminderMessage.trim()),
//             message: reminderMessage.trim() || null,
//             max_reminders: Math.max(0, Number(reminderTimes) || 0),
//             interval_seconds: Math.max(1, Number(reminderSeconds) || 1),
//           },
//         },

//         call_settings: {
//           recording_enabled: true,
//           transcription_enabled: true,
//           voicemail_detection: voicemailDetection,
//           max_duration: { enabled: true, duration_minutes: durationLimit },
//           end_call_on_silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           emergency_fallback: {
//             enabled: emergencyFallback,
//             phone_number: emergencyFallback ? emergencyNumber.trim() : null,
//           },
//           fallback: {
//             enabled: true,
//             message: "Sorry, I am unable to help with that right now. Please try again later.",
//           },
//           advanced: { ring_duration_seconds: ringDuration },
//         },

//         post_call_data_extraction: {
//           model: extractionModel,
//           fields: buildExtractionPayload(),
//         },

//         webhook_settings: {
//           enabled: webhookList.length > 0,
//           webhooks: webhookList,
//           events: ["call_started", "call_ended"],
//           configuration: webhookList[0] || {
//             url: null, method: "POST", headers: {}, retries: 0, timeout_seconds: 10,
//           },
//         },

//         prompt_variables: promptVariables,
//         metadata: { temperature },
//       };

//       const response = await axios.post(`${config.BASE_URL}/agents`, payload, { headers: getAuthHeaders() });

//       setCreatedAgent(response.data);
//       setSaveMessage("Agent created. You can now run Start Test, then click Done.");
//       localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

//       // Stay on this page so the Test Agent panel can be used.
//       toast.success("Agent created successfully!", { position: "top-right", autoClose: 1800 });
//     } catch (error) {
//       console.error("Create Agent API failed:", {
//         status: error?.response?.status,
//         response: error?.response?.data,
//       });
//       const apiError = parseApiError(error, "Unable to create the agent. Please try again.");
//       setSaveError(apiError);
//       toast.error(apiError);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const currentVoice = catalog.voices.find((item) => item.id === voice);
//   const voiceLabel = currentVoice?.name || voice;
//   const accentLabel = catalog.accents.find((item) => item.id === accent)?.label || accent;

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-zinc-100 text-zinc-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
//       <style>{`
//         .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
//         .thin-scroll::-webkit-scrollbar-track { background: transparent; }
//         .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
//         .thin-scroll { scrollbar-width: thin; }
//       `}</style>

//       {/* TOP BAR */}
//       <div className="z-20 shrink-0 border-b border-black/[0.06] bg-zinc-100/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#09090B]/95">
//         <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
//           <div className="flex min-w-0 items-center gap-3">
//             <button
//               onClick={() => navigate("/agents")}
//               className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} /> Back
//             </button>

//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
//                 {isEditingName && !createdAgent ? (
//                   <input
//                     autoFocus
//                     value={agentName}
//                     onChange={(e) => setAgentName(e.target.value)}
//                     onBlur={() => setIsEditingName(false)}
//                     onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                     className="bg-transparent text-sm font-semibold outline-none"
//                   />
//                 ) : (
//                   <span className="text-sm font-semibold">{agentName}</span>
//                 )}
//                 <HelpCircle size={13} className="text-zinc-400" />
//                 {!createdAgent && (
//                   <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                     <Pencil size={13} />
//                   </button>
//                 )}
//               </div>
//               <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
//                 <span>{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : "Not saved yet"}</span>
//                 {createdAgent?.id && (
//                   <button onClick={() => { navigator.clipboard.writeText(createdAgent.id); toast.success("Agent ID copied"); }}>
//                     <Copy size={11} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="flex shrink-0 flex-col items-end gap-1">
//             <div className="flex items-center gap-2">
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving}
//                 className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent ? "Done" : "Save"}
//               </button>
//             </div>
//             <div className="max-w-[420px] text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : saveMessage ? (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               ) : null}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 3-COLUMN */}
//       <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-4 sm:p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)_minmax(320px,0.85fr)]">
//         {/* LEFT */}
//         <div className="thin-scroll flex h-full min-h-0 flex-col gap-3 overflow-y-auto pr-2 pb-4">
//           <div className="flex flex-wrap items-center gap-2">
//             {/* Model */}
//             <div className="relative flex items-center gap-1">
//               <button onClick={() => setShowModelPicker((v) => !v)} className={pillBtn}>
//                 <span className="max-w-[160px] truncate">{model || "Select model"}</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               <button
//                 onClick={() => setShowProviderSettings((v) => !v)}
//                 className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
//                   showProviderSettings
//                     ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
//                     : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
//                 }`}
//               >
//                 <SlidersHorizontal size={12} />
//               </button>
//               {showModelPicker && (
//                 <ModelDropdown
//                   models={models}
//                   current={model}
//                   onSelect={(id) => {
//                     setModel(id);
//                     setShowModelPicker(false);
//                     const m = models.find((x) => x.id === id);
//                     if (Array.isArray(m?.voices) && m.voices.length) {
//                       setCatalog((c) => ({ ...c, voices: m.voices }));
//                       setVoice((cur) => (m.voices.some((v) => v.id === cur) ? cur : m.voices[0].id));
//                     }
//                   }}
//                   onClose={() => setShowModelPicker(false)}
//                 />
//               )}
//               {showProviderSettings && (
//                 <AIProviderSettings
//                   temperature={temperature}
//                   onTemperatureChange={setTemperature}
//                   onClose={() => setShowProviderSettings(false)}
//                 />
//               )}
//             </div>

//             {/* Voice */}
//             <div className="relative flex items-center gap-1">
//               <button onClick={() => setShowVoicePicker(true)} className={pillBtn}>
//                 <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-slate-900">
//                   {String(voiceLabel)[0]?.toUpperCase()}
//                 </span>
//                 <span>{voiceLabel}</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//             </div>

//             {/* Memory */}
//             <div className="relative">
//               <button onClick={() => setShowMemoryMenu((v) => !v)} className={pillBtn}>
//                 <span>Memory</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showMemoryMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
//                   onClose={() => setShowMemoryMenu(false)}
//                   selected={memoryEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Emotion */}
//             <div className="relative">
//               <button onClick={() => setShowEmotionMenu((v) => !v)} className={pillBtn}>
//                 <span>Emotion</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showEmotionMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
//                   onClose={() => setShowEmotionMenu(false)}
//                   selected={emotionEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Accent */}
//             <div className="relative">
//               <button onClick={() => setShowAccentPanel((v) => !v)} className={pillBtn}>
//                 <span>Accent</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <span className="text-zinc-500">{String(accentLabel)[0]}.</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showAccentPanel && (
//                 <AccentPanel
//                   accents={catalog.accents}
//                   languages={catalog.languages}
//                   current={accent}
//                   selectedLanguage={selectedLanguage}
//                   onSelect={(accentId) => {
//                     setAccent(accentId);
//                     const chosen = catalog.accents.find((item) => item.id === accentId);
//                     if (chosen?.languages?.length && !chosen.languages.includes(selectedLanguage)) {
//                       setSelectedLanguage(chosen.languages[0]);
//                     }
//                   }}
//                   onLanguageSelect={setSelectedLanguage}
//                   loading={catalogLoading}
//                   onClose={() => setShowAccentPanel(false)}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Welcome Message */}
//           <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <button onClick={() => setWelcomeOpen((v) => !v)} className="flex w-full items-center justify-between px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <MessageSquare size={12} className="text-zinc-500" />
//                 <span className="text-xs font-medium">Welcome Message</span>
//               </div>
//               {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//             </button>
//             {welcomeOpen && (
//               <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//                 <select
//                   value={welcomeMode}
//                   onChange={(e) => setWelcomeMode(e.target.value)}
//                   className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 >
//                   <option>User speaks first</option>
//                   <option>Agent speaks first</option>
//                   <option>Silent</option>
//                 </select>
//                 <textarea
//                   value={welcomeMessage}
//                   onChange={(e) => setWelcomeMessage(e.target.value)}
//                   rows={3}
//                   disabled={welcomeMode === "Silent"}
//                   placeholder="Enter the welcome message..."
//                   className="mt-3 w-full resize-y rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 />
//               </div>
//             )}
//           </div>

//           {/* System Prompt */}
//           <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.06]">
//               <div className="flex items-center gap-2">
//                 <div className="flex items-center gap-1">
//                   <span className="h-2 w-2 rounded-full bg-red-400" />
//                   <span className="h-2 w-2 rounded-full bg-amber-400" />
//                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 </div>
//                 <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               <div className="flex items-center gap-1.5">
//                 <div className="relative">
//                   <button
//                     onClick={() => setShowTimezonePicker((v) => !v)}
//                     className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
//                   >
//                     <Clock size={10} /> {timezone} <ChevronDown size={10} />
//                   </button>
//                   {showTimezonePicker && (
//                     <TimezonePicker current={timezone} onSelect={setTimezone} onClose={() => setShowTimezonePicker(false)} />
//                   )}
//                 </div>
//                 <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   <span className="text-cyan-500">✱</span> ≈{Math.ceil(systemPrompt.length / 4)} tokens
//                 </span>
//                 <span className="rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   {"{var}"} for variables
//                 </span>
//               </div>
//             </div>
//             <textarea
//               value={systemPrompt}
//               onChange={(e) => setSystemPrompt(e.target.value)}
//               placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
//               className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//             />
//           </div>
//         </div>

//         {/* MIDDLE */}
//         <div className="thin-scroll h-full min-h-0 space-y-2.5 overflow-y-auto pr-2 pb-4">
//           {/* FUNCTIONS */}
//           <Section icon={Braces} title="Functions" badge={String(functions.length)} open={openSections.functions} onToggle={() => toggleSection("functions")}>
//             <div className="relative mb-3" ref={functionDropdownRef}>
//               <button type="button" onClick={() => setShowFunctionDropdown((v) => !v)} className={btnPrimary}>
//                 <Plus size={12} />
//                 Add Function
//                 <ChevronDown size={12} className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`} />
//               </button>

//               <AnimatePresence>
//                 {showFunctionDropdown && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -6, scale: 0.98 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: -4, scale: 0.98 }}
//                     transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                     className="absolute left-0 top-full z-50 mt-2 w-[320px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] dark:border-white/[0.08] dark:bg-[#161618]"
//                   >
//                     {FUNCTION_OPTIONS.map((option, index) => {
//                       const Icon = option.icon;
//                       return (
//                         <button
//                           key={option.id}
//                           type="button"
//                           onClick={() => handleSelectFunctionType(option.id)}
//                           className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                             index !== FUNCTION_OPTIONS.length - 1 ? "border-b border-black/[0.05] dark:border-white/[0.05]" : ""
//                           }`}
//                         >
//                           <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
//                             <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
//                           </div>
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">{option.title}</p>
//                             <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{option.description}</p>
//                           </div>
//                         </button>
//                       );
//                     })}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

//             <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
//               <Search size={13} className="shrink-0 text-zinc-500" />
//               <input
//                 type="text"
//                 value={functionSearch}
//                 onChange={(e) => setFunctionSearch(e.target.value)}
//                 placeholder="Search functions..."
//                 className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//               />
//               {functionSearch && (
//                 <button type="button" onClick={() => setFunctionSearch("")} className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300">
//                   <X size={12} />
//                 </button>
//               )}
//             </div>

//             {functions.length === 0 ? (
//               <EmptyBox>No functions available yet.</EmptyBox>
//             ) : filteredFunctions.length === 0 ? (
//               <EmptyBox>
//                 No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
//               </EmptyBox>
//             ) : (
//               <div className="space-y-2">
//                 {filteredFunctions.map((fn) => (
//                   <div key={fn.id} className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{fn.name}</p>
//                       <p className="text-[10px] text-zinc-500">{fn.type}</p>
//                     </div>
//                     <button onClick={() => handleRemoveFunction(fn.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* CALENDARS */}
//           <Section icon={Calendar} title="Calendars" open={openSections.calendars} onToggle={() => toggleSection("calendars")}>
//             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//               <Globe size={12} className="text-zinc-500" />
//               Calendar Time Zone
//               <HelpCircle size={11} className="text-zinc-400" />
//             </p>
//             <select value={calendarTimezone} onChange={(e) => setCalendarTimezone(e.target.value)} className={`${inputCls} mb-3`}>
//               {TIMEZONES.map((tz) => (<option key={tz} value={tz}>{tz}</option>))}
//             </select>

//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Select a calendar integration. Only one can be active at a time.
//             </p>

//             <div className="space-y-2">
//               <RadioOption label="GoHighLevel (GHL)" sub="GoHighLevel / Lead Connector calendar" name="calendar" value="ghl" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//               <RadioOption label="Cal.com" sub="Cal.com appointment scheduling" name="calendar" value="calcom" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//             </div>
//             {selectedCalendar && (
//               <button type="button" onClick={() => setSelectedCalendar("")} className="mt-2 text-[11px] text-zinc-500 underline">
//                 Clear selection
//               </button>
//             )}
//           </Section>

//           {/* CRM SYNC */}
//           <Section icon={RefreshCw} title="CRM Sync" badge="Connect a CRM to sync leads" open={openSections.crm} onToggle={() => toggleSection("crm")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Pick the CRM that should receive leads from this agent. Only one provider can be selected.
//             </p>
//             <div className="space-y-2">
//               <ToggleRow label="Salesforce" sub="Sync leads to Salesforce" badge="NOT CONNECTED" value={salesforce} onChange={(v) => { setSalesforce(v); if (v) setGohighlevel(false); }} />
//               <ToggleRow label="GoHighLevel" sub="Sync leads to GoHighLevel / Lead Connector" badge="NOT CONNECTED" value={gohighlevel} onChange={(v) => { setGohighlevel(v); if (v) setSalesforce(false); }} />
//             </div>
//           </Section>

//           {/* KNOWLEDGE BASE */}
//           <Section icon={BookOpen} title="Knowledge Base" open={openSections.knowledge} onToggle={() => toggleSection("knowledge")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">Select a knowledge base for this agent</p>
//             <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
//               <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
//               {knowledgeBasesLoading ? (
//                 <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
//               ) : knowledgeBases.length === 0 ? (
//                 <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
//               ) : (
//                 <div className="max-h-48 space-y-2 overflow-y-auto">
//                   {knowledgeBases.map((kb) => (
//                     <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
//                       <input
//                         type="checkbox"
//                         checked={selectedKnowledgeBaseIds.includes(kb.id)}
//                         onChange={(e) =>
//                           setSelectedKnowledgeBaseIds((cur) => (e.target.checked ? [...cur, kb.id] : cur.filter((id) => id !== kb.id)))
//                         }
//                         className="mt-0.5 accent-cyan-500"
//                       />
//                       <span className="min-w-0 flex-1">
//                         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
//                         <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               )}
//               <button type="button" onClick={() => navigate("/knowledge-base")} className={btnGhost}>
//                 <ExternalLink size={13} /> Manage Knowledge Bases
//               </button>
//             </div>
//           </Section>

//           {/* SPEECH SETTINGS */}
//           <Section icon={Mic2} title="Speech Settings" open={openSections.speech} onToggle={() => toggleSection("speech")}>
//             <Label>Transcription Language</Label>
//             <select value={transcriptionLanguage} onChange={(e) => setTranscriptionLanguage(e.target.value)} className={`${inputCls} mb-4`}>
//               <option value="auto">Auto-detect (default)</option>
//               {catalog.languages.map((language) => (
//                 <option key={language.id} value={language.id}>{language.label}</option>
//               ))}
//             </select>

//             <Label>Background Sound</Label>
//             <select value={backgroundSound} onChange={(e) => setBackgroundSound(e.target.value)} className={`${inputCls} mb-4 capitalize`}>
//               {BACKGROUND_SOUNDS.map((s) => (<option key={s} value={s}>{s}</option>))}
//             </select>

//             <SliderRow label="Interruption Sensitivity" value={interruptionSensitivity} min={0} max={1} step={0.1} display={interruptionSensitivity.toFixed(1)} onChange={setInterruptionSensitivity} />
//             <SliderRow label="Speech Speed" value={speechSpeed} min={0.5} max={2} step={0.1} display={speechSpeed.toFixed(1)} onChange={setSpeechSpeed} />

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Reminder Message Frequency</p>
//               <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Control how often AI sends a reminder message.</p>

//               <div className="mt-4 flex items-center gap-3">
//                 <input type="number" min="1" value={reminderSeconds} onChange={(e) => setReminderSeconds(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>
//                 <input type="number" min="0" value={reminderTimes} onChange={(e) => setReminderTimes(Number(e.target.value))} className={`${inputCls} !w-[70px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
//               </div>

//               <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Reminder Message</p>
//               <textarea value={reminderMessage} onChange={(e) => setReminderMessage(e.target.value)} placeholder="Enter reminder message..." rows={4} className={textareaCls} />
//             </div>
//           </Section>

//           {/* CALL SETTINGS */}
//           <Section icon={Phone} title="Call Settings" open={openSections.call} onToggle={() => toggleSection("call")}>
//             <SwitchCard title="Voicemail detection" sub="Detect and handle voicemail automatically." value={voicemailDetection} onChange={setVoicemailDetection} />

//             <SwitchCard title="End call on silence" sub="End call when prolonged silence is detected." value={endOnSilence} onChange={setEndOnSilence}>
//               {endOnSilence && (
//                 <SliderRow label="Silence timeout" value={silenceTimeout} min={5} max={30} step={1} display={`${silenceTimeout} s`} onChange={setSilenceTimeout} integer />
//               )}
//             </SwitchCard>

//             <div className={`mb-2 ${cardCls}`}>
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Max duration</p>
//               <p className="mb-3 mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Set a maximum call duration.</p>
//               <SliderRow label="Duration limit" value={durationLimit} min={5} max={60} step={1} display={`${durationLimit} min`} onChange={setDurationLimit} integer />
//             </div>

//             <SwitchCard title="Emergency fallback" sub="Transfer the call to a backup number on failure." value={emergencyFallback} onChange={setEmergencyFallback}>
//               {emergencyFallback && (
//                 <input value={emergencyNumber} onChange={(e) => setEmergencyNumber(e.target.value)} placeholder="+919876543210" className={inputCls} />
//               )}
//             </SwitchCard>

//             <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <button type="button" onClick={() => setAdvancedOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3">
//                 <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
//                   Advanced <HelpCircle size={11} className="text-zinc-400" />
//                 </span>
//                 {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//               </button>
//               {advancedOpen && (
//                 <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
//                   <SliderRow label="Ring duration" value={ringDuration} min={5} max={60} step={1} display={`${ringDuration} s`} onChange={setRingDuration} integer />
//                 </div>
//               )}
//             </div>
//           </Section>

//           {/* POST-CALL DATA EXTRACTION */}
//           <Section icon={BarChart3} title="Post-Call Data Extraction" open={openSections.postcall} onToggle={() => toggleSection("postcall")}>
//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <div className="flex items-start justify-between gap-3">
//                 <div className="min-w-0 flex-1">
//                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Post Call Data Retrieval</p>
//                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Define the information you need to extract from the call.</p>
//                 </div>
//                 <div className="flex shrink-0 items-center gap-2">
//                   <button type="button" onClick={handleCopyExtraction} className={btnGhost}><ClipboardCopy size={12} />Copy</button>
//                   <button type="button" onClick={handlePasteExtraction} className={btnGhost}><ClipboardPaste size={12} />Paste</button>
//                 </div>
//               </div>

//               {extractionFields.length === 0 ? (
//                 <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">No fields yet. Add one below.</p>
//               ) : (
//                 <div className="mt-4 space-y-2">
//                   {extractionFields.map((field) => {
//                     const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
//                     const TypeIcon = typeMeta?.icon || Equal;
//                     return (
//                       <div key={field.id} className="space-y-2 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                         <div className="flex items-center gap-2">
//                           <TypeIcon size={13} className="shrink-0 text-zinc-500" />
//                           <input
//                             value={field.name}
//                             maxLength={100}
//                             onChange={(e) => updateExtractionField(field.id, { name: e.target.value })}
//                             className="min-w-0 flex-1 bg-transparent text-[12px] font-medium text-zinc-800 outline-none dark:text-zinc-200"
//                           />
//                           <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-zinc-400">{typeMeta?.label}</span>
//                           <button type="button" onClick={() => handleRemoveExtractionField(field.id)} className="shrink-0 rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                             <Trash2 size={12} />
//                           </button>
//                         </div>
//                         <input
//                           value={field.description}
//                           maxLength={500}
//                           onChange={(e) => updateExtractionField(field.id, { description: e.target.value })}
//                           placeholder="Description"
//                           className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                         />
//                         {field.type === "selector" && (
//                           <input
//                             value={field.choicesText}
//                             onChange={(e) => updateExtractionField(field.id, { choicesText: e.target.value })}
//                             placeholder="Choices, comma separated (e.g. Cardiology, Neurology)"
//                             className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                           />
//                         )}
//                         {field.type === "text" && (
//                           <input
//                             value={field.examplesText}
//                             onChange={(e) => updateExtractionField(field.id, { examplesText: e.target.value })}
//                             placeholder="Format examples, comma separated (optional)"
//                             className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                           />
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}

//               <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
//                 <div className="relative" ref={addFieldRef}>
//                   <button type="button" onClick={() => setShowAddFieldDropdown((v) => !v)} className={btnGhost}>
//                     <Plus size={12} />Add
//                   </button>
//                   <AnimatePresence>
//                     {showAddFieldDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_FIELD_TYPES.map((type) => {
//                           const Icon = type.icon;
//                           return (
//                             <button key={type.id} type="button" onClick={() => handleAddExtractionField(type.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]">
//                               <Icon size={14} className="text-zinc-500" />
//                               {type.label}
//                             </button>
//                           );
//                         })}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>

//                 <div className="relative" ref={extractionModelRef}>
//                   <button type="button" onClick={() => setShowExtractionModelDropdown((v) => !v)} className={btnGhost}>
//                     <SlidersHorizontal size={12} className="text-zinc-500" />
//                     {extractionModel}
//                     <ChevronDown size={12} className="text-zinc-400" />
//                   </button>
//                   <AnimatePresence>
//                     {showExtractionModelDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_MODELS.map((m) => (
//                           <button
//                             key={m}
//                             type="button"
//                             onClick={() => { setExtractionModel(m); setShowExtractionModelDropdown(false); }}
//                             className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                               extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
//                             }`}
//                           >
//                             {m}
//                             {extractionModel === m && <Check size={13} className="text-cyan-500" />}
//                           </button>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
//           </Section>

//           {/* WEBHOOK SETTINGS */}
//           <Section icon={Webhook} title="Webhook Settings" open={openSections.webhook} onToggle={() => toggleSection("webhook")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Add webhook URLs to receive event notifications when calls are completed.
//             </p>

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="Enter webhook URL" className={inputCls} />
//               <div className="mt-3 grid grid-cols-2 gap-3">
//                 <input type="text" value={webhookHeaderName} onChange={(e) => setWebhookHeaderName(e.target.value)} placeholder="Header name" className={inputCls} />
//                 <input type="text" value={webhookHeaderValue} onChange={(e) => setWebhookHeaderValue(e.target.value)} placeholder="Header value" className={inputCls} />
//               </div>
//               <div className="mt-3 flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
//                   <input type="number" min="0" value={webhookRetries} onChange={(e) => setWebhookRetries(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 </div>
//                 <button type="button" onClick={handleAddWebhook} className={`${btnPrimary} !px-4 !py-2.5 !text-[13px]`}>
//                   <Plus size={13} />Add
//                 </button>
//               </div>
//             </div>

//             {webhooks.length === 0 ? (
//               <div className="mt-3"><EmptyBox>No webhooks added yet. Add a URL above to get started.</EmptyBox></div>
//             ) : (
//               <div className="mt-3 space-y-2">
//                 {webhooks.map((wh) => (
//                   <div key={wh.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{wh.url}</p>
//                       <p className="mt-0.5 text-[10px] text-zinc-500">
//                         {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
//                         Retries: {wh.retries}
//                       </p>
//                     </div>
//                     <button type="button" onClick={() => handleRemoveWebhook(wh.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* PROMPT VARIABLES */}
//           <Section icon={Variable} title="Prompt Variables" badge={String(promptVars.length)} open={openSections.vars} onToggle={() => toggleSection("vars")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Use these in the system prompt as {"{key}"}, e.g. {"{hospital_name}"}.
//             </p>
//             <div className="space-y-2">
//               {promptVars.map((v, i) => (
//                 <div key={i} className="flex items-center gap-2">
//                   <input
//                     value={v.key}
//                     onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
//                     placeholder="key"
//                     className={`${inputCls} !w-[40%]`}
//                   />
//                   <input
//                     value={v.value}
//                     onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
//                     placeholder="value"
//                     className={inputCls}
//                   />
//                   <button type="button" onClick={() => setPromptVars((prev) => prev.filter((_, idx) => idx !== i))} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                     <Trash2 size={13} />
//                   </button>
//                 </div>
//               ))}
//             </div>
//             <button type="button" onClick={() => setPromptVars((prev) => [...prev, { key: "", value: "" }])} className={`${btnGhost} mt-3`}>
//               <Plus size={12} />Add variable
//             </button>
//           </Section>
//         </div>

//         {/* RIGHT — TEST AGENT */}
//         <div className="thin-scroll flex h-full min-h-0 flex-col overflow-y-auto rounded-xl border border-black/[0.06] bg-white pb-4 dark:border-white/[0.08] dark:bg-[#101012]">
//           <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//             <div className="flex items-center gap-2">
//               <Mic size={13} className="text-cyan-500" />
//               <span className="text-xs font-semibold">Test Agent</span>
//             </div>
//             {testStatus === "live" && (
//               <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
//                 <span className="relative flex h-2 w-2">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
//                   <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
//                 </span>
//                 {formatElapsed(testElapsed)}
//               </div>
//             )}
//           </div>

//           <div ref={audioContainerRef} className="hidden" />

//           {testStatus === "idle" ? (
//             <div className="flex flex-col items-center px-5 py-10 text-center">
//               <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/[0.03]">
//                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                   <Mic size={22} className="text-cyan-500" />
//                 </div>
//               </div>
//               <h4 className="mt-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Test your agent</h4>
//               <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">Run a live call to test your agent's voice, prompt, and functions.</p>

//               {!createdAgent && (
//                 <p className="mt-3 text-[11px] text-amber-500">Save the agent first to enable testing.</p>
//               )}

//               <div className="mt-5 flex w-full items-start gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] px-3 py-2.5 text-left">
//                 <HelpCircle size={12} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
//                 <p className="text-[11px] leading-relaxed text-cyan-700 dark:text-cyan-300">Please note memory is not supported in Webcall.</p>
//               </div>

//               {testError && (
//                 <p className="mt-3 w-full whitespace-pre-wrap rounded-lg border border-red-500/20 bg-red-500/[0.05] px-3 py-2 text-left text-[11px] text-red-500">
//                   {testError}
//                 </p>
//               )}

//               <button type="button" onClick={handleStartTest} className={`${btnPrimary} mt-5 !px-6 !py-2.5`}>
//                 <Mic size={13} /> Start Test
//               </button>
//             </div>
//           ) : (
//             <div className="flex min-h-0 flex-1 flex-col px-5 py-6">
//               <div className="flex flex-col items-center text-center">
//                 <div
//                   className={`relative flex h-24 w-24 items-center justify-center rounded-full border bg-cyan-500/[0.03] transition ${
//                     agentSpeaking ? "border-cyan-500/60 shadow-[0_0_30px_rgba(6,182,212,0.35)]" : "border-cyan-500/20"
//                   }`}
//                 >
//                   {agentSpeaking && <span className="absolute inset-0 animate-ping rounded-full border border-cyan-500/30" />}
//                   <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                     {testMuted ? <MicOff size={22} className="text-red-500" /> : <Mic size={22} className="text-cyan-500" />}
//                   </div>
//                 </div>
//                 <h4 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
//                   {testStatus === "connecting"
//                     ? "Connecting..."
//                     : testStatus === "ending"
//                       ? "Ending call..."
//                       : !testReady
//                         ? "Waiting for agent..."
//                         : agentSpeaking
//                           ? "Agent is speaking"
//                           : testMuted
//                             ? "Microphone muted"
//                             : "Listening..."}
//                 </h4>
//                 {testSession?.session_id && (
//                   <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
//                 )}
//               </div>

//               <div className="mt-5 flex min-h-[160px] flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
//                 <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
//                   Live Transcript
//                 </div>
//                 <div className="thin-scroll flex-1 space-y-2 overflow-y-auto p-3">
//                   {testTranscript.length === 0 ? (
//                     <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
//                   ) : (
//                     testTranscript.map((raw, index) => {
//                       const item = normalizeTranscriptItem(raw);
//                       const isAgent = ["agent", "assistant", "ai", "bot"].includes(item.role);
//                       return (
//                         <div key={index} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
//                           <div
//                             className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug ${
//                               isAgent
//                                 ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
//                                 : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
//                             }`}
//                           >
//                             {item.text}
//                           </div>
//                         </div>
//                       );
//                     })
//                   )}
//                   <div ref={transcriptEndRef} />
//                 </div>
//               </div>

//               <div className="mt-4 flex items-center justify-center gap-3">
//                 <button
//                   type="button"
//                   onClick={handleToggleMute}
//                   disabled={testStatus !== "live"}
//                   className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
//                     testMuted
//                       ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
//                       : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
//                   }`}
//                 >
//                   {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
//                   {testMuted ? "Unmute" : "Mute"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleEndTest}
//                   disabled={testStatus === "ending"}
//                   className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
//                 >
//                   <PhoneOff size={13} /> End Call
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MODALS */}
//       {activeModal === "end_call" && <EndCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "transfer_call" && <TransferCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "press_digit" && <IVRModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "custom_function" && <CustomFunctionModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}

//       {showVoicePicker && (
//         <VoicePickerModal
//           current={voice}
//           voices={catalog.voices}
//           loading={catalogLoading}
//           error={catalogError}
//           onClose={() => setShowVoicePicker(false)}
//           onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================
// // FUNCTION MODALS
// // Each modal produces: { id, name, type (UI type), description, enabled, configuration }
// // `configuration` contains ONLY keys accepted by the backend config schemas.
// // ============================================================

// const modalInput =
//   "h-10 w-full rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50";
// const modalTextarea =
//   "w-full resize-none rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 py-2.5 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50";

// function ModalShell({ title, subtitle, onClose, onSave, saveLabel = "Add Function", maxWidth = "max-w-[560px]", children }) {
//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
//       <div className={`flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181b] shadow-2xl`}>
//         <div className="flex items-start justify-between border-b border-white/[0.08] px-5 py-4">
//           <div>
//             <h2 className="text-[18px] font-semibold text-zinc-100">{title}</h2>
//             {subtitle && <p className="mt-1 text-[12px] text-zinc-400">{subtitle}</p>}
//           </div>
//           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-200">×</button>
//         </div>
//         <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
//         <div className="flex justify-end gap-2 border-t border-white/[0.08] px-5 py-3.5">
//           <button onClick={onClose} className="rounded-lg border border-white/[0.08] px-4 py-2 text-[13px] text-zinc-400 hover:bg-white/[0.05]">Cancel</button>
//           <button onClick={onSave} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-slate-950 hover:bg-cyan-400">{saveLabel}</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MField({ label, required, children }) {
//   return (
//     <div>
//       <label className="mb-2 block text-[12px] font-semibold text-zinc-300">
//         {label} {required && <span className="text-red-400">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// function EndCallModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("end_call");
//   const [description, setDescription] = useState("");
//   const [executionMessage, setExecutionMessage] = useState("");

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (!description.trim()) return toast.error("Please enter a description.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "end_call",
//       description: description.trim(),
//       enabled: true,
//       configuration: executionMessage.trim() ? { execution_message: executionMessage.trim() } : {},
//     });
//   };

//   return (
//     <ModalShell title="End Call" subtitle="Define when the agent should end the call." onClose={onClose} onSave={handleSave}>
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className={`${modalTextarea} min-h-[106px]`} />
//       </MField>
//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// function TransferCallModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("transfer_call");
//   const [description, setDescription] = useState("Transfer the call to a human agent");
//   const [executionMessage, setExecutionMessage] = useState("");
//   const [transferMode, setTransferMode] = useState("cold_transfer");
//   const [transferTo, setTransferTo] = useState("static");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
//   const [prompt, setPrompt] = useState("");
//   const [onHoldMusic, setOnHoldMusic] = useState(true);

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (transferTo === "static") {
//       if (!phoneNumber.trim()) return toast.error("Please enter a phone number.");
//       if (!/^\d{6,15}$/.test(phoneNumber)) return toast.error("Enter a valid phone number (digits only).");
//     }
//     if (transferTo === "dynamic" && !prompt.trim()) return toast.error("Please enter a prompt.");

//     // TransferCallConfig has no `prompt` field, so for dynamic transfers the
//     // instruction is appended to the function description the LLM reads.
//     const finalDescription =
//       transferTo === "dynamic"
//         ? `${description.trim()}\n\nDynamic transfer instruction: ${prompt.trim()}`.slice(0, 1000)
//         : description.trim();

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "transfer_call",
//       description: finalDescription,
//       enabled: true,
//       configuration: {
//         on_hold_music: onHoldMusic,
//         execution_message: executionMessage.trim() || null,
//         transfer_mode: transferMode,
//         transfer_to: transferTo,
//         country_code: selectedCountry.code,
//         ...(transferTo === "static" ? { phone_number: phoneNumber } : {}),
//       },
//     });
//   };

//   const segBtn = (active) =>
//     `rounded-md px-4 py-2 text-[12px] font-semibold ${active ? "bg-[#252529] text-zinc-100" : "text-zinc-500"}`;

//   return (
//     <ModalShell title="Transfer Call" onClose={onClose} onSave={handleSave} saveLabel="Save" maxWidth="max-w-[720px]">
//       <div className="grid grid-cols-[1fr_auto] items-end gap-4">
//         <MField label="Name" required>
//           <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//         </MField>
//         <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-300">
//           <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
//           On Hold Music
//         </label>
//       </div>

//       <MField label="Description">
//         <textarea value={description} maxLength={900} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while transferring" className={modalInput} />
//       </MField>

//       <MField label="Transfer Mode">
//         <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
//           <button type="button" onClick={() => setTransferMode("cold_transfer")} className={segBtn(transferMode === "cold_transfer")}>Cold Transfer</button>
//           <button type="button" onClick={() => setTransferMode("warm_transfer")} className={segBtn(transferMode === "warm_transfer")}>Warm Transfer</button>
//         </div>
//       </MField>

//       <MField label="Transfer To">
//         <div className="mb-3 inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
//           {["static", "dynamic"].map((t) => (
//             <button key={t} type="button" onClick={() => setTransferTo(t)} className={`${segBtn(transferTo === t)} capitalize`}>{t}</button>
//           ))}
//         </div>

//         {transferTo === "static" ? (
//           <div className="flex h-10 overflow-hidden rounded-lg border border-white/[0.10] bg-[#0b0b0d]">
//             <select
//               value={selectedCountry.iso}
//               onChange={(e) => setSelectedCountry(COUNTRIES.find((c) => c.iso === e.target.value))}
//               className="w-[125px] shrink-0 border-r border-white/[0.08] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none"
//             >
//               {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
//             </select>
//             <input
//               type="tel"
//               value={phoneNumber}
//               maxLength={15}
//               onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
//               placeholder="Enter destination number"
//               className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600"
//             />
//           </div>
//         ) : (
//           <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className={modalTextarea} />
//         )}
//       </MField>
//     </ModalShell>
//   );
// }

// function IVRModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("press_digit");
//   const [description, setDescription] = useState("Press a digit to navigate the IVR menu");
//   const [digit, setDigit] = useState("1");
//   const [pauseDetectionDelay, setPauseDetectionDelay] = useState(1000);

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (!/^[0-9*#]$/.test(digit)) return toast.error("Digit must be a single character: 0-9, * or #.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "press_digit",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         digit,
//         pause_detection_delay_ms: Math.min(60000, Math.max(0, Number(pauseDetectionDelay) || 0)),
//       },
//     });
//   };

//   return (
//     <ModalShell title="IVR / Press Digit" subtitle="Configure the digit-press IVR navigation function." onClose={onClose} onSave={handleSave}>
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description">
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>
//       <div className="rounded-lg border border-white/[0.08] bg-[#1b1b1e] p-4">
//         <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-400">Press Digit Config</p>
//         <MField label="Digit" required>
//           <input value={digit} maxLength={1} onChange={(e) => setDigit(e.target.value.slice(0, 1))} className={`${modalInput} !w-[80px] text-center`} />
//         </MField>
//         <div className="mt-4">
//           <MField label="Pause Detection Delay (ms)">
//             <input type="number" min="0" max="60000" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(e.target.value)} className={modalInput} />
//           </MField>
//         </div>
//         <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
//       </div>
//     </ModalShell>
//   );
// }

// function CustomFunctionModal({ onClose, onAddFunction }) {
//   const [functionType, setFunctionType] = useState("custom");
//   const [method, setMethod] = useState("POST");
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [url, setUrl] = useState("");
//   const [executionMessage, setExecutionMessage] = useState("");

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter the function name.");
//     if (!description.trim()) return toast.error("Please enter the description.");
//     if (functionType === "custom" && !url.trim()) return toast.error("Please enter the API URL.");

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "custom_function",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         function_type: functionType,
//         ...(functionType === "custom" ? { method, url: url.trim() } : {}),
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//       },
//     });
//   };

//   const typeBtn = (active) =>
//     `rounded-lg border px-4 py-2 text-[12px] font-semibold ${active ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-white/[0.10] text-zinc-400"}`;

//   return (
//     <ModalShell
//       title={functionType === "custom" ? "Custom Function" : "Client Function"}
//       subtitle="Configure endpoint details and execution options."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[720px]"
//     >
//       <div className="flex gap-2">
//         <button type="button" onClick={() => setFunctionType("custom")} className={typeBtn(functionType === "custom")}>Custom</button>
//         <button type="button" onClick={() => setFunctionType("client")} className={typeBtn(functionType === "client")}>Client Function</button>
//       </div>

//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className={modalTextarea} />
//       </MField>

//       {functionType === "custom" && (
//         <MField label="API Endpoint">
//           <div className="flex gap-2">
//             <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none">
//               {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (<option key={m}>{m}</option>))}
//             </select>
//             <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className={`${modalInput} flex-1`} />
//           </div>
//         </MField>
//       )}

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// // ============================================================
// // SMALL UI COMPONENTS
// // ============================================================

// function EmptyBox({ children }) {
//   return (
//     <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
//       {children}
//     </div>
//   );
// }

// function Label({ children }) {
//   return (
//     <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//       {children}
//       <HelpCircle size={11} className="text-zinc-400" />
//     </p>
//   );
// }

// function Switch({ value, onChange }) {
//   return (
//     <button
//       type="button"
//       onClick={() => onChange(!value)}
//       className={`relative h-6 w-11 shrink-0 rounded-full transition ${value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
//     >
//       <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${value ? "translate-x-[22px]" : "translate-x-0.5"}`} />
//     </button>
//   );
// }

// function SwitchCard({ title, sub, value, onChange, children }) {
//   return (
//     <div className={`mb-2 ${cardCls}`}>
//       <div className="flex items-center justify-between gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</p>
//           <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//         </div>
//         <Switch value={value} onChange={onChange} />
//       </div>
//       {children && <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function SliderRow({ label, value, min, max, step, display, onChange, integer }) {
//   const pct = ((value - min) / (max - min)) * 100;
//   return (
//     <div className="mb-4">
//       <div className="mb-2 flex items-center justify-between">
//         <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
//         <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">{display}</span>
//       </div>
//       <input
//         type="range" min={min} max={max} step={step} value={value}
//         onChange={(e) => onChange(integer ? parseInt(e.target.value, 10) : parseFloat(e.target.value))}
//         className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
//         style={{ background: gradient(pct) }}
//       />
//     </div>
//   );
// }

// function AIProviderSettings({ temperature, onTemperatureChange, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[360px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//         <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
//         <p className="mt-0.5 text-[11px] text-zinc-500">Configure response behavior.</p>
//       </div>
//       <div className="p-4">
//         <SliderRow label="Temperature" value={temperature} min={0} max={1} step={0.1} display={temperature.toFixed(1)} onChange={onTemperatureChange} />
//       </div>
//     </div>
//   );
// }

// function ToggleMenu({ selected, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {["Enable", "Disable"].map((option) => (
//         <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
//           {option}
//         </button>
//       ))}
//     </div>
//   );
// }

// function TimezonePicker({ current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute right-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {TIMEZONES.map((tz) => (
//         <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           {current === tz && <Check size={11} className="text-cyan-500" />}
//           {tz}
//         </button>
//       ))}
//     </div>
//   );
// }

// function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   const selectedAccent = accents.find((item) => item.id === current);
//   const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[320px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//         {loading ? (
//           <p className="text-xs text-zinc-500">Loading catalog...</p>
//         ) : accents.length ? (
//           <div className="flex flex-wrap gap-1.5">
//             {accents.map((item) => (
//               <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
//                 {item.label}
//               </button>
//             ))}
//           </div>
//         ) : (
//           <p className="text-xs text-amber-600">No accents returned by /catalog.</p>
//         )}
//       </div>
//       <div className="p-3">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//         {languages.filter((item) => allowedLanguages.includes(item.id)).map((item) => (
//           <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
//             <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//               {selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}
//             </span>
//             {item.label}
//           </button>
//         ))}
//         {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
//       </div>
//     </div>
//   );
// }

// function ModelDropdown({ models, current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="max-h-[320px] overflow-y-auto py-1">
//         {models.length === 0 && <p className="px-4 py-3 text-[12px] text-zinc-500">No models available.</p>}
//         {models.map((m) => (
//           <button key={m.id} onClick={() => onSelect(m.id)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.id ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//             <span className="flex items-center gap-2">
//               {current === m.id && <Check size={13} className="text-cyan-500" />}
//               <span className={current === m.id ? "font-semibold" : "font-medium"}>{m.id}</span>
//             </span>
//             {m.provider && <span className="text-[11px] text-zinc-400">{m.provider}</span>}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// function VoicePickerModal({ current, voices = [], loading, error, onClose, onSelect }) {
//   const [query, setQuery] = useState("");
//   const [filter, setFilter] = useState("All");

//   const filtered = voices.filter((v) => {
//     const searchText = [v.name, v.id, v.gender, v.accent_label, v.accent, ...(v.languages || [])]
//       .filter(Boolean).join(" ").toLowerCase();
//     const matchesQuery = searchText.includes(query.trim().toLowerCase());
//     const gender = String(v.gender || "").toLowerCase();
//     const matchesGender = filter === "All" || gender === filter.toLowerCase();
//     return matchesQuery && matchesGender;
//   });

//   const [previewLoading, setPreviewLoading] = useState(null);
//   const [playingVoice, setPlayingVoice] = useState(null);
//   const audioRef = useRef(null);
//   const audioUrlRef = useRef(null);
//   const previewRequestRef = useRef(null);

//   const releaseAudio = () => {
//     const audio = audioRef.current;
//     audioRef.current = null;
//     if (audio) {
//       audio.onended = null;
//       audio.onerror = null;
//       audio.pause();
//       audio.removeAttribute("src");
//     }
//     if (audioUrlRef.current) {
//       URL.revokeObjectURL(audioUrlRef.current);
//       audioUrlRef.current = null;
//     }
//   };

//   const stopPreview = () => {
//     releaseAudio();
//     setPlayingVoice(null);
//   };

//   useEffect(() => {
//     return () => {
//       previewRequestRef.current?.abort();
//       previewRequestRef.current = null;
//       releaseAudio();
//     };
//   }, []);

//   const handlePreview = async (v) => {
//     if (previewRequestRef.current) return;
//     if (playingVoice === v.id) {
//       stopPreview();
//       return;
//     }
//     stopPreview();

//     const token = localStorage.getItem("access_token") || localStorage.getItem("accessToken");
//     if (!token) {
//       toast.error("Please login again.");
//       return;
//     }

//     const controller = new AbortController();
//     previewRequestRef.current = controller;
//     setPreviewLoading(v.id);

//     try {
//       const response = await axios.get(
//         `${config.BASE_URL}/catalog/voices/${encodeURIComponent(v.id)}/preview`,
//         {
//           headers: { Authorization: `Bearer ${token}`, Accept: "audio/wav" },
//           responseType: "blob",
//           signal: controller.signal,
//           timeout: 45000,
//         }
//       );
//       if (controller.signal.aborted) return;

//       const blob = response.data;
//       if (!(blob instanceof Blob) || !blob.size || !blob.type.startsWith("audio/")) {
//         throw new Error("Invalid preview audio received.");
//       }
//       const url = URL.createObjectURL(blob);
//       audioUrlRef.current = url;
//       const audio = new Audio(url);
//       audioRef.current = audio;
//       audio.onended = () => {
//         if (audioRef.current === audio) stopPreview();
//       };
//       audio.onerror = () => {
//         if (audioRef.current === audio) {
//           stopPreview();
//           toast.error("Unable to play preview audio.");
//         }
//       };
//       setPlayingVoice(v.id);
//       await audio.play();
//     } catch (err) {
//       if (controller.signal.aborted) return;
//       stopPreview();
//       let message = "Unable to play voice preview.";
//       if (err.response?.data instanceof Blob) {
//         try {
//           const data = JSON.parse(await err.response.data.text());
//           if (typeof data.detail === "string") message = data.detail;
//           else if (typeof data.error?.message === "string") message = data.error.message;
//         } catch { /* Keep fallback message. */ }
//       } else if (err.message) {
//         message = err.message;
//       }
//       if (!controller.signal.aborted) toast.error(message);
//     } finally {
//       if (previewRequestRef.current === controller) {
//         previewRequestRef.current = null;
//         setPreviewLoading(null);
//       }
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
//       <button type="button" aria-label="Close voice picker" className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]" onClick={onClose} />

//       <section role="dialog" aria-modal="true" aria-labelledby="voice-picker-title" className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl">
//         <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
//           <div>
//             <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900">Choose a Voice</h3>
//             <p className="mt-1 text-[12px] text-zinc-500">
//               {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
//             </p>
//           </div>
//           <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900">
//             <X size={17} />
//           </button>
//         </header>

//         <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px]">
//           <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100">
//             <Search size={15} className="shrink-0 text-zinc-400" />
//             <input type="text" placeholder="Search voices..." value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400" />
//             {query && (
//               <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700">
//                 <X size={13} />
//               </button>
//             )}
//           </div>
//           <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1">
//             {["All", "Female", "Male"].map((item) => (
//               <button type="button" key={item} onClick={() => setFilter(item)} className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${filter === item ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800"}`}>
//                 {item}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4">
//           {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600">{error}</p>}
//           {loading ? (
//             <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500">
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700" />
//               Loading voices...
//             </div>
//           ) : filtered.length === 0 ? (
//             <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
//               <Mic2 size={24} className="mb-2 text-zinc-300" />
//               <p className="text-[13px] font-medium text-zinc-700">No voices found</p>
//               <p className="mt-1 text-[11px] text-zinc-500">Try another search or gender filter.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
//               {filtered.map((item) => {
//                 const isSelected = current === item.id;
//                 const isFemale = String(item.gender || "").toLowerCase() === "female";
//                 const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
//                 return (
//                   <article
//                     key={item.id}
//                     onClick={() => onSelect(item.id)}
//                     onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item.id); } }}
//                     role="button"
//                     tabIndex={0}
//                     aria-pressed={isSelected}
//                     className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
//                       isSelected ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100" : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm"
//                     }`}
//                   >
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600">
//                         {item.avatar_url || item.image_url ? (
//                           <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
//                         ) : initials}
//                         <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center gap-1.5">
//                           <p className="truncate text-[13px] font-semibold text-zinc-900">{item.name || item.id}</p>
//                           {isSelected && <Check size={13} className="shrink-0 text-cyan-600" />}
//                         </div>
//                         <p className="mt-0.5 text-[11px] capitalize text-zinc-500">{item.gender || "Gender not specified"}</p>
//                       </div>
//                     </div>
//                     <button
//                       type="button"
//                       disabled={previewLoading !== null}
//                       onClick={(e) => { e.stopPropagation(); handlePreview(item); }}
//                       onKeyDown={(e) => e.stopPropagation()}
//                       className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50"
//                     >
//                       {previewLoading === item.id ? (
//                         <><RefreshCw size={12} className="animate-spin" /> Loading...</>
//                       ) : playingVoice === item.id ? (
//                         <><span aria-hidden="true">■</span> Stop Preview</>
//                       ) : (
//                         <><Play size={12} /> Preview</>
//                       )}
//                     </button>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px]">
//           <span className="text-[11px] text-zinc-400">
//             {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
//           </span>
//           <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900">
//             Close
//           </button>
//         </footer>
//       </section>
//     </div>
//   );
// }

// function Section({ icon: Icon, title, badge, open, onToggle, children }) {
//   return (
//     <div className="relative overflow-visible rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//       <button onClick={onToggle} className="flex w-full items-center gap-3 rounded-t-xl px-4 py-3.5 text-left transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
//         <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-black/[0.04] dark:bg-white/[0.05]">
//           <Icon size={14} className="text-zinc-600 dark:text-zinc-400" />
//         </div>
//         <div className="min-w-0 flex-1">
//           <div className="flex items-center gap-2">
//             <span className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</span>
//             {badge && (
//               <span className="rounded bg-black/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
//                 {badge}
//               </span>
//             )}
//           </div>
//         </div>
//         <HelpCircle size={12} className="shrink-0 text-zinc-400" />
//         {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
//       </button>
//       {open && <div className="rounded-b-xl border-t border-black/[0.06] px-4 py-4 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function RadioOption({ label, sub, name, value, selected, onSelect }) {
//   const isSelected = selected === value;
//   return (
//     <label
//       className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition ${
//         isSelected
//           ? "border-cyan-500/40 bg-cyan-500/[0.03] dark:border-cyan-500/40 dark:bg-cyan-500/[0.05]"
//           : "border-black/[0.06] bg-white hover:border-black/[0.12] dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.14]"
//       }`}
//     >
//       <input type="radio" name={name} value={value} checked={isSelected} onChange={() => onSelect(value)} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-cyan-500" />
//       <div className="min-w-0 flex-1">
//         <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
//         <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//       </div>
//     </label>
//   );
// }

// function ToggleRow({ label, sub, badge, value, onChange }) {
//   return (
//     <div className={`flex items-center justify-between gap-3 ${cardCls}`}>
//       <div className="min-w-0 flex-1">
//         <div className="flex flex-wrap items-center gap-2">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
//           {badge && (
//             <span className="rounded bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-500 dark:bg-white/[0.08] dark:text-zinc-400">
//               {badge}
//             </span>
//           )}
//         </div>
//         <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//       </div>
//       <Switch value={value} onChange={onChange} />
//     </div>
//   );
// }




// import React, { useState, useRef, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
//   Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
//   BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
//   ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
//   PhoneForwarded, KeyRound, Trash2, X,
//   ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
//   MicOff, PhoneOff, Variable,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-toastify";
// import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";

// import ThemeToggle from "../../../components/ThemeToggle";
// import config from "../../../config/Config";

// // ============================================================
// // STATIC DATA
// // ============================================================
// const TIMEZONES = [
//   "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
//   "America/New_York", "Europe/London", "Australia/Sydney",
// ];

// // `id` = UI type. Mapped to backend type in BACKEND_FUNCTION_TYPE.
// const FUNCTION_OPTIONS = [
//   { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
//   { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
//   { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
//   { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
// ];

// const BACKEND_FUNCTION_TYPE = {
//   end_call: "end_call",
//   transfer_call: "transfer_call",
//   press_digit: "ivr_press_digit",
//   custom_function: "custom_function",
// };

// // ids match backend PostCall field types
// const EXTRACTION_FIELD_TYPES = [
//   { id: "text", label: "Text", icon: Equal },
//   { id: "selector", label: "Selector", icon: List },
//   { id: "yes_no", label: "Yes/No", icon: CircleDot },
//   { id: "number", label: "Number", icon: Hash },
// ];

// const EXTRACTION_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

// const COUNTRIES = [
//   { name: "India", code: "+91", iso: "IN" },
//   { name: "United States", code: "+1", iso: "US" },
//   { name: "United Kingdom", code: "+44", iso: "GB" },
//   { name: "Australia", code: "+61", iso: "AU" },
// ];

// const BACKGROUND_SOUNDS = ["none", "office", "restaurant", "cafe", "street"];

// // ============================================================
// // TEST SESSION (WEB CALL) CONSTANTS
// // ============================================================
// const TEST_CALLER_NAME = "test";
// const TEST_CALLER_NUMBER = "+919876243210";
// const SESSION_POLL_INTERVAL_MS = 2000;
// const AUDIO_CONTROL_TOPIC = "agni/audio-control";

// // ============================================================
// // SHARED STYLES
// // ============================================================
// const inputCls =
//   "h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const textareaCls =
//   "w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
// const cardCls =
//   "rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]";
// const btnPrimary =
//   "flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950";
// const btnGhost =
//   "flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]";
// const pillBtn =
//   "flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300";

// // ============================================================
// // HELPERS
// // ============================================================
// const getToken = () => {
//   let auth = {};
//   try { auth = JSON.parse(localStorage.getItem("ravanai_auth") || "{}") || {}; } catch { /* Ignore invalid stored JSON. */ }
//   return localStorage.getItem("access_token") || localStorage.getItem("accessToken") || auth.token || auth.access_token || "";
// };

// const getAuthHeaders = () => {
//   const token = getToken();
//   return {
//     "Content-Type": "application/json",
//     Accept: "application/json",
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//   };
// };

// const parseApiError = (error, fallback) => {
//   const responseData = error?.response?.data;
//   const detail = responseData?.detail;
//   if (Array.isArray(detail)) {
//     return detail
//       .map((item) => {
//         const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
//         return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
//       })
//       .join("; ");
//   }
//   if (typeof detail === "string") return detail;
//   if (typeof responseData?.message === "string") return responseData.message;
//   if (typeof error?.message === "string") return error.message;
//   return fallback;
// };

// const langCode = (id) => (id === "english" ? "en-IN" : id);
// const splitList = (text) => String(text || "").split(",").map((s) => s.trim()).filter(Boolean);
// const gradient = (pct) =>
//   `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, rgb(228 228 231) ${pct}%, rgb(228 228 231) 100%)`;

// function useClickOutside(ref, handler) {
//   useEffect(() => {
//     const listener = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) handler();
//     };
//     document.addEventListener("mousedown", listener);
//     return () => document.removeEventListener("mousedown", listener);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);
// }

// // ============================================================
// // MAIN COMPONENT
// // ============================================================
// export default function CreateAgent() {
//   const navigate = useNavigate();

//   const [theme, setTheme] = useState(() => {
//     const saved = localStorage.getItem("ravanai-theme");
//     return saved === "light" ? "light" : "dark";
//   });

//   const handleThemeToggle = () => {
//     const next = theme === "dark" ? "light" : "dark";
//     setTheme(next);
//     localStorage.setItem("ravanai-theme", next);
//     document.documentElement.classList.toggle("dark", next === "dark");
//     document.documentElement.style.colorScheme = next;
//   };

//   // Optional: superadmin must send client_id. Admins are resolved by the backend.
//   const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || null;

//   // BASIC
//   const [agentName, setAgentName] = useState("Unnamed Agent");
//   const [isEditingName, setIsEditingName] = useState(false);
//   const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
//   const [welcomeOpen, setWelcomeOpen] = useState(true);
//   const [welcomeMode, setWelcomeMode] = useState("User speaks first");
//   const [systemPrompt, setSystemPrompt] = useState("");
//   const [timezone, setTimezone] = useState("UTC");
//   const [showTimezonePicker, setShowTimezonePicker] = useState(false);

//   // MODEL
//   const [models, setModels] = useState([]);
//   const [model, setModel] = useState("");
//   const [showModelPicker, setShowModelPicker] = useState(false);
//   const [showProviderSettings, setShowProviderSettings] = useState(false);
//   const [temperature, setTemperature] = useState(0.7);

//   // VOICE / CATALOG
//   const [voice, setVoice] = useState("");
//   const [showVoicePicker, setShowVoicePicker] = useState(false);
//   const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
//   const [catalogLoading, setCatalogLoading] = useState(false);
//   const [catalogError, setCatalogError] = useState("");
//   const [selectedLanguage, setSelectedLanguage] = useState("english");
//   const [accent, setAccent] = useState("indian");
//   const [showAccentPanel, setShowAccentPanel] = useState(false);

//   const [memoryEnabled, setMemoryEnabled] = useState(false);
//   const [showMemoryMenu, setShowMemoryMenu] = useState(false);
//   const [emotionEnabled, setEmotionEnabled] = useState(false);
//   const [showEmotionMenu, setShowEmotionMenu] = useState(false);

//   // KNOWLEDGE BASE
//   const [knowledgeBases, setKnowledgeBases] = useState([]);
//   const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
//   const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);

//   // CALENDAR
//   const [calendarTimezone, setCalendarTimezone] = useState("UTC");
//   const [selectedCalendar, setSelectedCalendar] = useState("");

//   // CRM
//   const [salesforce, setSalesforce] = useState(false);
//   const [gohighlevel, setGohighlevel] = useState(false);

//   // SPEECH SETTINGS
//   const [transcriptionLanguage, setTranscriptionLanguage] = useState("auto");
//   const [backgroundSound, setBackgroundSound] = useState("none");
//   const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
//   const [speechSpeed, setSpeechSpeed] = useState(1.0);
//   const [reminderSeconds, setReminderSeconds] = useState(10);
//   const [reminderTimes, setReminderTimes] = useState(1);
//   const [reminderMessage, setReminderMessage] = useState("");

//   // CALL SETTINGS
//   const [voicemailDetection, setVoicemailDetection] = useState(false);
//   const [endOnSilence, setEndOnSilence] = useState(false);
//   const [silenceTimeout, setSilenceTimeout] = useState(10);
//   const [durationLimit, setDurationLimit] = useState(30);
//   const [emergencyFallback, setEmergencyFallback] = useState(false);
//   const [emergencyNumber, setEmergencyNumber] = useState("");
//   const [advancedOpen, setAdvancedOpen] = useState(true);
//   const [ringDuration, setRingDuration] = useState(30);

//   // POST-CALL EXTRACTION
//   const [extractionFields, setExtractionFields] = useState([]);
//   const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
//   const [extractionModel, setExtractionModel] = useState("gpt-4o-mini");
//   const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
//   const addFieldRef = useRef(null);
//   const extractionModelRef = useRef(null);
//   useClickOutside(addFieldRef, () => setShowAddFieldDropdown(false));
//   useClickOutside(extractionModelRef, () => setShowExtractionModelDropdown(false));

//   // WEBHOOKS
//   const [webhookUrl, setWebhookUrl] = useState("");
//   const [webhookHeaderName, setWebhookHeaderName] = useState("");
//   const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
//   const [webhookRetries, setWebhookRetries] = useState(0);
//   const [webhooks, setWebhooks] = useState([]);

//   // PROMPT VARIABLES
//   const [promptVars, setPromptVars] = useState([]);

//   // FUNCTIONS
//   const [functions, setFunctions] = useState([]);
//   const [functionSearch, setFunctionSearch] = useState("");
//   const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
//   const [activeModal, setActiveModal] = useState(null);
//   const functionDropdownRef = useRef(null);
//   useClickOutside(functionDropdownRef, () => setShowFunctionDropdown(false));

//   // SECTIONS (all collapsed by default)
//   const [openSections, setOpenSections] = useState({
//     functions: false, calendars: false, crm: false, knowledge: false,
//     speech: false, call: false, postcall: false, webhook: false, vars: false,
//   });
//   const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

//   // SAVE
//   const [isSaving, setIsSaving] = useState(false);
//   const [saveMessage, setSaveMessage] = useState("");
//   const [saveError, setSaveError] = useState("");
//   const [createdAgent, setCreatedAgent] = useState(null);

//   // ------------------------------------------------------------
//   // Webhook handlers
//   // ------------------------------------------------------------
//   const handleAddWebhook = () => {
//     if (!webhookUrl.trim()) return toast.error("Please enter a webhook URL");
//     const hasHeader = webhookHeaderName.trim() && webhookHeaderValue.trim();
//     setWebhooks((prev) => [
//       ...prev,
//       {
//         id: `wh-${Date.now()}`,
//         url: webhookUrl.trim(),
//         headers: hasHeader ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() } : {},
//         retries: webhookRetries,
//       },
//     ]);
//     setWebhookUrl("");
//     setWebhookHeaderName("");
//     setWebhookHeaderValue("");
//     setWebhookRetries(0);
//     toast.success("Webhook added successfully!");
//   };
//   const handleRemoveWebhook = (id) => setWebhooks((prev) => prev.filter((w) => w.id !== id));

//   // ------------------------------------------------------------
//   // Extraction handlers
//   // ------------------------------------------------------------
//   const handleAddExtractionField = (type) => {
//     setShowAddFieldDropdown(false);
//     setExtractionFields((prev) => [
//       ...prev,
//       {
//         id: `field-${Date.now()}`,
//         type,
//         name: `field_${prev.length + 1}`,
//         description: "",
//         choicesText: "",
//         examplesText: "",
//       },
//     ]);
//   };
//   const updateExtractionField = (id, patch) =>
//     setExtractionFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
//   const handleRemoveExtractionField = (id) =>
//     setExtractionFields((prev) => prev.filter((f) => f.id !== id));

//   const buildExtractionPayload = () =>
//     extractionFields.map((f) => {
//       const base = { name: f.name.trim(), description: (f.description || "").trim(), type: f.type };
//       if (f.type === "text") return { ...base, format_examples: splitList(f.examplesText) };
//       if (f.type === "selector") return { ...base, choices: splitList(f.choicesText) };
//       return base;
//     });

//   const handleCopyExtraction = () => {
//     navigator.clipboard.writeText(JSON.stringify(buildExtractionPayload(), null, 2));
//     toast.success("Copied to clipboard");
//   };

//   const handlePasteExtraction = async () => {
//     try {
//       const text = await navigator.clipboard.readText();
//       const parsed = JSON.parse(text);
//       if (!Array.isArray(parsed)) return toast.error("Invalid format");
//       const valid = EXTRACTION_FIELD_TYPES.map((t) => t.id);
//       setExtractionFields(
//         parsed
//           .filter((f) => f && valid.includes(f.type))
//           .map((f, i) => ({
//             id: `field-${Date.now()}-${i}`,
//             type: f.type,
//             name: f.name || `field_${i + 1}`,
//             description: f.description || "",
//             choicesText: (f.choices || []).join(", "),
//             examplesText: (f.format_examples || []).join(", "),
//           }))
//       );
//       toast.success("Pasted successfully");
//     } catch {
//       toast.error("Nothing to paste");
//     }
//   };

//   // ------------------------------------------------------------
//   // Function handlers
//   // ------------------------------------------------------------
//   const handleSelectFunctionType = (type) => {
//     setShowFunctionDropdown(false);
//     setActiveModal(type);
//   };
//   const handleAddFunction = (fn) => {
//     setFunctions((prev) => [...prev, fn]);
//     setActiveModal(null);
//     toast.success(`${fn.name} added successfully!`);
//   };
//   const handleRemoveFunction = (id) => setFunctions((prev) => prev.filter((fn) => fn.id !== id));

//   const filteredFunctions = functions.filter((fn) => {
//     const q = functionSearch.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       fn.name?.toLowerCase().includes(q) ||
//       fn.type?.toLowerCase().includes(q) ||
//       fn.description?.toLowerCase().includes(q)
//     );
//   });

//   // ============================================================
//   // TEST AGENT — SESSION API + LIVEKIT
//   // ============================================================
//   const [testStatus, setTestStatus] = useState("idle"); // idle | connecting | live | ending
//   const [testSession, setTestSession] = useState(null);
//   const [testReady, setTestReady] = useState(false);
//   const [testMuted, setTestMuted] = useState(false);
//   const [testError, setTestError] = useState("");
//   const [testTranscript, setTestTranscript] = useState([]);
//   const [agentSpeaking, setAgentSpeaking] = useState(false);
//   const [testElapsed, setTestElapsed] = useState(0);

//   const roomRef = useRef(null);
//   const sessionIdRef = useRef(null);
//   const pollRef = useRef(null);
//   const timerRef = useRef(null);
//   const audioContainerRef = useRef(null);
//   const transcriptEndRef = useRef(null);
//   const tearingDownRef = useRef(false);

//   const stopPolling = () => {
//     if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
//     if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
//   };

//   const teardownTest = async ({ deleteSession = true } = {}) => {
//     if (tearingDownRef.current) return;
//     tearingDownRef.current = true;
//     setTestStatus("ending");
//     stopPolling();

//     const room = roomRef.current;
//     roomRef.current = null;
//     if (room) {
//       try { await room.disconnect(); } catch (e) { console.error("LiveKit disconnect failed:", e); }
//     }
//     if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

//     const sessionId = sessionIdRef.current;
//     sessionIdRef.current = null;
//     if (deleteSession && sessionId) {
//       try {
//         await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//       } catch (error) {
//         console.error("Delete session failed:", error?.response?.data || error);
//       }
//     }

//     setTestSession(null);
//     setTestReady(false);
//     setTestMuted(false);
//     setAgentSpeaking(false);
//     setTestElapsed(0);
//     setTestStatus("idle");
//     tearingDownRef.current = false;
//   };

//   const pollSession = async () => {
//     const sessionId = sessionIdRef.current;
//     if (!sessionId) return;
//     try {
//       const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
//       const data = response.data || {};
//       setTestReady(Boolean(data.ready));
//       if (Array.isArray(data.transcript)) setTestTranscript(data.transcript);

//       const ended =
//         data.status === "ended" ||
//         ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
//       if (ended) {
//         toast.info("Test call ended.");
//         teardownTest({ deleteSession: false });
//       }
//     } catch (error) {
//       // The backend removes the session once the call finishes -> 404 means "ended".
//       if (error?.response?.status === 404) {
//         toast.info("Test call ended.");
//         teardownTest({ deleteSession: false });
//         return;
//       }
//       console.error("Poll session failed:", error?.response?.data || error);
//     }
//   };

//   const handleStartTest = async () => {
//     if (testStatus !== "idle" || showVoicePicker) return;

//     const agentId = createdAgent?.id || createdAgent?.agent_id || import.meta.env.VITE_TEST_AGENT_ID;
//     if (!agentId) {
//       toast.error("Please save the agent first, then start the test.");
//       return;
//     }

//     setTestError("");
//     setTestTranscript([]);
//     setTestStatus("connecting");

//     try {
//       // 1) Create session. `language` is intentionally omitted:
//       //    the backend validates it and derives it from the agent config.
//       const response = await axios.post(
//         `${config.BASE_URL}/sessions`,
//         {
//           agent_id: agentId,
//           caller_name: TEST_CALLER_NAME,
//           caller_number: TEST_CALLER_NUMBER,
//         },
//         { headers: getAuthHeaders() }
//       );
//       const data = response.data;
//       sessionIdRef.current = data.session_id;
//       setTestSession(data);

//       // 2) Join the LiveKit room
//       const room = new Room({ adaptiveStream: true, dynacast: true });
//       roomRef.current = room;

//       room.on(RoomEvent.TrackSubscribed, (track, publication) => {
//         if (track.kind !== Track.Kind.Audio) return;
//         const expected = data.tracks?.agent_audio || "voice-output";
//         if (publication?.trackName && publication.trackName !== expected) return;
//         const el = track.attach();
//         if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
//       });
//       room.on(RoomEvent.TrackUnsubscribed, (track) => {
//         track.detach().forEach((el) => el.remove());
//       });
//       room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
//         setAgentSpeaking(speakers.some((s) => !s.isLocal));
//       });
//       // Barge-in: the worker tells the client to stop / resume agent playback
//       room.on(RoomEvent.DataReceived, (payload, _participant, _kind, topic) => {
//         if (topic !== AUDIO_CONTROL_TOPIC) return;
//         const msg = new TextDecoder().decode(payload);
//         if (msg !== "stop" && msg !== "resume") return;
//         audioContainerRef.current?.querySelectorAll("audio").forEach((el) => {
//           el.muted = msg === "stop";
//         });
//       });
//       room.on(RoomEvent.Disconnected, () => {
//         if (!tearingDownRef.current && roomRef.current) teardownTest();
//       });

//       await room.connect(data.livekit.url, data.livekit.token);

//       // Publish the mic under the track name the backend worker expects
//       const micTrack = await createLocalAudioTrack({
//         echoCancellation: true,
//         noiseSuppression: false,
//         autoGainControl: false,
//       });
//       await room.localParticipant.publishTrack(micTrack, {
//         name: data.tracks?.microphone || "microphone",
//         source: Track.Source.Microphone,
//       });
//       try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

//       setTestStatus("live");

//       // 3) Poll session status + transcript, and run a call timer
//       pollSession();
//       pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
//       timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
//     } catch (error) {
//       console.error("Start test failed:", error?.response?.data || error);
//       const message = parseApiError(error, "Unable to start the test call.");
//       setTestError(message);
//       toast.error(message);
//       await teardownTest();
//     }
//   };

//   const handleEndTest = () => teardownTest();

//   const handleToggleMute = async () => {
//     const room = roomRef.current;
//     if (!room) return;
//     const nextMuted = !testMuted;
//     try {
//       await room.localParticipant.setMicrophoneEnabled(!nextMuted);
//       setTestMuted(nextMuted);
//     } catch (error) {
//       console.error("Toggle mic failed:", error);
//       toast.error("Unable to change microphone state.");
//     }
//   };

//   useEffect(() => {
//     transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
//   }, [testTranscript]);

//   // Clean up if the user leaves the page mid-call
//   useEffect(() => {
//     return () => {
//       stopPolling();
//       const room = roomRef.current;
//       roomRef.current = null;
//       if (room) room.disconnect();
//       const sessionId = sessionIdRef.current;
//       sessionIdRef.current = null;
//       if (sessionId) {
//         axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() }).catch(() => {});
//       }
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const formatElapsed = (total) => {
//     const m = String(Math.floor(total / 60)).padStart(2, "0");
//     const s = String(total % 60).padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   // Backend transcript items are { role, content, created_at, interrupted }
//   const normalizeTranscriptItem = (item) => {
//     if (typeof item === "string") return { role: "", text: item };
//     const role = String(item?.role || item?.speaker || item?.type || "").toLowerCase();
//     const text = item?.content || item?.text || item?.message || "";
//     return { role, text: typeof text === "string" ? text : JSON.stringify(text) };
//   };

//   // ------------------------------------------------------------
//   // Load catalog (languages / accents / voices)
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadCatalog = async () => {
//       setCatalogLoading(true);
//       setCatalogError("");
//       try {
//         const response = await axios.get(`${config.BASE_URL}/catalog`, { headers: getAuthHeaders() });
//         const data = response.data || {};
//         const next = {
//           languages: Array.isArray(data.languages) ? data.languages : [],
//           accents: Array.isArray(data.accents) ? data.accents : [],
//           voices: Array.isArray(data.voices) ? data.voices : [],
//         };
//         if (cancelled) return;
//         setCatalog(next);
//         if (next.languages.length)
//           setSelectedLanguage((cur) => (next.languages.some((i) => i.id === cur) ? cur : next.languages[0].id));
//         if (next.accents.length)
//           setAccent((cur) => (next.accents.some((i) => i.id === cur) ? cur : next.accents[0].id));
//         if (next.voices.length)
//           setVoice((cur) => (next.voices.some((i) => i.id === cur) ? cur : next.voices[0].id));
//       } catch (error) {
//         console.error("Failed to load catalog:", error?.response?.data || error);
//         if (!cancelled) setCatalogError(parseApiError(error, "Unable to load languages, accents and voices."));
//       } finally {
//         if (!cancelled) setCatalogLoading(false);
//       }
//     };
//     loadCatalog();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load LLM models (GET /models)
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadModels = async () => {
//       try {
//         const response = await axios.get(`${config.BASE_URL}/models`, { headers: getAuthHeaders() });
//         const list = Array.isArray(response.data?.models) ? response.data.models : [];
//         if (cancelled) return;
//         setModels(list);
//         if (list.length) setModel((cur) => (list.some((m) => m.id === cur) ? cur : list[0].id));
//         // The combined catalog is the canonical source of voice metadata.
//         // Model-specific lists restrict eligibility without overwriting it.
//       } catch (error) {
//         console.error("Failed to load models:", error?.response?.data || error);
//         if (!cancelled) toast.error("Unable to load models.");
//       }
//     };
//     loadModels();
//     return () => { cancelled = true; };
//   }, []);

//   // ------------------------------------------------------------
//   // Load knowledge bases
//   // ------------------------------------------------------------
//   useEffect(() => {
//     let cancelled = false;
//     const loadKnowledgeBases = async () => {
//       setKnowledgeBasesLoading(true);
//       try {
//         const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, { headers: getAuthHeaders() });
//         const items = Array.isArray(response.data?.items) ? response.data.items : [];
//         if (!cancelled) setKnowledgeBases(items);
//       } catch (error) {
//         console.error("Failed to load knowledge bases:", error);
//         if (!cancelled) setKnowledgeBases([]);
//       } finally {
//         if (!cancelled) setKnowledgeBasesLoading(false);
//       }
//     };
//     loadKnowledgeBases();
//     return () => { cancelled = true; };
//   }, []);

//   // Filter canonical catalog voices without treating auto as a spoken language.
//   const modelVoices = models.find((item) => item.id === model)?.voices;
//   const availableVoices = catalog.voices.filter((item) =>
//     (selectedLanguage === "auto" || item.languages?.includes(selectedLanguage)) &&
//     (!accent || String(item.accent || "").toLowerCase() === accent.toLowerCase()) &&
//     (!Array.isArray(modelVoices) || modelVoices.some((v) => v.id === item.id))
//   );
//   const availableVoiceIds = availableVoices.map((item) => item.id).join(",");
//   useEffect(() => {
//     const ids = availableVoiceIds ? availableVoiceIds.split(",") : [];
//     setVoice((current) => ids.includes(current) ? current : (ids[0] || ""));
//   }, [availableVoiceIds]);

//   // ============================================================
//   // SAVE  →  POST /agents
//   // ============================================================
//   const handleSaveAgent = async () => {
//     // Already created: the button now acts as "Done"
//     if (createdAgent) {
//       if (testStatus !== "idle") await teardownTest();
//       navigate("/agents");
//       return;
//     }

//     setSaveMessage("");
//     setSaveError("");

//     const trimmedName = agentName.trim();
//     if (!trimmedName || trimmedName === "Unnamed Agent") {
//       setSaveError("Please enter an agent name before saving.");
//       return;
//     }
//     if (!systemPrompt.trim()) {
//       setSaveError("Please write a system prompt before saving.");
//       return;
//     }
//     if (!getToken()) {
//       setSaveError("Authentication token not found. Please login again.");
//       navigate("/login", { replace: true });
//       return;
//     }
//     if (catalogLoading || catalogError || !availableVoices.some((item) => item.id === voice)) {
//       setSaveError("Please load the voice catalog and select an available voice before saving.");
//       return;
//     }
//     if (webhookUrl.trim()) {
//       setSaveError("You typed a webhook URL but did not click Add. Add it or clear the field.");
//       return;
//     }
//     if (extractionFields.some((f) => !f.name.trim())) {
//       setSaveError("Every post-call extraction field needs a name.");
//       return;
//     }
//     if (emergencyFallback && !emergencyNumber.trim()) {
//       setSaveError("Enter a phone number for the emergency fallback or turn it off.");
//       return;
//     }

//     try {
//       setIsSaving(true);

//       const voiceMeta = catalog.voices.find((item) => item.id === voice);
//       const selectedAccent = catalog.accents.find((item) => item.id === accent);
//       const modelMeta = models.find((m) => m.id === model);

//       // Calendar
//       const calendarIds = selectedCalendar ? [selectedCalendar] : [];

//       // CRM
//       const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;

//       // Webhooks
//       const webhookList = webhooks.map(({ id, ...w }) => ({
//         url: w.url,
//         method: "POST",
//         headers: w.headers || {},
//         retries: Math.max(0, Number(w.retries) || 0),
//         timeout_seconds: 10,
//       }));

//       // Prompt variables
//       const promptVariables = {};
//       promptVars.forEach(({ key, value }) => {
//         if (key.trim()) promptVariables[key.trim()] = value ?? "";
//       });

//       const payload = {
//         name: trimmedName,
//         status: "active",
//         ...(CLIENT_ID ? { client_id: CLIENT_ID } : {}),
//         timezone,

//         model: model ? { id: model, name: modelMeta?.id || model } : null,
//         voice: {
//           id: voiceMeta?.id || voice,
//           name: voiceMeta?.name || voice,
//           gender: (voiceMeta?.gender || "unknown").toLowerCase(),
//         },
//         memory: { enabled: memoryEnabled },
//         emotion: { enabled: emotionEnabled },
//         accent: {
//           country: selectedAccent?.label || accent,
//           language: langCode(selectedLanguage),
//           languages: selectedAccent?.languages?.length
//             ? selectedAccent.languages
//             : [selectedLanguage],
//         },
//         welcome_message: {
//           enabled: welcomeMode !== "Silent",
//           message: welcomeMode === "Silent" ? null : welcomeMessage,
//         },

//         // Backend reads system_prompt["content"]
//         system_prompt: { content: systemPrompt },

//         functions: functions.map((fn) => ({
//           type: BACKEND_FUNCTION_TYPE[fn.type] || fn.type,
//           name: fn.name,
//           description: fn.description || "",
//           enabled: fn.enabled !== false,
//           configuration: fn.configuration || {},
//         })),

//         calendar: {
//           enabled: calendarIds.length > 0,
//           calendar_id: calendarIds[0] || null,
//           calendar_ids: calendarIds,
//         },
//         crm_sync: {
//           enabled: Boolean(crmProvider),
//           provider: crmProvider,
//           connection_id: null,
//           sync_leads: Boolean(crmProvider),
//           configuration: {},
//         },
//         knowledge_base: {
//           enabled: selectedKnowledgeBaseIds.length > 0,
//           knowledge_base_ids: selectedKnowledgeBaseIds,
//         },

//         speech_settings: {
//           language: langCode(selectedLanguage),
//           speed: speechSpeed,
//           speech_speed: speechSpeed,
//           pitch: 0,
//           silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           transcription_language: transcriptionLanguage === "auto" ? null : langCode(transcriptionLanguage),
//           background_sound: backgroundSound === "none" ? null : backgroundSound,
//           interruption_sensitivity: interruptionSensitivity,
//           reminder_message: {
//             enabled: Boolean(reminderMessage.trim()),
//             message: reminderMessage.trim() || null,
//             max_reminders: Math.max(0, Number(reminderTimes) || 0),
//             interval_seconds: Math.max(1, Number(reminderSeconds) || 1),
//           },
//         },

//         call_settings: {
//           recording_enabled: true,
//           transcription_enabled: true,
//           voicemail_detection: voicemailDetection,
//           max_duration: { enabled: true, duration_minutes: durationLimit },
//           end_call_on_silence: {
//             enabled: endOnSilence,
//             timeout_seconds: endOnSilence ? silenceTimeout : null,
//           },
//           emergency_fallback: {
//             enabled: emergencyFallback,
//             phone_number: emergencyFallback ? emergencyNumber.trim() : null,
//           },
//           fallback: {
//             enabled: true,
//             message: "Sorry, I am unable to help with that right now. Please try again later.",
//           },
//           advanced: { ring_duration_seconds: ringDuration },
//         },

//         post_call_data_extraction: {
//           model: extractionModel,
//           fields: buildExtractionPayload(),
//         },

//         webhook_settings: {
//           enabled: webhookList.length > 0,
//           webhooks: webhookList,
//           events: ["call_started", "call_ended"],
//           configuration: webhookList[0] || {
//             url: null, method: "POST", headers: {}, retries: 0, timeout_seconds: 10,
//           },
//         },

//         prompt_variables: promptVariables,
//         metadata: { temperature },
//       };

//       const response = await axios.post(`${config.BASE_URL}/agents`, payload, { headers: getAuthHeaders() });

//       setCreatedAgent(response.data);
//       setSaveMessage("Agent created. You can now run Start Test, then click Done.");
//       localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

//       // Stay on this page so the Test Agent panel can be used.
//       toast.success("Agent created successfully!", { position: "top-right", autoClose: 1800 });
//     } catch (error) {
//       console.error("Create Agent API failed:", {
//         status: error?.response?.status,
//         response: error?.response?.data,
//       });
//       const apiError = parseApiError(error, "Unable to create the agent. Please try again.");
//       setSaveError(apiError);
//       toast.error(apiError);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const currentVoice = catalog.voices.find((item) => item.id === voice);
//   const voiceLabel = currentVoice?.name || "Select voice";
//   const accentLabel = catalog.accents.find((item) => item.id === accent)?.label || accent;

//   // ============================================================
//   // RENDER
//   // ============================================================
//   return (
//     <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-zinc-100 text-zinc-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
//       <style>{`
//         .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
//         .thin-scroll::-webkit-scrollbar-track { background: transparent; }
//         .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
//         .thin-scroll { scrollbar-width: thin; }
//       `}</style>

//       {/* TOP BAR */}
//       <div className="z-20 shrink-0 border-b border-black/[0.06] bg-zinc-100/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#09090B]/95">
//         <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
//           <div className="flex min-w-0 items-center gap-3">
//             <button
//               onClick={() => navigate("/agents")}
//               className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//             >
//               <ArrowLeft size={14} /> Back
//             </button>

//             <div className="min-w-0">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
//                 {isEditingName && !createdAgent ? (
//                   <input
//                     autoFocus
//                     value={agentName}
//                     onChange={(e) => setAgentName(e.target.value)}
//                     onBlur={() => setIsEditingName(false)}
//                     onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
//                     className="bg-transparent text-sm font-semibold outline-none"
//                   />
//                 ) : (
//                   <span className="text-sm font-semibold">{agentName}</span>
//                 )}
//                 <HelpCircle size={13} className="text-zinc-400" />
//                 {!createdAgent && (
//                   <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
//                     <Pencil size={13} />
//                   </button>
//                 )}
//               </div>
//               <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
//                 <span>{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : "Not saved yet"}</span>
//                 {createdAgent?.id && (
//                   <button onClick={() => { navigator.clipboard.writeText(createdAgent.id); toast.success("Agent ID copied"); }}>
//                     <Copy size={11} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="flex shrink-0 flex-col items-end gap-1">
//             <div className="flex items-center gap-2">
//               <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
//               <button
//                 onClick={handleSaveAgent}
//                 disabled={isSaving}
//                 className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
//               >
//                 {isSaving ? "Saving..." : createdAgent ? "Done" : "Save"}
//               </button>
//             </div>
//             <div className="max-w-[420px] text-right text-[10px]">
//               {saveError ? (
//                 <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
//               ) : saveMessage ? (
//                 <span className="text-emerald-500">{saveMessage}</span>
//               ) : null}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 3-COLUMN */}
//       <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-4 sm:p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)_minmax(320px,0.85fr)]">
//         {/* LEFT */}
//         <div className="thin-scroll flex h-full min-h-0 flex-col gap-3 overflow-y-auto pr-2 pb-4">
//           <div className="flex flex-wrap items-center gap-2">
//             {/* Model */}
//             <div className="relative flex items-center gap-1">
//               <button onClick={() => setShowModelPicker((v) => !v)} className={pillBtn}>
//                 <span className="max-w-[160px] truncate">{model || "Select model"}</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               <button
//                 onClick={() => setShowProviderSettings((v) => !v)}
//                 className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
//                   showProviderSettings
//                     ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
//                     : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
//                 }`}
//               >
//                 <SlidersHorizontal size={12} />
//               </button>
//               {showModelPicker && (
//                 <ModelDropdown
//                   models={models}
//                   current={model}
//                   onSelect={(id) => {
//                     setModel(id);
//                     setShowModelPicker(false);

//                   }}
//                   onClose={() => setShowModelPicker(false)}
//                 />
//               )}
//               {showProviderSettings && (
//                 <AIProviderSettings
//                   temperature={temperature}
//                   onTemperatureChange={setTemperature}
//                   onClose={() => setShowProviderSettings(false)}
//                 />
//               )}
//             </div>

//             {/* Voice */}
//             <div className="relative flex items-center gap-1">
//               <button onClick={() => setShowVoicePicker(true)} disabled={testStatus !== "idle"} className={`${pillBtn} disabled:opacity-50`}>
//                 <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-slate-900">
//                   {String(voiceLabel)[0]?.toUpperCase()}
//                 </span>
//                 <span>{voiceLabel}</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//             </div>

//             {/* Memory */}
//             <div className="relative">
//               <button onClick={() => setShowMemoryMenu((v) => !v)} className={pillBtn}>
//                 <span>Memory</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showMemoryMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
//                   onClose={() => setShowMemoryMenu(false)}
//                   selected={memoryEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Emotion */}
//             <div className="relative">
//               <button onClick={() => setShowEmotionMenu((v) => !v)} className={pillBtn}>
//                 <span>Emotion</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showEmotionMenu && (
//                 <ToggleMenu
//                   onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
//                   onClose={() => setShowEmotionMenu(false)}
//                   selected={emotionEnabled ? "Enable" : "Disable"}
//                 />
//               )}
//             </div>

//             {/* Accent */}
//             <div className="relative">
//               <button onClick={() => setShowAccentPanel((v) => !v)} className={pillBtn}>
//                 <span>Accent</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//                 <span className="text-zinc-500">{String(accentLabel)[0]}.</span>
//                 <ChevronDown size={11} className="text-zinc-400" />
//               </button>
//               {showAccentPanel && (
//                 <AccentPanel
//                   accents={catalog.accents}
//                   languages={catalog.languages}
//                   current={accent}
//                   selectedLanguage={selectedLanguage}
//                   onSelect={(accentId) => {
//                     setAccent(accentId);
//                     const chosen = catalog.accents.find((item) => item.id === accentId);
//                     if (selectedLanguage !== "auto" && chosen?.languages?.length && !chosen.languages.includes(selectedLanguage)) {
//                       setSelectedLanguage(chosen.languages[0]);
//                     }
//                   }}
//                   onLanguageSelect={setSelectedLanguage}
//                   loading={catalogLoading}
//                   onClose={() => setShowAccentPanel(false)}
//                 />
//               )}
//             </div>
//           </div>

//           {/* Welcome Message */}
//           <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <button onClick={() => setWelcomeOpen((v) => !v)} className="flex w-full items-center justify-between px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <MessageSquare size={12} className="text-zinc-500" />
//                 <span className="text-xs font-medium">Welcome Message</span>
//               </div>
//               {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//             </button>
//             {welcomeOpen && (
//               <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//                 <select
//                   value={welcomeMode}
//                   onChange={(e) => setWelcomeMode(e.target.value)}
//                   className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 >
//                   <option>User speaks first</option>
//                   <option>Agent speaks first</option>
//                   <option>Silent</option>
//                 </select>
//                 <textarea
//                   value={welcomeMessage}
//                   onChange={(e) => setWelcomeMessage(e.target.value)}
//                   rows={3}
//                   disabled={welcomeMode === "Silent"}
//                   placeholder="Enter the welcome message..."
//                   className="mt-3 w-full resize-y rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
//                 />
//               </div>
//             )}
//           </div>

//           {/* System Prompt */}
//           <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//             <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.06]">
//               <div className="flex items-center gap-2">
//                 <div className="flex items-center gap-1">
//                   <span className="h-2 w-2 rounded-full bg-red-400" />
//                   <span className="h-2 w-2 rounded-full bg-amber-400" />
//                   <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 </div>
//                 <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
//                 <HelpCircle size={11} className="text-zinc-400" />
//               </div>
//               <div className="flex items-center gap-1.5">
//                 <div className="relative">
//                   <button
//                     onClick={() => setShowTimezonePicker((v) => !v)}
//                     className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
//                   >
//                     <Clock size={10} /> {timezone} <ChevronDown size={10} />
//                   </button>
//                   {showTimezonePicker && (
//                     <TimezonePicker current={timezone} onSelect={setTimezone} onClose={() => setShowTimezonePicker(false)} />
//                   )}
//                 </div>
//                 <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   <span className="text-cyan-500">✱</span> ≈{Math.ceil(systemPrompt.length / 4)} tokens
//                 </span>
//                 <span className="rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
//                   {"{var}"} for variables
//                 </span>
//               </div>
//             </div>
//             <textarea
//               value={systemPrompt}
//               onChange={(e) => setSystemPrompt(e.target.value)}
//               placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
//               className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//             />
//           </div>
//         </div>

//         {/* MIDDLE */}
//         <div className="thin-scroll h-full min-h-0 space-y-2.5 overflow-y-auto pr-2 pb-4">
//           {/* FUNCTIONS */}
//           <Section icon={Braces} title="Functions" badge={String(functions.length)} open={openSections.functions} onToggle={() => toggleSection("functions")}>
//             <div className="relative mb-3" ref={functionDropdownRef}>
//               <button type="button" onClick={() => setShowFunctionDropdown((v) => !v)} className={btnPrimary}>
//                 <Plus size={12} />
//                 Add Function
//                 <ChevronDown size={12} className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`} />
//               </button>

//               <AnimatePresence>
//                 {showFunctionDropdown && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -6, scale: 0.98 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: -4, scale: 0.98 }}
//                     transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                     className="absolute left-0 top-full z-50 mt-2 w-[320px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] dark:border-white/[0.08] dark:bg-[#161618]"
//                   >
//                     {FUNCTION_OPTIONS.map((option, index) => {
//                       const Icon = option.icon;
//                       return (
//                         <button
//                           key={option.id}
//                           type="button"
//                           onClick={() => handleSelectFunctionType(option.id)}
//                           className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                             index !== FUNCTION_OPTIONS.length - 1 ? "border-b border-black/[0.05] dark:border-white/[0.05]" : ""
//                           }`}
//                         >
//                           <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
//                             <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
//                           </div>
//                           <div className="min-w-0 flex-1">
//                             <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">{option.title}</p>
//                             <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{option.description}</p>
//                           </div>
//                         </button>
//                       );
//                     })}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

//             <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
//               <Search size={13} className="shrink-0 text-zinc-500" />
//               <input
//                 type="text"
//                 value={functionSearch}
//                 onChange={(e) => setFunctionSearch(e.target.value)}
//                 placeholder="Search functions..."
//                 className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
//               />
//               {functionSearch && (
//                 <button type="button" onClick={() => setFunctionSearch("")} className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300">
//                   <X size={12} />
//                 </button>
//               )}
//             </div>

//             {functions.length === 0 ? (
//               <EmptyBox>No functions available yet.</EmptyBox>
//             ) : filteredFunctions.length === 0 ? (
//               <EmptyBox>
//                 No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
//               </EmptyBox>
//             ) : (
//               <div className="space-y-2">
//                 {filteredFunctions.map((fn) => (
//                   <div key={fn.id} className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{fn.name}</p>
//                       <p className="text-[10px] text-zinc-500">{fn.type}</p>
//                     </div>
//                     <button onClick={() => handleRemoveFunction(fn.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* CALENDARS */}
//           <Section icon={Calendar} title="Calendars" open={openSections.calendars} onToggle={() => toggleSection("calendars")}>
//             <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//               <Globe size={12} className="text-zinc-500" />
//               Calendar Time Zone
//               <HelpCircle size={11} className="text-zinc-400" />
//             </p>
//             <select value={calendarTimezone} onChange={(e) => setCalendarTimezone(e.target.value)} className={`${inputCls} mb-3`}>
//               {TIMEZONES.map((tz) => (<option key={tz} value={tz}>{tz}</option>))}
//             </select>

//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Select a calendar integration. Only one can be active at a time.
//             </p>

//             <div className="space-y-2">
//               <RadioOption label="GoHighLevel (GHL)" sub="GoHighLevel / Lead Connector calendar" name="calendar" value="ghl" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//               <RadioOption label="Cal.com" sub="Cal.com appointment scheduling" name="calendar" value="calcom" selected={selectedCalendar} onSelect={setSelectedCalendar} />
//             </div>
//             {selectedCalendar && (
//               <button type="button" onClick={() => setSelectedCalendar("")} className="mt-2 text-[11px] text-zinc-500 underline">
//                 Clear selection
//               </button>
//             )}
//           </Section>

//           {/* CRM SYNC */}
//           <Section icon={RefreshCw} title="CRM Sync" badge="Connect a CRM to sync leads" open={openSections.crm} onToggle={() => toggleSection("crm")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Pick the CRM that should receive leads from this agent. Only one provider can be selected.
//             </p>
//             <div className="space-y-2">
//               <ToggleRow label="Salesforce" sub="Sync leads to Salesforce" badge="NOT CONNECTED" value={salesforce} onChange={(v) => { setSalesforce(v); if (v) setGohighlevel(false); }} />
//               <ToggleRow label="GoHighLevel" sub="Sync leads to GoHighLevel / Lead Connector" badge="NOT CONNECTED" value={gohighlevel} onChange={(v) => { setGohighlevel(v); if (v) setSalesforce(false); }} />
//             </div>
//           </Section>

//           {/* KNOWLEDGE BASE */}
//           <Section icon={BookOpen} title="Knowledge Base" open={openSections.knowledge} onToggle={() => toggleSection("knowledge")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">Select a knowledge base for this agent</p>
//             <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
//               <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
//               {knowledgeBasesLoading ? (
//                 <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
//               ) : knowledgeBases.length === 0 ? (
//                 <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
//               ) : (
//                 <div className="max-h-48 space-y-2 overflow-y-auto">
//                   {knowledgeBases.map((kb) => (
//                     <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
//                       <input
//                         type="checkbox"
//                         checked={selectedKnowledgeBaseIds.includes(kb.id)}
//                         onChange={(e) =>
//                           setSelectedKnowledgeBaseIds((cur) => (e.target.checked ? [...cur, kb.id] : cur.filter((id) => id !== kb.id)))
//                         }
//                         className="mt-0.5 accent-cyan-500"
//                       />
//                       <span className="min-w-0 flex-1">
//                         <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
//                         <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               )}
//               <button type="button" onClick={() => navigate("/knowledge-base")} className={btnGhost}>
//                 <ExternalLink size={13} /> Manage Knowledge Bases
//               </button>
//             </div>
//           </Section>

//           {/* SPEECH SETTINGS */}
//           <Section icon={Mic2} title="Speech Settings" open={openSections.speech} onToggle={() => toggleSection("speech")}>
//             <Label>Transcription Language</Label>
//             <select value={transcriptionLanguage} onChange={(e) => setTranscriptionLanguage(e.target.value)} className={`${inputCls} mb-4`}>
//               <option value="auto">Auto-detect (default)</option>
//               {catalog.languages.filter((language) => language.id !== "auto").map((language) => (
//                 <option key={language.id} value={language.id}>{language.label}</option>
//               ))}
//             </select>

//             <Label>Background Sound</Label>
//             <select value={backgroundSound} onChange={(e) => setBackgroundSound(e.target.value)} className={`${inputCls} mb-4 capitalize`}>
//               {BACKGROUND_SOUNDS.map((s) => (<option key={s} value={s}>{s}</option>))}
//             </select>

//             <SliderRow label="Interruption Sensitivity" value={interruptionSensitivity} min={0} max={1} step={0.1} display={interruptionSensitivity.toFixed(1)} onChange={setInterruptionSensitivity} />
//             <SliderRow label="Speech Speed" value={speechSpeed} min={0.5} max={2} step={0.1} display={speechSpeed.toFixed(1)} onChange={setSpeechSpeed} />

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Reminder Message Frequency</p>
//               <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Control how often AI sends a reminder message.</p>

//               <div className="mt-4 flex items-center gap-3">
//                 <input type="number" min="1" value={reminderSeconds} onChange={(e) => setReminderSeconds(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>
//                 <input type="number" min="0" value={reminderTimes} onChange={(e) => setReminderTimes(Number(e.target.value))} className={`${inputCls} !w-[70px]`} />
//                 <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
//               </div>

//               <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Reminder Message</p>
//               <textarea value={reminderMessage} onChange={(e) => setReminderMessage(e.target.value)} placeholder="Enter reminder message..." rows={4} className={textareaCls} />
//             </div>
//           </Section>

//           {/* CALL SETTINGS */}
//           <Section icon={Phone} title="Call Settings" open={openSections.call} onToggle={() => toggleSection("call")}>
//             <SwitchCard title="Voicemail detection" sub="Detect and handle voicemail automatically." value={voicemailDetection} onChange={setVoicemailDetection} />

//             <SwitchCard title="End call on silence" sub="End call when prolonged silence is detected." value={endOnSilence} onChange={setEndOnSilence}>
//               {endOnSilence && (
//                 <SliderRow label="Silence timeout" value={silenceTimeout} min={5} max={30} step={1} display={`${silenceTimeout} s`} onChange={setSilenceTimeout} integer />
//               )}
//             </SwitchCard>

//             <div className={`mb-2 ${cardCls}`}>
//               <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Max duration</p>
//               <p className="mb-3 mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Set a maximum call duration.</p>
//               <SliderRow label="Duration limit" value={durationLimit} min={5} max={60} step={1} display={`${durationLimit} min`} onChange={setDurationLimit} integer />
//             </div>

//             <SwitchCard title="Emergency fallback" sub="Transfer the call to a backup number on failure." value={emergencyFallback} onChange={setEmergencyFallback}>
//               {emergencyFallback && (
//                 <input value={emergencyNumber} onChange={(e) => setEmergencyNumber(e.target.value)} placeholder="+919876543210" className={inputCls} />
//               )}
//             </SwitchCard>

//             <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <button type="button" onClick={() => setAdvancedOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3">
//                 <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
//                   Advanced <HelpCircle size={11} className="text-zinc-400" />
//                 </span>
//                 {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
//               </button>
//               {advancedOpen && (
//                 <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
//                   <SliderRow label="Ring duration" value={ringDuration} min={5} max={60} step={1} display={`${ringDuration} s`} onChange={setRingDuration} integer />
//                 </div>
//               )}
//             </div>
//           </Section>

//           {/* POST-CALL DATA EXTRACTION */}
//           <Section icon={BarChart3} title="Post-Call Data Extraction" open={openSections.postcall} onToggle={() => toggleSection("postcall")}>
//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <div className="flex items-start justify-between gap-3">
//                 <div className="min-w-0 flex-1">
//                   <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Post Call Data Retrieval</p>
//                   <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Define the information you need to extract from the call.</p>
//                 </div>
//                 <div className="flex shrink-0 items-center gap-2">
//                   <button type="button" onClick={handleCopyExtraction} className={btnGhost}><ClipboardCopy size={12} />Copy</button>
//                   <button type="button" onClick={handlePasteExtraction} className={btnGhost}><ClipboardPaste size={12} />Paste</button>
//                 </div>
//               </div>

//               {extractionFields.length === 0 ? (
//                 <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">No fields yet. Add one below.</p>
//               ) : (
//                 <div className="mt-4 space-y-2">
//                   {extractionFields.map((field) => {
//                     const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
//                     const TypeIcon = typeMeta?.icon || Equal;
//                     return (
//                       <div key={field.id} className="space-y-2 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                         <div className="flex items-center gap-2">
//                           <TypeIcon size={13} className="shrink-0 text-zinc-500" />
//                           <input
//                             value={field.name}
//                             maxLength={100}
//                             onChange={(e) => updateExtractionField(field.id, { name: e.target.value })}
//                             className="min-w-0 flex-1 bg-transparent text-[12px] font-medium text-zinc-800 outline-none dark:text-zinc-200"
//                           />
//                           <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-zinc-400">{typeMeta?.label}</span>
//                           <button type="button" onClick={() => handleRemoveExtractionField(field.id)} className="shrink-0 rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                             <Trash2 size={12} />
//                           </button>
//                         </div>
//                         <input
//                           value={field.description}
//                           maxLength={500}
//                           onChange={(e) => updateExtractionField(field.id, { description: e.target.value })}
//                           placeholder="Description"
//                           className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                         />
//                         {field.type === "selector" && (
//                           <input
//                             value={field.choicesText}
//                             onChange={(e) => updateExtractionField(field.id, { choicesText: e.target.value })}
//                             placeholder="Choices, comma separated (e.g. Cardiology, Neurology)"
//                             className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                           />
//                         )}
//                         {field.type === "text" && (
//                           <input
//                             value={field.examplesText}
//                             onChange={(e) => updateExtractionField(field.id, { examplesText: e.target.value })}
//                             placeholder="Format examples, comma separated (optional)"
//                             className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
//                           />
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}

//               <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
//                 <div className="relative" ref={addFieldRef}>
//                   <button type="button" onClick={() => setShowAddFieldDropdown((v) => !v)} className={btnGhost}>
//                     <Plus size={12} />Add
//                   </button>
//                   <AnimatePresence>
//                     {showAddFieldDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_FIELD_TYPES.map((type) => {
//                           const Icon = type.icon;
//                           return (
//                             <button key={type.id} type="button" onClick={() => handleAddExtractionField(type.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]">
//                               <Icon size={14} className="text-zinc-500" />
//                               {type.label}
//                             </button>
//                           );
//                         })}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>

//                 <div className="relative" ref={extractionModelRef}>
//                   <button type="button" onClick={() => setShowExtractionModelDropdown((v) => !v)} className={btnGhost}>
//                     <SlidersHorizontal size={12} className="text-zinc-500" />
//                     {extractionModel}
//                     <ChevronDown size={12} className="text-zinc-400" />
//                   </button>
//                   <AnimatePresence>
//                     {showExtractionModelDropdown && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 6, scale: 0.98 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 4, scale: 0.98 }}
//                         transition={{ type: "spring", stiffness: 400, damping: 28 }}
//                         className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
//                       >
//                         {EXTRACTION_MODELS.map((m) => (
//                           <button
//                             key={m}
//                             type="button"
//                             onClick={() => { setExtractionModel(m); setShowExtractionModelDropdown(false); }}
//                             className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
//                               extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
//                             }`}
//                           >
//                             {m}
//                             {extractionModel === m && <Check size={13} className="text-cyan-500" />}
//                           </button>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </div>
//             </div>
//           </Section>

//           {/* WEBHOOK SETTINGS */}
//           <Section icon={Webhook} title="Webhook Settings" open={openSections.webhook} onToggle={() => toggleSection("webhook")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Add webhook URLs to receive event notifications when calls are completed.
//             </p>

//             <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
//               <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="Enter webhook URL" className={inputCls} />
//               <div className="mt-3 grid grid-cols-2 gap-3">
//                 <input type="text" value={webhookHeaderName} onChange={(e) => setWebhookHeaderName(e.target.value)} placeholder="Header name" className={inputCls} />
//                 <input type="text" value={webhookHeaderValue} onChange={(e) => setWebhookHeaderValue(e.target.value)} placeholder="Header value" className={inputCls} />
//               </div>
//               <div className="mt-3 flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
//                   <input type="number" min="0" value={webhookRetries} onChange={(e) => setWebhookRetries(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
//                 </div>
//                 <button type="button" onClick={handleAddWebhook} className={`${btnPrimary} !px-4 !py-2.5 !text-[13px]`}>
//                   <Plus size={13} />Add
//                 </button>
//               </div>
//             </div>

//             {webhooks.length === 0 ? (
//               <div className="mt-3"><EmptyBox>No webhooks added yet. Add a URL above to get started.</EmptyBox></div>
//             ) : (
//               <div className="mt-3 space-y-2">
//                 {webhooks.map((wh) => (
//                   <div key={wh.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{wh.url}</p>
//                       <p className="mt-0.5 text-[10px] text-zinc-500">
//                         {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
//                         Retries: {wh.retries}
//                       </p>
//                     </div>
//                     <button type="button" onClick={() => handleRemoveWebhook(wh.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Section>

//           {/* PROMPT VARIABLES */}
//           <Section icon={Variable} title="Prompt Variables" badge={String(promptVars.length)} open={openSections.vars} onToggle={() => toggleSection("vars")}>
//             <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Use these in the system prompt as {"{key}"}, e.g. {"{hospital_name}"}.
//             </p>
//             <div className="space-y-2">
//               {promptVars.map((v, i) => (
//                 <div key={i} className="flex items-center gap-2">
//                   <input
//                     value={v.key}
//                     onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
//                     placeholder="key"
//                     className={`${inputCls} !w-[40%]`}
//                   />
//                   <input
//                     value={v.value}
//                     onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
//                     placeholder="value"
//                     className={inputCls}
//                   />
//                   <button type="button" onClick={() => setPromptVars((prev) => prev.filter((_, idx) => idx !== i))} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
//                     <Trash2 size={13} />
//                   </button>
//                 </div>
//               ))}
//             </div>
//             <button type="button" onClick={() => setPromptVars((prev) => [...prev, { key: "", value: "" }])} className={`${btnGhost} mt-3`}>
//               <Plus size={12} />Add variable
//             </button>
//           </Section>
//         </div>

//         {/* RIGHT — TEST AGENT */}
//         <div className="thin-scroll flex h-full min-h-0 flex-col overflow-y-auto rounded-xl border border-black/[0.06] bg-white pb-4 dark:border-white/[0.08] dark:bg-[#101012]">
//           <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//             <div className="flex items-center gap-2">
//               <Mic size={13} className="text-cyan-500" />
//               <span className="text-xs font-semibold">Test Agent</span>
//             </div>
//             {testStatus === "live" && (
//               <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
//                 <span className="relative flex h-2 w-2">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
//                   <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
//                 </span>
//                 {formatElapsed(testElapsed)}
//               </div>
//             )}
//           </div>

//           <div ref={audioContainerRef} className="hidden" />

//           {testStatus === "idle" ? (
//             <div className="flex flex-col items-center px-5 py-10 text-center">
//               <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/[0.03]">
//                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                   <Mic size={22} className="text-cyan-500" />
//                 </div>
//               </div>
//               <h4 className="mt-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Test your agent</h4>
//               <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">Run a live call to test your agent's voice, prompt, and functions.</p>

//               {!createdAgent && (
//                 <p className="mt-3 text-[11px] text-amber-500">Save the agent first to enable testing.</p>
//               )}

//               <div className="mt-5 flex w-full items-start gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] px-3 py-2.5 text-left">
//                 <HelpCircle size={12} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
//                 <p className="text-[11px] leading-relaxed text-cyan-700 dark:text-cyan-300">Please note memory is not supported in Webcall.</p>
//               </div>

//               {testError && (
//                 <p className="mt-3 w-full whitespace-pre-wrap rounded-lg border border-red-500/20 bg-red-500/[0.05] px-3 py-2 text-left text-[11px] text-red-500">
//                   {testError}
//                 </p>
//               )}

//               <button type="button" onClick={handleStartTest} className={`${btnPrimary} mt-5 !px-6 !py-2.5`}>
//                 <Mic size={13} /> Start Test
//               </button>
//             </div>
//           ) : (
//             <div className="flex min-h-0 flex-1 flex-col px-5 py-6">
//               <div className="flex flex-col items-center text-center">
//                 <div
//                   className={`relative flex h-24 w-24 items-center justify-center rounded-full border bg-cyan-500/[0.03] transition ${
//                     agentSpeaking ? "border-cyan-500/60 shadow-[0_0_30px_rgba(6,182,212,0.35)]" : "border-cyan-500/20"
//                   }`}
//                 >
//                   {agentSpeaking && <span className="absolute inset-0 animate-ping rounded-full border border-cyan-500/30" />}
//                   <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
//                     {testMuted ? <MicOff size={22} className="text-red-500" /> : <Mic size={22} className="text-cyan-500" />}
//                   </div>
//                 </div>
//                 <h4 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
//                   {testStatus === "connecting"
//                     ? "Connecting..."
//                     : testStatus === "ending"
//                       ? "Ending call..."
//                       : !testReady
//                         ? "Waiting for agent..."
//                         : agentSpeaking
//                           ? "Agent is speaking"
//                           : testMuted
//                             ? "Microphone muted"
//                             : "Listening..."}
//                 </h4>
//                 {testSession?.session_id && (
//                   <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
//                 )}
//               </div>

//               <div className="mt-5 flex min-h-[160px] flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
//                 <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
//                   Live Transcript
//                 </div>
//                 <div className="thin-scroll flex-1 space-y-2 overflow-y-auto p-3">
//                   {testTranscript.length === 0 ? (
//                     <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
//                   ) : (
//                     testTranscript.map((raw, index) => {
//                       const item = normalizeTranscriptItem(raw);
//                       const isAgent = ["agent", "assistant", "ai", "bot"].includes(item.role);
//                       return (
//                         <div key={index} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
//                           <div
//                             className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug ${
//                               isAgent
//                                 ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
//                                 : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
//                             }`}
//                           >
//                             {item.text}
//                           </div>
//                         </div>
//                       );
//                     })
//                   )}
//                   <div ref={transcriptEndRef} />
//                 </div>
//               </div>

//               <div className="mt-4 flex items-center justify-center gap-3">
//                 <button
//                   type="button"
//                   onClick={handleToggleMute}
//                   disabled={testStatus !== "live"}
//                   className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
//                     testMuted
//                       ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
//                       : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
//                   }`}
//                 >
//                   {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
//                   {testMuted ? "Unmute" : "Mute"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleEndTest}
//                   disabled={testStatus === "ending"}
//                   className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
//                 >
//                   <PhoneOff size={13} /> End Call
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MODALS */}
//       {activeModal === "end_call" && <EndCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "transfer_call" && <TransferCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "press_digit" && <IVRModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
//       {activeModal === "custom_function" && <CustomFunctionModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}

//       {showVoicePicker && (
//         <VoicePickerModal
//           current={voice}
//           voices={availableVoices}
//           loading={catalogLoading}
//           error={catalogError}
//           onClose={() => setShowVoicePicker(false)}
//           onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
//         />
//       )}
//     </div>
//   );
// }

// // ============================================================
// // FUNCTION MODALS
// // Each modal produces: { id, name, type (UI type), description, enabled, configuration }
// // `configuration` contains ONLY keys accepted by the backend config schemas.
// // ============================================================

// const modalInput =
//   "h-10 w-full rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50";
// const modalTextarea =
//   "w-full resize-none rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 py-2.5 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50";

// function ModalShell({ title, subtitle, onClose, onSave, saveLabel = "Add Function", maxWidth = "max-w-[560px]", children }) {
//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
//       <div className={`flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181b] shadow-2xl`}>
//         <div className="flex items-start justify-between border-b border-white/[0.08] px-5 py-4">
//           <div>
//             <h2 className="text-[18px] font-semibold text-zinc-100">{title}</h2>
//             {subtitle && <p className="mt-1 text-[12px] text-zinc-400">{subtitle}</p>}
//           </div>
//           <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-200">×</button>
//         </div>
//         <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
//         <div className="flex justify-end gap-2 border-t border-white/[0.08] px-5 py-3.5">
//           <button onClick={onClose} className="rounded-lg border border-white/[0.08] px-4 py-2 text-[13px] text-zinc-400 hover:bg-white/[0.05]">Cancel</button>
//           <button onClick={onSave} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-slate-950 hover:bg-cyan-400">{saveLabel}</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MField({ label, required, children }) {
//   return (
//     <div>
//       <label className="mb-2 block text-[12px] font-semibold text-zinc-300">
//         {label} {required && <span className="text-red-400">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// function EndCallModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("end_call");
//   const [description, setDescription] = useState("");
//   const [executionMessage, setExecutionMessage] = useState("");

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (!description.trim()) return toast.error("Please enter a description.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "end_call",
//       description: description.trim(),
//       enabled: true,
//       configuration: executionMessage.trim() ? { execution_message: executionMessage.trim() } : {},
//     });
//   };

//   return (
//     <ModalShell title="End Call" subtitle="Define when the agent should end the call." onClose={onClose} onSave={handleSave}>
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className={`${modalTextarea} min-h-[106px]`} />
//       </MField>
//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// function TransferCallModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("transfer_call");
//   const [description, setDescription] = useState("Transfer the call to a human agent");
//   const [executionMessage, setExecutionMessage] = useState("");
//   const [transferMode, setTransferMode] = useState("cold_transfer");
//   const [transferTo, setTransferTo] = useState("static");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
//   const [prompt, setPrompt] = useState("");
//   const [onHoldMusic, setOnHoldMusic] = useState(true);

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (transferTo === "static") {
//       if (!phoneNumber.trim()) return toast.error("Please enter a phone number.");
//       if (!/^\d{6,15}$/.test(phoneNumber)) return toast.error("Enter a valid phone number (digits only).");
//     }
//     if (transferTo === "dynamic" && !prompt.trim()) return toast.error("Please enter a prompt.");

//     // TransferCallConfig has no `prompt` field, so for dynamic transfers the
//     // instruction is appended to the function description the LLM reads.
//     const finalDescription =
//       transferTo === "dynamic"
//         ? `${description.trim()}\n\nDynamic transfer instruction: ${prompt.trim()}`.slice(0, 1000)
//         : description.trim();

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "transfer_call",
//       description: finalDescription,
//       enabled: true,
//       configuration: {
//         on_hold_music: onHoldMusic,
//         execution_message: executionMessage.trim() || null,
//         transfer_mode: transferMode,
//         transfer_to: transferTo,
//         country_code: selectedCountry.code,
//         ...(transferTo === "static" ? { phone_number: phoneNumber } : {}),
//       },
//     });
//   };

//   const segBtn = (active) =>
//     `rounded-md px-4 py-2 text-[12px] font-semibold ${active ? "bg-[#252529] text-zinc-100" : "text-zinc-500"}`;

//   return (
//     <ModalShell title="Transfer Call" onClose={onClose} onSave={handleSave} saveLabel="Save" maxWidth="max-w-[720px]">
//       <div className="grid grid-cols-[1fr_auto] items-end gap-4">
//         <MField label="Name" required>
//           <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//         </MField>
//         <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-300">
//           <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
//           On Hold Music
//         </label>
//       </div>

//       <MField label="Description">
//         <textarea value={description} maxLength={900} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while transferring" className={modalInput} />
//       </MField>

//       <MField label="Transfer Mode">
//         <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
//           <button type="button" onClick={() => setTransferMode("cold_transfer")} className={segBtn(transferMode === "cold_transfer")}>Cold Transfer</button>
//           <button type="button" onClick={() => setTransferMode("warm_transfer")} className={segBtn(transferMode === "warm_transfer")}>Warm Transfer</button>
//         </div>
//       </MField>

//       <MField label="Transfer To">
//         <div className="mb-3 inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
//           {["static", "dynamic"].map((t) => (
//             <button key={t} type="button" onClick={() => setTransferTo(t)} className={`${segBtn(transferTo === t)} capitalize`}>{t}</button>
//           ))}
//         </div>

//         {transferTo === "static" ? (
//           <div className="flex h-10 overflow-hidden rounded-lg border border-white/[0.10] bg-[#0b0b0d]">
//             <select
//               value={selectedCountry.iso}
//               onChange={(e) => setSelectedCountry(COUNTRIES.find((c) => c.iso === e.target.value))}
//               className="w-[125px] shrink-0 border-r border-white/[0.08] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none"
//             >
//               {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
//             </select>
//             <input
//               type="tel"
//               value={phoneNumber}
//               maxLength={15}
//               onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
//               placeholder="Enter destination number"
//               className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600"
//             />
//           </div>
//         ) : (
//           <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className={modalTextarea} />
//         )}
//       </MField>
//     </ModalShell>
//   );
// }

// function IVRModal({ onClose, onAddFunction }) {
//   const [name, setName] = useState("press_digit");
//   const [description, setDescription] = useState("Press a digit to navigate the IVR menu");
//   const [digit, setDigit] = useState("1");
//   const [pauseDetectionDelay, setPauseDetectionDelay] = useState(1000);

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter a function name.");
//     if (!/^[0-9*#]$/.test(digit)) return toast.error("Digit must be a single character: 0-9, * or #.");
//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "press_digit",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         digit,
//         pause_detection_delay_ms: Math.min(60000, Math.max(0, Number(pauseDetectionDelay) || 0)),
//       },
//     });
//   };

//   return (
//     <ModalShell title="IVR / Press Digit" subtitle="Configure the digit-press IVR navigation function." onClose={onClose} onSave={handleSave}>
//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
//       </MField>
//       <MField label="Description">
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
//       </MField>
//       <div className="rounded-lg border border-white/[0.08] bg-[#1b1b1e] p-4">
//         <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-400">Press Digit Config</p>
//         <MField label="Digit" required>
//           <input value={digit} maxLength={1} onChange={(e) => setDigit(e.target.value.slice(0, 1))} className={`${modalInput} !w-[80px] text-center`} />
//         </MField>
//         <div className="mt-4">
//           <MField label="Pause Detection Delay (ms)">
//             <input type="number" min="0" max="60000" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(e.target.value)} className={modalInput} />
//           </MField>
//         </div>
//         <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
//       </div>
//     </ModalShell>
//   );
// }

// function CustomFunctionModal({ onClose, onAddFunction }) {
//   const [functionType, setFunctionType] = useState("custom");
//   const [method, setMethod] = useState("POST");
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [url, setUrl] = useState("");
//   const [executionMessage, setExecutionMessage] = useState("");

//   const handleSave = () => {
//     if (!name.trim()) return toast.error("Please enter the function name.");
//     if (!description.trim()) return toast.error("Please enter the description.");
//     if (functionType === "custom" && !url.trim()) return toast.error("Please enter the API URL.");

//     onAddFunction({
//       id: `fn-${Date.now()}`,
//       name: name.trim(),
//       type: "custom_function",
//       description: description.trim(),
//       enabled: true,
//       configuration: {
//         function_type: functionType,
//         ...(functionType === "custom" ? { method, url: url.trim() } : {}),
//         ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
//       },
//     });
//   };

//   const typeBtn = (active) =>
//     `rounded-lg border px-4 py-2 text-[12px] font-semibold ${active ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-white/[0.10] text-zinc-400"}`;

//   return (
//     <ModalShell
//       title={functionType === "custom" ? "Custom Function" : "Client Function"}
//       subtitle="Configure endpoint details and execution options."
//       onClose={onClose}
//       onSave={handleSave}
//       saveLabel="Save"
//       maxWidth="max-w-[720px]"
//     >
//       <div className="flex gap-2">
//         <button type="button" onClick={() => setFunctionType("custom")} className={typeBtn(functionType === "custom")}>Custom</button>
//         <button type="button" onClick={() => setFunctionType("client")} className={typeBtn(functionType === "client")}>Client Function</button>
//       </div>

//       <MField label="Name" required>
//         <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className={modalInput} />
//       </MField>
//       <MField label="Description" required>
//         <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className={modalTextarea} />
//       </MField>

//       {functionType === "custom" && (
//         <MField label="API Endpoint">
//           <div className="flex gap-2">
//             <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none">
//               {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (<option key={m}>{m}</option>))}
//             </select>
//             <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className={`${modalInput} flex-1`} />
//           </div>
//         </MField>
//       )}

//       <MField label="Execution Message">
//         <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
//       </MField>
//     </ModalShell>
//   );
// }

// // ============================================================
// // SMALL UI COMPONENTS
// // ============================================================

// function EmptyBox({ children }) {
//   return (
//     <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
//       {children}
//     </div>
//   );
// }

// function Label({ children }) {
//   return (
//     <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
//       {children}
//       <HelpCircle size={11} className="text-zinc-400" />
//     </p>
//   );
// }

// function Switch({ value, onChange }) {
//   return (
//     <button
//       type="button"
//       onClick={() => onChange(!value)}
//       className={`relative h-6 w-11 shrink-0 rounded-full transition ${value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
//     >
//       <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${value ? "translate-x-[22px]" : "translate-x-0.5"}`} />
//     </button>
//   );
// }

// function SwitchCard({ title, sub, value, onChange, children }) {
//   return (
//     <div className={`mb-2 ${cardCls}`}>
//       <div className="flex items-center justify-between gap-3">
//         <div className="min-w-0 flex-1">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</p>
//           <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//         </div>
//         <Switch value={value} onChange={onChange} />
//       </div>
//       {children && <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function SliderRow({ label, value, min, max, step, display, onChange, integer }) {
//   const pct = ((value - min) / (max - min)) * 100;
//   return (
//     <div className="mb-4">
//       <div className="mb-2 flex items-center justify-between">
//         <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
//         <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">{display}</span>
//       </div>
//       <input
//         type="range" min={min} max={max} step={step} value={value}
//         onChange={(e) => onChange(integer ? parseInt(e.target.value, 10) : parseFloat(e.target.value))}
//         className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
//         style={{ background: gradient(pct) }}
//       />
//     </div>
//   );
// }

// function AIProviderSettings({ temperature, onTemperatureChange, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[360px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
//         <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
//         <p className="mt-0.5 text-[11px] text-zinc-500">Configure response behavior.</p>
//       </div>
//       <div className="p-4">
//         <SliderRow label="Temperature" value={temperature} min={0} max={1} step={0.1} display={temperature.toFixed(1)} onChange={onTemperatureChange} />
//       </div>
//     </div>
//   );
// }

// function ToggleMenu({ selected, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {["Enable", "Disable"].map((option) => (
//         <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
//           {option}
//         </button>
//       ))}
//     </div>
//   );
// }

// function TimezonePicker({ current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute right-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       {TIMEZONES.map((tz) => (
//         <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//           {current === tz && <Check size={11} className="text-cyan-500" />}
//           {tz}
//         </button>
//       ))}
//     </div>
//   );
// }

// function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   const selectedAccent = accents.find((item) => item.id === current);
//   const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[320px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
//         {loading ? (
//           <p className="text-xs text-zinc-500">Loading catalog...</p>
//         ) : accents.length ? (
//           <div className="flex flex-wrap gap-1.5">
//             {accents.map((item) => (
//               <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
//                 {item.label}
//               </button>
//             ))}
//           </div>
//         ) : (
//           <p className="text-xs text-amber-600">No accents returned by /catalog.</p>
//         )}
//       </div>
//       <div className="p-3">
//         <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
//         {languages.filter((item) => item.id === "auto" || allowedLanguages.includes(item.id)).map((item) => (
//           <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
//             <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
//               {selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}
//             </span>
//             {item.label}
//           </button>
//         ))}
//         {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
//       </div>
//     </div>
//   );
// }

// function ModelDropdown({ models, current, onSelect, onClose }) {
//   const ref = useRef(null);
//   useClickOutside(ref, onClose);
//   return (
//     <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
//       <div className="max-h-[320px] overflow-y-auto py-1">
//         {models.length === 0 && <p className="px-4 py-3 text-[12px] text-zinc-500">No models available.</p>}
//         {models.map((m) => (
//           <button key={m.id} onClick={() => onSelect(m.id)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.id ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
//             <span className="flex items-center gap-2">
//               {current === m.id && <Check size={13} className="text-cyan-500" />}
//               <span className={current === m.id ? "font-semibold" : "font-medium"}>{m.id}</span>
//             </span>
//             {m.provider && <span className="text-[11px] text-zinc-400">{m.provider}</span>}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// function VoicePickerModal({ current, voices = [], loading, error, onClose, onSelect }) {
//   const [query, setQuery] = useState("");
//   const [filter, setFilter] = useState("All");

//   const filtered = voices.filter((v) => {
//     const searchText = [v.name, v.id, v.gender, v.accent_label, v.accent, ...(v.languages || [])]
//       .filter(Boolean).join(" ").toLowerCase();
//     const matchesQuery = searchText.includes(query.trim().toLowerCase());
//     const gender = String(v.gender || "").toLowerCase();
//     const matchesGender = filter === "All" || gender === filter.toLowerCase();
//     return matchesQuery && matchesGender;
//   });

//   const [previewLoading, setPreviewLoading] = useState(null);
//   const [playingVoice, setPlayingVoice] = useState(null);
//   const audioRef = useRef(null);
//   const audioUrlRef = useRef(null);
//   const previewRequestRef = useRef(null);

//   const releaseAudio = () => {
//     const audio = audioRef.current;
//     audioRef.current = null;
//     if (audio) {
//       audio.onended = null;
//       audio.onerror = null;
//       audio.pause();
//       audio.removeAttribute("src");
//     }
//     if (audioUrlRef.current) {
//       URL.revokeObjectURL(audioUrlRef.current);
//       audioUrlRef.current = null;
//     }
//   };

//   const stopPreview = () => {
//     releaseAudio();
//     setPlayingVoice(null);
//   };

//   useEffect(() => {
//     return () => {
//       previewRequestRef.current?.abort();
//       previewRequestRef.current = null;
//       releaseAudio();
//     };
//   }, []);

//   const handlePreview = async (v) => {
//     if (previewRequestRef.current) return;
//     if (playingVoice === v.id) {
//       stopPreview();
//       return;
//     }
//     stopPreview();

//     const token = getToken();
//     if (!token) {
//       toast.error("Please login again.");
//       return;
//     }

//     const controller = new AbortController();
//     previewRequestRef.current = controller;
//     setPreviewLoading(v.id);

//     try {
//       const response = await axios.get(
//         `${config.BASE_URL}/catalog/voices/${encodeURIComponent(v.id)}/preview`,
//         {
//           headers: { Authorization: `Bearer ${token}`, Accept: "audio/wav" },
//           responseType: "blob",
//           signal: controller.signal,
//           timeout: 45000,
//         }
//       );
//       if (controller.signal.aborted) return;

//       const blob = response.data;
//       if (!(blob instanceof Blob) || !blob.size || !blob.type.startsWith("audio/")) {
//         throw new Error("Invalid preview audio received.");
//       }
//       const url = URL.createObjectURL(blob);
//       audioUrlRef.current = url;
//       const audio = new Audio(url);
//       audioRef.current = audio;
//       audio.onended = () => {
//         if (audioRef.current === audio) stopPreview();
//       };
//       audio.onerror = () => {
//         if (audioRef.current === audio) {
//           stopPreview();
//           toast.error("Unable to play preview audio.");
//         }
//       };
//       setPlayingVoice(v.id);
//       await audio.play();
//     } catch (err) {
//       if (controller.signal.aborted) return;
//       stopPreview();
//       let message = "Unable to play voice preview.";
//       if (err.response?.data instanceof Blob) {
//         try {
//           const data = JSON.parse(await err.response.data.text());
//           if (typeof data.detail === "string") message = data.detail;
//           else if (typeof data.error?.message === "string") message = data.error.message;
//         } catch { /* Keep fallback message. */ }
//       } else if (err.message) {
//         message = err.message;
//       }
//       if (!controller.signal.aborted) toast.error(message);
//     } finally {
//       if (previewRequestRef.current === controller) {
//         previewRequestRef.current = null;
//         setPreviewLoading(null);
//       }
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
//       <button type="button" aria-label="Close voice picker" className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]" onClick={onClose} />

//       <section role="dialog" aria-modal="true" aria-labelledby="voice-picker-title" className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl">
//         <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
//           <div>
//             <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900">Choose a Voice</h3>
//             <p className="mt-1 text-[12px] text-zinc-500">
//               {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
//             </p>
//           </div>
//           <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900">
//             <X size={17} />
//           </button>
//         </header>

//         <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px]">
//           <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100">
//             <Search size={15} className="shrink-0 text-zinc-400" />
//             <input type="text" placeholder="Search voices..." value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400" />
//             {query && (
//               <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700">
//                 <X size={13} />
//               </button>
//             )}
//           </div>
//           <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1">
//             {["All", "Female", "Male"].map((item) => (
//               <button type="button" key={item} onClick={() => setFilter(item)} className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${filter === item ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800"}`}>
//                 {item}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4">
//           {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600">{error}</p>}
//           {loading ? (
//             <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500">
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700" />
//               Loading voices...
//             </div>
//           ) : filtered.length === 0 ? (
//             <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
//               <Mic2 size={24} className="mb-2 text-zinc-300" />
//               <p className="text-[13px] font-medium text-zinc-700">No voices found</p>
//               <p className="mt-1 text-[11px] text-zinc-500">Try another search or gender filter.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
//               {filtered.map((item) => {
//                 const isSelected = current === item.id;
//                 const isFemale = String(item.gender || "").toLowerCase() === "female";
//                 const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
//                 return (
//                   <article
//                     key={item.id}
//                     onClick={() => onSelect(item.id)}
//                     onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item.id); } }}
//                     role="button"
//                     tabIndex={0}
//                     aria-pressed={isSelected}
//                     className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
//                       isSelected ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100" : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm"
//                     }`}
//                   >
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600">
//                         {item.avatar_url || item.image_url ? (
//                           <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
//                         ) : initials}
//                         <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center gap-1.5">
//                           <p className="truncate text-[13px] font-semibold text-zinc-900">{item.name || item.id}</p>
//                           {isSelected && <Check size={13} className="shrink-0 text-cyan-600" />}
//                         </div>
//                         <p className="mt-0.5 text-[11px] capitalize text-zinc-500">{item.gender || "Gender not specified"}</p>
//                       </div>
//                     </div>
//                     <button
//                       type="button"
//                       disabled={previewLoading !== null}
//                       onClick={(e) => { e.stopPropagation(); handlePreview(item); }}
//                       onKeyDown={(e) => e.stopPropagation()}
//                       className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50"
//                     >
//                       {previewLoading === item.id ? (
//                         <><RefreshCw size={12} className="animate-spin" /> Loading...</>
//                       ) : playingVoice === item.id ? (
//                         <><span aria-hidden="true">■</span> Stop Preview</>
//                       ) : (
//                         <><Play size={12} /> Preview</>
//                       )}
//                     </button>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px]">
//           <span className="text-[11px] text-zinc-400">
//             {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
//           </span>
//           <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900">
//             Close
//           </button>
//         </footer>
//       </section>
//     </div>
//   );
// }

// function Section({ icon: Icon, title, badge, open, onToggle, children }) {
//   return (
//     <div className="relative overflow-visible rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//       <button onClick={onToggle} className="flex w-full items-center gap-3 rounded-t-xl px-4 py-3.5 text-left transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
//         <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-black/[0.04] dark:bg-white/[0.05]">
//           <Icon size={14} className="text-zinc-600 dark:text-zinc-400" />
//         </div>
//         <div className="min-w-0 flex-1">
//           <div className="flex items-center gap-2">
//             <span className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</span>
//             {badge && (
//               <span className="rounded bg-black/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
//                 {badge}
//               </span>
//             )}
//           </div>
//         </div>
//         <HelpCircle size={12} className="shrink-0 text-zinc-400" />
//         {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
//       </button>
//       {open && <div className="rounded-b-xl border-t border-black/[0.06] px-4 py-4 dark:border-white/[0.06]">{children}</div>}
//     </div>
//   );
// }

// function RadioOption({ label, sub, name, value, selected, onSelect }) {
//   const isSelected = selected === value;
//   return (
//     <label
//       className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition ${
//         isSelected
//           ? "border-cyan-500/40 bg-cyan-500/[0.03] dark:border-cyan-500/40 dark:bg-cyan-500/[0.05]"
//           : "border-black/[0.06] bg-white hover:border-black/[0.12] dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.14]"
//       }`}
//     >
//       <input type="radio" name={name} value={value} checked={isSelected} onChange={() => onSelect(value)} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-cyan-500" />
//       <div className="min-w-0 flex-1">
//         <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
//         <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//       </div>
//     </label>
//   );
// }

// function ToggleRow({ label, sub, badge, value, onChange }) {
//   return (
//     <div className={`flex items-center justify-between gap-3 ${cardCls}`}>
//       <div className="min-w-0 flex-1">
//         <div className="flex flex-wrap items-center gap-2">
//           <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
//           {badge && (
//             <span className="rounded bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-500 dark:bg-white/[0.08] dark:text-zinc-400">
//               {badge}
//             </span>
//           )}
//         </div>
//         <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
//       </div>
//       <Switch value={value} onChange={onChange} />
//     </div>
//   );
// }




import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft, HelpCircle, Pencil, Copy, ChevronDown, ChevronUp,
  Clock, Mic, Mic2, Braces, Calendar, RefreshCw,
  BookOpen, Phone, BarChart3, Webhook, Plus, Search, Globe,
  ExternalLink, Check, Play, MessageSquare, SlidersHorizontal,
  PhoneForwarded, KeyRound, Trash2, X,
  ClipboardCopy, ClipboardPaste, Equal, List, Hash, CircleDot,
  MicOff, PhoneOff, Variable,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { Room, RoomEvent, Track, createLocalAudioTrack } from "livekit-client";

import ThemeToggle from "../../../components/ThemeToggle";
import config from "../../../config/Config";

// ============================================================
// STATIC DATA
// ============================================================
const TIMEZONES = [
  "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore",
  "America/New_York", "Europe/London", "Australia/Sydney",
];

// `id` = UI type. Mapped to backend type in BACKEND_FUNCTION_TYPE.
const FUNCTION_OPTIONS = [
  { id: "end_call", title: "End Call", description: "Terminate the call at a specific point", icon: Phone },
  { id: "transfer_call", title: "Transfer Call", description: "Transfer the call to a phone number", icon: PhoneForwarded },
  { id: "press_digit", title: "IVR / Press Digit", description: "Navigate an IVR menu by pressing a digit", icon: KeyRound },
  { id: "custom_function", title: "Custom Function", description: "Webhook / HTTP API call", icon: Globe },
];

const BACKEND_FUNCTION_TYPE = {
  end_call: "end_call",
  transfer_call: "transfer_call",
  press_digit: "ivr_press_digit",
  custom_function: "custom_function",
};

// ids match backend PostCall field types
const EXTRACTION_FIELD_TYPES = [
  { id: "text", label: "Text", icon: Equal },
  { id: "selector", label: "Selector", icon: List },
  { id: "yes_no", label: "Yes/No", icon: CircleDot },
  { id: "number", label: "Number", icon: Hash },
];

const EXTRACTION_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];

const COUNTRIES = [
  { name: "India", code: "+91", iso: "IN" },
  { name: "United States", code: "+1", iso: "US" },
  { name: "United Kingdom", code: "+44", iso: "GB" },
  { name: "Australia", code: "+61", iso: "AU" },
];

const BACKGROUND_SOUNDS = ["none", "office", "restaurant", "cafe", "street"];

// ============================================================
// TEST SESSION (WEB CALL) CONSTANTS
// ============================================================
const TEST_CALLER_NAME = "test";
const TEST_CALLER_NUMBER = "+919876243210";
const SESSION_POLL_INTERVAL_MS = 2000;
const AUDIO_CONTROL_TOPIC = "agni/audio-control";

// ============================================================
// SHARED STYLES
// ============================================================
const inputCls =
  "h-10 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
const textareaCls =
  "w-full resize-none rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[13px] text-zinc-800 outline-none placeholder:text-zinc-400 focus:border-cyan-500 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100 dark:placeholder:text-zinc-500";
const cardCls =
  "rounded-lg border border-black/[0.06] bg-white p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]";
const btnPrimary =
  "flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-400 dark:bg-cyan-400 dark:text-slate-950";
const btnGhost =
  "flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-[12px] font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]";
const pillBtn =
  "flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300";

// ============================================================
// HELPERS
// ============================================================
const getToken = () => {
  let auth = {};
  try { auth = JSON.parse(localStorage.getItem("ravanai_auth") || "{}") || {}; } catch { /* Ignore invalid stored JSON. */ }
  return localStorage.getItem("access_token") || localStorage.getItem("accessToken") || auth.token || auth.access_token || "";
};

const getAuthHeaders = () => {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const parseApiError = (error, fallback) => {
  const responseData = error?.response?.data;
  const detail = responseData?.detail;
  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        const field = Array.isArray(item?.loc) ? item.loc.filter((p) => p !== "body").join(".") : "Field";
        return `${field || "Field"}: ${item?.msg || "Invalid value"}`;
      })
      .join("; ");
  }
  if (typeof detail === "string") return detail;
  if (typeof responseData?.message === "string") return responseData.message;
  if (typeof error?.message === "string") return error.message;
  return fallback;
};

const langCode = (id) => (id === "english" ? "en-IN" : id);
const splitList = (text) => String(text || "").split(",").map((s) => s.trim()).filter(Boolean);
const gradient = (pct) =>
  `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, rgb(228 228 231) ${pct}%, rgb(228 228 231) 100%)`;

function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (ref.current && !ref.current.contains(e.target)) handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// ============================================================
// MAIN COMPONENT
// ============================================================
// ------------------------------------------------------------
// EDIT MODE helpers (reverse of the payload built in handleSaveAgent)
// ------------------------------------------------------------
const asObj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const fromLangCode = (code) => (code === "en-IN" ? "english" : code);
const FRONTEND_FUNCTION_TYPE = Object.fromEntries(
  Object.entries(BACKEND_FUNCTION_TYPE).map(([ui, backend]) => [backend, ui])
);

export default function CreateAgent() {
  const navigate = useNavigate();

  // /agents/create?edit=<agentId>  ->  edit mode (auto-fetch + PATCH on save)
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit") || "";
  const isEditMode = Boolean(editId);

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("ravanai-theme");
    return saved === "light" ? "light" : "dark";
  });

  const handleThemeToggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("ravanai-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  };

  // Optional: superadmin must send client_id. Admins are resolved by the backend.
  const CLIENT_ID = import.meta.env.VITE_CLIENT_ID || null;

  // BASIC
  const [agentName, setAgentName] = useState("Unnamed Agent");
  const [isEditingName, setIsEditingName] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our customer support. How can I help you today?");
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [welcomeMode, setWelcomeMode] = useState("User speaks first");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [timezone, setTimezone] = useState("UTC");
  const [showTimezonePicker, setShowTimezonePicker] = useState(false);

  // MODEL
  const [models, setModels] = useState([]);
  const [model, setModel] = useState("");
  const [showModelPicker, setShowModelPicker] = useState(false);
  const [showProviderSettings, setShowProviderSettings] = useState(false);
  const [temperature, setTemperature] = useState(0.7);

  // VOICE / CATALOG
  const [voice, setVoice] = useState("");
  const [showVoicePicker, setShowVoicePicker] = useState(false);
  const [catalog, setCatalog] = useState({ languages: [], accents: [], voices: [] });
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("english");
  const [accent, setAccent] = useState("indian");
  const [showAccentPanel, setShowAccentPanel] = useState(false);

  const [memoryEnabled, setMemoryEnabled] = useState(false);
  const [showMemoryMenu, setShowMemoryMenu] = useState(false);
  const [emotionEnabled, setEmotionEnabled] = useState(false);
  const [showEmotionMenu, setShowEmotionMenu] = useState(false);

  // KNOWLEDGE BASE
  const [knowledgeBases, setKnowledgeBases] = useState([]);
  const [knowledgeBasesLoading, setKnowledgeBasesLoading] = useState(false);
  const [selectedKnowledgeBaseIds, setSelectedKnowledgeBaseIds] = useState([]);

  // CALENDAR
  const [calendarTimezone, setCalendarTimezone] = useState("UTC");
  const [selectedCalendar, setSelectedCalendar] = useState("");

  // CRM
  const [salesforce, setSalesforce] = useState(false);
  const [gohighlevel, setGohighlevel] = useState(false);

  // SPEECH SETTINGS
  const [transcriptionLanguage, setTranscriptionLanguage] = useState("auto");
  const [backgroundSound, setBackgroundSound] = useState("none");
  const [interruptionSensitivity, setInterruptionSensitivity] = useState(0.9);
  const [speechSpeed, setSpeechSpeed] = useState(1.0);
  const [reminderSeconds, setReminderSeconds] = useState(10);
  const [reminderTimes, setReminderTimes] = useState(1);
  const [reminderMessage, setReminderMessage] = useState("");

  // CALL SETTINGS
  const [voicemailDetection, setVoicemailDetection] = useState(false);
  const [endOnSilence, setEndOnSilence] = useState(false);
  const [silenceTimeout, setSilenceTimeout] = useState(10);
  const [durationLimit, setDurationLimit] = useState(30);
  const [emergencyFallback, setEmergencyFallback] = useState(false);
  const [emergencyNumber, setEmergencyNumber] = useState("");
  const [advancedOpen, setAdvancedOpen] = useState(true);
  const [ringDuration, setRingDuration] = useState(30);

  // POST-CALL EXTRACTION
  const [extractionFields, setExtractionFields] = useState([]);
  const [showAddFieldDropdown, setShowAddFieldDropdown] = useState(false);
  const [extractionModel, setExtractionModel] = useState("gpt-4o-mini");
  const [showExtractionModelDropdown, setShowExtractionModelDropdown] = useState(false);
  const addFieldRef = useRef(null);
  const extractionModelRef = useRef(null);
  useClickOutside(addFieldRef, () => setShowAddFieldDropdown(false));
  useClickOutside(extractionModelRef, () => setShowExtractionModelDropdown(false));

  // WEBHOOKS
  const [webhookUrl, setWebhookUrl] = useState("");
  const [webhookHeaderName, setWebhookHeaderName] = useState("");
  const [webhookHeaderValue, setWebhookHeaderValue] = useState("");
  const [webhookRetries, setWebhookRetries] = useState(0);
  const [webhooks, setWebhooks] = useState([]);

  // PROMPT VARIABLES
  const [promptVars, setPromptVars] = useState([]);

  // FUNCTIONS
  const [functions, setFunctions] = useState([]);
  const [functionSearch, setFunctionSearch] = useState("");
  const [showFunctionDropdown, setShowFunctionDropdown] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const functionDropdownRef = useRef(null);
  useClickOutside(functionDropdownRef, () => setShowFunctionDropdown(false));

  // SECTIONS (all collapsed by default)
  const [openSections, setOpenSections] = useState({
    functions: false, calendars: false, crm: false, knowledge: false,
    speech: false, call: false, postcall: false, webhook: false, vars: false,
  });
  const toggleSection = (key) => setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  // SAVE
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [createdAgent, setCreatedAgent] = useState(null);

  // EDIT MODE
  const [loadedAgent, setLoadedAgent] = useState(null);
  const [agentLoading, setAgentLoading] = useState(Boolean(editId));
  const [catalogLoaded, setCatalogLoaded] = useState(false);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const appliedRef = useRef(false);

  // ------------------------------------------------------------
  // Webhook handlers
  // ------------------------------------------------------------
  const handleAddWebhook = () => {
    if (!webhookUrl.trim()) return toast.error("Please enter a webhook URL");
    const hasHeader = webhookHeaderName.trim() && webhookHeaderValue.trim();
    setWebhooks((prev) => [
      ...prev,
      {
        id: `wh-${Date.now()}`,
        url: webhookUrl.trim(),
        headers: hasHeader ? { [webhookHeaderName.trim()]: webhookHeaderValue.trim() } : {},
        retries: webhookRetries,
      },
    ]);
    setWebhookUrl("");
    setWebhookHeaderName("");
    setWebhookHeaderValue("");
    setWebhookRetries(0);
    toast.success("Webhook added successfully!");
  };
  const handleRemoveWebhook = (id) => setWebhooks((prev) => prev.filter((w) => w.id !== id));

  // ------------------------------------------------------------
  // Extraction handlers
  // ------------------------------------------------------------
  const handleAddExtractionField = (type) => {
    setShowAddFieldDropdown(false);
    setExtractionFields((prev) => [
      ...prev,
      {
        id: `field-${Date.now()}`,
        type,
        name: `field_${prev.length + 1}`,
        description: "",
        choicesText: "",
        examplesText: "",
      },
    ]);
  };
  const updateExtractionField = (id, patch) =>
    setExtractionFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  const handleRemoveExtractionField = (id) =>
    setExtractionFields((prev) => prev.filter((f) => f.id !== id));

  const buildExtractionPayload = () =>
    extractionFields.map((f) => {
      const base = { name: f.name.trim(), description: (f.description || "").trim(), type: f.type };
      if (f.type === "text") return { ...base, format_examples: splitList(f.examplesText) };
      if (f.type === "selector") return { ...base, choices: splitList(f.choicesText) };
      return base;
    });

  const handleCopyExtraction = () => {
    navigator.clipboard.writeText(JSON.stringify(buildExtractionPayload(), null, 2));
    toast.success("Copied to clipboard");
  };

  const handlePasteExtraction = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) return toast.error("Invalid format");
      const valid = EXTRACTION_FIELD_TYPES.map((t) => t.id);
      setExtractionFields(
        parsed
          .filter((f) => f && valid.includes(f.type))
          .map((f, i) => ({
            id: `field-${Date.now()}-${i}`,
            type: f.type,
            name: f.name || `field_${i + 1}`,
            description: f.description || "",
            choicesText: (f.choices || []).join(", "),
            examplesText: (f.format_examples || []).join(", "),
          }))
      );
      toast.success("Pasted successfully");
    } catch {
      toast.error("Nothing to paste");
    }
  };

  // ------------------------------------------------------------
  // Function handlers
  // ------------------------------------------------------------
  const handleSelectFunctionType = (type) => {
    setShowFunctionDropdown(false);
    setActiveModal(type);
  };
  const handleAddFunction = (fn) => {
    setFunctions((prev) => [...prev, fn]);
    setActiveModal(null);
    toast.success(`${fn.name} added successfully!`);
  };
  const handleRemoveFunction = (id) => setFunctions((prev) => prev.filter((fn) => fn.id !== id));

  const filteredFunctions = functions.filter((fn) => {
    const q = functionSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      fn.name?.toLowerCase().includes(q) ||
      fn.type?.toLowerCase().includes(q) ||
      fn.description?.toLowerCase().includes(q)
    );
  });

  // ============================================================
  // TEST AGENT — SESSION API + LIVEKIT
  // ============================================================
  const [testStatus, setTestStatus] = useState("idle"); // idle | connecting | live | ending
  const [testSession, setTestSession] = useState(null);
  const [testReady, setTestReady] = useState(false);
  const [testMuted, setTestMuted] = useState(false);
  const [testError, setTestError] = useState("");
  const [testTranscript, setTestTranscript] = useState([]);
  const [agentSpeaking, setAgentSpeaking] = useState(false);
  const [testElapsed, setTestElapsed] = useState(0);

  const roomRef = useRef(null);
  const sessionIdRef = useRef(null);
  const pollRef = useRef(null);
  const timerRef = useRef(null);
  const audioContainerRef = useRef(null);
  const transcriptEndRef = useRef(null);
  const tearingDownRef = useRef(false);

  const stopPolling = () => {
    if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  };

  const teardownTest = async ({ deleteSession = true } = {}) => {
    if (tearingDownRef.current) return;
    tearingDownRef.current = true;
    setTestStatus("ending");
    stopPolling();

    const room = roomRef.current;
    roomRef.current = null;
    if (room) {
      try { await room.disconnect(); } catch (e) { console.error("LiveKit disconnect failed:", e); }
    }
    if (audioContainerRef.current) audioContainerRef.current.innerHTML = "";

    const sessionId = sessionIdRef.current;
    sessionIdRef.current = null;
    if (deleteSession && sessionId) {
      try {
        await axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
      } catch (error) {
        console.error("Delete session failed:", error?.response?.data || error);
      }
    }

    setTestSession(null);
    setTestReady(false);
    setTestMuted(false);
    setAgentSpeaking(false);
    setTestElapsed(0);
    setTestStatus("idle");
    tearingDownRef.current = false;
  };

  const pollSession = async () => {
    const sessionId = sessionIdRef.current;
    if (!sessionId) return;
    try {
      const response = await axios.get(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() });
      const data = response.data || {};
      setTestReady(Boolean(data.ready));
      if (Array.isArray(data.transcript)) setTestTranscript(data.transcript);

      const ended =
        data.status === "ended" ||
        ["completed", "ended", "failed"].includes(String(data.call_status || "").toLowerCase());
      if (ended) {
        toast.info("Test call ended.");
        teardownTest({ deleteSession: false });
      }
    } catch (error) {
      // The backend removes the session once the call finishes -> 404 means "ended".
      if (error?.response?.status === 404) {
        toast.info("Test call ended.");
        teardownTest({ deleteSession: false });
        return;
      }
      console.error("Poll session failed:", error?.response?.data || error);
    }
  };

  const handleStartTest = async () => {
    if (testStatus !== "idle" || showVoicePicker) return;

    const agentId = createdAgent?.id || createdAgent?.agent_id || editId || import.meta.env.VITE_TEST_AGENT_ID;
    if (!agentId) {
      toast.error("Please save the agent first, then start the test.");
      return;
    }

    // Browsers only expose the microphone (navigator.mediaDevices) on secure
    // pages: https:// or http://localhost. On http://<ip-address> it is undefined.
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      const message =
        "Microphone is blocked because this page is not secure. Open the app at http://localhost:5173 (or over HTTPS) instead of the IP address, then try again.";
      setTestError(message);
      toast.error(message);
      return;
    }

    setTestError("");
    setTestTranscript([]);
    setTestStatus("connecting");

    try {
      // 1) Create session. `language` is intentionally omitted:
      //    the backend validates it and derives it from the agent config.
      const response = await axios.post(
        `${config.BASE_URL}/sessions`,
        {
          agent_id: agentId,
          caller_name: TEST_CALLER_NAME,
          caller_number: TEST_CALLER_NUMBER,
        },
        { headers: getAuthHeaders() }
      );
      const data = response.data;
      sessionIdRef.current = data.session_id;
      setTestSession(data);

      // 2) Join the LiveKit room
      const room = new Room({ adaptiveStream: true, dynacast: true });
      roomRef.current = room;

      room.on(RoomEvent.TrackSubscribed, (track, publication) => {
        if (track.kind !== Track.Kind.Audio) return;
        const expected = data.tracks?.agent_audio || "voice-output";
        if (publication?.trackName && publication.trackName !== expected) return;
        const el = track.attach();
        if (audioContainerRef.current) audioContainerRef.current.appendChild(el);
      });
      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        track.detach().forEach((el) => el.remove());
      });
      room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
        setAgentSpeaking(speakers.some((s) => !s.isLocal));
      });
      // Barge-in: the worker tells the client to stop / resume agent playback
      room.on(RoomEvent.DataReceived, (payload, _participant, _kind, topic) => {
        if (topic !== AUDIO_CONTROL_TOPIC) return;
        const msg = new TextDecoder().decode(payload);
        if (msg !== "stop" && msg !== "resume") return;
        audioContainerRef.current?.querySelectorAll("audio").forEach((el) => {
          el.muted = msg === "stop";
        });
      });
      room.on(RoomEvent.Disconnected, () => {
        if (!tearingDownRef.current && roomRef.current) teardownTest();
      });

      await room.connect(data.livekit.url, data.livekit.token);

      // Publish the mic under the track name the backend worker expects
      const micTrack = await createLocalAudioTrack({
        echoCancellation: true,
        noiseSuppression: false,
        autoGainControl: false,
      });
      await room.localParticipant.publishTrack(micTrack, {
        name: data.tracks?.microphone || "microphone",
        source: Track.Source.Microphone,
      });
      try { await room.startAudio(); } catch { /* autoplay may already be allowed */ }

      setTestStatus("live");

      // 3) Poll session status + transcript, and run a call timer
      pollSession();
      pollRef.current = setInterval(pollSession, SESSION_POLL_INTERVAL_MS);
      timerRef.current = setInterval(() => setTestElapsed((s) => s + 1), 1000);
    } catch (error) {
      console.error("Start test failed:", error?.response?.data || error);
      const message = parseApiError(error, "Unable to start the test call.");
      setTestError(message);
      toast.error(message);
      await teardownTest();
    }
  };

  const handleEndTest = () => teardownTest();

  const handleToggleMute = async () => {
    const room = roomRef.current;
    if (!room) return;
    const nextMuted = !testMuted;
    try {
      await room.localParticipant.setMicrophoneEnabled(!nextMuted);
      setTestMuted(nextMuted);
    } catch (error) {
      console.error("Toggle mic failed:", error);
      toast.error("Unable to change microphone state.");
    }
  };

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [testTranscript]);

  // Clean up if the user leaves the page mid-call
  useEffect(() => {
    return () => {
      stopPolling();
      const room = roomRef.current;
      roomRef.current = null;
      if (room) room.disconnect();
      const sessionId = sessionIdRef.current;
      sessionIdRef.current = null;
      if (sessionId) {
        axios.delete(`${config.BASE_URL}/sessions/${sessionId}`, { headers: getAuthHeaders() }).catch(() => {});
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatElapsed = (total) => {
    const m = String(Math.floor(total / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  // Backend transcript items are { role, content, created_at, interrupted }
  const normalizeTranscriptItem = (item) => {
    if (typeof item === "string") return { role: "", text: item };
    const role = String(item?.role || item?.speaker || item?.type || "").toLowerCase();
    const text = item?.content || item?.text || item?.message || "";
    return { role, text: typeof text === "string" ? text : JSON.stringify(text) };
  };

  // ------------------------------------------------------------
  // Load catalog (languages / accents / voices)
  // ------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;
    const loadCatalog = async () => {
      setCatalogLoading(true);
      setCatalogError("");
      try {
        const response = await axios.get(`${config.BASE_URL}/catalog`, { headers: getAuthHeaders() });
        const data = response.data || {};
        const next = {
          languages: Array.isArray(data.languages) ? data.languages : [],
          accents: Array.isArray(data.accents) ? data.accents : [],
          voices: Array.isArray(data.voices) ? data.voices : [],
        };
        if (cancelled) return;
        setCatalog(next);
        if (next.languages.length)
          setSelectedLanguage((cur) => (next.languages.some((i) => i.id === cur) ? cur : next.languages[0].id));
        if (next.accents.length)
          setAccent((cur) => (next.accents.some((i) => i.id === cur) ? cur : next.accents[0].id));
        if (next.voices.length)
          setVoice((cur) => (next.voices.some((i) => i.id === cur) ? cur : next.voices[0].id));
      } catch (error) {
        console.error("Failed to load catalog:", error?.response?.data || error);
        if (!cancelled) setCatalogError(parseApiError(error, "Unable to load languages, accents and voices."));
      } finally {
        if (!cancelled) { setCatalogLoading(false); setCatalogLoaded(true); }
      }
    };
    loadCatalog();
    return () => { cancelled = true; };
  }, []);

  // ------------------------------------------------------------
  // Load LLM models (GET /models)
  // ------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;
    const loadModels = async () => {
      try {
        const response = await axios.get(`${config.BASE_URL}/models`, { headers: getAuthHeaders() });
        const list = Array.isArray(response.data?.models) ? response.data.models : [];
        if (cancelled) return;
        setModels(list);
        if (list.length) setModel((cur) => (list.some((m) => m.id === cur) ? cur : list[0].id));
        // The combined catalog is the canonical source of voice metadata.
        // Model-specific lists restrict eligibility without overwriting it.
      } catch (error) {
        console.error("Failed to load models:", error?.response?.data || error);
        if (!cancelled) toast.error("Unable to load models.");
      } finally {
        if (!cancelled) setModelsLoaded(true);
      }
    };
    loadModels();
    return () => { cancelled = true; };
  }, []);

  // ------------------------------------------------------------
  // Load knowledge bases
  // ------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;
    const loadKnowledgeBases = async () => {
      setKnowledgeBasesLoading(true);
      try {
        const response = await axios.get(`${config.BASE_URL}/knowledge-bases`, { headers: getAuthHeaders() });
        const items = Array.isArray(response.data?.items) ? response.data.items : [];
        if (!cancelled) setKnowledgeBases(items);
      } catch (error) {
        console.error("Failed to load knowledge bases:", error);
        if (!cancelled) setKnowledgeBases([]);
      } finally {
        if (!cancelled) setKnowledgeBasesLoading(false);
      }
    };
    loadKnowledgeBases();
    return () => { cancelled = true; };
  }, []);

  // Filter canonical catalog voices without treating auto as a spoken language.
  const modelVoices = models.find((item) => item.id === model)?.voices;
  const availableVoices = catalog.voices.filter((item) =>
    (selectedLanguage === "auto" || item.languages?.includes(selectedLanguage)) &&
    (!accent || String(item.accent || "").toLowerCase() === accent.toLowerCase()) &&
    (!Array.isArray(modelVoices) || modelVoices.some((v) => v.id === item.id))
  );
  const availableVoiceIds = availableVoices.map((item) => item.id).join(",");
  useEffect(() => {
    const ids = availableVoiceIds ? availableVoiceIds.split(",") : [];
    setVoice((current) => ids.includes(current) ? current : (ids[0] || ""));
  }, [availableVoiceIds]);

  // ------------------------------------------------------------
  // EDIT MODE: fetch the saved agent (GET /agents/:id)
  // ------------------------------------------------------------
  useEffect(() => {
    if (!editId) return undefined;
    let cancelled = false;
    const loadAgent = async () => {
      setAgentLoading(true);
      try {
        const response = await axios.get(
          `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
          { headers: getAuthHeaders() }
        );
        let data = response.data;
        if (data?.data && typeof data.data === "object") data = data.data;
        if (data?.agent && typeof data.agent === "object") data = data.agent;
        if (!cancelled) setLoadedAgent(data || {});
      } catch (error) {
        console.error("Failed to load agent:", error?.response?.data || error);
        if (!cancelled) {
          const msg = parseApiError(error, "Unable to load this agent.");
          setSaveError(msg);
          toast.error(msg);
        }
      } finally {
        if (!cancelled) setAgentLoading(false);
      }
    };
    loadAgent();
    return () => { cancelled = true; };
  }, [editId]);

  // ------------------------------------------------------------
  // EDIT MODE: fill the form once the agent AND catalog/models are ready
  // (the catalog/model effects above default voice/accent/model, so we
  //  apply the saved values after they finish).
  // ------------------------------------------------------------
  useEffect(() => {
    if (!isEditMode || !loadedAgent || appliedRef.current || !catalogLoaded || !modelsLoaded) return;
    appliedRef.current = true;

    const a = loadedAgent;

    // ---- basic ----
    if (a.name) setAgentName(a.name);
    if (a.timezone) setTimezone(a.timezone);

    const welcome = a.welcome_message;
    if (typeof welcome === "string") {
      setWelcomeMessage(welcome);
    } else {
      const w = asObj(welcome);
      if (w.enabled === false) setWelcomeMode("Silent");
      if (w.message) setWelcomeMessage(w.message);
    }

    const sp = a.system_prompt;
    setSystemPrompt(typeof sp === "string" ? sp : asObj(sp).content || "");

    const savedTemp = asObj(a.metadata).temperature;
    if (typeof savedTemp === "number") setTemperature(savedTemp);

    setMemoryEnabled(Boolean(typeof a.memory === "object" ? asObj(a.memory).enabled : a.memory_enabled));
    setEmotionEnabled(
      typeof a.emotion === "string"
        ? ["enabled", "true", "on"].includes(a.emotion.toLowerCase())
        : Boolean(asObj(a.emotion).enabled)
    );

    // ---- model ----
    const savedModelId = typeof a.model === "string" ? a.model : asObj(a.model).id || a.llm_model || "";
    if (savedModelId) setModel(savedModelId);

    // ---- voice / accent / language ----
    const voiceKeys = [
      typeof a.voice === "string" ? a.voice : asObj(a.voice).id,
      asObj(a.voice).voice_id,
      a.voice_id,
      asObj(a.voice).name,
    ]
      .filter(Boolean)
      .map((k) => String(k).toLowerCase());
    const voiceMeta = catalog.voices.find(
      (v) => voiceKeys.includes(String(v.id).toLowerCase()) || voiceKeys.includes(String(v.name || "").toLowerCase())
    );
    const savedVoiceId = voiceMeta?.id || "";

    const savedAccentObj = asObj(a.accent);
    const savedAccentKey = String(
      typeof a.accent === "string" ? a.accent : savedAccentObj.country || savedAccentObj.id || ""
    ).toLowerCase();
    const accentMatch =
      (voiceMeta?.accent &&
        catalog.accents.find((x) => String(x.id).toLowerCase() === String(voiceMeta.accent).toLowerCase())) ||
      catalog.accents.find(
        (x) => String(x.id).toLowerCase() === savedAccentKey || String(x.label || "").toLowerCase() === savedAccentKey
      );
    if (accentMatch) setAccent(accentMatch.id);

    let lang = fromLangCode(savedAccentObj.language || asObj(a.speech_settings).language || "");
    if (voiceMeta?.languages?.length && !voiceMeta.languages.includes(lang)) lang = voiceMeta.languages[0];
    if (lang) setSelectedLanguage(lang);

    if (savedVoiceId) setVoice(savedVoiceId);

    // ---- knowledge base / calendar / CRM ----
    const kbSource = [
      a.knowledge_base,
      a.knowledge_bases,
      asObj(a.knowledge_base).knowledge_base_ids,
      asObj(a.knowledge_base).knowledge_bases,
      a.knowledge_base_ids,
      a.knowledge_base_id,
    ].find((v) => (Array.isArray(v) && v.length) || (typeof v === "string" && v));
    const kbList = Array.isArray(kbSource) ? kbSource : kbSource ? [kbSource] : [];
    setSelectedKnowledgeBaseIds(
      kbList
        .map((item) =>
          typeof item === "string" ? item : item?.id || item?.knowledge_base_id || item?.kb_id || ""
        )
        .filter(Boolean)
    );

    const cal = asObj(a.calendar);
    setSelectedCalendar(
      (Array.isArray(cal.calendar_ids) && cal.calendar_ids[0]) || cal.calendar_id || ""
    );

    const crmProvider = asObj(a.crm_sync).provider;
    setSalesforce(crmProvider === "salesforce");
    setGohighlevel(crmProvider === "gohighlevel");

    // ---- speech settings ----
    const ss = asObj(a.speech_settings);
    setTranscriptionLanguage(ss.transcription_language ? fromLangCode(ss.transcription_language) : "auto");
    setBackgroundSound(ss.background_sound || "none");
    if (ss.interruption_sensitivity != null) setInterruptionSensitivity(Number(ss.interruption_sensitivity));
    const savedSpeed = ss.speed ?? ss.speech_speed;
    if (savedSpeed != null) setSpeechSpeed(Number(savedSpeed));
    const rem = asObj(ss.reminder_message);
    setReminderMessage(rem.message || "");
    if (rem.max_reminders != null) setReminderTimes(rem.max_reminders);
    if (rem.interval_seconds != null) setReminderSeconds(rem.interval_seconds);

    // ---- call settings ----
    const cs = asObj(a.call_settings);
    setVoicemailDetection(Boolean(cs.voicemail_detection));
    const dur = asObj(cs.max_duration);
    if (dur.duration_minutes != null) setDurationLimit(dur.duration_minutes);
    const silence = asObj(cs.end_call_on_silence);
    setEndOnSilence(Boolean(silence.enabled));
    if (silence.timeout_seconds != null) setSilenceTimeout(silence.timeout_seconds);
    const emergency = asObj(cs.emergency_fallback);
    setEmergencyFallback(Boolean(emergency.enabled));
    setEmergencyNumber(emergency.phone_number || "");
    const ring = asObj(cs.advanced).ring_duration_seconds;
    if (ring != null) setRingDuration(ring);

    // ---- post-call extraction ----
    const pc = asObj(a.post_call_data_extraction);
    if (pc.model) setExtractionModel(pc.model);
    setExtractionFields(
      (Array.isArray(pc.fields) ? pc.fields : []).map((f, i) => ({
        id: `field-${Date.now()}-${i}`,
        type: f.type,
        name: f.name || `field_${i + 1}`,
        description: f.description || "",
        choicesText: (f.choices || []).join(", "),
        examplesText: (f.format_examples || []).join(", "),
      }))
    );

    // ---- webhooks ----
    const wh = asObj(a.webhook_settings);
    setWebhooks(
      (Array.isArray(wh.webhooks) ? wh.webhooks : []).map((w, i) => ({
        id: `wh-${Date.now()}-${i}`,
        url: w.url,
        headers: w.headers || {},
        retries: w.retries || 0,
      }))
    );

    // ---- prompt variables ----
    setPromptVars(
      Object.entries(asObj(a.prompt_variables)).map(([key, value]) => ({ key, value: value ?? "" }))
    );

    // ---- functions ----
    setFunctions(
      (Array.isArray(a.functions) ? a.functions : []).map((fn, i) => ({
        id: `fn-${Date.now()}-${i}`,
        name: fn.name,
        type: FRONTEND_FUNCTION_TYPE[fn.type] || fn.type,
        description: fn.description || "",
        enabled: fn.enabled !== false,
        configuration: fn.configuration || {},
      }))
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditMode, loadedAgent, catalogLoaded, modelsLoaded]);

  // ============================================================
  // SAVE  →  POST /agents
  // ============================================================
  const handleSaveAgent = async () => {
    // Already created: the button now acts as "Done"
    if (createdAgent) {
      if (testStatus !== "idle") await teardownTest();
      navigate("/agents");
      return;
    }

    if (agentLoading || (isEditMode && !appliedRef.current)) {
      setSaveError("Agent details are still loading. Please wait a moment.");
      return;
    }

    setSaveMessage("");
    setSaveError("");

    const trimmedName = agentName.trim();
    if (!trimmedName || trimmedName === "Unnamed Agent") {
      setSaveError("Please enter an agent name before saving.");
      return;
    }
    if (!systemPrompt.trim()) {
      setSaveError("Please write a system prompt before saving.");
      return;
    }
    if (!getToken()) {
      setSaveError("Authentication token not found. Please login again.");
      navigate("/login", { replace: true });
      return;
    }
    if (catalogLoading || catalogError || !availableVoices.some((item) => item.id === voice)) {
      setSaveError("Please load the voice catalog and select an available voice before saving.");
      return;
    }
    if (webhookUrl.trim()) {
      setSaveError("You typed a webhook URL but did not click Add. Add it or clear the field.");
      return;
    }
    if (extractionFields.some((f) => !f.name.trim())) {
      setSaveError("Every post-call extraction field needs a name.");
      return;
    }
    if (emergencyFallback && !emergencyNumber.trim()) {
      setSaveError("Enter a phone number for the emergency fallback or turn it off.");
      return;
    }

    try {
      setIsSaving(true);

      const voiceMeta = catalog.voices.find((item) => item.id === voice);
      const selectedAccent = catalog.accents.find((item) => item.id === accent);
      const modelMeta = models.find((m) => m.id === model);

      // Calendar
      const calendarIds = selectedCalendar ? [selectedCalendar] : [];

      // CRM
      const crmProvider = salesforce ? "salesforce" : gohighlevel ? "gohighlevel" : null;

      // Webhooks
      const webhookList = webhooks.map(({ id, ...w }) => ({
        url: w.url,
        method: "POST",
        headers: w.headers || {},
        retries: Math.max(0, Number(w.retries) || 0),
        timeout_seconds: 10,
      }));

      // Prompt variables
      const promptVariables = {};
      promptVars.forEach(({ key, value }) => {
        if (key.trim()) promptVariables[key.trim()] = value ?? "";
      });

      const payload = {
        name: trimmedName,
        // On edit we keep the agent's current status / client untouched.
        ...(isEditMode ? {} : { status: "active", ...(CLIENT_ID ? { client_id: CLIENT_ID } : {}) }),
        timezone,

        model: model ? { id: model, name: modelMeta?.id || model } : null,
        voice: {
          id: voiceMeta?.id || voice,
          name: voiceMeta?.name || voice,
          gender: (voiceMeta?.gender || "unknown").toLowerCase(),
        },
        memory: { enabled: memoryEnabled },
        emotion: { enabled: emotionEnabled },
        accent: {
          country: selectedAccent?.label || accent,
          language: langCode(selectedLanguage),
          languages: selectedAccent?.languages?.length
            ? selectedAccent.languages
            : [selectedLanguage],
        },
        welcome_message: {
          enabled: welcomeMode !== "Silent",
          message: welcomeMode === "Silent" ? null : welcomeMessage,
        },

        // Backend reads system_prompt["content"]
        system_prompt: { content: systemPrompt },

        functions: functions.map((fn) => ({
          type: BACKEND_FUNCTION_TYPE[fn.type] || fn.type,
          name: fn.name,
          description: fn.description || "",
          enabled: fn.enabled !== false,
          configuration: fn.configuration || {},
        })),

        calendar: {
          enabled: calendarIds.length > 0,
          calendar_id: calendarIds[0] || null,
          calendar_ids: calendarIds,
        },
        crm_sync: {
          enabled: Boolean(crmProvider),
          provider: crmProvider,
          connection_id: null,
          sync_leads: Boolean(crmProvider),
          configuration: {},
        },
        knowledge_base: {
          enabled: selectedKnowledgeBaseIds.length > 0,
          knowledge_base_ids: selectedKnowledgeBaseIds,
        },

        speech_settings: {
          language: langCode(selectedLanguage),
          speed: speechSpeed,
          speech_speed: speechSpeed,
          pitch: 0,
          silence: {
            enabled: endOnSilence,
            timeout_seconds: endOnSilence ? silenceTimeout : null,
          },
          transcription_language: transcriptionLanguage === "auto" ? null : langCode(transcriptionLanguage),
          background_sound: backgroundSound === "none" ? null : backgroundSound,
          interruption_sensitivity: interruptionSensitivity,
          reminder_message: {
            enabled: Boolean(reminderMessage.trim()),
            message: reminderMessage.trim() || null,
            max_reminders: Math.max(0, Number(reminderTimes) || 0),
            interval_seconds: Math.max(1, Number(reminderSeconds) || 1),
          },
        },

        call_settings: {
          recording_enabled: true,
          transcription_enabled: true,
          voicemail_detection: voicemailDetection,
          max_duration: { enabled: true, duration_minutes: durationLimit },
          end_call_on_silence: {
            enabled: endOnSilence,
            timeout_seconds: endOnSilence ? silenceTimeout : null,
          },
          emergency_fallback: {
            enabled: emergencyFallback,
            phone_number: emergencyFallback ? emergencyNumber.trim() : null,
          },
          fallback: {
            enabled: true,
            message: "Sorry, I am unable to help with that right now. Please try again later.",
          },
          advanced: { ring_duration_seconds: ringDuration },
        },

        post_call_data_extraction: {
          model: extractionModel,
          fields: buildExtractionPayload(),
        },

        webhook_settings: {
          enabled: webhookList.length > 0,
          webhooks: webhookList,
          events: ["call_started", "call_ended"],
          configuration: webhookList[0] || {
            url: null, method: "POST", headers: {}, retries: 0, timeout_seconds: 10,
          },
        },

        prompt_variables: promptVariables,
        metadata: { temperature },
      };

      if (isEditMode) {
        // PATCH /agents/:id expects these fields in a flat format
        // (plain strings / list), unlike POST /agents which takes objects.
        const patchPayload = {
          ...payload,
          system_prompt: systemPrompt,
          welcome_message: welcomeMode === "Silent" ? "" : welcomeMessage,
          voice: voiceMeta?.id || voice,
          emotion: emotionEnabled ? "enabled" : "disabled",
          accent: accent,
          knowledge_base: selectedKnowledgeBaseIds.map((kbId) => {
            const kb = knowledgeBases.find((item) => item.id === kbId);
            return { id: kbId, knowledge_base_id: kbId, name: kb?.name || kb?.title || "" };
          }),
        };
        await axios.patch(
          `${config.BASE_URL}/agents/${encodeURIComponent(editId)}`,
          patchPayload,
          { headers: getAuthHeaders() }
        );
        setSaveMessage("Agent updated. You can run Start Test, or go back to Agents.");
        toast.success("Agent updated successfully!", { position: "top-right", autoClose: 1800 });
        return;
      }

      const response = await axios.post(`${config.BASE_URL}/agents`, payload, { headers: getAuthHeaders() });

      setCreatedAgent(response.data);
      setSaveMessage("Agent created. You can now run Start Test, then click Done.");
      localStorage.setItem("ravanai_last_created_agent", JSON.stringify(response.data));

      // Stay on this page so the Test Agent panel can be used.
      toast.success("Agent created successfully!", { position: "top-right", autoClose: 1800 });
    } catch (error) {
      console.error("Create Agent API failed:", {
        status: error?.response?.status,
        response: error?.response?.data,
      });
      const apiError = parseApiError(error, isEditMode ? "Unable to update the agent. Please try again." : "Unable to create the agent. Please try again.");
      setSaveError(apiError);
      toast.error(apiError);
    } finally {
      setIsSaving(false);
    }
  };

  const currentVoice = catalog.voices.find((item) => item.id === voice);
  const voiceLabel = currentVoice?.name || "Select voice";
  const accentLabel = catalog.accents.find((item) => item.id === accent)?.label || accent;

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-zinc-100 text-zinc-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
      <style>{`
        .thin-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .thin-scroll::-webkit-scrollbar-track { background: transparent; }
        .thin-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,130,0.35); border-radius: 9999px; }
        .thin-scroll { scrollbar-width: thin; }
      `}</style>

      {/* TOP BAR */}
      <div className="z-20 shrink-0 border-b border-black/[0.06] bg-zinc-100/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#09090B]/95">
        <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => navigate("/agents")}
              className="flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
            >
              <ArrowLeft size={14} /> Back
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-zinc-500">Agent name :</span>
                {isEditingName && !createdAgent ? (
                  <input
                    autoFocus
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    onBlur={() => setIsEditingName(false)}
                    onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
                    className="bg-transparent text-sm font-semibold outline-none"
                  />
                ) : (
                  <span className="text-sm font-semibold">{agentName}</span>
                )}
                <HelpCircle size={13} className="text-zinc-400" />
                {!createdAgent && (
                  <button onClick={() => setIsEditingName(true)} className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
                    <Pencil size={13} />
                  </button>
                )}
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
                <span>{createdAgent?.id ? `${createdAgent.id.slice(0, 8)}…` : isEditMode ? (agentLoading ? "Loading agent…" : `${editId.slice(0, 8)}…`) : "Not saved yet"}</span>
                {(createdAgent?.id || isEditMode) && (
                  <button onClick={() => { navigator.clipboard.writeText(createdAgent?.id || editId); toast.success("Agent ID copied"); }}>
                    <Copy size={11} />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <div className="flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
              <button
                onClick={handleSaveAgent}
                disabled={isSaving || agentLoading}
                className="flex h-9 items-center rounded-lg bg-cyan-500 px-4 text-xs font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
              >
                {isSaving ? "Saving..." : createdAgent ? "Done" : isEditMode ? "Save Changes" : "Save"}
              </button>
            </div>
            <div className="max-w-[420px] text-right text-[10px]">
              {saveError ? (
                <span className="whitespace-pre-wrap text-red-500">{saveError}</span>
              ) : saveMessage ? (
                <span className="text-emerald-500">{saveMessage}</span>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* 3-COLUMN */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden p-4 sm:p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)_minmax(320px,0.85fr)]">
        {/* LEFT */}
        <div className="thin-scroll flex h-full min-h-0 flex-col gap-3 overflow-y-auto pr-2 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            {/* Model */}
            <div className="relative flex items-center gap-1">
              <button onClick={() => setShowModelPicker((v) => !v)} className={pillBtn}>
                <span className="max-w-[160px] truncate">{model || "Select model"}</span>
                <ChevronDown size={11} className="text-zinc-400" />
              </button>
              <button
                onClick={() => setShowProviderSettings((v) => !v)}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                  showProviderSettings
                    ? "border-cyan-500/50 bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400"
                    : "border-black/[0.08] bg-white text-zinc-500 dark:border-white/[0.08] dark:bg-[#101012]"
                }`}
              >
                <SlidersHorizontal size={12} />
              </button>
              {showModelPicker && (
                <ModelDropdown
                  models={models}
                  current={model}
                  onSelect={(id) => {
                    setModel(id);
                    setShowModelPicker(false);

                  }}
                  onClose={() => setShowModelPicker(false)}
                />
              )}
              {showProviderSettings && (
                <AIProviderSettings
                  temperature={temperature}
                  onTemperatureChange={setTemperature}
                  onClose={() => setShowProviderSettings(false)}
                />
              )}
            </div>

            {/* Voice */}
            <div className="relative flex items-center gap-1">
              <button onClick={() => setShowVoicePicker(true)} disabled={testStatus !== "idle"} className={`${pillBtn} disabled:opacity-50`}>
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-slate-900">
                  {String(voiceLabel)[0]?.toUpperCase()}
                </span>
                <span>{voiceLabel}</span>
                <ChevronDown size={11} className="text-zinc-400" />
              </button>
            </div>

            {/* Memory */}
            <div className="relative">
              <button onClick={() => setShowMemoryMenu((v) => !v)} className={pillBtn}>
                <span>Memory</span>
                <HelpCircle size={11} className="text-zinc-400" />
                <ChevronDown size={11} className="text-zinc-400" />
              </button>
              {showMemoryMenu && (
                <ToggleMenu
                  onSelect={(v) => { setMemoryEnabled(v === "Enable"); setShowMemoryMenu(false); }}
                  onClose={() => setShowMemoryMenu(false)}
                  selected={memoryEnabled ? "Enable" : "Disable"}
                />
              )}
            </div>

            {/* Emotion */}
            <div className="relative">
              <button onClick={() => setShowEmotionMenu((v) => !v)} className={pillBtn}>
                <span>Emotion</span>
                <HelpCircle size={11} className="text-zinc-400" />
                <ChevronDown size={11} className="text-zinc-400" />
              </button>
              {showEmotionMenu && (
                <ToggleMenu
                  onSelect={(v) => { setEmotionEnabled(v === "Enable"); setShowEmotionMenu(false); }}
                  onClose={() => setShowEmotionMenu(false)}
                  selected={emotionEnabled ? "Enable" : "Disable"}
                />
              )}
            </div>

            {/* Accent */}
            <div className="relative">
              <button onClick={() => setShowAccentPanel((v) => !v)} className={pillBtn}>
                <span>Accent</span>
                <HelpCircle size={11} className="text-zinc-400" />
                <span className="text-zinc-500">{String(accentLabel)[0]}.</span>
                <ChevronDown size={11} className="text-zinc-400" />
              </button>
              {showAccentPanel && (
                <AccentPanel
                  accents={catalog.accents}
                  languages={catalog.languages}
                  current={accent}
                  selectedLanguage={selectedLanguage}
                  onSelect={(accentId) => {
                    setAccent(accentId);
                    const chosen = catalog.accents.find((item) => item.id === accentId);
                    if (selectedLanguage !== "auto" && chosen?.languages?.length && !chosen.languages.includes(selectedLanguage)) {
                      setSelectedLanguage(chosen.languages[0]);
                    }
                  }}
                  onLanguageSelect={setSelectedLanguage}
                  loading={catalogLoading}
                  onClose={() => setShowAccentPanel(false)}
                />
              )}
            </div>
          </div>

          {/* Welcome Message */}
          <div className="rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
            <button onClick={() => setWelcomeOpen((v) => !v)} className="flex w-full items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <MessageSquare size={12} className="text-zinc-500" />
                <span className="text-xs font-medium">Welcome Message</span>
              </div>
              {welcomeOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
            </button>
            {welcomeOpen && (
              <div className="border-t border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
                <select
                  value={welcomeMode}
                  onChange={(e) => setWelcomeMode(e.target.value)}
                  className="h-9 w-full rounded-lg border border-black/[0.08] bg-white px-3 text-[12px] dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
                >
                  <option>User speaks first</option>
                  <option>Agent speaks first</option>
                  <option>Silent</option>
                </select>
                <textarea
                  value={welcomeMessage}
                  onChange={(e) => setWelcomeMessage(e.target.value)}
                  rows={3}
                  disabled={welcomeMode === "Silent"}
                  placeholder="Enter the welcome message..."
                  className="mt-3 w-full resize-y rounded-lg border border-black/[0.08] bg-white px-3 py-2.5 text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400 disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#0e0f12] dark:text-zinc-100"
                />
              </div>
            )}
          </div>

          {/* System Prompt */}
          <div className="flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">System Prompt</span>
                <HelpCircle size={11} className="text-zinc-400" />
              </div>
              <div className="flex items-center gap-1.5">
                <div className="relative">
                  <button
                    onClick={() => setShowTimezonePicker((v) => !v)}
                    className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] font-medium text-cyan-600 dark:border-white/[0.08] dark:text-cyan-400"
                  >
                    <Clock size={10} /> {timezone} <ChevronDown size={10} />
                  </button>
                  {showTimezonePicker && (
                    <TimezonePicker current={timezone} onSelect={setTimezone} onClose={() => setShowTimezonePicker(false)} />
                  )}
                </div>
                <span className="flex items-center gap-1 rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
                  <span className="text-cyan-500">✱</span> ≈{Math.ceil(systemPrompt.length / 4)} tokens
                </span>
                <span className="rounded-md border border-black/[0.08] px-2 py-1 text-[10px] text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
                  {"{var}"} for variables
                </span>
              </div>
            </div>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              placeholder="Type in a universal prompt for your agent, such as its role, conversational style, objective, etc."
              className="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed outline-none placeholder:text-zinc-500 dark:text-zinc-200"
            />
          </div>
        </div>

        {/* MIDDLE */}
        <div className="thin-scroll h-full min-h-0 space-y-2.5 overflow-y-auto pr-2 pb-4">
          {/* FUNCTIONS */}
          <Section icon={Braces} title="Functions" badge={String(functions.length)} open={openSections.functions} onToggle={() => toggleSection("functions")}>
            <div className="relative mb-3" ref={functionDropdownRef}>
              <button type="button" onClick={() => setShowFunctionDropdown((v) => !v)} className={btnPrimary}>
                <Plus size={12} />
                Add Function
                <ChevronDown size={12} className={`transition-transform ${showFunctionDropdown ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {showFunctionDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    className="absolute left-0 top-full z-50 mt-2 w-[320px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] dark:border-white/[0.08] dark:bg-[#161618]"
                  >
                    {FUNCTION_OPTIONS.map((option, index) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectFunctionType(option.id)}
                          className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
                            index !== FUNCTION_OPTIONS.length - 1 ? "border-b border-black/[0.05] dark:border-white/[0.05]" : ""
                          }`}
                        >
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-black/[0.02] dark:border-white/[0.08] dark:bg-white/[0.03]">
                            <Icon size={15} className="text-zinc-600 dark:text-zinc-300" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[13.5px] font-semibold text-zinc-900 dark:text-zinc-100">{option.title}</p>
                            <p className="mt-0.5 text-[12px] leading-snug text-zinc-500">{option.description}</p>
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mb-3 flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 dark:border-white/[0.08] dark:bg-[#0e0f12]">
              <Search size={13} className="shrink-0 text-zinc-500" />
              <input
                type="text"
                value={functionSearch}
                onChange={(e) => setFunctionSearch(e.target.value)}
                placeholder="Search functions..."
                className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-500 dark:text-zinc-200"
              />
              {functionSearch && (
                <button type="button" onClick={() => setFunctionSearch("")} className="shrink-0 rounded-full p-0.5 text-zinc-400 transition hover:bg-black/[0.05] hover:text-zinc-600 dark:hover:bg-white/[0.08] dark:hover:text-zinc-300">
                  <X size={12} />
                </button>
              )}
            </div>

            {functions.length === 0 ? (
              <EmptyBox>No functions available yet.</EmptyBox>
            ) : filteredFunctions.length === 0 ? (
              <EmptyBox>
                No functions match "<span className="font-semibold text-zinc-700 dark:text-zinc-300">{functionSearch}</span>"
              </EmptyBox>
            ) : (
              <div className="space-y-2">
                {filteredFunctions.map((fn) => (
                  <div key={fn.id} className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{fn.name}</p>
                      <p className="text-[10px] text-zinc-500">{fn.type}</p>
                    </div>
                    <button onClick={() => handleRemoveFunction(fn.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* CALENDARS */}
          <Section icon={Calendar} title="Calendars" open={openSections.calendars} onToggle={() => toggleSection("calendars")}>
            <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
              <Globe size={12} className="text-zinc-500" />
              Calendar Time Zone
              <HelpCircle size={11} className="text-zinc-400" />
            </p>
            <select value={calendarTimezone} onChange={(e) => setCalendarTimezone(e.target.value)} className={`${inputCls} mb-3`}>
              {TIMEZONES.map((tz) => (<option key={tz} value={tz}>{tz}</option>))}
            </select>

            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              Select a calendar integration. Only one can be active at a time.
            </p>

            <div className="space-y-2">
              <RadioOption label="GoHighLevel (GHL)" sub="GoHighLevel / Lead Connector calendar" name="calendar" value="ghl" selected={selectedCalendar} onSelect={setSelectedCalendar} />
              <RadioOption label="Cal.com" sub="Cal.com appointment scheduling" name="calendar" value="calcom" selected={selectedCalendar} onSelect={setSelectedCalendar} />
            </div>
            {selectedCalendar && (
              <button type="button" onClick={() => setSelectedCalendar("")} className="mt-2 text-[11px] text-zinc-500 underline">
                Clear selection
              </button>
            )}
          </Section>

          {/* CRM SYNC */}
          <Section icon={RefreshCw} title="CRM Sync" badge="Connect a CRM to sync leads" open={openSections.crm} onToggle={() => toggleSection("crm")}>
            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              Pick the CRM that should receive leads from this agent. Only one provider can be selected.
            </p>
            <div className="space-y-2">
              <ToggleRow label="Salesforce" sub="Sync leads to Salesforce" badge="NOT CONNECTED" value={salesforce} onChange={(v) => { setSalesforce(v); if (v) setGohighlevel(false); }} />
              <ToggleRow label="GoHighLevel" sub="Sync leads to GoHighLevel / Lead Connector" badge="NOT CONNECTED" value={gohighlevel} onChange={(v) => { setGohighlevel(v); if (v) setSalesforce(false); }} />
            </div>
          </Section>

          {/* KNOWLEDGE BASE */}
          <Section icon={BookOpen} title="Knowledge Base" open={openSections.knowledge} onToggle={() => toggleSection("knowledge")}>
            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">Select a knowledge base for this agent</p>
            <div className="space-y-3 rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.10] dark:bg-white/[0.02]">
              <label className="block text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Select Knowledge Base</label>
              {knowledgeBasesLoading ? (
                <p className="text-[12px] text-zinc-500">Loading knowledge bases...</p>
              ) : knowledgeBases.length === 0 ? (
                <p className="text-[12px] text-zinc-500">No knowledge bases found. Create one first.</p>
              ) : (
                <div className="max-h-48 space-y-2 overflow-y-auto">
                  {knowledgeBases.map((kb) => (
                    <label key={kb.id} className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/[0.06] p-2.5 text-[12px] dark:border-white/[0.08]">
                      <input
                        type="checkbox"
                        checked={selectedKnowledgeBaseIds.includes(kb.id)}
                        onChange={(e) =>
                          setSelectedKnowledgeBaseIds((cur) => (e.target.checked ? [...cur, kb.id] : cur.filter((id) => id !== kb.id)))
                        }
                        className="mt-0.5 accent-cyan-500"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-zinc-800 dark:text-zinc-200">{kb.name}</span>
                        <span className="block truncate text-zinc-500">{kb.description || "No description"}</span>
                      </span>
                    </label>
                  ))}
                </div>
              )}
              <button type="button" onClick={() => navigate("/knowledge-base")} className={btnGhost}>
                <ExternalLink size={13} /> Manage Knowledge Bases
              </button>
            </div>
          </Section>

          {/* SPEECH SETTINGS */}
          <Section icon={Mic2} title="Speech Settings" open={openSections.speech} onToggle={() => toggleSection("speech")}>
            <Label>Transcription Language</Label>
            <select value={transcriptionLanguage} onChange={(e) => setTranscriptionLanguage(e.target.value)} className={`${inputCls} mb-4`}>
              <option value="auto">Auto-detect (default)</option>
              {catalog.languages.filter((language) => language.id !== "auto").map((language) => (
                <option key={language.id} value={language.id}>{language.label}</option>
              ))}
            </select>

            <Label>Background Sound</Label>
            <select value={backgroundSound} onChange={(e) => setBackgroundSound(e.target.value)} className={`${inputCls} mb-4 capitalize`}>
              {BACKGROUND_SOUNDS.map((s) => (<option key={s} value={s}>{s}</option>))}
            </select>

            <SliderRow label="Interruption Sensitivity" value={interruptionSensitivity} min={0} max={1} step={0.1} display={interruptionSensitivity.toFixed(1)} onChange={setInterruptionSensitivity} />
            <SliderRow label="Speech Speed" value={speechSpeed} min={0.5} max={2} step={0.1} display={speechSpeed.toFixed(1)} onChange={setSpeechSpeed} />

            <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Reminder Message Frequency</p>
              <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">Control how often AI sends a reminder message.</p>

              <div className="mt-4 flex items-center gap-3">
                <input type="number" min="1" value={reminderSeconds} onChange={(e) => setReminderSeconds(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
                <span className="text-[12px] text-zinc-500 dark:text-zinc-400">seconds</span>
                <input type="number" min="0" value={reminderTimes} onChange={(e) => setReminderTimes(Number(e.target.value))} className={`${inputCls} !w-[70px]`} />
                <span className="text-[12px] text-zinc-500 dark:text-zinc-400">times</span>
              </div>

              <p className="mb-2 mt-4 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">Reminder Message</p>
              <textarea value={reminderMessage} onChange={(e) => setReminderMessage(e.target.value)} placeholder="Enter reminder message..." rows={4} className={textareaCls} />
            </div>
          </Section>

          {/* CALL SETTINGS */}
          <Section icon={Phone} title="Call Settings" open={openSections.call} onToggle={() => toggleSection("call")}>
            <SwitchCard title="Voicemail detection" sub="Detect and handle voicemail automatically." value={voicemailDetection} onChange={setVoicemailDetection} />

            <SwitchCard title="End call on silence" sub="End call when prolonged silence is detected." value={endOnSilence} onChange={setEndOnSilence}>
              {endOnSilence && (
                <SliderRow label="Silence timeout" value={silenceTimeout} min={5} max={30} step={1} display={`${silenceTimeout} s`} onChange={setSilenceTimeout} integer />
              )}
            </SwitchCard>

            <div className={`mb-2 ${cardCls}`}>
              <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Max duration</p>
              <p className="mb-3 mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Set a maximum call duration.</p>
              <SliderRow label="Duration limit" value={durationLimit} min={5} max={60} step={1} display={`${durationLimit} min`} onChange={setDurationLimit} integer />
            </div>

            <SwitchCard title="Emergency fallback" sub="Transfer the call to a backup number on failure." value={emergencyFallback} onChange={setEmergencyFallback}>
              {emergencyFallback && (
                <input value={emergencyNumber} onChange={(e) => setEmergencyNumber(e.target.value)} placeholder="+919876543210" className={inputCls} />
              )}
            </SwitchCard>

            <div className="rounded-lg border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.02]">
              <button type="button" onClick={() => setAdvancedOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 px-3.5 py-3">
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
                  Advanced <HelpCircle size={11} className="text-zinc-400" />
                </span>
                {advancedOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
              </button>
              {advancedOpen && (
                <div className="border-t border-black/[0.06] px-3.5 pb-3.5 pt-3 dark:border-white/[0.06]">
                  <SliderRow label="Ring duration" value={ringDuration} min={5} max={60} step={1} display={`${ringDuration} s`} onChange={setRingDuration} integer />
                </div>
              )}
            </div>
          </Section>

          {/* POST-CALL DATA EXTRACTION */}
          <Section icon={BarChart3} title="Post-Call Data Extraction" open={openSections.postcall} onToggle={() => toggleSection("postcall")}>
            <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">Post Call Data Retrieval</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">Define the information you need to extract from the call.</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button type="button" onClick={handleCopyExtraction} className={btnGhost}><ClipboardCopy size={12} />Copy</button>
                  <button type="button" onClick={handlePasteExtraction} className={btnGhost}><ClipboardPaste size={12} />Paste</button>
                </div>
              </div>

              {extractionFields.length === 0 ? (
                <p className="mt-4 text-[12px] text-zinc-500 dark:text-zinc-400">No fields yet. Add one below.</p>
              ) : (
                <div className="mt-4 space-y-2">
                  {extractionFields.map((field) => {
                    const typeMeta = EXTRACTION_FIELD_TYPES.find((t) => t.id === field.type);
                    const TypeIcon = typeMeta?.icon || Equal;
                    return (
                      <div key={field.id} className="space-y-2 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
                        <div className="flex items-center gap-2">
                          <TypeIcon size={13} className="shrink-0 text-zinc-500" />
                          <input
                            value={field.name}
                            maxLength={100}
                            onChange={(e) => updateExtractionField(field.id, { name: e.target.value })}
                            className="min-w-0 flex-1 bg-transparent text-[12px] font-medium text-zinc-800 outline-none dark:text-zinc-200"
                          />
                          <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-zinc-400">{typeMeta?.label}</span>
                          <button type="button" onClick={() => handleRemoveExtractionField(field.id)} className="shrink-0 rounded-md p-1 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
                            <Trash2 size={12} />
                          </button>
                        </div>
                        <input
                          value={field.description}
                          maxLength={500}
                          onChange={(e) => updateExtractionField(field.id, { description: e.target.value })}
                          placeholder="Description"
                          className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
                        />
                        {field.type === "selector" && (
                          <input
                            value={field.choicesText}
                            onChange={(e) => updateExtractionField(field.id, { choicesText: e.target.value })}
                            placeholder="Choices, comma separated (e.g. Cardiology, Neurology)"
                            className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
                          />
                        )}
                        {field.type === "text" && (
                          <input
                            value={field.examplesText}
                            onChange={(e) => updateExtractionField(field.id, { examplesText: e.target.value })}
                            placeholder="Format examples, comma separated (optional)"
                            className="h-8 w-full rounded-md border border-black/[0.06] bg-transparent px-2 text-[11px] text-zinc-700 outline-none placeholder:text-zinc-400 dark:border-white/[0.08] dark:text-zinc-300"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
                <div className="relative" ref={addFieldRef}>
                  <button type="button" onClick={() => setShowAddFieldDropdown((v) => !v)} className={btnGhost}>
                    <Plus size={12} />Add
                  </button>
                  <AnimatePresence>
                    {showAddFieldDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 28 }}
                        className="absolute bottom-full left-0 z-50 mb-2 w-[220px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                      >
                        {EXTRACTION_FIELD_TYPES.map((type) => {
                          const Icon = type.icon;
                          return (
                            <button key={type.id} type="button" onClick={() => handleAddExtractionField(type.id)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-zinc-700 transition hover:bg-black/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.04]">
                              <Icon size={14} className="text-zinc-500" />
                              {type.label}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative" ref={extractionModelRef}>
                  <button type="button" onClick={() => setShowExtractionModelDropdown((v) => !v)} className={btnGhost}>
                    <SlidersHorizontal size={12} className="text-zinc-500" />
                    {extractionModel}
                    <ChevronDown size={12} className="text-zinc-400" />
                  </button>
                  <AnimatePresence>
                    {showExtractionModelDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 28 }}
                        className="absolute bottom-full right-0 z-50 mb-2 w-[200px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:border-white/[0.08] dark:bg-[#161618] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                      >
                        {EXTRACTION_MODELS.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => { setExtractionModel(m); setShowExtractionModelDropdown(false); }}
                            className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04] ${
                              extractionModel === m ? "font-semibold text-cyan-600 dark:text-cyan-400" : "text-zinc-700 dark:text-zinc-300"
                            }`}
                          >
                            {m}
                            {extractionModel === m && <Check size={13} className="text-cyan-500" />}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Section>

          {/* WEBHOOK SETTINGS */}
          <Section icon={Webhook} title="Webhook Settings" open={openSections.webhook} onToggle={() => toggleSection("webhook")}>
            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              Add webhook URLs to receive event notifications when calls are completed.
            </p>

            <div className="rounded-lg border border-black/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="Enter webhook URL" className={inputCls} />
              <div className="mt-3 grid grid-cols-2 gap-3">
                <input type="text" value={webhookHeaderName} onChange={(e) => setWebhookHeaderName(e.target.value)} placeholder="Header name" className={inputCls} />
                <input type="text" value={webhookHeaderValue} onChange={(e) => setWebhookHeaderValue(e.target.value)} placeholder="Header value" className={inputCls} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-zinc-600 dark:text-zinc-400">Retries</span>
                  <input type="number" min="0" value={webhookRetries} onChange={(e) => setWebhookRetries(Number(e.target.value))} className={`${inputCls} !w-[80px]`} />
                </div>
                <button type="button" onClick={handleAddWebhook} className={`${btnPrimary} !px-4 !py-2.5 !text-[13px]`}>
                  <Plus size={13} />Add
                </button>
              </div>
            </div>

            {webhooks.length === 0 ? (
              <div className="mt-3"><EmptyBox>No webhooks added yet. Add a URL above to get started.</EmptyBox></div>
            ) : (
              <div className="mt-3 space-y-2">
                {webhooks.map((wh) => (
                  <div key={wh.id} className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">{wh.url}</p>
                      <p className="mt-0.5 text-[10px] text-zinc-500">
                        {Object.keys(wh.headers).length > 0 && `${Object.keys(wh.headers).length} header(s) · `}
                        Retries: {wh.retries}
                      </p>
                    </div>
                    <button type="button" onClick={() => handleRemoveWebhook(wh.id)} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* PROMPT VARIABLES */}
          <Section icon={Variable} title="Prompt Variables" badge={String(promptVars.length)} open={openSections.vars} onToggle={() => toggleSection("vars")}>
            <p className="mb-3 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              Use these in the system prompt as {"{key}"}, e.g. {"{hospital_name}"}.
            </p>
            <div className="space-y-2">
              {promptVars.map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    value={v.key}
                    onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
                    placeholder="key"
                    className={`${inputCls} !w-[40%]`}
                  />
                  <input
                    value={v.value}
                    onChange={(e) => setPromptVars((prev) => prev.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
                    placeholder="value"
                    className={inputCls}
                  />
                  <button type="button" onClick={() => setPromptVars((prev) => prev.filter((_, idx) => idx !== i))} className="shrink-0 rounded-md p-1.5 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-500">
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setPromptVars((prev) => [...prev, { key: "", value: "" }])} className={`${btnGhost} mt-3`}>
              <Plus size={12} />Add variable
            </button>
          </Section>
        </div>

        {/* RIGHT — TEST AGENT */}
        <div className="thin-scroll flex h-full min-h-0 flex-col overflow-y-auto rounded-xl border border-black/[0.06] bg-white pb-4 dark:border-white/[0.08] dark:bg-[#101012]">
          <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
            <div className="flex items-center gap-2">
              <Mic size={13} className="text-cyan-500" />
              <span className="text-xs font-semibold">Test Agent</span>
            </div>
            {testStatus === "live" && (
              <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {formatElapsed(testElapsed)}
              </div>
            )}
          </div>

          <div ref={audioContainerRef} className="hidden" />

          {testStatus === "idle" ? (
            <div className="flex flex-col items-center px-5 py-10 text-center">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-500/[0.03]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
                  <Mic size={22} className="text-cyan-500" />
                </div>
              </div>
              <h4 className="mt-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Test your agent</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">Run a live call to test your agent's voice, prompt, and functions.</p>

              {!createdAgent && !isEditMode && (
                <p className="mt-3 text-[11px] text-amber-500">Save the agent first to enable testing.</p>
              )}

              <div className="mt-5 flex w-full items-start gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] px-3 py-2.5 text-left">
                <HelpCircle size={12} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
                <p className="text-[11px] leading-relaxed text-cyan-700 dark:text-cyan-300">Please note memory is not supported in Webcall.</p>
              </div>

              {testError && (
                <p className="mt-3 w-full whitespace-pre-wrap rounded-lg border border-red-500/20 bg-red-500/[0.05] px-3 py-2 text-left text-[11px] text-red-500">
                  {testError}
                </p>
              )}

              <button type="button" onClick={handleStartTest} className={`${btnPrimary} mt-5 !px-6 !py-2.5`}>
                <Mic size={13} /> Start Test
              </button>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col px-5 py-6">
              <div className="flex flex-col items-center text-center">
                <div
                  className={`relative flex h-24 w-24 items-center justify-center rounded-full border bg-cyan-500/[0.03] transition ${
                    agentSpeaking ? "border-cyan-500/60 shadow-[0_0_30px_rgba(6,182,212,0.35)]" : "border-cyan-500/20"
                  }`}
                >
                  {agentSpeaking && <span className="absolute inset-0 animate-ping rounded-full border border-cyan-500/30" />}
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/[0.08]">
                    {testMuted ? <MicOff size={22} className="text-red-500" /> : <Mic size={22} className="text-cyan-500" />}
                  </div>
                </div>
                <h4 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {testStatus === "connecting"
                    ? "Connecting..."
                    : testStatus === "ending"
                      ? "Ending call..."
                      : !testReady
                        ? "Waiting for agent..."
                        : agentSpeaking
                          ? "Agent is speaking"
                          : testMuted
                            ? "Microphone muted"
                            : "Listening..."}
                </h4>
                {testSession?.session_id && (
                  <p className="mt-1 text-[10px] text-zinc-500">Session {testSession.session_id.slice(0, 8)}…</p>
                )}
              </div>

              <div className="mt-5 flex min-h-[160px] flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08]">
                <div className="border-b border-black/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.06]">
                  Live Transcript
                </div>
                <div className="thin-scroll flex-1 space-y-2 overflow-y-auto p-3">
                  {testTranscript.length === 0 ? (
                    <p className="text-[12px] text-zinc-500">Transcript will appear here as you talk.</p>
                  ) : (
                    testTranscript.map((raw, index) => {
                      const item = normalizeTranscriptItem(raw);
                      const isAgent = ["agent", "assistant", "ai", "bot"].includes(item.role);
                      return (
                        <div key={index} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
                          <div
                            className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug ${
                              isAgent
                                ? "bg-black/[0.05] text-zinc-800 dark:bg-white/[0.06] dark:text-zinc-200"
                                : "bg-cyan-500/[0.12] text-cyan-800 dark:text-cyan-200"
                            }`}
                          >
                            {item.text}
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={transcriptEndRef} />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  disabled={testStatus !== "live"}
                  className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
                    testMuted
                      ? "border-red-500/40 bg-red-500/[0.08] text-red-500"
                      : "border-black/[0.08] bg-white text-zinc-700 hover:bg-black/[0.03] dark:border-white/[0.08] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.04]"
                  }`}
                >
                  {testMuted ? <MicOff size={13} /> : <Mic size={13} />}
                  {testMuted ? "Unmute" : "Mute"}
                </button>
                <button
                  type="button"
                  onClick={handleEndTest}
                  disabled={testStatus === "ending"}
                  className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-400 disabled:opacity-60"
                >
                  <PhoneOff size={13} /> End Call
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODALS */}
      {activeModal === "end_call" && <EndCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
      {activeModal === "transfer_call" && <TransferCallModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
      {activeModal === "press_digit" && <IVRModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}
      {activeModal === "custom_function" && <CustomFunctionModal onClose={() => setActiveModal(null)} onAddFunction={handleAddFunction} />}

      {showVoicePicker && (
        <VoicePickerModal
          current={voice}
          voices={availableVoices}
          loading={catalogLoading}
          error={catalogError}
          onClose={() => setShowVoicePicker(false)}
          onSelect={(v) => { setVoice(v); setShowVoicePicker(false); }}
        />
      )}
    </div>
  );
}

// ============================================================
// FUNCTION MODALS
// Each modal produces: { id, name, type (UI type), description, enabled, configuration }
// `configuration` contains ONLY keys accepted by the backend config schemas.
// ============================================================

const modalInput =
  "h-10 w-full rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50";
const modalTextarea =
  "w-full resize-none rounded-lg border border-white/[0.10] bg-[#0f0f11] px-3 py-2.5 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-500/50";

function ModalShell({ title, subtitle, onClose, onSave, saveLabel = "Add Function", maxWidth = "max-w-[560px]", children }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
      <div className={`flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181b] shadow-2xl`}>
        <div className="flex items-start justify-between border-b border-white/[0.08] px-5 py-4">
          <div>
            <h2 className="text-[18px] font-semibold text-zinc-100">{title}</h2>
            {subtitle && <p className="mt-1 text-[12px] text-zinc-400">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="text-xl text-zinc-500 hover:text-zinc-200">×</button>
        </div>
        <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
        <div className="flex justify-end gap-2 border-t border-white/[0.08] px-5 py-3.5">
          <button onClick={onClose} className="rounded-lg border border-white/[0.08] px-4 py-2 text-[13px] text-zinc-400 hover:bg-white/[0.05]">Cancel</button>
          <button onClick={onSave} className="rounded-lg bg-cyan-500 px-5 py-2 text-[13px] font-semibold text-slate-950 hover:bg-cyan-400">{saveLabel}</button>
        </div>
      </div>
    </div>
  );
}

function MField({ label, required, children }) {
  return (
    <div>
      <label className="mb-2 block text-[12px] font-semibold text-zinc-300">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  );
}

function EndCallModal({ onClose, onAddFunction }) {
  const [name, setName] = useState("end_call");
  const [description, setDescription] = useState("");
  const [executionMessage, setExecutionMessage] = useState("");

  const handleSave = () => {
    if (!name.trim()) return toast.error("Please enter a function name.");
    if (!description.trim()) return toast.error("Please enter a description.");
    onAddFunction({
      id: `fn-${Date.now()}`,
      name: name.trim(),
      type: "end_call",
      description: description.trim(),
      enabled: true,
      configuration: executionMessage.trim() ? { execution_message: executionMessage.trim() } : {},
    });
  };

  return (
    <ModalShell title="End Call" subtitle="Define when the agent should end the call." onClose={onClose} onSave={handleSave}>
      <MField label="Name" required>
        <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
      </MField>
      <MField label="Description" required>
        <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} placeholder="Describe when the assistant should call this function." className={`${modalTextarea} min-h-[106px]`} />
      </MField>
      <MField label="Execution Message">
        <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
      </MField>
    </ModalShell>
  );
}

function TransferCallModal({ onClose, onAddFunction }) {
  const [name, setName] = useState("transfer_call");
  const [description, setDescription] = useState("Transfer the call to a human agent");
  const [executionMessage, setExecutionMessage] = useState("");
  const [transferMode, setTransferMode] = useState("cold_transfer");
  const [transferTo, setTransferTo] = useState("static");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [prompt, setPrompt] = useState("");
  const [onHoldMusic, setOnHoldMusic] = useState(true);

  const handleSave = () => {
    if (!name.trim()) return toast.error("Please enter a function name.");
    if (transferTo === "static") {
      if (!phoneNumber.trim()) return toast.error("Please enter a phone number.");
      if (!/^\d{6,15}$/.test(phoneNumber)) return toast.error("Enter a valid phone number (digits only).");
    }
    if (transferTo === "dynamic" && !prompt.trim()) return toast.error("Please enter a prompt.");

    // TransferCallConfig has no `prompt` field, so for dynamic transfers the
    // instruction is appended to the function description the LLM reads.
    const finalDescription =
      transferTo === "dynamic"
        ? `${description.trim()}\n\nDynamic transfer instruction: ${prompt.trim()}`.slice(0, 1000)
        : description.trim();

    onAddFunction({
      id: `fn-${Date.now()}`,
      name: name.trim(),
      type: "transfer_call",
      description: finalDescription,
      enabled: true,
      configuration: {
        on_hold_music: onHoldMusic,
        execution_message: executionMessage.trim() || null,
        transfer_mode: transferMode,
        transfer_to: transferTo,
        country_code: selectedCountry.code,
        ...(transferTo === "static" ? { phone_number: phoneNumber } : {}),
      },
    });
  };

  const segBtn = (active) =>
    `rounded-md px-4 py-2 text-[12px] font-semibold ${active ? "bg-[#252529] text-zinc-100" : "text-zinc-500"}`;

  return (
    <ModalShell title="Transfer Call" onClose={onClose} onSave={handleSave} saveLabel="Save" maxWidth="max-w-[720px]">
      <div className="grid grid-cols-[1fr_auto] items-end gap-4">
        <MField label="Name" required>
          <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
        </MField>
        <label className="mb-2 flex items-center gap-2 text-[13px] text-zinc-300">
          <input type="checkbox" checked={onHoldMusic} onChange={(e) => setOnHoldMusic(e.target.checked)} className="h-4 w-4 accent-cyan-500" />
          On Hold Music
        </label>
      </div>

      <MField label="Description">
        <textarea value={description} maxLength={900} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
      </MField>

      <MField label="Execution Message">
        <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while transferring" className={modalInput} />
      </MField>

      <MField label="Transfer Mode">
        <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
          <button type="button" onClick={() => setTransferMode("cold_transfer")} className={segBtn(transferMode === "cold_transfer")}>Cold Transfer</button>
          <button type="button" onClick={() => setTransferMode("warm_transfer")} className={segBtn(transferMode === "warm_transfer")}>Warm Transfer</button>
        </div>
      </MField>

      <MField label="Transfer To">
        <div className="mb-3 inline-flex rounded-lg border border-white/[0.08] bg-[#0b0b0d] p-0.5">
          {["static", "dynamic"].map((t) => (
            <button key={t} type="button" onClick={() => setTransferTo(t)} className={`${segBtn(transferTo === t)} capitalize`}>{t}</button>
          ))}
        </div>

        {transferTo === "static" ? (
          <div className="flex h-10 overflow-hidden rounded-lg border border-white/[0.10] bg-[#0b0b0d]">
            <select
              value={selectedCountry.iso}
              onChange={(e) => setSelectedCountry(COUNTRIES.find((c) => c.iso === e.target.value))}
              className="w-[125px] shrink-0 border-r border-white/[0.08] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none"
            >
              {COUNTRIES.map((c) => (<option key={c.iso} value={c.iso}>{c.iso} {c.code}</option>))}
            </select>
            <input
              type="tel"
              value={phoneNumber}
              maxLength={15}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
              placeholder="Enter destination number"
              className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600"
            />
          </div>
        ) : (
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask the user which number to transfer to" rows={4} className={modalTextarea} />
        )}
      </MField>
    </ModalShell>
  );
}

function IVRModal({ onClose, onAddFunction }) {
  const [name, setName] = useState("press_digit");
  const [description, setDescription] = useState("Press a digit to navigate the IVR menu");
  const [digit, setDigit] = useState("1");
  const [pauseDetectionDelay, setPauseDetectionDelay] = useState(1000);

  const handleSave = () => {
    if (!name.trim()) return toast.error("Please enter a function name.");
    if (!/^[0-9*#]$/.test(digit)) return toast.error("Digit must be a single character: 0-9, * or #.");
    onAddFunction({
      id: `fn-${Date.now()}`,
      name: name.trim(),
      type: "press_digit",
      description: description.trim(),
      enabled: true,
      configuration: {
        digit,
        pause_detection_delay_ms: Math.min(60000, Math.max(0, Number(pauseDetectionDelay) || 0)),
      },
    });
  };

  return (
    <ModalShell title="IVR / Press Digit" subtitle="Configure the digit-press IVR navigation function." onClose={onClose} onSave={handleSave}>
      <MField label="Name" required>
        <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} className={modalInput} />
      </MField>
      <MField label="Description">
        <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={2} className={modalTextarea} />
      </MField>
      <div className="rounded-lg border border-white/[0.08] bg-[#1b1b1e] p-4">
        <p className="mb-4 text-[12px] font-semibold uppercase tracking-wide text-zinc-400">Press Digit Config</p>
        <MField label="Digit" required>
          <input value={digit} maxLength={1} onChange={(e) => setDigit(e.target.value.slice(0, 1))} className={`${modalInput} !w-[80px] text-center`} />
        </MField>
        <div className="mt-4">
          <MField label="Pause Detection Delay (ms)">
            <input type="number" min="0" max="60000" value={pauseDetectionDelay} onChange={(e) => setPauseDetectionDelay(e.target.value)} className={modalInput} />
          </MField>
        </div>
        <p className="mt-2 text-[11px] text-zinc-500">How long the agent waits after speaking before pressing a digit. Default: 1000ms.</p>
      </div>
    </ModalShell>
  );
}

function CustomFunctionModal({ onClose, onAddFunction }) {
  const [functionType, setFunctionType] = useState("custom");
  const [method, setMethod] = useState("POST");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [executionMessage, setExecutionMessage] = useState("");

  const handleSave = () => {
    if (!name.trim()) return toast.error("Please enter the function name.");
    if (!description.trim()) return toast.error("Please enter the description.");
    if (functionType === "custom" && !url.trim()) return toast.error("Please enter the API URL.");

    onAddFunction({
      id: `fn-${Date.now()}`,
      name: name.trim(),
      type: "custom_function",
      description: description.trim(),
      enabled: true,
      configuration: {
        function_type: functionType,
        ...(functionType === "custom" ? { method, url: url.trim() } : {}),
        ...(executionMessage.trim() ? { execution_message: executionMessage.trim() } : {}),
      },
    });
  };

  const typeBtn = (active) =>
    `rounded-lg border px-4 py-2 text-[12px] font-semibold ${active ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-white/[0.10] text-zinc-400"}`;

  return (
    <ModalShell
      title={functionType === "custom" ? "Custom Function" : "Client Function"}
      subtitle="Configure endpoint details and execution options."
      onClose={onClose}
      onSave={handleSave}
      saveLabel="Save"
      maxWidth="max-w-[720px]"
    >
      <div className="flex gap-2">
        <button type="button" onClick={() => setFunctionType("custom")} className={typeBtn(functionType === "custom")}>Custom</button>
        <button type="button" onClick={() => setFunctionType("client")} className={typeBtn(functionType === "client")}>Client Function</button>
      </div>

      <MField label="Name" required>
        <input value={name} maxLength={100} onChange={(e) => setName(e.target.value)} placeholder="Enter function name" className={modalInput} />
      </MField>
      <MField label="Description" required>
        <textarea value={description} maxLength={1000} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what this function does" className={modalTextarea} />
      </MField>

      {functionType === "custom" && (
        <MField label="API Endpoint">
          <div className="flex gap-2">
            <select value={method} onChange={(e) => setMethod(e.target.value)} className="h-10 w-[150px] rounded-lg border border-white/[0.10] bg-[#0b0b0d] px-3 text-[12px] text-zinc-300 outline-none">
              {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (<option key={m}>{m}</option>))}
            </select>
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/endpoint" className={`${modalInput} flex-1`} />
          </div>
        </MField>
      )}

      <MField label="Execution Message">
        <input value={executionMessage} onChange={(e) => setExecutionMessage(e.target.value)} placeholder="Message spoken while this function executes" className={modalInput} />
      </MField>
    </ModalShell>
  );
}

// ============================================================
// SMALL UI COMPONENTS
// ============================================================

function EmptyBox({ children }) {
  return (
    <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-[12px] leading-relaxed text-zinc-500 dark:border-white/[0.10] dark:text-zinc-400">
      {children}
    </div>
  );
}

function Label({ children }) {
  return (
    <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
      {children}
      <HelpCircle size={11} className="text-zinc-400" />
    </p>
  );
}

function Switch({ value, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${value ? "bg-cyan-500" : "bg-zinc-300 dark:bg-zinc-600"}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${value ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    </button>
  );
}

function SwitchCard({ title, sub, value, onChange, children }) {
  return (
    <div className={`mb-2 ${cardCls}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</p>
          <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
        </div>
        <Switch value={value} onChange={onChange} />
      </div>
      {children && <div className="mt-3 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">{children}</div>}
    </div>
  );
}

function SliderRow({ label, value, min, max, step, display, onChange, integer }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
        <span className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300">{display}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(integer ? parseInt(e.target.value, 10) : parseFloat(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-cyan-500 dark:bg-zinc-800"
        style={{ background: gradient(pct) }}
      />
    </div>
  );
}

function AIProviderSettings({ temperature, onTemperatureChange, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[360px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      <div className="border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.06]">
        <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">AI Provider Settings</h3>
        <p className="mt-0.5 text-[11px] text-zinc-500">Configure response behavior.</p>
      </div>
      <div className="p-4">
        <SliderRow label="Temperature" value={temperature} min={0} max={1} step={0.1} display={temperature.toFixed(1)} onChange={onTemperatureChange} />
      </div>
    </div>
  );
}

function ToggleMenu({ selected, onSelect, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[180px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      {["Enable", "Disable"].map((option) => (
        <button key={option} onClick={() => onSelect(option)} className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] ${selected === option ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
          <Check size={13} className={selected === option ? "text-cyan-500 dark:text-cyan-400" : "text-transparent"} />
          {option}
        </button>
      ))}
    </div>
  );
}

function TimezonePicker({ current, onSelect, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  return (
    <div ref={ref} className="absolute right-0 top-full z-50 mt-1 max-h-[280px] w-[240px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      {TIMEZONES.map((tz) => (
        <button key={tz} onClick={() => { onSelect(tz); onClose(); }} className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] ${current === tz ? "bg-cyan-500/[0.08] font-semibold text-cyan-600 dark:text-cyan-400" : "font-medium text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
          {current === tz && <Check size={11} className="text-cyan-500" />}
          {tz}
        </button>
      ))}
    </div>
  );
}

function AccentPanel({ accents, languages, current, selectedLanguage, onSelect, onLanguageSelect, loading, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  const selectedAccent = accents.find((item) => item.id === current);
  const allowedLanguages = selectedAccent?.languages || languages.map((item) => item.id);
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 max-h-[400px] w-[320px] overflow-y-auto rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      <div className="border-b border-black/[0.06] p-3 dark:border-white/[0.06]">
        <p className="mb-2 text-[11px] font-semibold text-zinc-500">ACCENT</p>
        {loading ? (
          <p className="text-xs text-zinc-500">Loading catalog...</p>
        ) : accents.length ? (
          <div className="flex flex-wrap gap-1.5">
            {accents.map((item) => (
              <button type="button" key={item.id} onClick={() => onSelect(item.id)} className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium ${current === item.id ? "bg-cyan-500 text-white" : "bg-black/[0.04] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400"}`}>
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-xs text-amber-600">No accents returned by /catalog.</p>
        )}
      </div>
      <div className="p-3">
        <p className="mb-2 text-[11px] font-semibold text-zinc-500">LANGUAGE</p>
        {languages.filter((item) => item.id === "auto" || allowedLanguages.includes(item.id)).map((item) => (
          <button type="button" key={item.id} onClick={() => onLanguageSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] ${selectedLanguage === item.id ? "border-cyan-500/40 bg-cyan-500/[0.05] text-cyan-600 dark:text-cyan-400" : "border-black/[0.06] text-zinc-700 dark:border-white/[0.08] dark:text-zinc-300"}`}>
            <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${selectedLanguage === item.id ? "border-cyan-500 bg-cyan-500" : "border-zinc-300 dark:border-zinc-600"}`}>
              {selectedLanguage === item.id && <Check size={9} className="text-white" strokeWidth={3} />}
            </span>
            {item.label}
          </button>
        ))}
        {!loading && !languages.length && <p className="text-xs text-zinc-500">No languages available.</p>}
      </div>
    </div>
  );
}

function ModelDropdown({ models, current, onSelect, onClose }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose);
  return (
    <div ref={ref} className="absolute left-0 top-full z-50 mt-1 w-[280px] overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]">
      <div className="max-h-[320px] overflow-y-auto py-1">
        {models.length === 0 && <p className="px-4 py-3 text-[12px] text-zinc-500">No models available.</p>}
        {models.map((m) => (
          <button key={m.id} onClick={() => onSelect(m.id)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] ${current === m.id ? "bg-cyan-500/[0.08] text-cyan-600 dark:text-cyan-400" : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"}`}>
            <span className="flex items-center gap-2">
              {current === m.id && <Check size={13} className="text-cyan-500" />}
              <span className={current === m.id ? "font-semibold" : "font-medium"}>{m.id}</span>
            </span>
            {m.provider && <span className="text-[11px] text-zinc-400">{m.provider}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

function VoicePickerModal({ current, voices = [], loading, error, onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = voices.filter((v) => {
    const searchText = [v.name, v.id, v.gender, v.accent_label, v.accent, ...(v.languages || [])]
      .filter(Boolean).join(" ").toLowerCase();
    const matchesQuery = searchText.includes(query.trim().toLowerCase());
    const gender = String(v.gender || "").toLowerCase();
    const matchesGender = filter === "All" || gender === filter.toLowerCase();
    return matchesQuery && matchesGender;
  });

  const [previewLoading, setPreviewLoading] = useState(null);
  const [playingVoice, setPlayingVoice] = useState(null);
  const audioRef = useRef(null);
  const audioUrlRef = useRef(null);
  const previewRequestRef = useRef(null);

  const releaseAudio = () => {
    const audio = audioRef.current;
    audioRef.current = null;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute("src");
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
  };

  const stopPreview = () => {
    releaseAudio();
    setPlayingVoice(null);
  };

  useEffect(() => {
    return () => {
      previewRequestRef.current?.abort();
      previewRequestRef.current = null;
      releaseAudio();
    };
  }, []);

  const handlePreview = async (v) => {
    if (previewRequestRef.current) return;
    if (playingVoice === v.id) {
      stopPreview();
      return;
    }
    stopPreview();

    const token = getToken();
    if (!token) {
      toast.error("Please login again.");
      return;
    }

    const controller = new AbortController();
    previewRequestRef.current = controller;
    setPreviewLoading(v.id);

    try {
      const response = await axios.get(
        `${config.BASE_URL}/catalog/voices/${encodeURIComponent(v.id)}/preview`,
        {
          headers: { Authorization: `Bearer ${token}`, Accept: "audio/wav" },
          responseType: "blob",
          signal: controller.signal,
          timeout: 45000,
        }
      );
      if (controller.signal.aborted) return;

      const blob = response.data;
      if (!(blob instanceof Blob) || !blob.size || !blob.type.startsWith("audio/")) {
        throw new Error("Invalid preview audio received.");
      }
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        if (audioRef.current === audio) stopPreview();
      };
      audio.onerror = () => {
        if (audioRef.current === audio) {
          stopPreview();
          toast.error("Unable to play preview audio.");
        }
      };
      setPlayingVoice(v.id);
      await audio.play();
    } catch (err) {
      if (controller.signal.aborted) return;
      stopPreview();
      let message = "Unable to play voice preview.";
      if (err.response?.data instanceof Blob) {
        try {
          const data = JSON.parse(await err.response.data.text());
          if (typeof data.detail === "string") message = data.detail;
          else if (typeof data.error?.message === "string") message = data.error.message;
        } catch { /* Keep fallback message. */ }
      } else if (err.message) {
        message = err.message;
      }
      if (!controller.signal.aborted) toast.error(message);
    } finally {
      if (previewRequestRef.current === controller) {
        previewRequestRef.current = null;
        setPreviewLoading(null);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
      <button type="button" aria-label="Close voice picker" className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-[2px]" onClick={onClose} />

      <section role="dialog" aria-modal="true" aria-labelledby="voice-picker-title" className="relative flex max-h-[86vh] w-full max-w-[724px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl">
        <header className="flex shrink-0 items-start justify-between px-5 pb-4 pt-5 sm:px-[22px]">
          <div>
            <h3 id="voice-picker-title" className="text-[15px] font-semibold tracking-tight text-zinc-900">Choose a Voice</h3>
            <p className="mt-1 text-[12px] text-zinc-500">
              {loading ? "Loading voices..." : `${voices.length} ${voices.length === 1 ? "voice" : "voices"} available`}
            </p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="-mr-1 -mt-1 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900">
            <X size={17} />
          </button>
        </header>

        <div className="flex shrink-0 flex-col gap-2.5 border-b border-zinc-200 px-5 pb-4 sm:flex-row sm:items-center sm:px-[22px]">
          <div className="flex h-[36px] min-w-0 flex-1 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100">
            <Search size={15} className="shrink-0 text-zinc-400" />
            <input type="text" placeholder="Search voices..." value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-0 flex-1 bg-transparent text-[12px] text-zinc-800 outline-none placeholder:text-zinc-400" />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-700">
                <X size={13} />
              </button>
            )}
          </div>
          <div className="flex h-[36px] shrink-0 items-center rounded-lg border border-zinc-200 p-1">
            {["All", "Female", "Male"].map((item) => (
              <button type="button" key={item} onClick={() => setFilter(item)} className={`h-[26px] rounded-md px-3 text-[11px] font-medium transition ${filter === item ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-[180px] flex-1 overflow-y-auto px-[18px] py-4">
          {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-[12px] text-red-600">{error}</p>}
          {loading ? (
            <div className="flex min-h-[180px] items-center justify-center gap-2 text-[13px] text-zinc-500">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700" />
              Loading voices...
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
              <Mic2 size={24} className="mb-2 text-zinc-300" />
              <p className="text-[13px] font-medium text-zinc-700">No voices found</p>
              <p className="mt-1 text-[11px] text-zinc-500">Try another search or gender filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => {
                const isSelected = current === item.id;
                const isFemale = String(item.gender || "").toLowerCase() === "female";
                const initials = String(item.name || item.id || "V").slice(0, 1).toUpperCase();
                return (
                  <article
                    key={item.id}
                    onClick={() => onSelect(item.id)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item.id); } }}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={`group flex min-h-[119px] cursor-pointer flex-col justify-between rounded-[14px] border p-[14px] text-left transition ${
                      isSelected ? "border-cyan-400 bg-cyan-50/40 ring-1 ring-cyan-100" : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 text-[13px] font-semibold text-zinc-600">
                        {item.avatar_url || item.image_url ? (
                          <img src={item.avatar_url || item.image_url} alt="" className="h-full w-full object-cover" />
                        ) : initials}
                        <span className={`absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full border-2 border-white ${isFemale ? "bg-rose-500" : "bg-cyan-600"}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-[13px] font-semibold text-zinc-900">{item.name || item.id}</p>
                          {isSelected && <Check size={13} className="shrink-0 text-cyan-600" />}
                        </div>
                        <p className="mt-0.5 text-[11px] capitalize text-zinc-500">{item.gender || "Gender not specified"}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={previewLoading !== null}
                      onClick={(e) => { e.stopPropagation(); handlePreview(item); }}
                      onKeyDown={(e) => e.stopPropagation()}
                      className="mt-3 flex h-[33px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50"
                    >
                      {previewLoading === item.id ? (
                        <><RefreshCw size={12} className="animate-spin" /> Loading...</>
                      ) : playingVoice === item.id ? (
                        <><span aria-hidden="true">■</span> Stop Preview</>
                      ) : (
                        <><Play size={12} /> Preview</>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <footer className="flex h-[59px] shrink-0 items-center justify-between border-t border-zinc-200 bg-white px-5 sm:px-[22px]">
          <span className="text-[11px] text-zinc-400">
            {loading ? "Loading results..." : `${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
          </span>
          <button type="button" onClick={onClose} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900">
            Close
          </button>
        </footer>
      </section>
    </div>
  );
}

function Section({ icon: Icon, title, badge, open, onToggle, children }) {
  return (
    <div className="relative overflow-visible rounded-xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
      <button onClick={onToggle} className="flex w-full items-center gap-3 rounded-t-xl px-4 py-3.5 text-left transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-black/[0.04] dark:bg-white/[0.05]">
          <Icon size={14} className="text-zinc-600 dark:text-zinc-400" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{title}</span>
            {badge && (
              <span className="rounded bg-black/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
                {badge}
              </span>
            )}
          </div>
        </div>
        <HelpCircle size={12} className="shrink-0 text-zinc-400" />
        {open ? <ChevronUp size={14} className="shrink-0 text-zinc-400" /> : <ChevronDown size={14} className="shrink-0 text-zinc-400" />}
      </button>
      {open && <div className="rounded-b-xl border-t border-black/[0.06] px-4 py-4 dark:border-white/[0.06]">{children}</div>}
    </div>
  );
}

function RadioOption({ label, sub, name, value, selected, onSelect }) {
  const isSelected = selected === value;
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition ${
        isSelected
          ? "border-cyan-500/40 bg-cyan-500/[0.03] dark:border-cyan-500/40 dark:bg-cyan-500/[0.05]"
          : "border-black/[0.06] bg-white hover:border-black/[0.12] dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.14]"
      }`}
    >
      <input type="radio" name={name} value={value} checked={isSelected} onChange={() => onSelect(value)} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-cyan-500" />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
        <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
      </div>
    </label>
  );
}

function ToggleRow({ label, sub, badge, value, onChange }) {
  return (
    <div className={`flex items-center justify-between gap-3 ${cardCls}`}>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
          {badge && (
            <span className="rounded bg-black/[0.05] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-500 dark:bg-white/[0.08] dark:text-zinc-400">
              {badge}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">{sub}</p>
      </div>
      <Switch value={value} onChange={onChange} />
    </div>
  );
}