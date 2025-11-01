document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (!form.checkValidity()) {
      // quick invalid feedback
      toast.textContent = 'Preencha todos os campos corretamente.';
      showToast();
      return;
    }
    // simulate success
    toast.textContent = 'Mensagem enviada com sucesso!';
    showToast();
    form.reset();
  });

  function showToast(){
    toast.style.display = 'block';
    setTimeout(()=>{ toast.style.display = 'none'; }, 3500);
  }
});
