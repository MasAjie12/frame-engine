// Tombol download: tanpa script pun tetap membuka halaman rilis terbaru.
// Dengan script, tombol langsung mengunduh installer .exe dari rilis terbaru.
fetch("https://api.github.com/repos/MasAjie12/frame-engine/releases/latest")
  .then(response => response.ok ? response.json() : Promise.reject(response.status))
  .then(release => {
    const file = release.assets.find(asset => /\.exe$/i.test(asset.name));
    if (!file) return;
    for (const link of document.querySelectorAll("[data-download]")) link.href = file.browser_download_url;
    const version = release.tag_name.replace(/^v/i, "");
    const size = Math.round(file.size / 1048576);
    for (const text of document.querySelectorAll("[data-version]")) text.textContent = `Versi ${version}, ${size} MB`;
  })
  .catch(() => {});

const compare = document.getElementById("compare");
const slider = document.getElementById("slider");
const show = value => {
  compare.style.setProperty("--p", value + "%");
  compare.style.setProperty("--n", value / 100);
};
let intro = !matchMedia("(prefers-reduced-motion: reduce)").matches;
slider.addEventListener("input", () => { intro = false; show(slider.value); });
if (intro) {
  // Satu kali saat halaman dibuka: gambar asli terungkap sampai tengah.
  let start;
  show(92);
  const step = now => {
    if (!intro) return;
    start ??= now + 350;
    const t = Math.min(1, Math.max(0, (now - start) / 1100));
    show(92 - 42 * (1 - (1 - t) ** 4));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Pengunjung dari HP: aplikasinya untuk PC, jadi bantu kirim link-nya.
const share = document.getElementById("share");
if (navigator.share && matchMedia("(pointer: coarse)").matches) {
  share.hidden = false;
  share.addEventListener("click", () => navigator.share({ title: "FRAME ENGINE", url: location.href }).catch(() => {}));
}
