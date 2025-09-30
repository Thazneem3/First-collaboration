const currentPage = document.body.dataset.page;

const navLinks = document.querySelectorAll('.nav-link');


navLinks.forEach(link => {
  if (link.dataset.page === currentPage) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});
