import { useState, useCallback, useRef } from 'react';
import { WS_EVENTS } from '@safewatch/shared';
import { useSocket } from '@/hooks/useSocket';

interface VoipState {
  isInCall: boolean;
  isMuted: boolean;
  isSpeaker: boolean;
  callDuration: number;
}

/**
 * VoIP hook — WebRTC signaling via Socket.io.
 *
 * Architecture:
 * - Uses react-native-webrtc for WebRTC peer connection
 * - Socket.io for SDP offer/answer and ICE candidate exchange
 * - Falls back to Twilio Voice SDK if WebRTC fails after 10s
 */
export function useVoip(incidentId: string) {
  const { emit, on } = useSocket('/voip');
  const [state, setState] = useState<VoipState>({
    isInCall: false,
    isMuted: false,
    isSpeaker: false,
    callDuration: 0,
  });
  const peerConnectionRef = useRef<unknown>(null);

  const startCall = useCallback(async (targetSocketId: string) => {
    // TODO: Create RTCPeerConnection
    // const pc = new RTCPeerConnection({ iceServers });
    // const offer = await pc.createOffer();
    // await pc.setLocalDescription(offer);

    emit(WS_EVENTS.VOIP_OFFER, {
      // sdp: offer.sdp,
      // type: 'offer',
      targetSocketId,
      incidentId,
    });

    setState((prev) => ({ ...prev, isInCall: true }));
  }, [emit, incidentId]);

  const answerCall = useCallback(async (offerSdp: string, fromSocketId: string) => {
    // TODO: Set remote description and create answer
    // const pc = peerConnectionRef.current;
    // await pc.setRemoteDescription(new RTCSessionDescription({ type: 'offer', sdp: offerSdp }));
    // const answer = await pc.createAnswer();
    // await pc.setLocalDescription(answer);

    emit(WS_EVENTS.VOIP_ANSWER, {
      // sdp: answer.sdp,
      // type: 'answer',
      targetSocketId: fromSocketId,
    });

    setState((prev) => ({ ...prev, isInCall: true }));
  }, [emit]);

  const hangup = useCallback(() => {
    emit(WS_EVENTS.VOIP_HANGUP, { incidentId });
    // TODO: Close peer connection
    setState({ isInCall: false, isMuted: false, isSpeaker: false, callDuration: 0 });
  }, [emit, incidentId]);

  const toggleMute = useCallback(() => {
    setState((prev) => ({ ...prev, isMuted: !prev.isMuted }));
    // TODO: Toggle audio track enabled
  }, []);

  const toggleSpeaker = useCallback(() => {
    setState((prev) => ({ ...prev, isSpeaker: !prev.isSpeaker }));
    // TODO: Switch audio output
  }, []);

  return {
    ...state,
    startCall,
    answerCall,
    hangup,
    toggleMute,
    toggleSpeaker,
  };
}
