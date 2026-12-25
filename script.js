document.querySelectorAll('[data-lang-switch]').forEach(el=>{el.addEventListener('change',()=>{location.href='../'+el.value+'/';});});
