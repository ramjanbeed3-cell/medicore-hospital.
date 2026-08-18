import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Video, VideoOff, Mic, MicOff, PhoneOff, Loader2 } from "lucide-react";
import { api } from "../api/client";

// Local camera preview + a mock "session ready" handshake.
//
// What this does NOT do: connect two real browsers together. That needs a
// signaling server (to exchange WebRTC offer/answer/ICE candidates) and a
// TURN server for users behind restrictive NATs — infrastructure, not
// frontend code. In production this page would swap the mock roomId for a
// token from a provider like Twilio Video, Agora, or Daily.co, and their
// SDK would replace the manual getUserMedia wiring below for the remote
// side. What's here is the real local-camera plumbing and the UI shell so
// dropping in a provider SDK later is a swap, not a rebuild.
export default function VideoConsult() {
  const { appointmentId } = useParams();
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [status, setStatus] = useState("connecting"); // connecting | ready | ended | error
  const [roomId, setRoomId] = useState(null);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [{ roomId: id }, stream] = await Promise.all([
          api.createVideoSession(appointmentId),
          navigator.mediaDevices.getUserMedia({ video: true, audio: true }),
        ]);
        if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setRoomId(id);
        setStatus("ready");
      } catch (err) {
        setError(err.message?.includes("Permission") || err.name === "NotAllowedError"
          ? "Camera/microphone permission was denied. Allow access and reload to join."
          : "Could not start the session.");
        setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [appointmentId]);

  const toggleMic = () => {
    streamRef.current?.getAudioTracks().forEach((t) => (t.enabled = !micOn));
    setMicOn((v) => !v);
  };

  const toggleCam = () => {
    streamRef.current?.getVideoTracks().forEach((t) => (t.enabled = !camOn));
    setCamOn((v) => !v);
  };

  const endCall = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setStatus("ended");
  };

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink">Video consultation</h1>
      <p className="text-slate mt-1 text-sm">
        Appointment #{appointmentId} {roomId && <span className="font-mono text-xs">· room {roomId}</span>}
      </p>

      <div className="mt-6 bg-navy-dark rounded-card overflow-hidden aspect-video relative flex items-center justify-center">
        {status === "connecting" && (
          <div className="text-white/70 flex flex-col items-center gap-2 text-sm">
            <Loader2 className="animate-spin" size={22} /> Starting your camera…
          </div>
        )}

        {status === "error" && (
          <p className="text-coral-light text-sm text-center px-8">{error}</p>
        )}

        {status === "ended" && (
          <p className="text-white/70 text-sm">Call ended. You can close this tab.</p>
        )}

        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className={`w-full h-full object-cover ${status === "ready" ? "" : "hidden"}`}
        />

        {status === "ready" && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/40 backdrop-blur px-4 py-2.5 rounded-full">
            <IconButton onClick={toggleMic} active={micOn}>{micOn ? <Mic size={16} /> : <MicOff size={16} />}</IconButton>
            <IconButton onClick={toggleCam} active={camOn}>{camOn ? <Video size={16} /> : <VideoOff size={16} />}</IconButton>
            <button
              onClick={endCall}
              className="h-9 w-9 rounded-full bg-coral text-white flex items-center justify-center hover:bg-coral/90"
              aria-label="End call"
            >
              <PhoneOff size={16} />
            </button>
          </div>
        )}

        <div className="absolute top-3 right-3 text-[11px] text-white/50 bg-black/30 px-2 py-1 rounded-full font-mono">
          Waiting for doctor to join — provider-side connection not wired in this build
        </div>
      </div>

      <Link to="/doctors" className="inline-block mt-6 text-sm font-semibold text-navy hover:text-mint">
        ← Back to doctors
      </Link>
    </div>
  );
}

function IconButton({ onClick, active, children }) {
  return (
    <button
      onClick={onClick}
      className={`h-9 w-9 rounded-full flex items-center justify-center transition-colors ${
        active ? "bg-white/15 text-white" : "bg-white text-navy-dark"
      }`}
    >
      {children}
    </button>
  );
}