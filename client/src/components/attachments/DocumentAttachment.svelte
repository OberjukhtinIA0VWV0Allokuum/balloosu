<script>
    export let data; // { url, name }
  </script>
  
  <a href={data.url} download={data.name} style="padding: 10px; background: var(--button-color); color: white; text-decoration: none;">Download {data.name}</a>