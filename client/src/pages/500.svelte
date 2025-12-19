<script>
   import UnderDevelopment from '../components/UnderDevelopment.svelte';

</script>
<div class="error-page">
  <UnderDevelopment
          title="500 Ошибка обработки запроса."
          description="Возникла непредвиденная ошибка на сервере. Возможно, он заболел, а может просто запросов слишклм много. Извините."
          preamble="Чтобы наш сервер чувствовал себя уверенней, когда обрабатывает ваш запрос - поддержите нас!"
          linkText="Поддержите нас!"
          linkUrl="/donate" 
          IsError=true/>
  </div>