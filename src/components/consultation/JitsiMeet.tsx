'use client';

import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

declare global {
  interface Window {
    JitsiMeetExternalAPI: any;
  }
}

interface JitsiMeetProps {
  roomName: string;
  displayName: string;
  userRole: 'doctor' | 'patient';
  consultationId: string;
  onJoined?: () => void;
  onLeft?: () => void;
  onError?: (error: Error) => void;
}

export default function JitsiMeet({
  roomName,
  displayName,
  userRole,
  consultationId,
  onJoined,
  onLeft,
  onError,
}: JitsiMeetProps) {
  const jitsiContainerRef = useRef<HTMLDivElement>(null);
  const jitsiApiRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() {
    // Load Jitsi Meet External API script
    const loadJitsiScript = () => {
      return new Promise<void>((resolve, reject) => {
        if (window.JitsiMeetExternalAPI) {
          resolve();
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://meet.jit.si/external_api.js';
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Jitsi Meet API'));
        document.head.appendChild(script);
      });
    };

    // Initialize Jitsi Meet
    const initJitsi = async () => {
      try {
        await loadJitsiScript();

        if (!jitsiContainerRef.current) {
          throw new Error('Jitsi container not found');
        }

        const domain = process.env.NEXT_PUBLIC_JITSI_DOMAIN || 'meet.jit.si';

        // Configure Jitsi options based on user role
        const options = {
          roomName: roomName,
          width: '100%',
          height: '100%',
          parentNode: jitsiContainerRef.current,
          configOverwrite: {
            startWithAudioMuted: false,
            startWithVideoMuted: false,
            prejoinPageEnabled: true,
            disableDeepLinking: true,
            enableWelcomePage: false,
            enableClosePage: false,
            defaultLanguage: 'en',
            resolution: 720,
            constraints: {
              video: {
                height: { ideal: 720, max: 1080, min: 360 },
                width: { ideal: 1280, max: 1920, min: 640 },
              },
            },
            // Disable features for patients
            ...(userRole === 'patient' && {
              disableInviteFunctions: true,
              enableLobbyChat: false,
            }),
          },
          interfaceConfigOverwrite: {
            TOOLBAR_BUTTONS: [
              'microphone',
              'camera',
              'closedcaptions',
              'desktop',
              'fullscreen',
              'fodeviceselection',
              'hangup',
              'chat',
              'settings',
              'videoquality',
              'filmstrip',
              'stats',
              'tileview',
              ...(userRole === 'doctor' ? ['recording'] : []),
            ],
            SHOW_JITSI_WATERMARK: false,
            SHOW_WATERMARK_FOR_GUESTS: false,
            DEFAULT_BACKGROUND: '#474747',
            DISABLE_VIDEO_BACKGROUND: false,
            MOBILE_APP_PROMO: false,
          },
          userInfo: {
            displayName: displayName,
            email: '', // Optional
          },
        };

        const api = new window.JitsiMeetExternalAPI(domain, options);
        jitsiApiRef.current = api;

        // Event listeners
        api.addEventListener('videoConferenceJoined', async (event: any) => {
          console.log('Video conference joined:', event);
          setIsLoading(false);
          toast.success('Joined consultation');

          // Log event to database
          try {
            await fetch(`/api/consultations/${consultationId}/logs`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                eventType: 'joined',
                eventData: event,
              }),
            });
          } catch (err) {
            console.error('Failed to log join event:', err);
          }

          onJoined?.();
        });

        api.addEventListener('videoConferenceLeft', async (event: any) => {
          console.log('Video conference left:', event);
          toast.info('Left consultation');

          // Log event to database
          try {
            await fetch(`/api/consultations/${consultationId}/logs`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                eventType: 'left',
                eventData: event,
              }),
            });
          } catch (err) {
            console.error('Failed to log leave event:', err);
          }

          onLeft?.();
        });

        api.addEventListener('readyToClose', () => {
          console.log('Ready to close');
          api.dispose();
        });

        api.addEventListener('errorOccurred', (event: any) => {
          console.error('Jitsi error:', event);
          const error = new Error(event.error?.message || 'An error occurred in the video call');
          setError(error.message);
          toast.error(error.message);
          onError?.(error);
        });

        // Log other events
        api.addEventListener('audioMuteStatusChanged', async (event: any) => {
          try {
            await fetch(`/api/consultations/${consultationId}/logs`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                eventType: event.muted ? 'muted' : 'unmuted',
                eventData: event,
              }),
            });
          } catch (err) {
            console.error('Failed to log mute event:', err);
          }
        });

        api.addEventListener('screenSharingStatusChanged', async (event: any) => {
          try {
            await fetch(`/api/consultations/${consultationId}/logs`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                eventType: event.on ? 'screen_share_started' : 'screen_share_stopped',
                eventData: event,
              }),
            });
          } catch (err) {
            console.error('Failed to log screen share event:', err);
          }
        });

      } catch (err) {
        console.error('Failed to initialize Jitsi:', err);
        const error = err instanceof Error ? err : new Error('Failed to initialize video call');
        setError(error.message);
        setIsLoading(false);
        toast.error(error.message);
        onError?.(error);
      }
    };

    initJitsi();

    // Cleanup
    return () => {
      if (jitsiApiRef.current) {
        jitsiApiRef.current.dispose();
        jitsiApiRef.current = null;
      }
    };
  }, [roomName, displayName, userRole, consultationId, onJoined, onLeft, onError]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-900">
        <div className="text-center text-white">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h2 className="text-2xl font-bold mb-2">Connection Error</h2>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-screen bg-gray-900">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-50">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-lg">Connecting to consultation...</p>
          </div>
        </div>
      )}
      <div ref={jitsiContainerRef} className="w-full h-full min-h-screen" />
    </div>
  );
}
