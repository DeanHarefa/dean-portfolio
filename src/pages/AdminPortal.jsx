import React, { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import {
  getCvData,
  saveCvDataToRemote,
  fetchCvDataFromRemote,
  uploadAssetToStorage,
  resetCvData,
  mergeCvData,
  PROJECT_IMAGE_OPTIONS,
  PROGRAMMING_LOGOS,
  resolveAsset,
  useResolvedAssetUrl,
} from "../data/cvData";
import { isSupabaseConfigured } from "../lib/supabaseClient";
import "./adminPortal.css";

const TABS = [
  { id: "about", label: "About Me", icon: "uil uil-user" },
  { id: "skills", label: "Skills", icon: "uil uil-file-alt" },
  { id: "experience", label: "Professional Experience", icon: "uil uil-briefcase" },
  { id: "qualification", label: "Qualification", icon: "uil uil-graduation-cap" },
  { id: "portfolio", label: "Portfolio", icon: "uil uil-scenery" },
  { id: "contact", label: "Contact & Social Media", icon: "uil uil-message" },
];

const EXPERIENCE_ICON_PRESETS = [
  { label: "Bug / QA", value: "uil uil-bug" },
  { label: "Code / Arrow", value: "uil uil-arrow" },
  { label: "Edit / Leader", value: "uil uil-edit" },
  { label: "Briefcase", value: "uil uil-briefcase-alt" },
  { label: "Web Grid", value: "uil uil-web-grid" },
  { label: "Analytics", value: "uil uil-chart-line" },
];

const SOCIAL_ICON_PRESETS = [
  { label: "Email", value: "bx bx-mail-send" },
  { label: "WhatsApp", value: "bx bxl-whatsapp" },
  { label: "Instagram", value: "bx bxl-instagram" },
  { label: "LinkedIn", value: "uil uil-linkedin" },
  { label: "GitHub", value: "uil uil-github-alt" },
  { label: "Facebook", value: "bx bxl-facebook" },
  { label: "Twitter / X", value: "bx bxl-twitter" },
  { label: "TikTok", value: "bx bxl-tiktok" },
  { label: "YouTube", value: "bx bxl-youtube" },
  { label: "Telegram", value: "bx bxl-telegram" },
  { label: "Website / Link", value: "bx bx-globe" },
];

const makeId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

const AdminPortal = ({ onBackToCv }) => {
  const [data, setData] = useState(getCvData);
  const [activeTab, setActiveTab] = useState("about");
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const importInputRef = useRef(null);

  useEffect(() => {
    fetchCvDataFromRemote().then((remoteData) => {
      if (remoteData) {
        setData(remoteData);
      }
    });
  }, []);

  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      return next;
    });
    setHasUnsaved(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await saveCvDataToRemote(data);
      setHasUnsaved(false);
      Swal.fire({
        icon: "success",
        title: "Tersimpan!",
        text: res.synced
          ? "Perubahan CV berhasil disimpan ke Supabase & aktif untuk semua pengunjung."
          : "Perubahan disimpan secara lokal (Supabase belum dikonfigurasi di .env).",
        timer: 2200,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Gagal Menyimpan",
        text: err?.message || "Terjadi kesalahan saat menyimpan ke database.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    Swal.fire({
      icon: "warning",
      title: "Reset ke Data Default?",
      text: "Semua perubahan akan dikembalikan ke data CV awal.",
      showCancelButton: true,
      confirmButtonText: "Ya, Reset",
      cancelButtonText: "Batal",
      confirmButtonColor: "#d33",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const fresh = resetCvData();
        setData(fresh);
        try {
          await saveCvDataToRemote(fresh);
        } catch (err) {
          console.error("Gagal sinkron reset ke Supabase:", err);
        }
        setHasUnsaved(false);
        Swal.fire("Direset!", "Data CV dikembalikan ke default.", "success");
      }
    });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cv-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result);
        const merged = mergeCvData(parsed);
        setData(merged);
        await saveCvDataToRemote(merged);
        setHasUnsaved(false);
        Swal.fire("Berhasil!", "Data JSON berhasil diimpor dan disimpan.", "success");
      } catch (err) {
        Swal.fire("Error", err?.message || "File JSON tidak valid.", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="admin-portal">
      <header className="admin-header">
        <div className="admin-header__inner">
          <div className="admin-header__title-wrap">
            <h1 className="admin-header__title">CV Content Portal</h1>
            <span className={`admin-badge ${hasUnsaved ? "" : "admin-badge--saved"}`}>
              {hasUnsaved ? "Belum disimpan" : "Tersimpan"}
            </span>
            <span className={`admin-badge ${isSupabaseConfigured ? "admin-badge--saved" : ""}`}>
              {isSupabaseConfigured ? "Supabase DB" : "Local Mode"}
            </span>
          </div>

          <div className="admin-header__actions">
            <button type="button" className="admin-btn" onClick={onBackToCv}>
              <i className="uil uil-eye"></i> Lihat CV
            </button>
            <button type="button" className="admin-btn" onClick={handleExport}>
              <i className="uil uil-export"></i> Export JSON
            </button>
            <button
              type="button"
              className="admin-btn"
              onClick={() => importInputRef.current?.click()}
            >
              <i className="uil uil-import"></i> Import JSON
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              style={{ display: "none" }}
              onChange={handleImport}
            />
            <button type="button" className="admin-btn admin-btn--danger" onClick={handleReset}>
              <i className="uil uil-redo"></i> Reset Default
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              onClick={handleSave}
              disabled={isSaving}
            >
              <i className="uil uil-save"></i> {isSaving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </div>
      </header>

      <main className="admin-main">
        <nav className="admin-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`admin-tab ${activeTab === tab.id ? "admin-tab--active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <i className={tab.icon}></i>
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === "about" && (
          <AboutEditor
            about={data.about}
            onChange={(nextAbout) => updateData((prev) => ({ ...prev, about: nextAbout }))}
          />
        )}

        {activeTab === "skills" && (
          <SkillsEditor
            skills={data.skills}
            onChange={(nextSkills) => updateData((prev) => ({ ...prev, skills: nextSkills }))}
          />
        )}

        {activeTab === "experience" && (
          <ExperienceEditor
            experience={data.professionalExperience}
            onChange={(nextExp) =>
              updateData((prev) => ({ ...prev, professionalExperience: nextExp }))
            }
          />
        )}

        {activeTab === "qualification" && (
          <QualificationEditor
            qualification={data.qualification}
            onChange={(nextQual) =>
              updateData((prev) => ({ ...prev, qualification: nextQual }))
            }
          />
        )}

        {activeTab === "portfolio" && (
          <PortfolioEditor
            portfolio={data.portfolio}
            onChange={(nextPort) => updateData((prev) => ({ ...prev, portfolio: nextPort }))}
          />
        )}

        {activeTab === "contact" && (
          <ContactEditor
            contact={data.contact}
            onChange={(nextContact) => updateData((prev) => ({ ...prev, contact: nextContact }))}
          />
        )}
      </main>
    </div>
  );
};

