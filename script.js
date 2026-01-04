function toggleModal(openBtnId, modalId, closeSelectors) {
  const modal = document.getElementById(modalId);
  const openBtn = document.getElementById(openBtnId);
  const closes = document.querySelectorAll(closeSelectors);

  if (!modal || !openBtn) return;

  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });
  closes.forEach((btn) => {
    btn.addEventListener("click", () => modal.classList.add("hidden"));
  });
}

document.querySelectorAll(".applyBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById("applyModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });
});
toggleModal("closeApply", "applyModal", "#closeApply", "#cancelApply");

toggleModal("openPostJob", "postJobModal", "#closePostJob", "#cancelPostJob");

// Login modal for both Recruiter and Job Seeker
const loginModal = document.getElementById("loginModal");
const loginTitle = document.getElementById("loginTitle");
const closeLogin = document.getElementById("closeLogin");
const cancelLogin = document.getElementById("cancelLogin"); // assuming we add cancel, but for now just close

document.getElementById("loginRecruiterBtn").addEventListener("click", () => {
  loginTitle.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
    </svg>
    Recruiter Login
  `;
  loginModal.classList.remove("hidden");
  loginModal.classList.add("flex");
});

document.getElementById("loginSeekerBtn").addEventListener("click", () => {
  loginTitle.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
    </svg>
    Job Seeker Login
  `;
  loginModal.classList.remove("hidden");
  loginModal.classList.add("flex");
});

closeLogin.addEventListener("click", () => {
  loginModal.classList.add("hidden");
});
