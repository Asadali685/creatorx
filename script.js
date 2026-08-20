const modal = document.querySelector('#modal');
const content = document.querySelector('#modal-content');
const close = document.querySelector('.modal-close');

function openModal(kind) {
  const business = kind === 'business';
  content.innerHTML = `<h2>${business ? 'Tell us what you need.' : 'Welcome to CreatorX.'}</h2>
    <p>${business ? 'Share a few details about your marketing project. We’ll help you find the right local creative.' : 'Create your free profile and start connecting with brilliant local businesses.'}</p>
    <form id="creatorx-form">
      <input required aria-label="Name" placeholder="Your name" />
      <input required type="email" aria-label="Email" placeholder="Email address" />
      ${business ? '<textarea required aria-label="Project details" placeholder="What would you like to create?"></textarea>' : '<input aria-label="City" placeholder="Your city" />'}
      <button class="button button-coral" type="submit">${business ? 'Send my brief' : 'Create my profile'} <span>→</span></button>
    </form>`;
  modal.showModal();
  document.querySelector('#creatorx-form').addEventListener('submit', e => {
    e.preventDefault();
    content.innerHTML = `<h2>You’re on the list ✦</h2><p class="success">Thanks! This demo records nothing yet, but your real platform would send this request to your database or email system.</p>`;
  });
}
document.querySelectorAll('.post-brief').forEach(button => button.addEventListener('click', () => openModal('business')));
document.querySelectorAll('.join').forEach(button => button.addEventListener('click', () => openModal('creator')));
document.querySelector('.browse').addEventListener('click', () => document.querySelector('#discover').scrollIntoView({behavior:'smooth'}));
close.addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
