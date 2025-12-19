<script>
    export let data; // { url, name }
  </script>
  
  <a href={data.url} download={data.name}>Download File {data.name}</a>