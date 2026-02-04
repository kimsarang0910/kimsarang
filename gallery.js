// ===== 요소 가져오기 =====
const items = document.querySelectorAll(".item");      // 카드 전체
const images = document.querySelectorAll(".item img"); // 이미지들
const modalVideo = document.getElementById("modalVideo");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const reelsTitle = document.getElementById("reelsTitle");
const reelsDesc = document.getElementById("reelsDesc");
const reelsAvatar = document.getElementById("reelsAvatar");
const reelsUsername = document.getElementById("reelsUsername");

const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");
const commentCount = document.getElementById("commentCount");
const shareCount = document.getElementById("shareCount");

const commentBtn = document.getElementById("commentBtn");
const shareBtn = document.getElementById("shareBtn");

const commentModal = document.getElementById("commentModal");
const closeComment = document.getElementById("closeComment");

const profileModal = document.getElementById("profileModal");
const closeProfile = document.getElementById("closeProfile");
const profilePageAvatar = document.getElementById("profilePageAvatar");
const profilePageUsername = document.getElementById("profilePageUsername");

const toast = document.getElementById("toast");

if (shareBtn && toast) {
  shareBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    console.log("공유 클릭됨"); // 👈 이거 추가 (확인용)

    toast.textContent = "복사됨!";
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 1200);
  });
}


let currentIndex = 0;

// ===== 공통 프로필 =====
const profile = {
  avatar: "images/profile.png",
  username: "@sarang"
};

// ===== 기본 데이터 =====
const defaultData = [
  { title: "작품 1", desc: "첫 번째 작품", likes: 12400, comments: 321, shares: 3100 },
  { title: "작품 2", desc: "두 번째 작품", likes: 8750, comments: 210, shares: 1200 },
  { title: "작품 3", desc: "세 번째 작품", likes: 20300, comments: 542, shares: 6400 }
];

let data = JSON.parse(localStorage.getItem("galleryData")) || defaultData;

// 게시물 개수보다 데이터가 적으면 자동으로 채우기 (각각 다른 숫자)
while (data.length < images.length) {
  data.push({
    title: `작품 ${data.length + 1}`,
    desc: "새 작품",
    likes: Math.floor(Math.random() * 20000),
    comments: Math.floor(Math.random() * 500),
    shares: Math.floor(Math.random() * 5000)
  });
}
localStorage.setItem("galleryData", JSON.stringify(data));

// ===== 숫자 포맷 =====
function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

// ===== 카드 클릭 → 모달 열기 =====
items.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentIndex = index;
    openModal();
  });
});

function openModal() {
  if (!modal) return;
  modal.style.display = "flex";
  updateModalContent();
}

function updateModalContent() {
  const item = items[currentIndex];
  const img = item.querySelector("img");
  const video = item.querySelector("video");

  // 둘 다 일단 숨김
  if (modalImg) modalImg.style.display = "none";
  if (modalVideo) {
    modalVideo.style.display = "none";
    modalVideo.pause();
  }

  // 이미지면 이미지 표시
  if (img) {
    modalImg.src = img.src;
    modalImg.style.display = "block";
  }

  // 영상이면 영상 표시 + 재생
if (video) {
  modalVideo.src = video.src;
  modalVideo.poster = item.dataset.poster || "";
  modalVideo.style.display = "block";
  modalVideo.currentTime = 0;
  modalVideo.play();
}

  // 프로필
  reelsAvatar.src = profile.avatar;
  reelsUsername.textContent = profile.username;

  // 제목 / 설명
  const title = item.dataset.title || data[currentIndex].title;
  const desc = item.dataset.desc || data[currentIndex].desc;

  reelsTitle.textContent = title;
  reelsDesc.textContent = desc;

  // 숫자 데이터
  const d = data[currentIndex];
  likeCount.textContent = formatNumber(d.likes);
  commentCount.textContent = formatNumber(d.comments);
  shareCount.textContent = formatNumber(d.shares);
}


// ===== 닫기 =====
if (closeBtn && modal) {
  closeBtn.addEventListener("click", () => (modal.style.display = "none"));
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
}

// ===== 이전 / 다음 =====
if (prevBtn) {
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    updateModalContent();
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % items.length;
    updateModalContent();
  });
}

// ===== ❤️ 좋아요 (저장됨) =====
if (likeBtn && likeCount) {
  likeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    data[currentIndex].likes += 1;
    localStorage.setItem("galleryData", JSON.stringify(data));
    likeCount.textContent = formatNumber(data[currentIndex].likes);

    likeBtn.classList.add("bump");
    setTimeout(() => likeBtn.classList.remove("bump"), 150);
  });
}

// ===== 💬 댓글 =====
if (commentBtn && commentModal && closeComment) {
  commentBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    commentModal.style.display = "flex";
  });

  closeComment.addEventListener("click", () => {
    commentModal.style.display = "none";
  });
}

// ===== 🔁 공유 → 가짜 공유 + 토스트 =====
if (shareBtn && toast) {
  shareBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    // 실제 복사는 안 함, 그냥 연출만
    toast.textContent = "복사됨!";
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 1200);
  });
}


// ===== 👤 프로필 클릭 → 프로필 모달 =====
function openProfile() {
  if (!profileModal) return;
  if (profilePageAvatar) profilePageAvatar.src = profile.avatar;
  if (profilePageUsername) profilePageUsername.textContent = profile.username;
  profileModal.style.display = "flex";
}

if (reelsAvatar) {
  reelsAvatar.addEventListener("click", (e) => {
    e.stopPropagation();
    openProfile();
  });
}

if (reelsUsername) {
  reelsUsername.addEventListener("click", (e) => {
    e.stopPropagation();
    openProfile();
  });
}

if (closeProfile && profileModal) {
  closeProfile.addEventListener("click", () => {
    profileModal.style.display = "none";
  });
}
// ===== 🎬 썸네일 영상: 마우스 올리면 재생 / 떼면 정지 =====
document.querySelectorAll(".item video").forEach((video) => {
  video.muted = true;   // 자동재생 정책 때문에 무음 필수
  video.loop = true;    // 계속 반복

  video.addEventListener("mouseenter", () => {
    video.play();
  });

  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0; // 처음 프레임으로 되돌리기
  });
});
// ===== 갤러리에서 영상 호버 재생 =====
items.forEach((item) => {
  const video = item.querySelector("video");
  if (!video) return;

  item.addEventListener("mouseenter", () => {
    video.play();
  });

  item.addEventListener("mouseleave", () => {
  video.pause();
  video.currentTime = 0;
  video.load(); // 👈 이게 핵심! poster(썸네일) 다시 보여줌
  });
});
