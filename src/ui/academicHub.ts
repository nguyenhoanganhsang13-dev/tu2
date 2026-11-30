import {
  DEFENSE_ANSWER,
  METHODOLOGY_STEPS,
  PROMPT_LOGS,
  STEM_CRITERIA,
} from '../data/methodologyData';
import type { ValidatorInput } from '../data/types';
import { escapeHtml } from '../logic/exporter';
import { evaluateStemQualification, VALIDATOR_PRESETS } from '../logic/stemValidator';

export type AcademicTabId = 'methodology' | 'prompts' | 'defense';

export function renderAcademicHub(params: {
  container: HTMLElement;
  activeTab: AcademicTabId;
  validatorInput: ValidatorInput;
  onSwitchTab: (tab: AcademicTabId) => void;
  onUpdateValidator: (next: ValidatorInput) => void;
}): void {
  const { container, activeTab, validatorInput, onSwitchTab, onUpdateValidator } = params;

  let bodyHtml = '';

  if (activeTab === 'methodology') {
    bodyHtml = `
      <div class="academic-panel">
        <h3 style="margin-bottom:10px;">Bộ 3 tiêu chí nhận diện Nhiệm vụ STEM Tiểu học (Nhiệm vụ 32)</h3>
        <div class="criteria-grid">
          ${STEM_CRITERIA.map(
            (c) => `
            <article class="criterion-box" style="--crit-color: ${c.accent};">
              <span class="inspector-code" style="width:fit-content; color:${c.accent}; border-color:${c.accent};">
                ${escapeHtml(c.code)}
              </span>
              <h4>${escapeHtml(c.name)}</h4>
              <p style="font-size:0.84rem; color:var(--ink-muted);">${escapeHtml(c.description)}</p>
              <small style="color:var(--ink-soft)"><b>Căn cứ:</b> ${escapeHtml(c.basis)}</small>
              <div class="criterion-levels">
                <div><b>0 điểm:</b> ${escapeHtml(c.score0)}</div>
                <div><b>1 điểm:</b> ${escapeHtml(c.score1)}</div>
                <div><b>2 điểm:</b> ${escapeHtml(c.score2)}</div>
              </div>
            </article>`,
          ).join('')}
        </div>

        <h3 style="margin-bottom:10px;">Báo cáo quy trình phương pháp 6 bước (Nhiệm vụ 31 → 36)</h3>
        <div class="method-grid">
          ${METHODOLOGY_STEPS.map(
            (step) => `
            <article class="method-step-box">
              <span class="method-step-num">Nhiệm vụ ${step.taskNumber}</span>
              <h4>${escapeHtml(step.title)}</h4>
              <p style="margin:6px 0; color:var(--ink-muted);">${escapeHtml(step.action)}</p>
              <p><b>Sản phẩm đầu ra:</b> ${escapeHtml(step.artifact)}</p>
            </article>`,
          ).join('')}
        </div>
      </div>`;
  } else if (activeTab === 'prompts') {
    bodyHtml = `
      <div class="academic-panel">
        <p style="margin-bottom:14px; color:var(--ink-muted);">
          Toàn bộ quá trình dùng AI gợi ý kết nối được ghi chép minh bạch qua 6 phiên đối thoại:
          AI đóng vai trò đề xuất mở rộng, giáo viên đóng vai trò kiểm chứng theo Thông tư 32/2018 và
          loại bỏ 6 gợi ý sai lệch.
        </p>
        <div class="prompt-logs-grid">
          ${PROMPT_LOGS.map(
            (log) => `
            <article class="prompt-card">
              <div class="prompt-card-head">
                <div>
                  <span class="inspector-code">${escapeHtml(log.id)}</span>
                  <h4 style="margin-top:4px;">${escapeHtml(log.sessionLabel)}</h4>
                  <small style="color:var(--ink-muted);">${escapeHtml(log.focus)}</small>
                </div>
                <div class="prompt-counts">
                  <span class="status-pill is-verified">Giữ: ${log.keptCount}</span>
                  <span class="status-pill is-rejected">Loại: ${log.removedCount}</span>
                </div>
              </div>

              <pre class="prompt-pre">${escapeHtml(log.promptText)}</pre>

              <div class="inspector-box">
                <strong>Kết quả thô của AI → Kiểm chứng sư phạm</strong>
                <p><b>AI:</b> ${escapeHtml(log.aiRawSummary)}</p>
                <p style="margin-top:4px;"><b>Kiểm chứng:</b> ${escapeHtml(log.humanAuditCheck)}</p>
              </div>

              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <small style="color:#0e6245; font-weight:600;">Bài học: ${escapeHtml(log.takeaway)}</small>
                <button type="button" class="btn-secondary btn-sm" data-copy-prompt="${escapeHtml(log.id)}">
                  Sao chép prompt
                </button>
              </div>
            </article>`,
          ).join('')}
        </div>
      </div>`;
  } else {
    const outcome = evaluateStemQualification(validatorInput);
    const checkItems: Array<{ key: keyof ValidatorInput; label: string }> = [
      {
        key: 'hasRealWorldProblem',
        label: 'C1: Có vấn đề thực tiễn rõ ràng gắn đời sống học sinh tiểu học',
      },
      {
        key: 'hasMultipleVerifiedYccds',
        label: 'C2: Huy động từ 2 YCCĐ khác môn có minh chứng nguồn TT 32/2018',
      },
      {
        key: 'hasEngineeringDesign',
        label: 'C3: Có quy trình Thiết kế kỹ thuật (phác thảo → chế tạo → thử nghiệm cải tiến)',
      },
      {
        key: 'gradeAligned',
        label: 'Điều kiện biên 1: Đúng khối lớp / kế thừa hợp lí, không vượt chuẩn THCS',
      },
      {
        key: 'primarySafe',
        label: 'Điều kiện biên 2: An toàn tuyệt đối (nguồn pin ≤ 6V, dụng cụ an toàn)',
      },
    ];

    bodyHtml = `
      <div class="academic-panel">
        <div class="defense-layout">
          <div>
            <h3>Câu hỏi bảo vệ: "${escapeHtml(DEFENSE_ANSWER.question)}"</h3>
            <p style="margin-top:8px; color:var(--ink-muted);">${escapeHtml(DEFENSE_ANSWER.coreStatement)}</p>

            <div class="defense-conditions">
              ${DEFENSE_ANSWER.conditions
                .map(
                  (c) => `
                <div class="defense-cond-item">
                  <b>${c.index}. ${escapeHtml(c.title)}</b>
                  <p style="margin-top:3px; color:var(--ink-muted);">${escapeHtml(c.detail)}</p>
                </div>`,
                )
                .join('')}
            </div>

            <div style="overflow-x:auto;">
              <table class="data-table" style="min-width:520px;">
                <thead>
                  <tr>
                    <th>Phân loại kết nối</th>
                    <th>Ngưỡng tiêu chí</th>
                    <th>Ví dụ từ dữ liệu Đề 16</th>
                    <th>Kết luận</th>
                  </tr>
                </thead>
                <tbody>
                  ${DEFENSE_ANSWER.comparisonRows
                    .map(
                      (row) => `
                    <tr>
                      <td><b>${escapeHtml(row.type)}</b></td>
                      <td>${escapeHtml(row.criteria)}</td>
                      <td>${escapeHtml(row.example)}</td>
                      <td>
                        <span class="status-pill ${row.tone === 'verified' ? 'is-verified' : row.tone === 'partial' ? 'is-partial' : 'is-rejected'}">
                          ${escapeHtml(row.verdict)}
                        </span>
                      </td>
                    </tr>`,
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>

          <aside class="validator-box" aria-label="Công cụ kiểm định điều kiện STEM">
            <div>
              <h4>Công cụ kiểm định trực tiếp</h4>
              <p style="font-size:0.84rem; color:var(--ink-muted); margin-top:2px;">
                Chọn một tình huống mẫu hoặc tự bật/tắt 5 điều kiện để kiểm chứng ranh giới đạt chuẩn STEM.
              </p>
            </div>

            <div class="validator-presets">
              ${VALIDATOR_PRESETS.map(
                (p) => `
                <button type="button" class="preset-btn" data-validator-preset="${escapeHtml(p.id)}" title="${escapeHtml(p.description)}">
                  ${escapeHtml(p.label)}
                </button>`,
              ).join('')}
            </div>

            <div class="validator-checks">
              ${checkItems
                .map(
                  (item) => `
                <label class="validator-check-item">
                  <input type="checkbox" data-validator-key="${item.key}" ${validatorInput[item.key] ? 'checked' : ''} />
                  <span>${escapeHtml(item.label)}</span>
                </label>`,
                )
                .join('')}
            </div>

            <div class="validator-result is-${outcome.verdict}" aria-live="polite">
              <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                <strong>${escapeHtml(outcome.badgeLabel)}</strong>
                <span>${escapeHtml(outcome.scoreSummary)}</span>
              </div>
              <p><b>${escapeHtml(outcome.headline)}</b></p>
              <p style="margin-top:4px;">${escapeHtml(outcome.explanation)}</p>
              ${
                outcome.failedChecks.length > 0
                  ? `<ul style="margin:8px 0 0; padding-left:18px;">${outcome.failedChecks.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
                  : ''
              }
            </div>
          </aside>
        </div>
      </div>`;
  }

  container.innerHTML = `
    <div class="academic-tabs-bar" role="tablist" aria-label="Hồ sơ học thuật Đề 16">
      <button
        type="button"
        role="tab"
        aria-selected="${activeTab === 'methodology'}"
        class="notebook-tab ${activeTab === 'methodology' ? 'is-active' : ''}"
        data-academic-tab="methodology"
      >
        Tiêu chí STEM &amp; Phương pháp 6 bước
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${activeTab === 'prompts'}"
        class="notebook-tab ${activeTab === 'prompts' ? 'is-active' : ''}"
        data-academic-tab="prompts"
      >
        Nhật ký Prompt AI (6 phiên)
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${activeTab === 'defense'}"
        class="notebook-tab ${activeTab === 'defense' ? 'is-active' : ''}"
        data-academic-tab="defense"
      >
        Câu hỏi bảo vệ &amp; Kiểm định STEM
      </button>
    </div>
    ${bodyHtml}
  `;

  container.querySelectorAll<HTMLButtonElement>('[data-academic-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onSwitchTab(btn.dataset.academicTab as AcademicTabId);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-copy-prompt]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.copyPrompt;
      const entry = PROMPT_LOGS.find((p) => p.id === id);
      if (!entry) return;
      try {
        await navigator.clipboard.writeText(entry.promptText);
        btn.textContent = 'Đã sao chép';
        window.setTimeout(() => {
          btn.textContent = 'Sao chép prompt';
        }, 1600);
      } catch {
        btn.textContent = 'Không thể sao chép';
      }
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-validator-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.validatorPreset;
      const preset = VALIDATOR_PRESETS.find((p) => p.id === pid);
      if (preset) {
        onUpdateValidator({ ...preset.input });
      }
    });
  });

  container.querySelectorAll<HTMLInputElement>('[data-validator-key]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const key = chk.dataset.validatorKey as keyof ValidatorInput;
      onUpdateValidator({
        ...validatorInput,
        [key]: chk.checked,
      });
    });
  });
}
