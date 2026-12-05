
document.querySelectorAll('.navigation a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.navigation a').forEach(item => {
      item.classList.remove('active');
    });

    link.classList.add('active');
  });
});
