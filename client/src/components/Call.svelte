<script>
    export let chatId;
    import { settingsStore } from '../stores/settings.js';
    import { socketStore } from '../stores/socket.js';
    import { onMount } from 'svelte';
 
  
    let localStream;
    let remoteStream;
    let peerConnection;
    let isRecording = false;
    let mediaRecorder;
  
    const config = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
  
    async function startCall(type = 'audio') {
      peerConnection = new RTCPeerConnection(config);
      localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: type === 'video' });
      localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));
  
      peerConnection.ontrack = (event) => {
        remoteStream = event.streams[0];
        // Attach to audio/video element
      };
  
      peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
          $socketStore.emit('signal', { chatId, type: 'candidate', candidate: event.candidate });
        }
      };
  
      const offer = await peerConnection.createOffer();
      await peerConnection.setLocalDescription(offer);
      $socketStore.emit('signal', { chatId, type: 'offer', offer });
    }
  
    function startRecording() {
      if ($settingsStore.useYandexDisk) {
        mediaRecorder = new MediaRecorder(localStream);
        mediaRecorder.ondataavailable = (e) => {
          // Upload to Yandex Disk via API
          const formData = new FormData();
          formData.append('file', e.data);
          fetch('/api/upload/call-record', { method: 'POST', body: formData });
        };
        mediaRecorder.start();
        isRecording = true;
      }
    }
  
    onMount(() => {
      $socketStore.on('signal', async (data) => {
        if (data.type === 'offer') {
          await peerConnection.setRemoteDescription(data.offer);
          const answer = await peerConnection.createAnswer();
          await peerConnection.setLocalDescription(answer);
          $socketStore.emit('signal', { chatId, type: 'answer', answer });
        } else if (data.type === 'answer') {
          await peerConnection.setRemoteDescription(data.answer);
        } else if (data.type === 'candidate') {
          await peerConnection.addIceCandidate(data.candidate);
        }
      });
    });
  </script>
  
  <div class="call-controls">
    <button on:click={() => startCall('audio')}>Audio Call</button>
    <button on:click={() => startCall('video')}>Video Call</button>
    {#if localStream}
      <button on:click={startRecording}>{isRecording ? 'Stop' : 'Record'}</button>
    {/if}
    <!-- Audio/Video elements -->
    <audio autoplay ></audio>
    <video autoplay ></video>
  </div>
  
  <style>
    .call-controls {
      display: flex;
      justify-content: center;
    }
  </style>