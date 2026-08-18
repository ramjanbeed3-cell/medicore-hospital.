import { useEffect, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";
import { ScanLine, Camera, CheckCircle2, DoorOpen, UserCog } from "lucide-react";
import { api } from "../api/client";

// Reception station: scans a QR code stuck on a room door or a staff badge,
// optionally captures a snapshot (e.g. a visitor photo), and logs the
// check-in. Falls back to manual code entry if the browser has no camera
// or camera permission is denied — reception desks shouldn't stall on that.
export default function ReceptionStation() {
  const isStaff = Boolean(localStorage.getItem("medicore_token"));
  const [targetType, setTargetType] = useState("Room");
  const [scannedCode, setScannedCode] = useState("");
  const [manualCode, setManualCode] = useState("");
  const [staffName, setStaffName] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState(null);
  const [scannerError, setScannerError] = useState("");
  const [cameraError, setCameraError] = useState("");
  const [result, setResult] = useState(null);
  const [logs, setLogs] = useState([]);

  const qrRegionId = "qr-reader-region";
  const qrRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    api.getCheckInLogs().then(setLogs);
  }, []);

  // --- QR scanning ---
  useEffect(() => {
    const scanner = new Html5Qrcode(qrRegionId);
    qrRef.current = scanner;
    scanner
      .start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 220 },
        (decodedText) => setScannedCode(decodedText),
        () => {} // ignore per-frame "no QR found" noise
      )
      .catch(() => setScannerError("Camera unavailable — enter the code manually below."));

    return () => {
      scanner.stop().catch(() => {});
      scanner.clear().catch(() => {});
    };
  }, []);

  // --- Photo capture ---
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      setCameraError("Camera permission denied — photo capture is optional, you can continue without it.");
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext("2d").drawImage(videoRef.current, 0, 0);
    setPhotoDataUrl(canvas.toDataURL("image/jpeg", 0.8));
    streamRef.current?.getTracks().forEach((t) => t.stop());
  };

  const code = scannedCode || manualCode;

  const onSubmit = async (e) => {
    e.preventDefault();
    const entry = await api.submitCheckIn({
      targetType,
      targetCode: code,
      staffName,
      photoDataUrl,
    });
    setResult(entry);
    setLogs((l) => [entry, ...l]);
    setScannedCode(""); setManualCode(""); setStaffName(""); setPhotoDataUrl(null);
  };

  if (!isStaff) return <Navigate to="/admin/login" replace />;

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink">Reception check-in station</h1>
      <p className="text-slate mt-1 text-sm max-w-2xl">
        Scan the QR code on a room door or staff badge to log check-in/access.
        A visitor photo is optional and stored with the log entry.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {/* Scan + form */}
        <div className="bg-white border border-black/5 rounded-card p-5">
          <div className="flex gap-2 mb-4">
            <TypeButton icon={<DoorOpen size={15} />} label="Room" active={targetType === "Room"} onClick={() => setTargetType("Room")} />
            <TypeButton icon={<UserCog size={15} />} label="Staff" active={targetType === "Staff"} onClick={() => setTargetType("Staff")} />
          </div>

          <div id={qrRegionId} className="rounded-md overflow-hidden bg-black/5 min-h-[220px]" />
          {scannerError && <p className="text-xs text-amber mt-2">{scannerError}</p>}

          <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-ink/80 flex items-center gap-1.5"><ScanLine size={14} /> {targetType} code</span>
              <input
                value={code}
                onChange={(e) => { setManualCode(e.target.value); setScannedCode(""); }}
                placeholder={targetType === "Room" ? "e.g. A-210" : "e.g. STF-104"}
                className="input"
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-ink/80">Logged by</span>
              <input value={staffName} onChange={(e) => setStaffName(e.target.value)} className="input" required />
            </label>

            <div>
              <p className="text-sm font-medium text-ink/80 mb-1.5 flex items-center gap-1.5"><Camera size={14} /> Photo (optional)</p>
              {!photoDataUrl ? (
                <div className="flex items-center gap-2">
                  <video ref={videoRef} autoPlay muted className="w-32 h-24 bg-black/10 rounded-md object-cover" />
                  <div className="flex flex-col gap-2">
                    <button type="button" onClick={startCamera} className="text-xs px-3 py-1.5 rounded-md border border-black/10">Start camera</button>
                    <button type="button" onClick={capturePhoto} className="text-xs px-3 py-1.5 rounded-md bg-navy text-white">Capture</button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <img src={photoDataUrl} alt="Captured" className="w-32 h-24 rounded-md object-cover" />
                  <button type="button" onClick={() => setPhotoDataUrl(null)} className="text-xs text-coral">Retake</button>
                </div>
              )}
              {cameraError && <p className="text-xs text-amber mt-1">{cameraError}</p>}
            </div>

            <button type="submit" className="mt-1 bg-mint text-navy-dark font-semibold rounded-md py-2.5 text-sm">
              Log check-in
            </button>

            {result && (
              <p className="text-xs text-mint flex items-center gap-1.5"><CheckCircle2 size={14} /> Logged {result.targetType} {result.targetCode}.</p>
            )}
          </form>
        </div>

        {/* Recent logs */}
        <div className="bg-white border border-black/5 rounded-card p-5">
          <p className="font-display text-lg text-ink mb-3">Recent check-ins</p>
          <ul className="flex flex-col gap-2.5 text-sm">
            {logs.map((l) => (
              <li key={l.id} className="flex items-center justify-between border-b border-black/5 pb-2 last:border-0">
                <span className="text-ink/80">{l.targetType} · <span className="font-mono text-xs bg-canvas px-1.5 py-0.5 rounded">{l.targetCode}</span></span>
                <span className="text-slate text-xs">{l.staffName}</span>
              </li>
            ))}
            {logs.length === 0 && <li className="text-slate text-sm">No check-ins yet.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}

function TypeButton({ icon, label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border ${
        active ? "bg-navy text-white border-navy" : "border-black/10 text-ink/70"
      }`}
    >
      {icon} {label}
    </button>
  );
}