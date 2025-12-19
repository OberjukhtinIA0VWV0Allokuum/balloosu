<script>
    let recording = false;
    let audioUrl;
    let mediaRecorder;
  
    async function startRecording() {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => {
        audioUrl = URL.createObjectURL(e.data);
        // Upload if needed
        const formData = new FormData();
        formData.append('audio', e.data);
        fetch('/api/upload/audio', { method: 'POST', body: formData });
      };
      mediaRecorder.start();
      recording = true;
    }
  
    function stopRecording() {
      mediaRecorder.stop();
      recording = false;
    }
  
    export let data; // { url } for playback
  </script>
  
  {#if data}
    <audio controls src={data.url}></audio>
  {:else}
    <button on:click={startRecording}>{recording ? 'Stop' : 'Record Audio'}</button>
    {#if audioUrl}
      <audio controls src={audioUrl}></audio>
    {/if}
  {/if}