/* ==================== 1. ABOUT ME EDITOR ==================== */
const AboutEditor = ({ about, onChange }) => {
  const cvInputRef = useRef(null);
  const resolvedCvUrl = useResolvedAssetUrl(about.cvUrl, "defaultCv");

  const updateField = (field, value) => onChange({ ...about, [field]: value });

  const handleCvFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const { url } = await uploadAssetToStorage(file, "cv");
      onChange({
        ...about,
        cvUrl: url,
        cvFileName: file.name,
      });
    } catch (err) {
      Swal.fire({
        icon: "warning",
        title: "Upload CV Gagal",
        text: err?.message || "Gagal mengupload file CV.",
      });
    }
    e.target.value = "";
  };

  const handleAboutImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { url } = await uploadAssetToStorage(file, "about");
      updateField("image", url);
    } catch (err) {
      Swal.fire({
        icon: "warning",
        title: "Upload Foto Gagal",
        text: err?.message || "Gagal mengupload foto.",
      });
    }
    e.target.value = "";
  };

  const isUploadedCv = typeof about.cvUrl === "string" && about.cvUrl.startsWith("data:");
  const cvLinkInputValue = isUploadedCv ? "" : about.cvUrl || "";

  const updateExpItem = (idx, field, value) => {
    const next = [...(about.experienceItems || [])];
    next[idx] = { ...next[idx], [field]: value };
    updateField("experienceItems", next);
  };

  const addExpItem = () => {
    updateField("experienceItems", [
      ...(about.experienceItems || []),
      { id: makeId("exp"), title: "", url: "", isDownload: false },
    ]);
  };

  const removeExpItem = (idx) => {
    updateField(
      "experienceItems",
      (about.experienceItems || []).filter((_, i) => i !== idx)
    );
  };

  const updateCertItem = (idx, field, value) => {
    const next = [...(about.certificationItems || [])];
    next[idx] = { ...next[idx], [field]: value };
    updateField("certificationItems", next);
  };

  const addCertItem = () => {
    updateField("certificationItems", [
      ...(about.certificationItems || []),
      { id: makeId("cert"), title: "", url: "" },
    ]);
  };

  const removeCertItem = (idx) => {
    updateField(
      "certificationItems",
      (about.certificationItems || []).filter((_, i) => i !== idx)
    );
  };

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card__header">
          <h2 className="admin-card__title">Informasi Utama About Me</h2>
        </div>

        <div className="admin-field">
          <label className="admin-field__label">Subtitle</label>
          <input
            className="admin-input"
            value={about.subtitle || ""}
            onChange={(e) => updateField("subtitle", e.target.value)}
            placeholder="My Introduction"
          />
        </div>

        <div className="admin-field">
          <label className="admin-field__label">Deskripsi About Me</label>
          <textarea
            className="admin-textarea"
            value={about.description || ""}
            onChange={(e) => updateField("description", e.target.value)}
          />
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-field__label">Foto Profil About (URL atau Upload)</label>
            <div className="admin-file-row">
              <img
                src={resolveAsset(about.image, "aboutImg")}
                alt="Preview"
                className="admin-preview-thumb"
              />
              <div style={{ flex: 1 }}>
                <input
                  className="admin-input"
                  value={about.image || ""}
                  onChange={(e) => updateField("image", e.target.value)}
                  placeholder="aboutImg atau URL gambar"
                />
                <input
                  type="file"
                  accept="image/*"
                  style={{ marginTop: "0.4rem", fontSize: "0.8rem" }}
                  onChange={handleAboutImageUpload}
                />
              </div>
            </div>
          </div>

          <div className="admin-field">
            <label className="admin-field__label">File CV (Upload PDF atau Masukkan Link)</label>
            <input
              className="admin-input"
              value={cvLinkInputValue}
              onChange={(e) =>
                onChange({
                  ...about,
                  cvUrl: e.target.value,
                  cvFileName: "",
                })
              }
              placeholder={
                isUploadedCv
                  ? `File terupload: ${about.cvFileName || "CV.pdf"}`
                  : "defaultCv atau https://..."
              }
            />
            <div className="admin-file-row" style={{ marginTop: "0.5rem" }}>
              <button
                type="button"
                className="admin-btn admin-btn--sm"
                onClick={() => cvInputRef.current?.click()}
              >
                <i className="uil uil-upload"></i> Upload File CV (PDF)
              </button>
              <input
                ref={cvInputRef}
                type="file"
                accept=".pdf,application/pdf"
                style={{ display: "none" }}
                onChange={handleCvFileUpload}
              />
              {resolvedCvUrl && (
                <a
                  href={resolvedCvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-btn admin-btn--primary admin-btn--sm"
                >
                  <i className="uil uil-eye"></i> View CV
                </a>
              )}
              {about.cvUrl !== "defaultCv" && (
                <button
                  type="button"
                  className="admin-btn admin-btn--sm"
                  onClick={() =>
                    onChange({
                      ...about,
                      cvUrl: "defaultCv",
                      cvFileName: "CV - Dean Yankris Harefa.pdf",
                    })
                  }
                >
                  Pakai Default
                </button>
              )}
            </div>
            <span className="admin-hint">
              {isUploadedCv
                ? `Aktif: File upload (${about.cvFileName || "CV.pdf"}). Klik "View CV" untuk melihat.`
                : about.cvUrl === "defaultCv" || !about.cvUrl
                ? 'Aktif: File bawaan ("CV - Dean Yankris Harefa.pdf"). Anda bisa upload PDF baru atau isi link URL.'
                : `Aktif: Link eksternal (${about.cvUrl}).`}
            </span>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card__header">
          <h2 className="admin-card__title">Box Experience (Modal)</h2>
          <button type="button" className="admin-btn admin-btn--sm" onClick={addExpItem}>
            + Tambah Item
          </button>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-field__label">Judul Box</label>
            <input
              className="admin-input"
              value={about.experienceTitle || ""}
              onChange={(e) => updateField("experienceTitle", e.target.value)}
            />
          </div>
          <div className="admin-field">
            <label className="admin-field__label">Subjudul Box</label>
            <input
              className="admin-input"
              value={about.experienceSubtitle || ""}
              onChange={(e) => updateField("experienceSubtitle", e.target.value)}
            />
          </div>
        </div>

        {(about.experienceItems || []).map((item, idx) => (
          <div className="admin-item-box" key={item.id || idx}>
            <div className="admin-item-box__top">
              <span className="admin-item-box__title">Item #{idx + 1}</span>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => removeExpItem(idx)}
              >
                Hapus
              </button>
            </div>
            <div className="admin-grid-2">
              <div className="admin-field">
                <label className="admin-field__label">Judul Dokumen / Pengalaman</label>
                <input
                  className="admin-input"
                  value={item.title || ""}
                  onChange={(e) => updateExpItem(idx, "title", e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Link / Asset (contoh: internLetter atau URL)</label>
                <input
                  className="admin-input"
                  value={item.url || ""}
                  onChange={(e) => updateExpItem(idx, "url", e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <div className="admin-card__header">
          <h2 className="admin-card__title">Box Certification (Modal)</h2>
          <button type="button" className="admin-btn admin-btn--sm" onClick={addCertItem}>
            + Tambah Sertifikasi
          </button>
        </div>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-field__label">Judul Box</label>
            <input
              className="admin-input"
              value={about.certificationTitle || ""}
              onChange={(e) => updateField("certificationTitle", e.target.value)}
            />
          </div>
          <div className="admin-field">
            <label className="admin-field__label">Subjudul Box</label>
            <input
              className="admin-input"
              value={about.certificationSubtitle || ""}
              onChange={(e) => updateField("certificationSubtitle", e.target.value)}
            />
          </div>
        </div>

        {(about.certificationItems || []).map((cert, idx) => (
          <div className="admin-item-box" key={cert.id || idx}>
            <div className="admin-item-box__top">
              <span className="admin-item-box__title">Sertifikasi #{idx + 1}</span>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => removeCertItem(idx)}
              >
                Hapus
              </button>
            </div>
            <div className="admin-grid-2">
              <div className="admin-field">
                <label className="admin-field__label">Nama Sertifikasi</label>
                <input
                  className="admin-input"
                  value={cert.title || ""}
                  onChange={(e) => updateCertItem(idx, "title", e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Link Sertifikat (URL)</label>
                <input
                  className="admin-input"
                  value={cert.url || ""}
                  onChange={(e) => updateCertItem(idx, "url", e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== 2. SKILLS EDITOR ==================== */
const SkillCategoryCard = ({ title, items, onChange, showLevel }) => {
  const addItem = () => {
    onChange([...(items || []), { id: makeId("skill"), name: "", level: "" }]);
  };

  const updateItem = (idx, field, val) => {
    const next = [...(items || [])];
    next[idx] = { ...next[idx], [field]: val };
    onChange(next);
  };

  const removeItem = (idx) => {
    onChange((items || []).filter((_, i) => i !== idx));
  };

  return (
    <div className="admin-card">
      <div className="admin-card__header">
        <h2 className="admin-card__title">{title}</h2>
        <button type="button" className="admin-btn admin-btn--sm" onClick={addItem}>
          + Tambah
        </button>
      </div>
      {(items || []).map((item, idx) => (
        <div className="admin-inline-row" key={item.id || idx}>
          <input
            className="admin-input"
            value={item.name || ""}
            onChange={(e) => updateItem(idx, "name", e.target.value)}
            placeholder="Nama skill"
          />
          {showLevel && (
            <input
              className="admin-input"
              value={item.level || ""}
              onChange={(e) => updateItem(idx, "level", e.target.value)}
              placeholder="Level (opsional, misal: Native)"
              style={{ maxWidth: "200px" }}
            />
          )}
          <button
            type="button"
            className="admin-btn admin-btn--danger admin-btn--sm"
            onClick={() => removeItem(idx)}
          >
            Hapus
          </button>
        </div>
      ))}
    </div>
  );
};

const SkillsEditor = ({ skills, onChange }) => {
  return (
    <div>
      <div className="admin-card">
        <div className="admin-field">
          <label className="admin-field__label">Subtitle Section Skills</label>
          <input
            className="admin-input"
            value={skills.subtitle || ""}
            onChange={(e) => onChange({ ...skills, subtitle: e.target.value })}
          />
        </div>
      </div>

      <div className="admin-grid-2">
        <SkillCategoryCard
          title="Soft Skills"
          items={skills.softSkills}
          showLevel={false}
          onChange={(softSkills) => onChange({ ...skills, softSkills })}
        />
        <SkillCategoryCard
          title="Hard Skills"
          items={skills.hardSkills}
          showLevel={false}
          onChange={(hardSkills) => onChange({ ...skills, hardSkills })}
        />
        <SkillCategoryCard
          title="Tools"
          items={skills.tools}
          showLevel={false}
          onChange={(tools) => onChange({ ...skills, tools })}
        />
        <SkillCategoryCard
          title="Language"
          items={skills.languages}
          showLevel={true}
          onChange={(languages) => onChange({ ...skills, languages })}
        />
      </div>
    </div>
  );
};

/* ==================== 3. PROFESSIONAL EXPERIENCE EDITOR ==================== */
const ExperienceEditor = ({ experience, onChange }) => {
  const items = experience.items || [];

  const addExperience = () => {
    onChange({
      ...experience,
      items: [
        ...items,
        {
          id: makeId("pe"),
          icon: "uil uil-briefcase-alt",
          titleLine1: "Role Title",
          titleLine2: "",
          modalTitle: "Role Details",
          companyPeriod: "Company (MMM YYYY - Now)",
          responsibilities: [""],
        },
      ],
    });
  };

  const updateItem = (idx, field, value) => {
    const next = [...items];
    next[idx] = { ...next[idx], [field]: value };
    onChange({ ...experience, items: next });
  };

  const removeItem = (idx) => {
    onChange({ ...experience, items: items.filter((_, i) => i !== idx) });
  };

  const updateResp = (expIdx, respIdx, value) => {
    const next = [...items];
    const resps = [...(next[expIdx].responsibilities || [])];
    resps[respIdx] = value;
    next[expIdx] = { ...next[expIdx], responsibilities: resps };
    onChange({ ...experience, items: next });
  };

  const addResp = (expIdx) => {
    const next = [...items];
    next[expIdx] = {
      ...next[expIdx],
      responsibilities: [...(next[expIdx].responsibilities || []), ""],
    };
    onChange({ ...experience, items: next });
  };

  const removeResp = (expIdx, respIdx) => {
    const next = [...items];
    next[expIdx] = {
      ...next[expIdx],
      responsibilities: (next[expIdx].responsibilities || []).filter((_, i) => i !== respIdx),
    };
    onChange({ ...experience, items: next });
  };

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card__header">
          <h2 className="admin-card__title">Pengaturan Section Professional Experience</h2>
          <button type="button" className="admin-btn admin-btn--primary admin-btn--sm" onClick={addExperience}>
            + Tambah Pengalaman
          </button>
        </div>
        <div className="admin-field">
          <label className="admin-field__label">Subtitle</label>
          <input
            className="admin-input"
            value={experience.subtitle || ""}
            onChange={(e) => onChange({ ...experience, subtitle: e.target.value })}
          />
        </div>
      </div>

      {items.map((exp, idx) => (
        <div className="admin-card" key={exp.id || idx}>
          <div className="admin-card__header">
            <h3 className="admin-card__title">
              <i className={exp.icon || "uil uil-briefcase-alt"} style={{ marginRight: "0.4rem" }}></i>
              Pengalaman #{idx + 1}: {exp.titleLine1} {exp.titleLine2}
            </h3>
            <button
              type="button"
              className="admin-btn admin-btn--danger admin-btn--sm"
              onClick={() => removeItem(idx)}
            >
              Hapus
            </button>
          </div>

          <div className="admin-grid-3">
            <div className="admin-field">
              <label className="admin-field__label">Judul Kartu (Baris 1)</label>
              <input
                className="admin-input"
                value={exp.titleLine1 || ""}
                onChange={(e) => updateItem(idx, "titleLine1", e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Judul Kartu (Baris 2)</label>
              <input
                className="admin-input"
                value={exp.titleLine2 || ""}
                onChange={(e) => updateItem(idx, "titleLine2", e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Icon</label>
              <select
                className="admin-select"
                value={exp.icon || "uil uil-briefcase-alt"}
                onChange={(e) => updateItem(idx, "icon", e.target.value)}
              >
                {EXPERIENCE_ICON_PRESETS.map((ic) => (
                  <option key={ic.value} value={ic.value}>
                    {ic.label} ({ic.value})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-field__label">Judul Modal</label>
              <input
                className="admin-input"
                value={exp.modalTitle || ""}
                onChange={(e) => updateItem(idx, "modalTitle", e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Perusahaan & Periode</label>
              <input
                className="admin-input"
                value={exp.companyPeriod || ""}
                onChange={(e) => updateItem(idx, "companyPeriod", e.target.value)}
              />
            </div>
          </div>

          <div className="admin-field">
            <div className="admin-item-box__top">
              <label className="admin-field__label">Daftar Tanggung Jawab / Jobdesk</label>
              <button
                type="button"
                className="admin-btn admin-btn--sm"
                onClick={() => addResp(idx)}
              >
                + Tambah Poin
              </button>
            </div>
            {(exp.responsibilities || []).map((resp, rIdx) => (
              <div className="admin-inline-row" key={rIdx}>
                <input
                  className="admin-input"
                  value={resp}
                  onChange={(e) => updateResp(idx, rIdx, e.target.value)}
                  placeholder="Deskripsi tugas..."
                />
                <button
                  type="button"
                  className="admin-btn admin-btn--danger admin-btn--sm"
                  onClick={() => removeResp(idx, rIdx)}
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

/* ==================== 4. QUALIFICATION EDITOR ==================== */
const QualificationListCard = ({ title, items, onChange }) => {
  const addItem = () => {
    onChange([
      { id: makeId("qual"), title: "", subtitle: "", period: "" },
      ...(items || []),
    ]);
  };

  const updateItem = (idx, field, value) => {
    const next = [...(items || [])];
    next[idx] = { ...next[idx], [field]: value };
    onChange(next);
  };

  const removeItem = (idx) => {
    onChange((items || []).filter((_, i) => i !== idx));
  };

  return (
    <div className="admin-card">
      <div className="admin-card__header">
        <h2 className="admin-card__title">{title}</h2>
        <button type="button" className="admin-btn admin-btn--sm" onClick={addItem}>
          + Tambah
        </button>
      </div>
      {(items || []).map((item, idx) => (
        <div className="admin-item-box" key={item.id || idx}>
          <div className="admin-item-box__top">
            <span className="admin-item-box__title">Item #{idx + 1}</span>
            <button
              type="button"
              className="admin-btn admin-btn--danger admin-btn--sm"
              onClick={() => removeItem(idx)}
            >
              Hapus
            </button>
          </div>
          <div className="admin-grid-3">
            <div className="admin-field">
              <label className="admin-field__label">Judul / Jurusan / Posisi</label>
              <input
                className="admin-input"
                value={item.title || ""}
                onChange={(e) => updateItem(idx, "title", e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Institusi / Perusahaan</label>
              <input
                className="admin-input"
                value={item.subtitle || ""}
                onChange={(e) => updateItem(idx, "subtitle", e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Periode</label>
              <input
                className="admin-input"
                value={item.period || ""}
                onChange={(e) => updateItem(idx, "period", e.target.value)}
                placeholder="2020 - 2024"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const QualificationEditor = ({ qualification, onChange }) => {
  return (
    <div>
      <div className="admin-card">
        <div className="admin-field">
          <label className="admin-field__label">Subtitle Section Qualification</label>
          <input
            className="admin-input"
            value={qualification.subtitle || ""}
            onChange={(e) => onChange({ ...qualification, subtitle: e.target.value })}
          />
        </div>
      </div>

      <QualificationListCard
        title="Education"
        items={qualification.education}
        onChange={(education) => onChange({ ...qualification, education })}
      />

      <QualificationListCard
        title="Experience"
        items={qualification.experience}
        onChange={(experience) => onChange({ ...qualification, experience })}
      />
    </div>
  );
};

/* ==================== 5. PORTFOLIO EDITOR ==================== */
const PortfolioEditor = ({ portfolio, onChange }) => {
  const projects = portfolio.projects || [];
  const categories = portfolio.categories || ["all"];

  const addProject = () => {
    onChange({
      ...portfolio,
      projects: [
        {
          id: Date.now(),
          image: "QABootcamp",
          title: "Project Baru",
          category: ["web"],
          description: "",
          services: [""],
          tools: "",
          programmingLogos: [],
          view: "",
          download: "",
        },
        ...projects,
      ],
    });
  };

  const updateProject = (idx, field, value) => {
    const next = [...projects];
    next[idx] = { ...next[idx], [field]: value };
    onChange({ ...portfolio, projects: next });
  };

  const removeProject = (idx) => {
    onChange({ ...portfolio, projects: projects.filter((_, i) => i !== idx) });
  };

  const toggleProjectLogo = (idx, logoKey) => {
    const current = projects[idx].programmingLogos || [];
    const exists = current.includes(logoKey);
    const nextLogos = exists ? current.filter((k) => k !== logoKey) : [...current, logoKey];
    updateProject(idx, "programmingLogos", nextLogos);
  };

  const handleCategoriesText = (text) => {
    const parsed = text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    onChange({ ...portfolio, categories: parsed.length ? parsed : ["all"] });
  };

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card__header">
          <h2 className="admin-card__title">Pengaturan Section Portfolio</h2>
          <button
            type="button"
            className="admin-btn admin-btn--primary admin-btn--sm"
            onClick={addProject}
          >
            + Tambah Project
          </button>
        </div>
        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-field__label">Subtitle</label>
            <input
              className="admin-input"
              value={portfolio.subtitle || ""}
              onChange={(e) => onChange({ ...portfolio, subtitle: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-field__label">Daftar Filter Kategori (pisahkan dengan koma)</label>
            <input
              className="admin-input"
              value={categories.join(", ")}
              onChange={(e) => handleCategoriesText(e.target.value)}
            />
          </div>
        </div>
      </div>

      {projects.map((proj, idx) => {
        const catValue = Array.isArray(proj.category)
          ? proj.category.join(", ")
          : proj.category || "";
        const descValue = (proj.services || []).join("\n\n");

        return (
          <div className="admin-card" key={proj.id || idx}>
            <div className="admin-card__header">
              <h3 className="admin-card__title">
                Project #{idx + 1}: {proj.title}
              </h3>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => removeProject(idx)}
              >
                Hapus
              </button>
            </div>

            <div className="admin-grid-3">
              <div className="admin-field">
                <label className="admin-field__label">Judul Project</label>
                <input
                  className="admin-input"
                  value={proj.title || ""}
                  onChange={(e) => updateProject(idx, "title", e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Kategori (pisahkan dengan koma)</label>
                <input
                  className="admin-input"
                  value={catValue}
                  onChange={(e) =>
                    updateProject(
                      idx,
                      "category",
                      e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  placeholder="web, Qa"
                />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Subjudul / Konteks Singkat</label>
                <input
                  className="admin-input"
                  value={proj.description || ""}
                  onChange={(e) => updateProject(idx, "description", e.target.value)}
                  placeholder="Internship at Ciputra Group"
                />
              </div>
            </div>

            <div className="admin-field">
              <label className="admin-field__label">Gambar Project (Preset / URL / Upload)</label>
              <div className="admin-file-row">
                <img
                  src={resolveAsset(proj.image, "QABootcamp")}
                  alt={proj.title}
                  className="admin-preview-thumb"
                />
                <div style={{ flex: 1 }}>
                  <div className="admin-grid-2">
                    <select
                      className="admin-select"
                      value={
                        PROJECT_IMAGE_OPTIONS.some((o) => o.key === proj.image)
                          ? proj.image
                          : ""
                      }
                      onChange={(e) => {
                        if (e.target.value) updateProject(idx, "image", e.target.value);
                      }}
                    >
                      <option value="">-- Pilih Gambar Bawaan --</option>
                      {PROJECT_IMAGE_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <input
                      className="admin-input"
                      value={proj.image || ""}
                      onChange={(e) => updateProject(idx, "image", e.target.value)}
                      placeholder="Key bawaan atau URL gambar"
                    />
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    style={{ marginTop: "0.4rem", fontSize: "0.8rem" }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const { url } = await uploadAssetToStorage(file, "portfolio");
                        updateProject(idx, "image", url);
                      } catch (err) {
                        Swal.fire("Upload Gagal", err?.message || "Gagal upload gambar.", "warning");
                      }
                      e.target.value = "";
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="admin-field">
              <label className="admin-field__label">Deskripsi Detail (pisahkan paragraf dengan baris kosong)</label>
              <textarea
                className="admin-textarea"
                value={descValue}
                onChange={(e) =>
                  updateProject(
                    idx,
                    "services",
                    e.target.value.split(/\n\s*\n/).filter((p) => p.trim() !== "")
                  )
                }
              />
            </div>

            <div className="admin-grid-3">
              <div className="admin-field">
                <label className="admin-field__label">Tools (pisahkan dengan koma)</label>
                <input
                  className="admin-input"
                  value={proj.tools || ""}
                  onChange={(e) => updateProject(idx, "tools", e.target.value)}
                  placeholder="Figma, Visual Studio Code"
                />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Link View Project</label>
                <input
                  className="admin-input"
                  value={proj.view || ""}
                  onChange={(e) => updateProject(idx, "view", e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div className="admin-field">
                <label className="admin-field__label">Link Download Project</label>
                <input
                  className="admin-input"
                  value={proj.download || ""}
                  onChange={(e) => updateProject(idx, "download", e.target.value)}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="admin-field">
              <label className="admin-field__label">Logo Bahasa Pemrograman</label>
              <div className="admin-checkbox-group">
                {Object.entries(PROGRAMMING_LOGOS).map(([key, info]) => (
                  <label className="admin-checkbox-label" key={key}>
                    <input
                      type="checkbox"
                      checked={(proj.programmingLogos || []).includes(key)}
                      onChange={() => toggleProjectLogo(idx, key)}
                    />
                    {info.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ==================== 6. CONTACT & SOCIAL MEDIA EDITOR ==================== */
const ContactEditor = ({ contact, onChange }) => {
  const items = contact.items || [];

  const addSocial = () => {
    onChange({
      ...contact,
      items: [
        ...items,
        {
          id: makeId("soc"),
          platform: "Social Media Baru",
          value: "@username",
          url: "https://",
          icon: "bx bx-globe",
          buttonText: "Visit",
          showInContact: true,
          showInHome: false,
          showInFooter: false,
        },
      ],
    });
  };

  const updateItem = (idx, field, value) => {
    const next = [...items];
    next[idx] = { ...next[idx], [field]: value };
    onChange({ ...contact, items: next });
  };

  const removeItem = (idx) => {
    onChange({ ...contact, items: items.filter((_, i) => i !== idx) });
  };

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card__header">
          <h2 className="admin-card__title">Pengaturan Section Contact Me</h2>
          <button
            type="button"
            className="admin-btn admin-btn--primary admin-btn--sm"
            onClick={addSocial}
          >
            + Tambah Social Media / Kontak
          </button>
        </div>
        <div className="admin-grid-3">
          <div className="admin-field">
            <label className="admin-field__label">Subtitle</label>
            <input
              className="admin-input"
              value={contact.subtitle || ""}
              onChange={(e) => onChange({ ...contact, subtitle: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-field__label">Judul Kolom Kontak</label>
            <input
              className="admin-input"
              value={contact.talkTitle || ""}
              onChange={(e) => onChange({ ...contact, talkTitle: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label className="admin-field__label">Judul Form Email</label>
            <input
              className="admin-input"
              value={contact.formTitle || ""}
              onChange={(e) => onChange({ ...contact, formTitle: e.target.value })}
            />
          </div>
        </div>
      </div>

      {items.map((item, idx) => (
        <div className="admin-card" key={item.id || idx}>
          <div className="admin-card__header">
            <h3 className="admin-card__title">
              <i className={item.icon || "bx bx-link"} style={{ marginRight: "0.45rem" }}></i>
              {item.platform || "Kontak / Social Media"}
            </h3>
            <button
              type="button"
              className="admin-btn admin-btn--danger admin-btn--sm"
              onClick={() => removeItem(idx)}
            >
              Hapus
            </button>
          </div>

          <div className="admin-grid-3">
            <div className="admin-field">
              <label className="admin-field__label">Nama Platform</label>
              <input
                className="admin-input"
                value={item.platform || ""}
                onChange={(e) => updateItem(idx, "platform", e.target.value)}
                placeholder="Instagram / LinkedIn / TikTok"
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Username / Nomor / Email</label>
              <input
                className="admin-input"
                value={item.value || ""}
                onChange={(e) => updateItem(idx, "value", e.target.value)}
                placeholder="@dean_harefa"
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Teks Tombol</label>
              <input
                className="admin-input"
                value={item.buttonText || ""}
                onChange={(e) => updateItem(idx, "buttonText", e.target.value)}
                placeholder="Write me"
              />
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-field__label">URL / Link Tujuan</label>
              <input
                className="admin-input"
                value={item.url || ""}
                onChange={(e) => updateItem(idx, "url", e.target.value)}
                placeholder="https://... atau mailto:..."
              />
            </div>
            <div className="admin-field">
              <label className="admin-field__label">Pilih Icon (Preset atau Custom Class)</label>
              <div className="admin-grid-2">
                <select
                  className="admin-select"
                  value={
                    SOCIAL_ICON_PRESETS.some((p) => p.value === item.icon) ? item.icon : ""
                  }
                  onChange={(e) => {
                    if (e.target.value) updateItem(idx, "icon", e.target.value);
                  }}
                >
                  <option value="">-- Pilih Preset Icon --</option>
                  {SOCIAL_ICON_PRESETS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <input
                  className="admin-input"
                  value={item.icon || ""}
                  onChange={(e) => updateItem(idx, "icon", e.target.value)}
                  placeholder="bx bxl-instagram"
                />
              </div>
            </div>
          </div>

          <div className="admin-field">
            <label className="admin-field__label">Tampilkan Di:</label>
            <div className="admin-checkbox-group">
              <label className="admin-checkbox-label">
                <input
                  type="checkbox"
                  checked={item.showInContact !== false}
                  onChange={(e) => updateItem(idx, "showInContact", e.target.checked)}
                />
                Section Contact Me
              </label>
              <label className="admin-checkbox-label">
                <input
                  type="checkbox"
                  checked={Boolean(item.showInHome)}
                  onChange={(e) => updateItem(idx, "showInHome", e.target.checked)}
                />
                Home (Hero Social)
              </label>
              <label className="admin-checkbox-label">
                <input
                  type="checkbox"
                  checked={Boolean(item.showInFooter)}
                  onChange={(e) => updateItem(idx, "showInFooter", e.target.checked)}
                />
                Footer
              </label>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminPortal;
